const apiOrigin = 'https://tati-jay-gallery-service.vercel.app';
const collectionBase = new URL('./',import.meta.url);
const catalogPath = 'media/album-earlier-r131.bin';
const storageName = 'tati-jay.gallery.invitation.v1';
const chunkSize = 2 * 1024 * 1024;
const encoder = new TextEncoder();
let unlocked = null;
let generation = 0;
let shared = new AbortController();

function base64url(bytes) {
  return btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
function decodeInvite(value) {
  if (typeof value !== 'string' || !/^[\w-]{43}$/.test(value)) throw Error('Invalid invitation.');
  const raw = Uint8Array.from(atob(value.replace(/-/g,'+').replace(/_/g,'/')+'='), c=>c.charCodeAt(0));
  if(raw.length !== 32 || base64url(raw)!==value) throw Error('Invalid invitation.');
  return raw;
}
function reset() {
  generation++;
  unlocked = null;
  shared.abort();
  shared = new AbortController();
}
function abortError() {return new DOMException('Download canceled.','AbortError');}
function operation(signal) {
  const controller=new AbortController(),parents=[shared.signal,signal].filter(Boolean);
  const abort=()=>controller.abort();
  for(const p of parents){if(p.aborted){abort();break;}p.addEventListener('abort',abort,{once:true});}
  return {controller,signal:controller.signal,end(){for(const p of parents)p.removeEventListener('abort',abort);}};
}
function ensureLive(signal) {if(signal?.aborted)throw abortError();}
function current(){if(!unlocked)throw Error('Open the gallery invitation to continue.');return unlocked;}
function storedKey() {try{return sessionStorage.getItem(storageName)||'';}catch{return '';}}
function clearFragment() {if(location.hash)history.replaceState(history.state,'',location.pathname+location.search);}
export function getInviteFromURL() {
  const frag=location.hash.slice(1);
  if(!frag)return storedKey();
  if(!frag.includes('=')){clearFragment();return frag;}
  const p=new URLSearchParams(frag);
  for(const name of ['key','k','invite','gallery'])if(p.has(name)){const value=p.get(name)||'';clearFragment();return value;}
  return storedKey();
}
export function forgetInvite(){
  reset();try{sessionStorage.removeItem(storageName);}catch{}clearFragment();
}
async function decrypt(bytes,key) {
  const buf=bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  if(buf.byteLength<29)throw Error('Incomplete encrypted photo.');
  return crypto.subtle.decrypt({name:'AES-GCM',iv:buf.subarray(0,12),tagLength:128},key,buf.subarray(12));
}
async function readAsset(path,signal) {
  const url=new URL(path,collectionBase);
  const response=await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',signal,redirect:'error',cache:path===catalogPath?'no-cache':'default'});
  if(!response.ok)throw Error('Gallery media is unavailable.');
  return response.arrayBuffer();
}
export async function unlockGallery(value) {
  reset();const epoch=generation,signal=shared.signal;
  const raw=decodeInvite(value);
  const [aesKey,hmacKey]=await Promise.all([
    crypto.subtle.importKey('raw',raw,'AES-GCM',false,['decrypt']),
    crypto.subtle.importKey('raw',raw,{name:'HMAC',hash:'SHA-256'},false,['sign'])
  ]);
  raw.fill(0);
  const [signature,encrypted]=await Promise.all([
    crypto.subtle.sign('HMAC',hmacKey,encoder.encode('tati-jay-gallery-access-v1')),
    readAsset(catalogPath,signal)
  ]);
  const catalog=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(await decrypt(encrypted,aesKey)));
  const records=new Map(),paths=new Set();
  if(!Array.isArray(catalog.photos)||!catalog.photos.length||!['media/cover.bin','media/cover-r83.bin'].includes(catalog.hero)) throw Error('Invalid gallery catalog.');
  paths.add(catalog.hero);
  for(const p of catalog.photos){
    if(!/^IMG_\d{4}$/.test(p.id)||records.has(p.id)||p.name!==p.id+'.png'||
      !Number.isSafeInteger(p.size)||p.size<32||!Number.isSafeInteger(p.width)||!Number.isSafeInteger(p.height)||
      p.width<1||p.height<1||!/^media\/t\/[a-f0-9]{32}\.bin$/.test(p.thumb)||!/^media\/p\/[a-f0-9]{32}\.bin$/.test(p.preview)||
      (p.sha256!==undefined&&!/^[a-f0-9]{64}$/.test(p.sha256)))throw Error('Invalid catalog photo.');
    records.set(p.id,Object.freeze({...p}));paths.add(p.thumb);paths.add(p.preview);
  }
  ensureLive(signal);if(epoch!==generation)throw abortError();
  unlocked={key:aesKey,bearer:base64url(signature),records,paths};
  try{sessionStorage.setItem(storageName,value);}catch{}clearFragment();return catalog;
}
export async function loadPhotoURL(path){
  const access=current(),signal=shared.signal;
  if(!access.paths.has(path))throw Error('Unknown photo preview.');
  const bytes=await decrypt(await readAsset(path,signal),access.key);
  ensureLive(signal);
  const image=new Uint8Array(bytes);
  if(image.length<4||image[0]!==255||image[1]!==216)throw Error('Invalid photo preview.');
  return URL.createObjectURL(new Blob([bytes],{type:'image/jpeg'}));
}
function delay(ms,signal) {
  return new Promise((resolve,reject)=>{
    if(signal.aborted){reject(abortError());return;}
    const timer=setTimeout(()=>{signal.removeEventListener('abort',abort);resolve();},ms);
    function abort(){clearTimeout(timer);reject(abortError());}
    signal.addEventListener('abort',abort,{once:true});
  });
}
async function range(access,photo,start,end,size,signal) {
  const url=new URL('/api/original',apiOrigin);
  url.searchParams.set('id',photo.id);
  url.searchParams.set('start',String(start));
  url.searchParams.set('end',String(end));
  if(photo.sha256)url.searchParams.set('v',photo.sha256);
  for(let attempt=0;;attempt++){
    ensureLive(signal);
    let response;
    try{
      response=await fetch(url,{signal,method:'GET',credentials:'omit',redirect:'error',cache:'no-store',
        headers:{Authorization:'Bearer '+access.bearer},referrerPolicy:'no-referrer'});
      if(response.status===206){
        const span=end-start+1;
        if(response.headers.get('Content-Range')!=='bytes '+start+'-'+end+'/'+size ||
           Number(response.headers.get('Content-Length'))!==span)throw Error('Incorrect original byte range.');
        const bytes=new Uint8Array(await response.arrayBuffer());
        if(bytes.length!==span)throw Error('Incomplete original file.');
        return bytes;
      }
      if(response.body)await response.body.cancel();
    }catch(e){ensureLive(signal);if(attempt>=2)throw e;}
    const status=response?.status||0;
    if(status&&status!==206&&status!==408&&status!==429&&status<500)throw Error('Original photo is unavailable ('+status+').');
    if(attempt>=2)throw Error(status===429?'Too many requests. Please try again.':'Original photo is temporarily unavailable.');
    const wait=Number(response?.headers.get('Retry-After'));
    await delay(Math.max(280*(2**attempt),Math.min(4000,(Number.isFinite(wait)?wait:0)*1000)),signal);
  }
}
function verifyPNG(buffer,photo){
  const b=new Uint8Array(buffer),v=new DataView(buffer);
  if(b.length!==photo.size||v.getUint32(0)!==0x89504e47||v.getUint32(4)!==0x0d0a1a0a||
     v.getUint32(8)!==13||v.getUint32(12)!==0x49484452||v.getUint32(16)!==photo.width||v.getUint32(20)!==photo.height||
     v.getUint32(b.length-8)!==0x49454e44)throw Error('Full-resolution photo verification failed.');
}
const retainedEarlierFiles = new Set(["0092aee767f6b7438ba1b0374bedcfd5.bin","5bbcfc0a23a64c4b15e8281a9c1bb8b9.bin","63bb3c64180fa0547be51af3a7d5b857.bin","698cb9e694a5864a2e4c6fb59ed3583f.bin","81369fec9a2a021b0617a125f9c3ced3.bin","8bbb24e5c230ead779d58a798026f348.bin","90d69174ea122cf23e87be9550df2fe3.bin","ac224dd2c6dedfb0d6c5fd7bcf577e88.bin","bae2985773a1832bbed9249d1e9ca151.bin","cc9a17cae4dcec8e3713dc15b1257964.bin","cddc117becdb7cf72d9f7ff775b116f0.bin","d5e19296c72919f6e3a4b38d8dad2884.bin","dcdd518e14fe2c1151ec9dd10fee9f92.bin","e1111661b026d7e14a8a08bf54cebe28.bin","e7ba895b9d0f676d8db75dd474c0c7ea.bin","ead999f39ac4979d008ef8b167770ad7.bin"]);
const retainedEarlierRoots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/74c7bc03ee1641f630fcfddf69252eec14fda59c/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/08ec6f4e2147aedd7feb2c136364ae6d81a2d90d/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/81620786fe62437e199a462d8f257c68cb4a97f1/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/ccf6fdd5974b15fe51a7ec2e9ff3d5a4d8ce6c0a/"];
async function revisedEarlierBytes(record, signal) {
  const file=record.preview.split('/').pop();
  if (!retainedEarlierFiles.has(file)) return null;
  const bucket=parseInt(file[0],16)%4;
  const response=await fetch(new URL(file,retainedEarlierRoots[bucket]),{
    signal,method:'GET',mode:'cors',credentials:'omit',referrerPolicy:'no-referrer',redirect:'error'
  });
  if (!response.ok) throw Error('Full-resolution photo is unavailable.');
  const bytes=new Uint8Array(await response.arrayBuffer());
  if (bytes.byteLength!==record.size+28) throw Error('Incomplete full-resolution photo.');
  return bytes;
}
export async function loadOriginal(photo,signal){
  const access=current(),record=access.records.get(photo?.id);
  if(!record)throw Error('Unknown original photo.');
  const run=operation(signal);
  try{
    ensureLive(run.signal);
    let data=await revisedEarlierBytes(record,run.signal);
    if (!data){
    const total=record.size+28;
    data=new Uint8Array(total);
    let cursor=0;
    async function next(){while(cursor<total){const start=cursor;cursor+=chunkSize;const end=Math.min(total,cursor)-1;
      data.set(await range(access,record,start,end,total,run.signal),start);}}
    await Promise.all(Array.from({length:Math.min(3,Math.ceil(total/chunkSize))},next));
    }
    ensureLive(run.signal);const plain=await decrypt(data,access.key);verifyPNG(plain,record);
    if(record.sha256){
      const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',plain)),x=>x.toString(16).padStart(2,'0')).join('');
      if(digest!==record.sha256)throw Error('Full-resolution photo checksum mismatch.');
    }
    ensureLive(run.signal);return new Blob([plain],{type:'image/png'});
  }finally{run.controller.abort();run.end();}
}
export async function submitPrints(data){
  const access=current();
  const request={book:data.book,frame:data.frame,note:data.note,requestId:data.requestId};
  const run=operation();const timer=setTimeout(()=>run.controller.abort(),20000);
  try {
    const r=await fetch(new URL('/api/prints',apiOrigin),{method:'POST',credentials:'omit',cache:'no-store',
      headers:{Authorization:'Bearer '+access.bearer,'Content-Type':'application/json'},referrerPolicy:'no-referrer',redirect:'error',
      signal:run.signal,body:JSON.stringify(request)});
    const reply=await r.json().catch(()=>null);
    if(!r.ok||reply?.ok!==true||reply.sent!==true||reply.requestId!==data.requestId||typeof reply.receipt!=='string'||!reply.receipt)
      throw Error(r.status===429?'Too many requests. Please try again.':'Print request could not be confirmed.');
    return reply;
  }finally{clearTimeout(timer);run.end();}
}

