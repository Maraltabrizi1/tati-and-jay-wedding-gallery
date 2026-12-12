import { assetRoots } from './distribution.js';

const storageKey = 'tati-jay.private-comparison.v1';
const base = new URL('.', import.meta.url);
const adjacent = new Set(["assets/003392f08911719a6b243d380c0f7622dd8c492b.bin","assets/0229f1b019067c56f14db3b45e0ebe888575e4cd.bin","assets/023d1fe34485f9d65f8208e31ebd578644feabd0.bin","assets/0430e3e9cc592544ed040723e4370495c2fb40ef.bin","assets/0983814abe3beb89628da8200fcb26c8303ac54d.bin","assets/0acf21229a860fa0f020c2f7551a559767d80cf6.bin","assets/0d4c3ba893671fad0d548522bb048764d7abb004.bin","assets/0dc0539edbca8668aaff36b2a64583482883a54f.bin","assets/0fd3550f3a8844efa9ac6cbdb5a1a9fff5079432.bin","assets/10e1c8eb37c712494943ca523964fceb3b210b54.bin","assets/126754accffa05ed368d2c890db481bd23030818.bin","assets/12f03ed0fb8d8b2def33c3bd8e42d92c687222b9.bin","assets/14abcc81cf41bec4e48c59f3d1624c54520fde86.bin","assets/17fd08f8c9db8c0dc87a781ad315b59fe6c9975a.bin","assets/19d047d61aadf7bcf808544fecc7f114157397d5.bin","assets/1adfd668c047bce50063ebc48e87553d33cfdb20.bin","assets/1c274cad8e0449f882b0ceb30d45cb99d151ee4c.bin","assets/1f8e866f52b75a80b6b189aeecafa4a28a1af80b.bin","assets/26b730e96e2bd56c356057f01dc430e783a6292c.bin","assets/27c1b2ec50909907ce41ac324989ace47a7204cf.bin","assets/286431fc61c4a486a150405821ab404be4921774.bin","assets/2a3bad9a13724e2892e6e79dcb7c28010229fe7d.bin","assets/2ed29efc48d09ebef40f75bb88e6d209aab8ad2c.bin","assets/31d6770bccf540da153abb4a0aea86896ac91fbb.bin","assets/33aba4f8dfd40bc31f3702c9cf5b469e0e9ce351.bin","assets/35619377193b1e8ecb34bf461e8d5324be4c0f4a.bin","assets/35a1e642f16784a7c77d38641854965d8cf18583.bin","assets/3af5406d4091d3f9698bc7e7e5acb7b7028e92f0.bin","assets/3cf943a6daf854b90cdb4ed0c6713d9f9d99a2b8.bin","assets/3ddc5fce26097db6ece337099e1bf9dbfe4690c7.bin","assets/3f52f070de2be6aa44a79a4198e0db47ee090d9f.bin","assets/431b3a38894904dda1e683677e5c835cfd26cb6c.bin","assets/457d8db993768613fa0dfbfd230e277bfeea0410.bin","assets/45a7f435d5d6b3b97f2eec00f65fd7eeae1a7602.bin","assets/464e951990f18379ac3d75d83b8bd55fb0e024d1.bin","assets/483ab6321e809e7355fbf48a354a876e39f5c603.bin","assets/48ccf133f6a0e928121bbdd551adeebe7e986d9b.bin","assets/490933461589c580c848afed7c92309e55d95839.bin","assets/4941b056c58b46b5abc852639d897c6312907609.bin","assets/497bd7bc2992adc4fa801b671fda65534d1df134.bin","assets/49a8ca74264ef2c9c56821604fd82305d2ef5e0a.bin","assets/4a32f8a86a988af86422b6afed8f7a4b269a9fe6.bin","assets/4c067b37816bf6325624046827c3fec2293ec5d1.bin","assets/4eefacfb5c530d977816d268d59f732d37ef4d28.bin","assets/50d7efa39269cc62ef90e00bae09d08efd9bfaf3.bin","assets/519932429caaf2f5c147cdb080dd5cf3f171098b.bin","assets/540ef240743640a2de942ce919c58b39ffa4724e.bin","assets/56efc8a7fefbbfa80c028213c9c6799076ebca90.bin","assets/5989c7ec64eafe701921d5bfed1326f91af94dd2.bin","assets/5bb3ead9f0f03b97eaf0538cc3cfd9b068ca8c03.bin","assets/5cae744bc0e36d9a3fbf80054cdefae227ae44be.bin","assets/62c14d3a2ccd56b823fd9b974dc86e92d5e722ed.bin","assets/662fa185e7c4db6f282bf7ea2d9d4af9efb4cdb3.bin","assets/67be738f91a0aef9fc427c9529ba4130e39fb557.bin","assets/67db33b756ccbcb968319c503acddde717f0ed80.bin","assets/6bd892a27f6c3f3839bf671f2858cd82d55e8e8b.bin","assets/6f655b8ab197cca46674afd57147146a55ce9836.bin","assets/6f66b8b3dc10ca576e45df4bb9537e0c81486f5c.bin","assets/6fe2905b95981655b29d2bd604fab5ebe835f158.bin","assets/7313524bf7991cc4abcdd4fb9719a7cb3c9a95c0.bin","assets/760091559c651127cad1a136f790452dd4dca7ef.bin","assets/763f83e1aeb0c80a33c99a3876041f50848e6bd4.bin","assets/7cd91cf5162fc71107a5ec5125708ec3135e083b.bin","assets/7effcce5bfef706f695fb28d968b1311d53ca406.bin","assets/815608fad72b7713a3c34b0c08cd3b65f98a2530.bin","assets/81ff0f32c57cb92900d3ba89d16fb90ccb41fff6.bin","assets/82823a446e1516cbfaf581364bfd99cb2518fa88.bin","assets/829ee32ee18d85d5e337a0938ec5a1c77739bf49.bin","assets/838a7df09f1b3a13d783a77f1e8efd2ddf588d19.bin","assets/89d02a35f8db2c972c4be4cf21c5f877f89fc0d3.bin","assets/8b8f9340b35d89531d37ab3ce31e5b6527d17432.bin","assets/8c425a6c0beb83b7448fb90e6abeeed43ae4d345.bin","assets/8c7cbae25662ff584103d804b99711bb26c5e696.bin","assets/8dcf69c5b1041434c89a1c503cf13410fc15a827.bin","assets/912e41d569341aaafa14c07d3dde3fe5cd1fc25a.bin","assets/92516d22578629e77c9a5f6bd4ac0d9f4749d552.bin","assets/930eb796ffbb655bf2e27cf8cad299168959044f.bin","assets/932eb903a301475d65d08bf85df58a2c99b31c34.bin","assets/9366184e0b43227d7a6c60a4eb88a56b2c85ec8b.bin","assets/97c33b3c4a1c4a30e137f0097dec1f277dc68133.bin","assets/988c6c6c63e16c1b57266fb0c1ca1ea08927b5dc.bin","assets/995d4f28b68f5f9dc56ca369fd76874d10987928.bin","assets/a054960504bc32de4b539d88b8f961714e37b149.bin","assets/a24681a31a84620ce162d6dacd1382c16a12c95a.bin","assets/a53064059546cab0b0866b549b0f3e505ea3a399.bin","assets/a561bf002dbbabae0c51c175375e199b472ecce0.bin","assets/a5d07ce544cf09c35c74b573e580d2685753b4fe.bin","assets/a6f91ee61e0f3634a0041bf7149666527cd78e14.bin","assets/a9560f007138b0fa5ee1978998334b854e8b22e4.bin","assets/ace775603df1f503928fba481c6ff066d3f94dba.bin","assets/ad9c27340c62387fb1c32614fc89c465a81cb062.bin","assets/addcbe2279eae380ee66ee835a12629a33180fa4.bin","assets/af518bb47b77a3396c11d68175bec03efc4065f2.bin","assets/b0dd5b158a63e53215760b0a170c1aada184ac50.bin","assets/b320562256b7d11c10e792e13e926aa0abf0b6ee.bin","assets/b3d7b7d1641721b2b590628db60ca322cfe99cf7.bin","assets/b4d6f23ebc3d530de8c096908bf392155b779425.bin","assets/b54c8f08d063fe6059a5bf553260eb6dd8aa14c2.bin","assets/b6f5deda98cca3c46cc7de201b8117e8f57bf53a.bin","assets/b9ebc8115acc1f4d41de52e3480b902cfd95d778.bin","assets/baee4b1db43ff179a7d2ce9261890f8e542e28b5.bin","assets/bb1be373edfe1329d1d6d09a1f956950723830f0.bin","assets/bc7472c5d708947a0d5d67a9fcb2a8f0708ea94c.bin","assets/bc791fc031f91dc934e92baaab98ab66b807fb59.bin","assets/bce83dcf9cc05473abfe43fa0420a9c9e927e75c.bin","assets/bd744b9cafbfe8fbc4750745a952bc6861798032.bin","assets/bd8cd5fc85757b7220d087b6e318ecdc9b59b743.bin","assets/be2ae3638de0122875a5cf0ba3b5fc4771822159.bin","assets/bf2df71475326584a7154a93da2d9debe6258480.bin","assets/c03c2d1d5c4f38f55b60fd3603f4db68a7c3838f.bin","assets/c1cc6c1799c1a9ffd58077c64b97f86a833dddd7.bin","assets/c1ceba584d8e7b536c38ebf0f6e4e0212e9867c4.bin","assets/c22720a71bc0fb7bbb758a380eaef9a6efc5ec74.bin","assets/c2e15ef5fb642cd0145f2967824ef26710902dfb.bin","assets/c30b9bd7cf61acb4da01d6563275214f792d5935.bin","assets/c4536c1b691b1d39ac2eb0bc168c126164ac3168.bin","assets/cc27bc79ececb46d3d8772de1b81914de5a48190.bin","assets/ce694525611a8dc58b64bd3c3965abb482944e41.bin","assets/d48bcec2a019274434fdaca81eff6681df72445b.bin","assets/d53db4f3b15f1aa37b8e3f9fd28c601dcca24c8d.bin","assets/d8108e4d4458202dc2b88b51298ac90327654ea7.bin","assets/d85e644a8b3c120b75d3b8ec6da1967d5dafc791.bin","assets/dd8d85dcf74270c5b39c09fee84861757b8f0012.bin","assets/ddc17cbf1de649b634523b1d4caf5b3008acc20e.bin","assets/dfa11cfe3e9ba560fe1443e161e1e4e9306d3fba.bin","assets/e1869fe1e91cbdaef87b134ce0ff44823133fcd1.bin","assets/e3778480479d0f9807821f8d3aff146cf1cb0fc9.bin","assets/e6644ffe15dd15629cfc5013570ec11b9c1da171.bin","assets/e71243a3dc844e6a303277208b92d62963fad506.bin","assets/e8fb3171239a569fd97912a468651d271d951477.bin","assets/e975407a0edc183cff5175efa2e889c8b710319a.bin","assets/f24265ee5396afba39cfec3c537503317beb4873.bin","assets/f5f02b302bbd382e9256891cd3494dcae70dac5b.bin","assets/f9438009616ea1944a302570cc307bb163d36302.bin","assets/fa032f703c08973898aba00c16482c739de3279c.bin","assets/fbafe57d2d4cc31200abc773e8fad05f27af2cca.bin","assets/fc018999e082b3200bd6492288f13564967634f2.bin","assets/fc59501444c74f7e0e4170c096b6d59528647cd8.bin"]);
const imagePath = /^assets\/[a-f0-9]{32,64}\.bin$/;
let active = null;
let requestGroup = new AbortController();

function readKey(input) {
  const raw = String(input || '').trim();
  if (/^[A-Za-z0-9_-]{43}$/.test(raw)) return raw;
  const hash = raw.startsWith('#') ? raw.slice(1) : raw.split('#', 2)[1] || '';
  const value = new URLSearchParams(hash).get('key') || '';
  return /^[A-Za-z0-9_-]{43}$/.test(value) ? value : '';
}

function clearFragment() {
  if (location.hash) history.replaceState(history.state, '', location.pathname + location.search);
}

export function getComparisonInvite() {
  if (location.hash) {
    const incoming = readKey(location.hash);
    clearFragment();
    if (incoming) return incoming;
  }
  try { return sessionStorage.getItem(storageKey) || ''; } catch { return ''; }
}

export function lockComparison() {
  requestGroup.abort();
  requestGroup = new AbortController();
  active = null;
  clearFragment();
  try { sessionStorage.removeItem(storageKey); } catch { /* Storage can be disabled. */ }
}

async function openEnvelope(url, key, signal, cache) {
  const response = await fetch(url, { cache, credentials: 'omit', referrerPolicy: 'no-referrer', redirect: 'error', signal });
  if (!response.ok) throw Error('The comparison file could not be loaded.');
  const bytes = new Uint8Array(await response.arrayBuffer());
  if (bytes.length < 29) throw Error('The comparison file is incomplete.');
  const result = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes.subarray(0, 12), tagLength: 128 }, key, bytes.subarray(12));
  signal.throwIfAborted();
  return result;
}

export async function unlockComparison(input) {
  const value = readKey(input);
  lockComparison();
  const signal = requestGroup.signal;
  if (!value) throw Error('Enter your private comparison invitation.');
  const raw = Uint8Array.from(atob(value.replace(/-/g, '+').replace(/_/g, '/') + '='), ch => ch.charCodeAt(0));
  const key = await crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt']);
  raw.fill(0);
  const data = await openEnvelope(new URL('catalog.bin', base), key, signal, 'no-cache');
  const catalog = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(data));
  if (catalog.version !== 1 || !Array.isArray(catalog.photos) || !catalog.photos.length) throw Error('The comparison catalog is unavailable.');
  const paths = new Set();
  for (const photo of catalog.photos) {
    for (const view of [photo.original, ...(photo.editions || [])]) {
      if (!view) continue;
      for (const path of [view.preview, view.thumb]) {
        if (!imagePath.test(path)) throw Error('A comparison file reference is incomplete.');
        paths.add(path);
      }
    }
  }
  signal.throwIfAborted();
  active = { key, paths };
  try { sessionStorage.setItem(storageKey, value); } catch { /* Invitation works for this page. */ }
  return catalog;
}

export async function loadImage(path, signal) {
  if (!active || !active.paths.has(path)) throw Error('Open your private photo comparison first.');
  const group = requestGroup.signal;
  const child = new AbortController();
  const abort = () => child.abort();
  for (const s of [group, signal]) {
    if (!s) continue;
    if (s.aborted) abort(); else s.addEventListener('abort', abort, { once: true });
  }
  try {
    const file = path.slice('assets/'.length);
    const shard = parseInt(file[0], 16) % assetRoots.length;
    const url = new URL(path, assetRoots.length && !adjacent.has(path) ? assetRoots[shard] : base);
    const media = await openEnvelope(url, active.key, child.signal, 'default');
    return new Blob([media], { type: 'image/jpeg' });
  } finally {
    for (const s of [group, signal]) s?.removeEventListener('abort', abort);
  }
}
