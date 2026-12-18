// ZIP "store" preserves each JPEG or PNG and streams to a chosen desktop file.
// Mobile browsers can save bounded-size ZIP parts without holding a large album in memory.
const MOBILE_LIMIT = 100 * 1024 * 1024;
const U32_MAX = 0xffffffff;
const textEncoder = new TextEncoder();
const PNG_SIGNATURE = [137, 80, 78, 71, 13, 10, 26, 10];
const JPEG_SIGNATURE = [255, 216, 255];
const CRC_TABLE = Uint32Array.from({ length: 256 }, (_, byte) => {
  let c = byte;
  for (let i = 0; i < 8; i++) c = c & 1 ? (0xedb88320 ^ (c >>> 1)) : c >>> 1;
  return c >>> 0;
});

function validate(photos) {
  if (!Array.isArray(photos) || !photos.length) throw new Error('Choose at least one photograph.');
  const names = new Set();
  for (const photo of photos) {
    if (!/^(?:IMG_\d+(?:_alternate-crop|_with-headband)?\.png|(?:\d{3}_)?IMG_\d+(?:_alternate-crop)?\.jpe?g)$/i.test(photo.name) || names.has(photo.name) ||
        !Number.isSafeInteger(photo.size) || photo.size < 8 || photo.size >= U32_MAX) {
      throw new Error('The selection contains an invalid photograph. Reload the gallery and try again.');
    }
    names.add(photo.name);
  }
}

export function splitZipVolumes(photos, maxBytes = MOBILE_LIMIT) {
  if (!photos.length) return [];
  validate(photos);
  if (!Number.isFinite(maxBytes) || maxBytes < 1) throw new Error('Invalid ZIP part size.');
  const parts = [];
  let batch = [], size = 128;
  for (const p of photos) {
    const cost = p.size + 128 + 2 * p.name.length;
    if (batch.length && size + cost > maxBytes) {
      parts.push(batch); batch = []; size = 128;
    }
    batch.push(p);
    size += cost;
  }
  if (batch.length) parts.push(batch);
  return parts;
}

export function canStreamZip() {
  return typeof window !== 'undefined' && window.isSecureContext &&
    window.top === window.self && typeof window.showSaveFilePicker === 'function';
}

function record(length, fill) {
  const bytes = new Uint8Array(length);
  const v = new DataView(bytes.buffer);
  fill({
    u16: (pos, n) => v.setUint16(pos, n, true),
    u32: (pos, n) => v.setUint32(pos, n, true),
    u64: (pos, n) => {
      v.setUint32(pos, n >>> 0, true);
      v.setUint32(pos + 4, Math.floor(n / 4294967296), true);
    },
    put: (pos, data) => bytes.set(data, pos)
  });
  return bytes;
}

function localHeader(name, date, time) {
  return record(30 + name.length, ({u16, u32, put}) => {
    u32(0, 0x04034b50); u16(4, 20); u16(6, 0x0808); u16(10,time); u16(12,date);
    u16(26, name.length); put(30, name);
  });
}

function descriptor(crc, size) {
  return record(16, ({u32}) => {
    u32(0, 0x08074b50); u32(4,crc); u32(8,size); u32(12,size);
  });
}

function central(entry, date, time) {
  const big = entry.offset >= U32_MAX;
  const extraSize = big ? 12 : 0;
  const n = entry.name.length;
  return record(46 + n + extraSize, ({u16,u32,u64,put}) => {
    u32(0,0x02014b50); u16(4,45); u16(6,big ? 45 : 20); u16(8,0x0808);
    u16(12,time); u16(14,date); u32(16,entry.crc); u32(20,entry.size); u32(24,entry.size);
    u16(28,n); u16(30,extraSize); u32(42,big ? U32_MAX : entry.offset); put(46,entry.name);
    if (big) {u16(46+n,1); u16(48+n,8); u64(50+n,entry.offset);}
  });
}

function endRecords(count, bytes, offset) {
  const big = count >= 65535 || bytes >= U32_MAX || offset >= U32_MAX;
  const records = [];
  if (big) {
    records.push(record(56, ({u16,u32,u64}) => {
      u32(0,0x06064b50); u64(4,44); u16(12,45); u16(14,45);
      u64(24,count); u64(32,count); u64(40,bytes); u64(48,offset);
    }));
    records.push(record(20, ({u32,u64}) => {
      u32(0,0x07064b50); u64(8,offset+bytes); u32(16,1);
    }));
  }
  records.push(record(22, ({u16,u32}) => {
    u32(0,0x06054b50); u16(8,Math.min(count,65535)); u16(10,Math.min(count,65535));
    u32(12,Math.min(bytes,U32_MAX)); u32(16,Math.min(offset,U32_MAX));
  }));
  return records;
}

function checkAbort(signal) {
  if (signal?.aborted) throw signal.reason || new DOMException('Download canceled.', 'AbortError');
}

async function* chunks(data, signal) {
  if (data instanceof Response) {
    if (!data.ok) throw new Error('The original photo could not be downloaded. Please try again.');
    data = data.body;
  }
  if (data instanceof Blob) data = data.stream();
  if (data?.getReader) {
    const reader = data.getReader();
    const cancel = () => { reader.cancel(signal.reason).catch(() => {}); };
    signal?.addEventListener('abort', cancel, {once:true});
    let ended = false;
    try {
      for (;;) {
        checkAbort(signal);
        const {value,done} = await reader.read();
        if (done) {ended=true; break;}
        if (!(value instanceof Uint8Array)) throw new Error('The photo download was incomplete.');
        yield value;
      }
    } finally {
      signal?.removeEventListener('abort',cancel);
      if (!ended) { try {await reader.cancel();} catch {} }
      reader.releaseLock();
    }
  } else if (ArrayBuffer.isView(data)) {
    yield new Uint8Array(data.buffer,data.byteOffset,data.byteLength);
  } else if (data instanceof ArrayBuffer) {
    yield new Uint8Array(data);
  } else {
    throw new Error('The original photo could not be read. Please try again.');
  }
}

function dosTimestamp() {
  const d=new Date(),year=Math.max(1980,Math.min(d.getFullYear(),2107));
  return {date:((year-1980)<<9)|((d.getMonth()+1)<<5)|d.getDate(),
    time:(d.getHours()<<11)|(d.getMinutes()<<5)|(d.getSeconds()>>>1)};
}

export async function downloadZip(photos, loadOriginal, onProgress = () => {}, signal, options = {}) {
  validate(photos);
  checkAbort(signal);
  const filename=(options.filename || 'Tati-and-Jay-favorites.zip').replace(/[/\\:*?"<>|\x00-\x1f]/g,'-');
  const picker=options.preferPicker !== false && canStreamZip();
  const parts=splitZipVolumes(photos,options.maxBytes || MOBILE_LIMIT);
  if (!picker && parts.length>1) {
    const error=new Error('This selection is ready to save in smaller ZIP files.');
    error.code='ZIP_VOLUMES_REQUIRED';error.volumes=parts;throw error;
  }

  let writer = null;
  if (picker) {
    try {
      const handle=await window.showSaveFilePicker({suggestedName:filename,
        types:[{description:'ZIP archive',accept:{'application/zip':['.zip']}}]});
      writer=await handle.createWritable();
    } catch (error) {
      if (error.name==='AbortError') throw error;
      if (parts.length>1) {
        const retry=new Error('Save the selection in smaller ZIP files on this device.');
        retry.code='ZIP_VOLUMES_REQUIRED';retry.volumes=parts;throw retry;
      }
    }
  }
  const buffers=[];
  let length=0,completed=0,loaded=0;
  const totalBytes=photos.reduce((sum,p)=>sum+p.size,0);
  const save=async (bytes)=>{
    checkAbort(signal);
    if (writer) await writer.write(bytes);
    else buffers.push(bytes);
    length+=bytes.length;
  };
  const {date,time}=dosTimestamp();
  const directory=[];
  try {
    for (const photo of photos) {
      checkAbort(signal);
      const name=textEncoder.encode(photo.name),offset=length;
      let crc=U32_MAX, received=0;
      await save(localHeader(name,date,time));
      onProgress?.({completed,total:photos.length,loaded,totalBytes,name:photo.name});
      const original=await loadOriginal(photo,signal);
      const signature=/\.png$/i.test(photo.name)?PNG_SIGNATURE:JPEG_SIGNATURE;
      for await (const bytes of chunks(original,signal)) {
        checkAbort(signal);
        for (let k=0;k<bytes.length;k++) {
          if (received+k < signature.length && bytes[k]!==signature[received+k]) {
            throw new Error(photo.name+' did not download in the expected image format.');
          }
          crc=CRC_TABLE[(crc^bytes[k])&255]^(crc>>>8);
        }
        received+=bytes.length;loaded+=bytes.length;
        if (received>photo.size) throw new Error(photo.name+' has an unexpected size. Reload the gallery and try again.');
        await save(bytes);
        onProgress?.({completed,total:photos.length,loaded,totalBytes,name:photo.name});
      }
      if (received!==photo.size) throw new Error(photo.name+' was interrupted. Please try again.');
      crc=(crc^U32_MAX)>>>0;
      await save(descriptor(crc,received));
      directory.push({name,offset,size:received,crc});completed++;
      onProgress?.({completed,total:photos.length,loaded,totalBytes,name:photo.name});
    }
    const start=length;
    for (const entry of directory) await save(central(entry,date,time));
    for (const item of endRecords(directory.length,length-start,start)) await save(item);
    checkAbort(signal);
    if (writer) {
      await writer.close();writer=null;
      return {filename,count:completed,size:length,mode:'file'};
    }
    const blob=new Blob(buffers,{type:'application/zip'});
    const url=URL.createObjectURL(blob);
    if (options.autoSave!==false) {
      const link=document.createElement('a');link.href=url;link.download=filename;
      link.hidden=true;document.body.append(link);link.click();link.remove();
    }
    // The caller can offer this link as a real second tap if iOS suppresses an
    // automatic download. Revoke it when its download panel is dismissed.
    return {filename,count:completed,size:length,mode:'browser',url,blob,revoke:()=>URL.revokeObjectURL(url)};
  } catch (error) {
    if (writer) {try {await writer.abort();} catch {}}
    throw error;
  }
}

