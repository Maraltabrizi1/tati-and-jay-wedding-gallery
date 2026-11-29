const apiOrigin = 'https://tati-jay-gallery-service.vercel.app';
const collectionBase = new URL('./',import.meta.url);
const catalogPath = 'media/album-r5.bin';
const printRoot = 'https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/770a07121683c4f6486c28c1a5cd6653017b8d8b/';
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
  if(!Array.isArray(catalog.photos)||!catalog.photos.length||!['media/cover-r3.bin','media/cover-r5.bin'].includes(catalog.hero)) throw Error('Invalid gallery catalog.');
  paths.add(catalog.hero);
  for(const p of catalog.photos){
    if(!/^IMG_\d{4}$/.test(p.id)||records.has(p.id)||p.name!==p.id+'.png'||
      !Number.isSafeInteger(p.size)||p.size<32||!Number.isSafeInteger(p.width)||!Number.isSafeInteger(p.height)||
      p.width<1||p.height<1||!/^media\/t\/[a-f0-9]{32}\.bin$/.test(p.thumb)||!/^media\/p\/[a-f0-9]{32}\.bin$/.test(p.preview)||
      (p.sha256!==undefined&&!/^[a-f0-9]{64}$/.test(p.sha256)))throw Error('Invalid catalog photo.');
    if(p.full!==undefined&&!/^media\/f\/[0-9a-f]{32}\.bin$/.test(p.full))throw Error('Invalid full-resolution file.');
    if(p.release && (!/^originals-0[1-4]$/.test(p.release.tag)||!/^[a-f0-9]{32}\.bin$/.test(p.release.asset)||p.full))throw Error('Invalid revised original.');
    const editions={};
    if(p.nativePreview!==undefined){
      if(!/^media\/p\/[a-f0-9]{32}\.bin$/.test(p.nativePreview))throw Error('Invalid native preview.');
      paths.add(p.nativePreview);
    }
    for(const [kind,entry] of Object.entries(p.editions||{})){
      if((kind!=='print'&&kind!=='alternate')||!entry||
         !/^(?:[0-9]{3}_)?IMG_[0-9]{4}(?:_alternate-crop)?\.jpg$/.test(entry.name)||!entry.name.includes(p.id)||
         !Number.isSafeInteger(entry.size)||entry.size<32||!Number.isSafeInteger(entry.width)||entry.width<1||
         !Number.isSafeInteger(entry.height)||entry.height<1||!/^[a-f0-9]{64}$/.test(entry.sha256)||
         !/^media\/t\/[a-f0-9]{32}\.bin$/.test(entry.thumb)||!/^media\/p\/[a-f0-9]{32}\.bin$/.test(entry.preview)){
        throw Error('Invalid print edition.');
      }
      paths.add(entry.thumb);paths.add(entry.preview);
      editions[kind]=Object.freeze({...entry});
    }
    records.set(p.id,Object.freeze({...p,editions:Object.freeze(editions)}));paths.add(p.thumb);paths.add(p.preview);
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
async function range(access,id,photo,start,end,size,signal) {
  const url=new URL('/api/original',apiOrigin);
  url.searchParams.set('id',id);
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
function verifyJPEG(buffer,photo){
  const b=new Uint8Array(buffer);
  if(b.length!==photo.size||b[0]!==255||b[1]!==216||b.at(-2)!==255||b.at(-1)!==217)throw Error('Invalid print JPEG.');
  const view=new DataView(buffer);
  for(let pos=2;pos+3<b.length;){
    if(b[pos++]!==255)break;
    while(b[pos]===255)pos++;
    const marker=b[pos++];
    if(marker===218||marker===217)break;
    if(marker===1||(marker>=208&&marker<=215))continue;
    if(pos+2>b.length)break;
    const length=view.getUint16(pos);
    if(length<2||pos+length>b.length)break;
    if(marker>=192&&marker<=207&&marker!==196&&marker!==200&&marker!==204){
      if(length>=8&&view.getUint16(pos+3)===photo.height&&view.getUint16(pos+5)===photo.width)return;
      break;
    }
    pos+=length;
  }
  throw Error('Print dimensions do not match the gallery.');
}
async function fetchPrint(record,signal){
  const file=record.thumb.slice('media/t/'.length);
  if(!/^[a-f0-9]{32}\.bin$/.test(file))throw Error('Invalid print file.');
  const url=new URL(file,printRoot);
  for(let attempt=0;attempt<3;attempt++){
    ensureLive(signal);
    try{
      const response=await fetch(url,{mode:'cors',credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',signal});
      if(!response.ok){
        if(response.body)await response.body.cancel();
        throw Error('Print download unavailable ('+response.status+').');
      }
      const body=await response.arrayBuffer();
      if(body.byteLength!==record.size+28)throw Error('Incomplete encrypted print.');
      return body;
    }catch(error){
      ensureLive(signal);
      if(attempt===2)throw error;
      await delay(300*(2**attempt),signal);
    }
  }
}
export function loadOriginal(photo,signal){
  return loadEdition(photo,'native',signal);
}
export async function loadEdition(photo,kind,signal){
  const access=current(),original=access.records.get(photo?.id);
  if(!original)throw Error('Unknown original photo.');
  if(kind!=='native'&&kind!=='print'&&kind!=='alternate')throw Error('Unknown photo edition.');
  const record=kind==='native'?original:original.editions[kind];
  if(!record)throw Error('This photo edition is unavailable.');
  const run=operation(signal);
  try{
    ensureLive(run.signal);
    let data;
    if(record.full){
      const response=await fetch(new URL(record.full,collectionBase),{signal:run.signal,credentials:'omit',referrerPolicy:'no-referrer',redirect:'error'});
      if(!response.ok)throw Error('Full-resolution photo is unavailable.');
      data=await response.arrayBuffer();
      if(data.byteLength!==record.size+28)throw Error('Incomplete full-resolution photo.');
    }else if(kind==='native'&&record.release){
      const url=new URL(record.release.asset,'https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/90212b4920b38b5773722616435f051d084d5341/');
      let lastError;
      for(let attempt=0;attempt<3;attempt++){
        ensureLive(run.signal);
        try{
          const r=await fetch(url,{signal:run.signal,mode:'cors',credentials:'omit',referrerPolicy:'no-referrer',redirect:'error'});
          if(!r.ok){await r.body?.cancel();throw Error('Original download unavailable ('+r.status+').');}
          const body=await r.arrayBuffer();
          if(body.byteLength!==record.size+28)throw Error('Incomplete encrypted original.');
          data=body;break;
        }catch(e){lastError=e;ensureLive(run.signal);if(attempt<2)await delay(300*(2**attempt),run.signal);}
      }
      if(!data)throw lastError;
    }else if(kind==='native'){
      const total=record.size+28;
      data=new Uint8Array(total);
      let cursor=0;
      async function next(){while(cursor<total){const start=cursor;cursor+=chunkSize;const end=Math.min(total,cursor)-1;
        data.set(await range(access,original.id,record,start,end,total,run.signal),start);}}
      await Promise.all(Array.from({length:Math.min(3,Math.ceil(total/chunkSize))},next));
    } else {
      data=await fetchPrint(record,run.signal);
    }
    ensureLive(run.signal);const plain=await decrypt(data,access.key);
    if(kind==='native')verifyPNG(plain,record);else verifyJPEG(plain,record);
    if(record.sha256){
      const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',plain)),x=>x.toString(16).padStart(2,'0')).join('');
      if(digest!==record.sha256)throw Error('Full-resolution photo checksum mismatch.');
    }
    ensureLive(run.signal);return new Blob([plain],{type:kind==='native'?'image/png':'image/jpeg'});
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

