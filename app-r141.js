import {unlockGallery,loadPhotoURL,loadOriginal,loadEdition,submitPrints,getInviteFromURL,forgetInvite} from './api-r141.js?v=141';
import {downloadZip,splitZipVolumes,canStreamZip} from './zip-r142.js?v=142';

const $ = id => document.getElementById(id);
const tags = ['favorite','book','frame'];
const words = {favorite:'Favorite',book:'Wedding book',frame:'Picture frame'};
const names = {favorite:'favorites',book:'wedding book',frame:'picture frame'};
const icons = {favorite:'heart',book:'book',frame:'frame'};
const selected = Object.fromEntries(tags.map(tag=>[tag,new Set()]));
const pageSize = 36;
let catalog=null, photoMap=new Map(), activePage='gallery', tab='favorite', visible=0, matches=[];
let libraryKey='', lastReceipt=null, heroURL=null, generation=0, viewerList=[], viewerIndex=0;
let viewerEpoch=0, previewURL=null, originalURL=null, originalPromise=null, originalAbort=null;
let viewerEdition='native';
let zoomed=false, viewingOriginal=false, zipAbort=null, zipResults=[], sendingPrint=false;
let thumbActive=0, toastTimer=null;
const thumbState = new Map(), thumbQueue=new Map();
const local = {
  get(k){try{return localStorage.getItem(k);}catch{return null;}},
  set(k,v){try{if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v);return true;}
    catch{$('storage-warning').hidden=false;return false;}}
};
const number = value=>new Intl.NumberFormat().format(value);
const bytes = value=>value<1048576?Math.max(1,Math.round(value/1024))+' KB':(value/1048576).toFixed(value<10485760?1:0)+' MB';
const icon = name=>{const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');const use=document.createElementNS(svg.namespaceURI,'use');use.setAttribute('href','#i-'+name);svg.append(use);return svg;};
const elt=(tag,className,text)=>{const e=document.createElement(tag);if(className)e.className=className;if(text!==undefined)e.textContent=text;return e;};
function status(id,text,state=''){const e=$(id);e.textContent=text;e.dataset.state=state;}
function toast(text){clearTimeout(toastTimer);$('toast').textContent=text;toastTimer=setTimeout(()=>$('toast').textContent='',3100);}
function revoke(url){if(url&&url.startsWith('blob:'))URL.revokeObjectURL(url);}
function focusCollection(){const section=$('collection');section.focus({preventScroll:true});section.scrollIntoView({behavior:'auto',block:'start'});}
function safeMessage(err,fallback){return /quota|rate limit|too many requests/i.test(String(err?.message))?'There have been several requests. Please try again in a moment.':fallback;}
function parseInvite(value){return value.trim();}
function initializeSelection(){
  const first=catalog.photos[0]?.id||'',last=catalog.photos.at(-1)?.id||'';
  libraryKey=catalog.selectionKey || 'tati-jay.v1.'+first+'.'+last+'.'+catalog.photos.length+'.';
  for(const s of Object.values(selected))s.clear();
  try{
    for(let i=0;i<localStorage.length;i++){
      const k=localStorage.key(i);if(!k?.startsWith(libraryKey+'pick.'))continue;
      const [tag,id]=k.slice((libraryKey+'pick.').length).split('.');
      if(selected[tag]&&photoMap.has(id)&&localStorage.getItem(k)==='1')selected[tag].add(id);
    }
    const raw=local.get(libraryKey+'request');lastReceipt=raw?JSON.parse(raw):null;
  }catch{lastReceipt=null;$('storage-warning').hidden=false;}
}
function syncCounts(){
  const union=new Set(tags.flatMap(t=>[...selected[t]]));$('nav-count').textContent=number(union.size);
  document.querySelectorAll('[data-tab]').forEach(b=>{b.querySelector('span').textContent=number(selected[b.dataset.tab].size);b.setAttribute('aria-pressed',String(tab===b.dataset.tab));});
  $('zip-open').disabled=selected.favorite.size===0;$('prints-open').disabled=selected.book.size+selected.frame.size===0;
}
function markButton(button,tag,id,withName=true){
  const on=selected[tag].has(id);button.setAttribute('aria-pressed',String(on));
  const label=words[tag]+(withName?' · '+pickedName(id):'');button.setAttribute('aria-label',label);button.title=label;
}
function reflect(id){
  const card=document.getElementById('card-'+id);
  if(card)card.querySelectorAll('[data-tag]').forEach(b=>markButton(b,b.dataset.tag,id));
  const open=viewerList[viewerIndex];
  if($('viewer').open&&open?.id===id)document.querySelectorAll('[data-viewtag]').forEach(b=>markButton(b,b.dataset.viewtag,id,false));
  syncCounts();
  if(activePage==='selections'&&!$('viewer').open)reconcileSelections();
}
function toggle(tag,id){
  if(!photoMap.has(id)||!selected[tag])return;
  const on=!selected[tag].has(id);
  if(on)selected[tag].add(id);else selected[tag].delete(id);
  local.set(libraryKey+'pick.'+tag+'.'+id,on?'1':null);
  reflect(id);
}
window.addEventListener('storage',event=>{
  if(!catalog)return;
  if(event.key===null){initializeSelection();syncCounts();renderCollection();if($('viewer').open)reflect(viewerList[viewerIndex].id);return;}
  if(event.key===libraryKey+'request'){try{lastReceipt=event.newValue?JSON.parse(event.newValue):null;}catch{lastReceipt=null;}return;}
  if(!event.key.startsWith(libraryKey+'pick.'))return;
  const [tag,id]=event.key.slice((libraryKey+'pick.').length).split('.');
  if(!selected[tag]||!photoMap.has(id))return;
  if(event.newValue==='1')selected[tag].add(id);else selected[tag].delete(id);
  reflect(id);if($('prints-dialog').open&&!sendingPrint){renderPrintDetails();updatePrintStatus();}
});
function showPage(page,scroll=true){
  if(!catalog)return;
  activePage=page;$('hero').hidden=page!=='gallery';$('selection-tools').hidden=page!=='selections';
  $('selection-note').hidden=page!=='selections';$('section-title').textContent=page==='gallery'?'The photographs':'My selections';
  $('search').value='';for(const id of ['nav-gallery','nav-selections'])$(id).removeAttribute('aria-current');
  $(page==='gallery'?'nav-gallery':'nav-selections').setAttribute('aria-current','page');
  if(page==='selections'&&selected[tab].size===0){tab=tags.find(t=>selected[t].size)||'favorite';}
  syncCounts();renderCollection();if(scroll)focusCollection();
}
function galleryItems(p){
  const alt=p.editions?.alternate;
  if(!alt?.name.endsWith('_with-headband.png'))return [p];
  const {alternate,...others}=p.editions;
  return [{...p,editions:others,pair:p.id,caption:'Without headband'},
          {...alt,id:p.id+'_alt',pair:p.id,source:p,caption:alt.label,editions:{}}];
}
const displayName=p=>p.caption?p.pair+' · '+p.caption:p.id;
const pickedName=id=>photoMap.has(id)?displayName(photoMap.get(id)):id;
function printRequest(data){
  const notes=[];
  const translate=tag=>{
    const base=new Set();
    for(const id of data[tag]){
      const p=photoMap.get(id);
      base.add(p.pair||id);
      if(p.caption)notes.push(words[tag]+' · '+displayName(p)+' ('+p.name+')');
    }
    return [...base];
  };
  const book=translate('book'),frame=translate('frame');
  return {...data,book,frame,note:[...notes,data.note].filter(Boolean).join('\n')};
}
async function unlock(key){
  if(!key){status('gate-message','Enter the gallery password.','error');return;}
  const epoch=++generation;$('unlock').disabled=true;status('gate-message','Opening your gallery…');
  try{
    const album=await unlockGallery(key);if(epoch!==generation)return;
    if(!album||!Array.isArray(album.photos)||!album.photos.length)throw new Error('Unavailable gallery');
    catalog={...album,photos:album.photos.flatMap(galleryItems)};photoMap=new Map(catalog.photos.map(p=>[p.id,p]));
    $('invite-key').value='';initializeSelection();$('gate').hidden=true;$('album').hidden=false;$('main-nav').hidden=false;$('lock').hidden=false;
    status('gate-message','');showPage('gallery',false);resumeGalleryView();
    if (new URL(location.href).searchParams.has('photo')) openLinkedPhoto();
    void checkGalleryRevision();
    if(catalog.hero||catalog.photos[0].preview){
      try{const u=await loadPhotoURL(catalog.hero||catalog.photos[0].preview);if(epoch!==generation){revoke(u);return;}heroURL=u;$('hero-photo').src=u;}
      catch{/* Gallery navigation remains available when the cover fails. */}
    }
  }catch{if(epoch===generation){status('gate-message','The gallery could not be opened. Check your password and connection, then try again.','error');$('invite-key').focus();}}
  finally{if(epoch===generation)$('unlock').disabled=false;}
}
$('unlock-form').addEventListener('submit',e=>{e.preventDefault();const key=parseInvite($('invite-key').value);$('invite-key').value='';unlock(key);});
$('lock').addEventListener('click',async()=>{
  ++generation;clearGrid();clearViewer();clearZip();revoke(heroURL);heroURL=null;$('hero-photo').removeAttribute('src');
  await Promise.resolve(forgetInvite()).catch(()=>{});history.replaceState(null,'',location.pathname+location.search);
  catalog=null;photoMap.clear();viewerList=[];lastReceipt=null;for(const set of Object.values(selected))set.clear();
  $('gate').hidden=false;$('album').hidden=true;$('main-nav').hidden=true;$('lock').hidden=true;$('unlock').disabled=false;
  $('invite-key').value='';status('gate-message','Gallery locked.');window.scrollTo(0,0);$('invite-key').focus();
});
$('nav-gallery').addEventListener('click',()=>showPage('gallery'));
$('nav-selections').addEventListener('click',()=>showPage('selections'));
$('browse').addEventListener('click',focusCollection);
for(const id of ['home','footer-home'])$(id).addEventListener('click',e=>{e.preventDefault();if(catalog)showPage('gallery',false);window.scrollTo({top:0,behavior:'auto'});});
document.querySelector('.skip').addEventListener('click',e=>{e.preventDefault();if(catalog)focusCollection();else $('invite-key').focus();});
document.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>{tab=b.dataset.tab;$('search').value='';syncCounts();renderCollection();}));
$('search').addEventListener('input',()=>renderCollection());

function discardThumb(img){
  const state=thumbState.get(img);if(!state)return;
  clearTimeout(state.timer);thumbQueue.delete(img);observer?.unobserve(img);revoke(state.url);thumbState.delete(img);
}
function clearGrid(){for(const img of Array.from(thumbState.keys()))discardThumb(img);$('grid').replaceChildren();}
function pumpThumbs(){
  while(thumbActive<5&&thumbQueue.size){
    const [img,entry]=thumbQueue.entries().next().value;thumbQueue.delete(img);
    if(!entry.wanted||entry.loading||entry.url||!img.isConnected)continue;
    entry.loading=true;thumbActive++;
    loadPhotoURL(entry.photo.thumb).then(url=>{
      if(thumbState.get(img)!==entry||!img.isConnected||!entry.wanted){revoke(url);return;}
      entry.url=url;img.src=url;img.parentElement.querySelector('.card-image-error')?.remove();
    }).catch(()=>{
      if(thumbState.get(img)===entry&&img.isConnected&&!img.parentElement.querySelector('.card-image-error')){
        img.parentElement.append(elt('span','card-image-error','Open photograph'));
      }
    }).finally(()=>{entry.loading=false;thumbActive--;pumpThumbs();});
  }
}
function watchThumb(img,photo){
  const entry={photo,wanted:!observer,loading:false,url:null,timer:0};thumbState.set(img,entry);
  if(observer)observer.observe(img);else{thumbQueue.set(img,entry);pumpThumbs();}
}
const observer='IntersectionObserver' in window?new IntersectionObserver(entries=>{
  for(const x of entries){
    const img=x.target,s=thumbState.get(img);if(!s)continue;
    s.wanted=x.isIntersecting;clearTimeout(s.timer);
    if(s.wanted){thumbQueue.set(img,s);}
    else{thumbQueue.delete(img);s.timer=setTimeout(()=>{if(!s.wanted&&s.url){img.removeAttribute('src');revoke(s.url);s.url=null;}},8000);}
  }
  pumpThumbs();
},{rootMargin:'450px 0px'}):null;
function tagButton(photo,tag,cls){
  const b=elt('button',cls);b.type='button';b.dataset.tag=tag;b.append(icon(icons[tag]));markButton(b,tag,photo.id);
  b.addEventListener('click',()=>toggle(tag,photo.id));return b;
}
function card(p){
  const item=elt('article','card');item.id='card-'+p.id;
  const vis=elt('div','card-visual'),open=elt('button','photo-open');open.type='button';open.setAttribute('aria-label','Open '+displayName(p));
  const img=elt('img');img.alt='';img.decoding='async';
  if(p.height>p.width)img.style.objectPosition='50% 35%';
  if(p.id==='IMG_4410' && p.height>p.width)img.style.objectFit='contain';
  open.append(img);open.addEventListener('click',()=>openViewer(p));
  vis.append(open,tagButton(p,'favorite','heart-button'));
  const meta=elt('div','card-meta');meta.append(elt('span','card-name',p.pair||p.id),tagButton(p,'book','quick-tag'),tagButton(p,'frame','quick-tag'));
  item.append(vis,meta);
  if(p.caption){
    const line=elt('div','edition-caption',p.caption);
    line.style.cssText='font-size:13px;line-height:1.4;font-weight:600;color:var(--wine);margin-top:1px';
    item.append(line);
  }
  return [item,img,p];
}
function reconcileSelections(){
  const query=$('search').value.trim().toLowerCase();
  const eligible=catalog.photos.filter(p=>selected[tab].has(p.id)&&(!query||(p.name+' '+p.id+' '+displayName(p)).toLowerCase().includes(query)));
  if(eligible.length!==matches.length||eligible.some((p,i)=>p.id!==matches[i].id))renderCollection(true);
}
function renderCollection(preserve=false){
  const wanted=preserve?Math.max(visible,pageSize):pageSize;
  if(!catalog)return;
  const query=$('search').value.trim().toLowerCase();
  matches=catalog.photos.filter(p=>(activePage==='gallery'||selected[tab].has(p.id))&&(!query||(p.name+' '+p.id+' '+displayName(p)).toLowerCase().includes(query)));
  $('count-line').textContent=number(activePage==='gallery'?catalog.photos.length:selected[tab].size)+' photograph'+((activePage==='gallery'?catalog.photos.length:selected[tab].size)===1?'':'s');
  clearGrid();visible=0;$('empty').hidden=matches.length>0;
  if(!matches.length){
    $('empty-title').textContent=query?'No matching photographs':tab==='favorite'?'No favorites yet':'No '+names[tab]+' selections yet';
    $('empty-description').textContent=query?'Try another photo number.':tab==='favorite'?'Tap a heart on a photograph to save it here.':'Open a photograph and select “'+words[tab]+'” to add it to your print list.';
    $('empty-action').textContent=query?'Clear search':'Browse photographs';
  }
  $('results-summary').textContent=number(matches.length)+' matching photographs';
  appendPage(wanted);
}
function appendPage(amount=pageSize){
  const next=Math.min(matches.length,visible+amount),frag=document.createDocumentFragment(),batch=[];
  for(const p of matches.slice(visible,next)){const c=card(p);frag.append(c[0]);batch.push(c);}
  $('grid').append(frag);for(const [,img,photo] of batch)watchThumb(img,photo);
  visible=next;$('more').hidden=visible>=matches.length;
  $('page-count').textContent=matches.length?'Showing '+number(visible)+' of '+number(matches.length):'';
}
$('more').addEventListener('click',()=>appendPage());
$('empty-action').addEventListener('click',()=>{if($('search').value){$('search').value='';renderCollection();$('search').focus();}else showPage('gallery');});

const editionLabels = {print:'Print-ready JPEG', alternate:'Alternate photo', native:'Gallery photo'};

function preferredEdition(photo) {
  return 'native';
}

function editionFile(photo, kind) {
  return kind === 'native' ? photo : photo.editions[kind];
}

function fetchEdition(photo, kind, signal) {
  if(photo.source)return loadEdition(photo.source,'alternate',signal);
  return kind === 'native' ? loadOriginal(photo, signal) : loadEdition(photo, kind, signal);
}

function showEditionChoices(photo, kind) {
  const control = $('viewer-edition');
  const kinds = Object.keys(editionLabels).filter(k => k === 'native' || photo.editions?.[k]);
  control.replaceChildren(...kinds.map(k => new Option(editionFile(photo,k).label || editionLabels[k], k)));
  control.value = kind;
  $('edition-label').hidden = kinds.length <= 1;
}

function clearViewer(){
  ++viewerEpoch;originalAbort?.abort();originalAbort=null;originalPromise=null;
  $('viewer-img').removeAttribute('src');revoke(previewURL);revoke(originalURL);previewURL=originalURL=null;
  $('save-ready')?.remove();$('image-scroll').classList.remove('pixel-view');zoomed=false;viewingOriginal=false;
}
function showImage(src,full=false){
  $('viewer-img').src=src;viewingOriginal=full;
  $('inspect').querySelector('span').textContent=full?'View at 100%':'Full resolution';
}
async function setViewer(index, requestedEdition){
  if(index<0||index>=viewerList.length)return;
  clearViewer();const turn=viewerEpoch;viewerIndex=index;const p=viewerList[index];setPhotoLocation(p.id);
  viewerEdition = requestedEdition || preferredEdition(p);
  showEditionChoices(p, viewerEdition);
  const preview = viewerEdition === 'native' ? (p.nativePreview || p.preview)
    : editionFile(p, viewerEdition).preview || p.preview;
  $('viewer-name').textContent=displayName(p);$('viewer-position').textContent=number(index+1)+' of '+number(viewerList.length);
  $('viewer-img').alt=displayName(p)+' wedding photograph';
  $('prev').disabled=index===0;$('next').disabled=index===viewerList.length-1;
  $('inspect').disabled=false;$('inspect').querySelector('span').textContent='Full resolution';
  $('download-one').disabled=false;$('download-one').hidden=false;
  for(const b of document.querySelectorAll('[data-viewtag]'))markButton(b,b.dataset.viewtag,p.id,false);
  status('viewer-status','Loading photograph…');
  try{
    const u=await loadPhotoURL(preview);if(turn!==viewerEpoch||!$('viewer').open){revoke(u);return;}previewURL=u;
    if(!viewingOriginal){showImage(u);status('viewer-status','');}
  }catch{if(turn===viewerEpoch&&!viewingOriginal)status('viewer-status','The preview could not load. Try Full resolution.');}
}
function setPhotoLocation(id) {
  const url = new URL(location.href);
  if ((url.searchParams.get('photo') || '') === id) return;
  if (id) url.searchParams.set('photo', id);
  else url.searchParams.delete('photo');
  history.replaceState(history.state, '', url);
}
function openLinkedPhoto() {
  if (!catalog) return;
  const requested = new URL(location.href).searchParams.get('photo');
  if (!requested) {
    if ($('viewer').open) $('viewer').close();
    return;
  }
  const parsed = /^(?:IMG_)?(\d{4})(_alt)?$/i.exec(requested.trim());
  const id = parsed ? 'IMG_' + parsed[1] + (parsed[2] ? '_alt' : '') : requested;
  const photo = photoMap.get(id);
  if (!photo) {
    if ($('viewer').open) $('viewer').close();
    toast('This photograph is unavailable in this gallery.');
    return;
  }
  if ($('viewer').open && viewerList[viewerIndex]?.id === id) return;
  if (!matches.some(item => item.id === id)) showPage('gallery', false);
  viewerList = matches.slice();
  if (!$('viewer').open) { $('viewer').showModal(); $('viewer-close').focus(); }
  setViewer(viewerList.findIndex(item => item.id === id));
}
window.addEventListener('popstate', openLinkedPhoto);

function openViewer(p){
  viewerList=matches.slice();const index=viewerList.findIndex(v=>v.id===p.id);
  if(index<0)return;
  $('viewer').showModal();$('viewer-close').focus();setViewer(index);
}
$('viewer-edition').addEventListener('change', event => setViewer(viewerIndex, event.target.value));
function originalFor(p){
  if(originalURL)return Promise.resolve(originalURL);
  if(originalPromise)return originalPromise;
  const turn=viewerEpoch;originalAbort=new AbortController();
  originalPromise=(async()=>{
    const file=await fetchEdition(p,viewerEdition,originalAbort.signal);
    if(turn!==viewerEpoch)throw new DOMException('Picture changed','AbortError');
    if(!(file instanceof Blob)||!file.size)throw new Error('Empty file');
    originalURL=URL.createObjectURL(file);return originalURL;
  })().catch(err=>{if(turn===viewerEpoch)originalPromise=null;throw err;});
  return originalPromise;
}
$('inspect').addEventListener('click',async()=>{
  const p=viewerList[viewerIndex],turn=viewerEpoch;
  if(viewingOriginal){
    zoomed=!zoomed;$('image-scroll').classList.toggle('pixel-view',zoomed);
    $('inspect').querySelector('span').textContent=zoomed?'Fit photograph':'View at 100%';
    if(zoomed){const sc=$('image-scroll');sc.scrollLeft=(sc.scrollWidth-sc.clientWidth)/2;sc.scrollTop=(sc.scrollHeight-sc.clientHeight)/2;}
    return;
  }
  const file=editionFile(p,viewerEdition);
  $('inspect').disabled=true;status('viewer-status','Loading full resolution · '+bytes(file.size));
  try{
    const url=await originalFor(p);if(turn!==viewerEpoch)return;showImage(url,true);
    status('viewer-status',number(file.width)+' × '+number(file.height)+' pixels');
  }catch(e){if(turn===viewerEpoch&&e.name!=='AbortError')status('viewer-status','The full-size image could not load. Please try again.');}
  finally{if(turn===viewerEpoch)$('inspect').disabled=false;}
});
$('download-one').addEventListener('click',async()=>{
  const turn=viewerEpoch,p=viewerList[viewerIndex];$('download-one').disabled=true;
  const file=editionFile(p,viewerEdition);
  const saveLabel=file.name.endsWith('.png')?'Save PNG':'Save JPEG';
  status('viewer-status','Preparing download · '+bytes(file.size));
  try{
    const u=await originalFor(p);if(turn!==viewerEpoch)return;
    const link=elt('a','primary',saveLabel);link.id='save-ready';link.href=u;link.download=file.name;
    link.prepend(icon('download'));$('download-one').after(link);$('download-one').hidden=true;link.click();
    status('viewer-status','If the download hasn’t opened, tap '+saveLabel+'.');
  }catch(e){if(turn===viewerEpoch&&e.name!=='AbortError')status('viewer-status','Download failed. Please try again.');}
  finally{if(turn===viewerEpoch)$('download-one').disabled=false;}
});
$('prev').addEventListener('click',()=>setViewer(viewerIndex-1));$('next').addEventListener('click',()=>setViewer(viewerIndex+1));
$('viewer-close').addEventListener('click',()=>$('viewer').close());
$('viewer').addEventListener('close',()=>{
  if ($('viewer').open) return;
  const id=viewerList[viewerIndex]?.id;clearViewer();viewerList=[];setPhotoLocation('');
  if(activePage==='selections'&&catalog){reconcileSelections();const button=id&&document.getElementById('card-'+id)?.querySelector('.photo-open');
    if(button)button.focus({preventScroll:true});else $('section-title').parentElement.closest('section')?.focus({preventScroll:true});}
});
$('viewer').addEventListener('keydown',e=>{
  if(zoomed||e.altKey||e.ctrlKey||e.metaKey||e.target.closest('select'))return;
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();setViewer(viewerIndex+(e.key==='ArrowLeft'?-1:1));}
});
let touch=null;
$('image-area').addEventListener('touchstart',e=>{touch=e.touches.length===1&&!zoomed?[e.touches[0].clientX,e.touches[0].clientY]:null;},{passive:true});
$('image-area').addEventListener('touchend',e=>{if(!touch||zoomed||!e.changedTouches.length)return;const t=e.changedTouches[0],dx=t.clientX-touch[0],dy=t.clientY-touch[1];touch=null;if(Math.abs(dx)>65&&Math.abs(dx)>1.6*Math.abs(dy))setViewer(viewerIndex+(dx<0?1:-1));},{passive:true});
document.querySelectorAll('[data-viewtag]').forEach(b=>b.addEventListener('click',()=>{
  const p=viewerList[viewerIndex];if(!p)return;toggle(b.dataset.viewtag,p.id);
}));

function clearZip(){
  zipAbort?.abort();zipAbort=null;
  for(const item of zipResults)item.revoke?.();zipResults=[];$('zip-list').replaceChildren();
}
function renderZipOptions(){
  const photos=catalog.photos.filter(p=>selected.favorite.has(p.id));if(!photos.length)return;
  clearZip();status('zip-status','');$('zip-cancel').hidden=true;
  $('zip-edition-label').hidden=!photos.some(p=>p.editions?.print);
  const alternates=photos.filter(p=>p.editions?.alternate);
  $('alternate-label').hidden=alternates.length===0;
  if(alternates.length) $('alternate-caption').textContent='Include alternate versions of '+alternates.map(p=>p.id).join(', ');
  const files=[];
  const append=(photo,kind)=>{
    const file=editionFile(photo,kind);
    files.push({photo,kind,name:file.name,size:file.size});
  };
  for(const photo of photos){
    append(photo,$('zip-edition').value==='native'?'native':photo.editions?.print?'print':'native');
    if($('zip-alternate').checked && photo.editions?.alternate)append(photo,'alternate');
  }
  const volumeList=canStreamZip()?[files]:splitZipVolumes(files),total=files.reduce((s,p)=>s+p.size,0);
  $('zip-description').textContent=number(files.length)+' file'+(files.length===1?'':'s')+' · '+bytes(total)+'. '+
    (volumeList.length>1?'Save each ZIP part separately to keep the downloads manageable on this device.':'The ZIP contains your full-resolution files.');
  volumeList.forEach((part,i)=>{
    const b=elt('button','secondary');b.type='button';const label=volumeList.length===1?'Download ZIP':'Download part '+(i+1)+' of '+volumeList.length;
    b.append(elt('span','',label),elt('span','',bytes(part.reduce((s,p)=>s+p.size,0))));
    b.addEventListener('click',()=>savePart(part,i,volumeList.length,b));$('zip-list').append(b);
  });
}
$('zip-edition').addEventListener('change', renderZipOptions);
$('zip-alternate').addEventListener('change', renderZipOptions);
$('zip-open').addEventListener('click',()=>{
  $('zip-edition').value='native';
  $('zip-alternate').checked=false;
  renderZipOptions();
  $('zip-dialog').showModal();
});
async function savePart(photos,i,count,button){
  if(zipAbort)return;
  const active=new AbortController();zipAbort=active;
  const buttons=Array.from($('zip-list').querySelectorAll('button'));for(const b of buttons)b.disabled=true;
  $('zip-cancel').hidden=false;status('zip-status','Preparing full-resolution photographs…');
  try{
    const file=count===1?'Tati-and-Jay-favorites.zip':'Tati-and-Jay-favorites-'+String(i+1).padStart(2,'0')+'-of-'+String(count).padStart(2,'0')+'.zip';
    const result=await downloadZip(photos,(entry,signal)=>fetchEdition(entry.photo,entry.kind,signal),info=>{
      if(zipAbort===active)status('zip-status','Preparing '+number(info.completed)+' of '+number(info.total)+' · '+bytes(info.loaded)+' / '+bytes(info.totalBytes));
    },active.signal,{filename:file});
    if(zipAbort!==active){result?.revoke?.();return;}
    if(result?.url){
      zipResults.push(result);const a=elt('a','secondary',count===1?'Save ZIP file':'Save ZIP part '+(i+1));a.href=result.url;a.download=file;a.prepend(icon('download'));button.replaceWith(a);
      status('zip-status','ZIP ready. If the download hasn’t opened, tap Save ZIP.','success');
    }else {button.querySelector('span').textContent=count===1?'Download ZIP again':'Download part '+(i+1)+' again';status('zip-status','Download complete.','success');}
  }catch(err){
    if(zipAbort===active)status('zip-status',err.name==='AbortError'?'Download canceled.':safeMessage(err,'This ZIP could not be completed. Please try again.'),'error');
  }finally{
    if(zipAbort===active){zipAbort=null;$('zip-cancel').hidden=true;for(const b of buttons)b.disabled=false;}
  }
}
$('zip-cancel').addEventListener('click',()=>zipAbort?.abort());
$('zip-close').addEventListener('click',()=>$('zip-dialog').close());
$('zip-dialog').addEventListener('close',clearZip);

function printSelection(){
  return {book:catalog.photos.filter(p=>selected.book.has(p.id)).map(p=>p.id),frame:catalog.photos.filter(p=>selected.frame.has(p.id)).map(p=>p.id),note:$('print-note').value.trim()};
}
function renderPrintDetails(){
  const p=printSelection();$('print-details').replaceChildren();
  for(const tag of ['book','frame']){
    const details=elt('details');details.append(elt('summary','',words[tag]+' · '+number(p[tag].length)),elt('p','',p[tag].length?p[tag].map(pickedName).join(', '):'No photographs selected.'));$('print-details').append(details);
  }
  $('print-submit').disabled=p.book.length+p.frame.length===0||sendingPrint;
}
function showPrintReceipt(receipt){
  status('print-status','Print list sent.'+(receipt?' Confirmation '+receipt+'.':''),'success');
  $('print-submit').disabled=true;
}
function updatePrintStatus(){
  if(sendingPrint)return;
  const p=printSelection(),sig=JSON.stringify(p);
  if(lastReceipt?.signature===sig&&lastReceipt.sent)showPrintReceipt(lastReceipt.receipt);
  else{status('print-status','');$('print-submit').disabled=p.book.length+p.frame.length===0;}
}
$('prints-open').addEventListener('click',()=>{
  if(!selected.book.size&&!selected.frame.size)return;
  renderPrintDetails();updatePrintStatus();$('prints-dialog').showModal();
});
$('print-note').addEventListener('input',updatePrintStatus);
$('prints-close').addEventListener('click',()=>$('prints-dialog').close());
$('prints-dialog').addEventListener('cancel',e=>{if(sendingPrint)e.preventDefault();});
$('print-form').addEventListener('submit',async e=>{
  e.preventDefault();if(sendingPrint)return;const data=printSelection();if(!data.book.length&&!data.frame.length)return;
  const sig=JSON.stringify(data);
  if(lastReceipt?.signature===sig&&lastReceipt.sent){showPrintReceipt(lastReceipt.receipt);return;}
  const requestId=lastReceipt?.signature===sig?lastReceipt.id:crypto.randomUUID();
  lastReceipt={signature:sig,id:requestId,sent:false};local.set(libraryKey+'request',JSON.stringify(lastReceipt));
  sendingPrint=true;$('print-submit').disabled=true;$('print-note').disabled=true;$('prints-close').disabled=true;status('print-status','Sending your print list…');
  try{
    const response=await submitPrints(printRequest({...data,requestId}));lastReceipt={signature:sig,id:requestId,sent:true,receipt:String(response?.receipt||'')};
    local.set(libraryKey+'request',JSON.stringify(lastReceipt));showPrintReceipt(lastReceipt.receipt);
  }catch(err){status('print-status',safeMessage(err,'We couldn’t confirm delivery. Your selections are saved. Please try again.'),'error');$('print-submit').disabled=false;}
  finally{sendingPrint=false;$('print-note').disabled=false;$('prints-close').disabled=false;}
});
const invite=getInviteFromURL();
if(invite)unlock(invite);

// Refresh an unlocked gallery when its published client revision changes.
const galleryModule = new URL(import.meta.url);
const galleryRevision = Number(galleryModule.searchParams.get('v'));
const revisitKey = 'tati-jay.revisit.' + galleryModule.pathname;
let lastRevisionCheck = 0, pendingRevision = 0, checkingRevision = false;
function resumeGalleryView() {
  try {
    const url = new URL(location.href);
    if (!url.searchParams.has('gallery-update') || Number(url.searchParams.get('gallery-update')) > galleryRevision) return;
    url.searchParams.delete('gallery-update');
    url.searchParams.delete('gallery-update-at');
    history.replaceState(history.state, '', url);
    const stored = sessionStorage.getItem(revisitKey);
    sessionStorage.removeItem(revisitKey);
    if (!stored) return;
    const view = JSON.parse(stored);
    if (view.revision > galleryRevision) return;
    if (view.note) $('print-note').value = view.note;
    if (url.searchParams.has('photo') && url.searchParams.get('photo') !== view.photo) return;
    if (tags.includes(view.tab)) tab = view.tab;
    showPage(view.page === 'selections' ? 'selections' : 'gallery', false);
    $('search').value = view.search || '';
    renderCollection();
    const photo = (view.edition==='alternate' && photoMap.get(view.photo+'_alt')) || photoMap.get(view.photo);
    if (photo && matches.some(item => item.id === photo.id)) {
      openViewer(photo);
      const choices = $('viewer-edition');
      if (choices && view.edition && Array.from(choices.options).some(option => option.value === view.edition) && choices.value !== view.edition) {
        choices.value = view.edition;
        choices.dispatchEvent(new Event('change'));
      }
    } else if (view.scroll) {
      window.scrollTo(0, view.scroll);
    }
  } catch { /* Saved gallery selections are restored independently. */ }
}
function applyGalleryRevision() {
  if (!catalog || !pendingRevision || document.visibilityState !== 'visible') return;
  if (document.querySelector('dialog[open]:not(#viewer)') || ($('viewer').open && ($('download-one')?.disabled || $('inspect')?.disabled))) return;
  try {
    if (!sessionStorage.getItem('tati-jay.gallery.session.r138')) return;
    const info = {revision:pendingRevision, page:activePage, tab, note:$('print-note').value, search:$('search').value, scroll:window.scrollY,
      photo:$('viewer').open ? viewerList[viewerIndex]?.id : '', edition:$('viewer-edition')?.value || ''};
    sessionStorage.setItem(revisitKey, JSON.stringify(info));
    const url = new URL(location.href);
    url.searchParams.set('gallery-update', String(pendingRevision));
    url.searchParams.set('gallery-update-at', String(Date.now()));
    pendingRevision = 0;
    location.replace(url);
  } catch { /* Guests may disallow tab storage or navigation. */ }
}
async function checkGalleryRevision() {
  if (!catalog || document.visibilityState !== 'visible' || !galleryRevision || checkingRevision) return;
  if (pendingRevision) { applyGalleryRevision(); return; }
  if (Date.now() - lastRevisionCheck < 5000) return;
  lastRevisionCheck = Date.now();
  checkingRevision = true;
  try {
    const url = new URL(location.pathname, location.origin);
    url.searchParams.set('gallery-check', String(Math.floor(Date.now() / 15000)));
    const response = await fetch(url, {cache:'no-store', credentials:'omit', referrerPolicy:'no-referrer'});
    if (!response.ok) return;
    const page = new DOMParser().parseFromString(await response.text(), 'text/html');
    for (const script of page.querySelectorAll('script[type="module"][src]')) {
      const latest = new URL(script.getAttribute('src'), url);
      const revision = Number(latest.searchParams.get('v'));
      if (latest.origin === location.origin && latest.pathname === galleryModule.pathname && Number.isSafeInteger(revision) && revision > galleryRevision) {
        pendingRevision = revision;
        applyGalleryRevision();
        break;
      }
    }
  } catch { /* An offline gallery remains usable. */ }
  finally { checkingRevision = false; }
}
window.addEventListener('focus', checkGalleryRevision);
window.addEventListener('pageshow', checkGalleryRevision);
document.addEventListener('visibilitychange', checkGalleryRevision);
document.addEventListener('close', applyGalleryRevision, true);
window.setInterval(checkGalleryRevision, 30000);

