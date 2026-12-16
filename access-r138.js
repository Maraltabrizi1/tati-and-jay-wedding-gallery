export async function openKeys(value){
  const subtle=crypto.subtle;
  let bits;
  if(typeof value==='string'){
    const source=await subtle.importKey('raw',new TextEncoder().encode(value),'PBKDF2',false,['deriveBits']);
    bits=new Uint8Array(await subtle.deriveBits({name:'PBKDF2',salt:new Uint8Array([129,88,204,163,121,24,16,208,91,77,69,241,129,218,171,52]),iterations:1000000,hash:'SHA-256'},source,256));
  }else{
    bits=Uint8Array.from(atob(value.session),ch=>ch.charCodeAt(0));
  }
  const wrap=await subtle.importKey('raw',bits,'AES-GCM',false,['decrypt']);
  const material=new Uint8Array(await subtle.decrypt({name:'AES-GCM',iv:new Uint8Array([165,184,214,250,138,21,97,191,74,254,4,196])},wrap,new Uint8Array([9,1,94,31,85,39,167,173,16,108,171,237,147,217,86,203,126,221,70,180,45,236,196,219,58,131,240,78,121,165,245,118,226,177,250,254,193,60,55,191,217,218,252,68,93,13,88,42,28,233,83,110,221,181,135,33,215,92,253,214,10,57,86,123,55,154,72,103,16,43,191,232,41,229,45,125,100,29,109,120])));
  return {raw:material.slice(0,32),albumKey:await subtle.importKey('raw',material.slice(32),'AES-GCM',false,['decrypt']),session:btoa(String.fromCharCode(...bits))};
}
