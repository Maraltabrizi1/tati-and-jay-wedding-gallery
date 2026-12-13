import {unlockComparison,getComparisonInvite,lockComparison,loadImage} from './access-withdraw-4455-r131.js';

const $=id=>document.getElementById(id);
const state={all:[], list:[], today:new Set(), index:0, epoch:0, zoom:1, center:[.5,.5], expanded:false, edition:null};
const urls=new WeakMap();
let stageLoad,stripLoad,gridLoad,observer,gridResults=[],gridEnd=0,drag=null;
const zoomSteps=[1,1.5,2,3,4];
const bounded=(x,lo,hi)=>Math.max(lo,Math.min(hi,x));
const item=()=>state.list[state.index];
const defaultEdit=p=>p.editions.find(e=>e.kind===p.currentEdition)||p.editions[0];
const isToday=p=>state.today.has(p.id);
const plural=n=>n===1?'photo':'photos';
function clearImage(img){const url=urls.get(img);if(url)URL.revokeObjectURL(url);urls.delete(img);img.removeAttribute('src');}
function clearContainer(container){container.querySelectorAll('img').forEach(clearImage);container.replaceChildren();}
async function assignImage(img,key,signal){
 const blob=await loadImage(key,signal);
 if(signal.aborted||!img.isConnected)return;
 const url=URL.createObjectURL(blob);
 clearImage(img);urls.set(img,url);img.src=url;
 try{await img.decode();}catch(error){if(!signal.aborted)throw error;}
}
function makeThumb(p,onClick){
 const button=document.createElement('button');
 button.type='button';button.className='thumb';button.setAttribute('aria-label','Open '+p.label);
 if(p.id===item()?.id)button.setAttribute('aria-current','true');
 const image=document.createElement('img');image.alt='';image.className='thumb-image';image.decoding='async';image.dataset.key=defaultEdit(p).thumb;
 const label=document.createElement('span');label.textContent=p.label;
 button.append(image,label);button.addEventListener('click',onClick);return button;
}
function loadThumb(img,signal){
 assignImage(img,img.dataset.key,signal).catch(()=>{if(!signal.aborted)img.title='Thumbnail unavailable. Open this photo to view it.';});
}
function nearPhotos(){
 stripLoad?.abort();stripLoad=new AbortController();clearContainer($('strip'));
 const count=Math.min(9,state.list.length),start=bounded(state.index-Math.floor(count/2),0,state.list.length-count);
 for(let i=start;i<start+count;i++){
  const p=state.list[i],b=makeThumb(p,()=>select(i));$('strip').append(b);loadThumb(b.querySelector('img'),stripLoad.signal);
 }
 const strip=$('strip'),active=strip.querySelector('[aria-current=true]');
 if(active)strip.scrollLeft=active.offsetLeft-strip.offsetLeft-(strip.clientWidth-active.offsetWidth)/2;
}
function drawGeometry(){
 const p=item();if(!p||!state.edition||$('workspace').hidden)return;
 const wells=[$('original-well'),$('edited-well')],frames=[p.original,state.edition];
 const w=wells[0].clientWidth;if(!w)return;
 const vh=window.visualViewport?.height||window.innerHeight;
 const desired=Math.max(...frames.map(f=>w*f.height/f.width));
 const maxH=state.expanded?Math.max(110,vh-155):Math.max(w<270?115:180,vh*(w<270?.52:.64));
 const h=Math.round(Math.min(desired,maxH));
 $('stage').style.setProperty('--well-height',Math.max(95,h)+'px');
 wells.forEach((well,i)=>{
  const f=frames[i],img=well.querySelector('img'),bw=well.clientWidth,bh=well.clientHeight;
  const fit=Math.min(bw/f.width,bh/f.height),iw=f.width*fit*state.zoom,ih=f.height*fit*state.zoom;
  img.style.width=iw+'px';img.style.height=ih+'px';
  img.style.left=(iw<=bw?(bw-iw)/2:bounded(bw/2-state.center[0]*iw,bw-iw,0))+'px';
  img.style.top=(ih<=bh?(bh-ih)/2:bounded(bh/2-state.center[1]*ih,bh-ih,0))+'px';
 });
}
function zoomTo(value){
 state.zoom=bounded(value,1,4);
 if(state.zoom===1)state.center=[.5,.5];
 $('stage').classList.toggle('zooming',state.zoom>1);
 $('zoom-reset').textContent=state.zoom===1?'Fit':state.zoom+'×';
 $('minus').disabled=state.zoom===1;$('plus').disabled=state.zoom===4;
 $('zoom-instruction').textContent=state.zoom===1?'Linked zoom':'Drag either image to pan';drawGeometry();
}
function stepZoom(change){
 const current=zoomSteps.indexOf(state.zoom);zoomTo(zoomSteps[bounded(current+change,0,zoomSteps.length-1)]);
}
function expand(on){
 state.expanded=on;$('stage').classList.toggle('expanded',on);document.body.classList.toggle('no-scroll',on);
 $('expand').setAttribute('aria-label',on?'Close expanded comparison':'Expand comparison');
 $('expand').title=on?'Close expanded comparison':'Expand comparison';$('expand-icon').setAttribute('href',on?'#i-close':'#i-expand');drawGeometry();
}
function dimensions(f){return f.width.toLocaleString()+' × '+f.height.toLocaleString()+' px';}
async function pair(){
 const p=item();if(!p)return;
 stageLoad?.abort();stageLoad=new AbortController();
 const signal=stageLoad.signal;const chosen=state.edition;
 $('image-error').hidden=true;$('original-dim').textContent='Camera file · '+dimensions(p.original);$('edited-dim').textContent='Edited file · '+dimensions(chosen);
 const panes=[[$('original'),p.original,'Original camera frame for '],[$('edited'),chosen,chosen.label+' for ']];
 await Promise.all(panes.map(async([img,version,description])=>{
  clearImage(img);img.alt=description+p.label;img.parentNode.classList.add('busy');
  try{await assignImage(img,version.preview,signal);}
  catch{if(!signal.aborted)$('image-error').hidden=false;}
  finally{if(!signal.aborted)img.parentNode.classList.remove('busy');}
 }));
}
function syncAddress(mode){
 const url=new URL(location.href);
 url.searchParams.set('photo',item().id);
 if(state.edition.kind===defaultEdit(item()).kind)url.searchParams.delete('edition');
 else url.searchParams.set('edition',state.edition.kind);
 url.searchParams.delete('_comparison');
 if(url.href!==location.href)history[mode==='push'?'pushState':'replaceState'](history.state,'',url);
}
function openAddress(){
 const query=new URL(location.href).searchParams;
 const id=query.get('photo');
 if(id&&!state.list.some(p=>p.id===id)&&state.all.some(p=>p.id===id)){
  $('scope').value='all';state.list=state.all;
 }
 const i=state.list.findIndex(p=>p.id===id);
 select(i<0?0:i,'replace',query.get('edition'));
}
function select(i,mode='push',kind=null){
 if(!state.list.length)return;
 state.index=bounded(i,0,state.list.length-1);const p=item();state.edition=p.editions.find(e=>e.kind===kind)||defaultEdit(p);syncAddress(mode);
 $('photo-title').textContent=p.label;$('position').textContent=(state.index+1)+' / '+state.list.length;
 $('previous').disabled=state.index===0;$('next').disabled=state.index===state.list.length-1;
 $('editions').replaceChildren(...p.editions.map(ed=>new Option(ed.label,ed.kind)));$('editions').value=state.edition.kind;
 $('editions-label').hidden=p.editions.length<2;$('single-edition').hidden=p.editions.length>1;
 $('single-edition').textContent=state.edition.label;$('announcement').textContent=p.label+', '+(state.index+1)+' of '+state.list.length;
 zoomTo(1);nearPhotos();void pair();
}
function filterScope(){
 const id=item()?.id;
 state.list=$('scope').value==='today'?state.all.filter(isToday):state.all;
 if(!state.list.length){$('scope').value='all';state.list=state.all;}
 select(Math.max(0,state.list.findIndex(p=>p.id===id)));
}
function populateGrid(){
 const end=Math.min(gridEnd+48,gridResults.length);
 for(const p of gridResults.slice(gridEnd,end)){
  const button=makeThumb(p,()=>{$('browser').close();select(state.list.findIndex(x=>x.id===p.id));});
  $('browser-grid').append(button);const img=button.querySelector('img');if(observer)observer.observe(img);else loadThumb(img,gridLoad.signal);
 }
 gridEnd=end;$('more').hidden=gridEnd>=gridResults.length;
}
function searchGrid(){
 gridLoad?.abort();gridLoad=new AbortController();observer?.disconnect();clearContainer($('browser-grid'));
 const signal=gridLoad.signal;
 observer=window.IntersectionObserver?new IntersectionObserver(entries=>{
  for(const e of entries){if(e.isIntersecting){observer?.unobserve(e.target);loadThumb(e.target,signal);}}
 },{root:$('browser-scroll'),rootMargin:'150px'}):null;
 const norm=v=>v.toLowerCase().replace(/[\s_.-]+/g,'');
 const q=norm($('search').value);
 gridResults=state.list.filter(p=>norm(p.id+' '+p.label).includes(q));gridEnd=0;$('browser-scroll').scrollTop=0;
 $('browse-count').textContent=gridResults.length+' '+plural(gridResults.length);
 $('empty').hidden=gridResults.length>0;populateGrid();
}
function openBrowse(){
 if($('workspace').hidden||$('browser').open)return;
 $('browser').showModal();$('search').value='';searchGrid();$('search').focus();
}
async function unlock(value){
 const epoch=++state.epoch;$('unlock').disabled=true;$('gate-status').textContent='Opening your comparisons…';
 try{
  const catalog=await unlockComparison(value);
  if(epoch!==state.epoch)return;
  if(!Array.isArray(catalog.photos)||!catalog.photos.length)throw Error('Empty catalog');
  state.all=catalog.photos;state.today=new Set(catalog.today?.ids||[]);
  const todayCount=state.all.filter(isToday).length,todayOption=$('scope').options[1];
  todayOption.hidden=!todayCount;todayOption.disabled=!todayCount;todayOption.textContent='Annotated today ('+todayCount+')';
  $('invite').value='';$('gate-status').textContent='';$('gate').hidden=true;$('workspace').hidden=false;$('site-tools').hidden=false;
  $('scope').value='all';state.list=state.all;openAddress();restoreReadingPosition();void checkForRelease();
 }catch{
  if(epoch===state.epoch)$('gate-status').textContent='Couldn’t open the photos. Check your private invitation and connection, then try again.';
 }finally{if(epoch===state.epoch)$('unlock').disabled=false;}
}
function lock(){
 state.epoch++;stageLoad?.abort();stripLoad?.abort();gridLoad?.abort();observer?.disconnect();
 if($('browser').open)$('browser').close();expand(false);
 clearImage($('original'));clearImage($('edited'));clearContainer($('strip'));clearContainer($('browser-grid'));
 lockComparison();state.all=[];state.list=[];state.edition=null;state.today.clear();gridResults=[];drag=null;
 $('photo-title').textContent='';$('announcement').textContent='';$('editions').replaceChildren();$('position').textContent='';
 $('workspace').hidden=true;$('site-tools').hidden=true;$('gate').hidden=false;$('invite').value='';
 $('gate-status').textContent='';$('unlock').disabled=false;$('invite').focus();
}
$('gate-form').addEventListener('submit',e=>{e.preventDefault();void unlock($('invite').value.trim());});
$('browse').onclick=openBrowse;$('close-browser').onclick=()=>$('browser').close();$('search').oninput=searchGrid;$('more').onclick=populateGrid;
$('search').addEventListener('keydown',e=>{if(e.key==='Enter'&&gridResults.length===1){e.preventDefault();$('browser-grid').querySelector('button')?.click();}});
$('browser').addEventListener('close',()=>{gridLoad?.abort();observer?.disconnect();clearContainer($('browser-grid'));gridResults=[];});
$('lock').onclick=lock;$('scope').onchange=filterScope;$('previous').onclick=()=>select(state.index-1);$('next').onclick=()=>select(state.index+1);
$('editions').onchange=()=>{state.edition=item().editions.find(e=>e.kind===$('editions').value);syncAddress('push');zoomTo(1);void pair();};
$('plus').onclick=()=>stepZoom(1);$('minus').onclick=()=>stepZoom(-1);$('zoom-reset').onclick=()=>zoomTo(1);
$('expand').onclick=()=>expand(!state.expanded);$('retry').onclick=()=>void pair();
for(const well of [$('original-well'),$('edited-well')]){
 well.addEventListener('dblclick',e=>{
  if(state.zoom>1){zoomTo(1);return;}
  const image=well.querySelector('img').getBoundingClientRect();if(!image.width)return;
  state.center=[bounded((e.clientX-image.left)/image.width,0,1),bounded((e.clientY-image.top)/image.height,0,1)];zoomTo(2);
 });
 well.addEventListener('pointerdown',e=>{
  if(state.zoom===1||e.button!==0||drag)return;
  const img=well.querySelector('img').getBoundingClientRect();
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,c:[...state.center],w:img.width,h:img.height};
  well.setPointerCapture(e.pointerId);e.preventDefault();
 });
 well.addEventListener('pointermove',e=>{
  if(!drag||drag.id!==e.pointerId)return;
  state.center=[bounded(drag.c[0]-(e.clientX-drag.x)/drag.w,0,1),bounded(drag.c[1]-(e.clientY-drag.y)/drag.h,0,1)];drawGeometry();
 });
 for(const event of ['pointerup','pointercancel','lostpointercapture'])well.addEventListener(event,e=>{if(drag?.id===e.pointerId)drag=null;});
}
document.addEventListener('keydown',e=>{
 if($('workspace').hidden||$('browser').open||e.ctrlKey||e.altKey||e.metaKey)return;
 if(e.key==='Escape'&&state.expanded){expand(false);$('expand').focus();return;}
 if(e.target.closest('select,input,textarea'))return;
 if(e.key==='ArrowLeft'&&state.index>0){e.preventDefault();select(state.index-1);}
 if(e.key==='ArrowRight'&&state.index<state.list.length-1){e.preventDefault();select(state.index+1);}
 if(e.key==='/'){e.preventDefault();openBrowse();}
 if(e.key==='+'||e.key==='='){e.preventDefault();stepZoom(1);}
 if(e.key==='-'){e.preventDefault();stepZoom(-1);}
});
new ResizeObserver(drawGeometry).observe($('pair'));window.addEventListener('resize',drawGeometry);
const readingKey='tati-jay.comparison-reading-position';
const scriptUrl=new URL(import.meta.url);
const releaseNumber=Number(document.querySelector('meta[name="comparison-release"]')?.content);
let releaseRequest=null;
function restoreReadingPosition(){
 try{
  const saved=JSON.parse(sessionStorage.getItem(readingKey)||'null');sessionStorage.removeItem(readingKey);
  if(saved?.release!==scriptUrl.pathname||saved.id!==item()?.id||saved.edition!==state.edition.kind)return;
  if(saved.scope==='today'&&isToday(item())){
   const id=item().id;$('scope').value='today';state.list=state.all.filter(isToday);
   select(state.list.findIndex(p=>p.id===id),'replace',saved.edition);
  }
  if(zoomSteps.includes(saved.zoom)&&Array.isArray(saved.center)&&saved.center.length===2&&saved.center.every(n=>Number.isFinite(n)&&n>=0&&n<=1)){
   state.center=saved.center;zoomTo(saved.zoom);if(saved.expanded)expand(true);
  }
 }catch{}
}
async function checkForRelease(){
 if(releaseRequest||document.hidden||$('workspace').hidden)return;
 const controller=new AbortController();releaseRequest=controller;
 const timeout=setTimeout(()=>controller.abort(),10000);
 try {
  const url=new URL('index.html',scriptUrl);
  const response=await fetch(url,{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal});
  if(!response.ok)return;
  const html=new DOMParser().parseFromString(await response.text(),'text/html');
  const src=html.querySelector('script[type="module"][src]')?.getAttribute('src');
  const revision=Number(html.querySelector('meta[name="comparison-release"]')?.content);
  if(!src||!Number.isSafeInteger(revision)||revision<=releaseNumber||$('workspace').hidden)return;
  const newer=new URL(src,url);
  if(newer.origin!==scriptUrl.origin||newer.pathname===scriptUrl.pathname||!newer.pathname.startsWith(new URL('.',scriptUrl).pathname))return;
  try{sessionStorage.setItem(readingKey,JSON.stringify({release:newer.pathname,id:item().id,edition:state.edition.kind,scope:$('scope').value,zoom:state.zoom,center:state.center,expanded:state.expanded}));}catch{}
  const address=new URL(location.href);address.searchParams.set('_comparison',newer.pathname.split('/').pop());location.replace(address);
 }catch{}finally{clearTimeout(timeout);releaseRequest=null;}
}
window.addEventListener('popstate',()=>{if(!$('workspace').hidden)openAddress();});
window.addEventListener('focus',checkForRelease);
window.addEventListener('pageshow',e=>{if(e.persisted)void checkForRelease();});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)void checkForRelease();});
setInterval(checkForRelease,60000);
const invitation=getComparisonInvite();if(invitation)void unlock(invitation);

