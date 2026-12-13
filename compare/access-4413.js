import { assetRoots } from './distribution.js';

const storageKey = 'tati-jay.private-comparison.v1';
const base = new URL('.', import.meta.url);
const adjacent = new Set(["assets/003392f08911719a6b243d380c0f7622dd8c492b.bin","assets/0092129a247a490a42f9086792f217243085b036.bin","assets/016c308ff8e6e8bad17cef14d6c44aae2946e326.bin","assets/0229f1b019067c56f14db3b45e0ebe888575e4cd.bin","assets/023d1fe34485f9d65f8208e31ebd578644feabd0.bin","assets/0430e3e9cc592544ed040723e4370495c2fb40ef.bin","assets/0705cae3838395cd0e70468c07d7e89c0655b09e.bin","assets/0726b4f867ee537c54f06656752935666afc02b6.bin","assets/0763d5518ce9aa8e968582ec75cc65b4ac804b1b.bin","assets/0983814abe3beb89628da8200fcb26c8303ac54d.bin","assets/0acf21229a860fa0f020c2f7551a559767d80cf6.bin","assets/0c87b85320a19bed1422f760aa9b3519d49acd15.bin","assets/0d08c00ed91fb4c56d12e9d8946bb20dd9962d2f.bin","assets/0d4c3ba893671fad0d548522bb048764d7abb004.bin","assets/0dc0539edbca8668aaff36b2a64583482883a54f.bin","assets/0dead5b47b059a9ef5b821bd374f3816aad27ddb.bin","assets/0fd16a237a17228e0d17cc09cce7086bd69395e7.bin","assets/0fd3550f3a8844efa9ac6cbdb5a1a9fff5079432.bin","assets/104fb1975fb913c0e09603f8cc0a74f7b5e43c3d.bin","assets/10e1c8eb37c712494943ca523964fceb3b210b54.bin","assets/126754accffa05ed368d2c890db481bd23030818.bin","assets/12f03ed0fb8d8b2def33c3bd8e42d92c687222b9.bin","assets/14abcc81cf41bec4e48c59f3d1624c54520fde86.bin","assets/172dfaed7ce8c467c0fe5c8d091c45102cf7098f.bin","assets/17fd08f8c9db8c0dc87a781ad315b59fe6c9975a.bin","assets/1811f8e23e3b3b69696b11acd78fba36a9d79512.bin","assets/19d047d61aadf7bcf808544fecc7f114157397d5.bin","assets/1adfd668c047bce50063ebc48e87553d33cfdb20.bin","assets/1b1eb10b3b1490964e01bec713f5485f736ab253.bin","assets/1c274cad8e0449f882b0ceb30d45cb99d151ee4c.bin","assets/1d7a39751d68aa62b4960528d9ebdc8b64700355.bin","assets/1f8e866f52b75a80b6b189aeecafa4a28a1af80b.bin","assets/2026f7c666fd2a741efab810b0f0720836eeefbb.bin","assets/203a4efb285c5abf29d68b0b34f8e4b29e1bbe75.bin","assets/21a69edbe327b01816facdb96ff2667a138f4c24.bin","assets/2230562a89c797d9461d8e98d1c67ac4bb9f1be6.bin","assets/26b730e96e2bd56c356057f01dc430e783a6292c.bin","assets/27c1b2ec50909907ce41ac324989ace47a7204cf.bin","assets/286431fc61c4a486a150405821ab404be4921774.bin","assets/2a3bad9a13724e2892e6e79dcb7c28010229fe7d.bin","assets/2ed00b1277d7d972a57637042adc8fd5914a1f58.bin","assets/2ed29efc48d09ebef40f75bb88e6d209aab8ad2c.bin","assets/300705788177dc39e0c9911d8529d2194b2009f5.bin","assets/31d6770bccf540da153abb4a0aea86896ac91fbb.bin","assets/33aba4f8dfd40bc31f3702c9cf5b469e0e9ce351.bin","assets/35619377193b1e8ecb34bf461e8d5324be4c0f4a.bin","assets/3583c4173f04e53fce07d34a8f84bde91a1bd2d9.bin","assets/35a1e642f16784a7c77d38641854965d8cf18583.bin","assets/362154529b3befb9424c21f9367fa6f35d977e1a.bin","assets/376840c6d6bf46694dd7819b25fc2a8adc566932.bin","assets/38e1ee7df2802fc951dfb626cddd0ba2becfd487.bin","assets/3af5406d4091d3f9698bc7e7e5acb7b7028e92f0.bin","assets/3bf3e1fb45c7bcdbffeae5f7edb11a7f020851b3.bin","assets/3cf943a6daf854b90cdb4ed0c6713d9f9d99a2b8.bin","assets/3db2700522bac28dc4e44946ad4814184633b5da.bin","assets/3ddc5fce26097db6ece337099e1bf9dbfe4690c7.bin","assets/3ef6e032c6689ee6b1684e43f1ee387294eaccff.bin","assets/3f52f070de2be6aa44a79a4198e0db47ee090d9f.bin","assets/3fafdcc56eeb568654951d5c506f1f8e45645907.bin","assets/421e7b860c3b3abf815ecd3470c2d9cb587ced16.bin","assets/431b3a38894904dda1e683677e5c835cfd26cb6c.bin","assets/442afa5728f664227366f33d0c5ac44c36ea0ca2.bin","assets/457d8db993768613fa0dfbfd230e277bfeea0410.bin","assets/45a7f435d5d6b3b97f2eec00f65fd7eeae1a7602.bin","assets/464e951990f18379ac3d75d83b8bd55fb0e024d1.bin","assets/483ab6321e809e7355fbf48a354a876e39f5c603.bin","assets/48ccf133f6a0e928121bbdd551adeebe7e986d9b.bin","assets/48eb8038b0d41937d76151c6d34e1aaa5159fb61.bin","assets/490933461589c580c848afed7c92309e55d95839.bin","assets/4941b056c58b46b5abc852639d897c6312907609.bin","assets/497bd7bc2992adc4fa801b671fda65534d1df134.bin","assets/49a8ca74264ef2c9c56821604fd82305d2ef5e0a.bin","assets/49f5f234830da52ea18b1cbb899c7c44fb53dd9b.bin","assets/4a32f8a86a988af86422b6afed8f7a4b269a9fe6.bin","assets/4c067b37816bf6325624046827c3fec2293ec5d1.bin","assets/4d3f0f6b4283b52b8cc873b09f4268f5e646fbae.bin","assets/4d8114a1478eded29a98aa4dfb2e26756a2c68ed.bin","assets/4eefacfb5c530d977816d268d59f732d37ef4d28.bin","assets/50d7efa39269cc62ef90e00bae09d08efd9bfaf3.bin","assets/519932429caaf2f5c147cdb080dd5cf3f171098b.bin","assets/5212d51f90ac16ae6676d97836ff738944594deb.bin","assets/540ef240743640a2de942ce919c58b39ffa4724e.bin","assets/54171318feeef6c9cda71cf74e6400e7227ddd88.bin","assets/54da0f441d80a18f88d5d6c90e0ec9cd18d56435.bin","assets/54da127bdaeb8983a2a25bedb31d5771a8e9f528.bin","assets/551d17940fd8432d406b4c38078a920de986b096.bin","assets/56efc8a7fefbbfa80c028213c9c6799076ebca90.bin","assets/5989c7ec64eafe701921d5bfed1326f91af94dd2.bin","assets/5a6efca8a7a0137c4ef9724327f8c1753e25e8c6.bin","assets/5bb3ead9f0f03b97eaf0538cc3cfd9b068ca8c03.bin","assets/5cae744bc0e36d9a3fbf80054cdefae227ae44be.bin","assets/5fe84cac254b7a3c6fd419c3744a45da040ba494.bin","assets/6048bbd57c00c3e3cc9fbd59152f89aa59f5c8e8.bin","assets/60cd372f31f006f4e845aa5c36e10c2e14d9559a.bin","assets/62c14d3a2ccd56b823fd9b974dc86e92d5e722ed.bin","assets/658ae7a3e9520dcad5aefeb64f30431b41416649.bin","assets/65b8dadebee189e0043a3e125e3210cdb9fd6907.bin","assets/660de767a5a0c75299dc5ba8c5782f97fd66bdd2.bin","assets/662fa185e7c4db6f282bf7ea2d9d4af9efb4cdb3.bin","assets/670377e3ef3ceae55371e2661078baa74d8fbafc.bin","assets/675c63d17e4c1485e8897f398891ba089701d908.bin","assets/67be738f91a0aef9fc427c9529ba4130e39fb557.bin","assets/67db33b756ccbcb968319c503acddde717f0ed80.bin","assets/67df8ca7d44f0053f33ef8ad6c5be0994241234b.bin","assets/693d7dc56671442cdff8a367fb85675c06447e30.bin","assets/69dca2b32e5bc4f2076bb35a68218ac323f1cec1.bin","assets/6ac0a7c4395ef5614d5ef20316b71d17e48bb6da.bin","assets/6afb43bbeedac6546d274c6b790132cde783bfad.bin","assets/6b568ccc172a9bbd7631c807a3c056880a4d2099.bin","assets/6bd892a27f6c3f3839bf671f2858cd82d55e8e8b.bin","assets/6f5b08649fd5e8992eb2d9803d6a2d31f8658b0a.bin","assets/6f655b8ab197cca46674afd57147146a55ce9836.bin","assets/6f66b8b3dc10ca576e45df4bb9537e0c81486f5c.bin","assets/6fe2905b95981655b29d2bd604fab5ebe835f158.bin","assets/70d8721dc6678d9313300e1baa81b27e7c19bbd3.bin","assets/71d729c33ebd6ec83e1c61fd4e1fe10500e2a385.bin","assets/724fb6142a122af4eb57b97de3f4641675715e72.bin","assets/7313524bf7991cc4abcdd4fb9719a7cb3c9a95c0.bin","assets/73a5af52d373d5d310f105e097655f45b87ba3d7.bin","assets/74c73027e2d52b093df664d9aa3b8b89833a9bd1.bin","assets/760091559c651127cad1a136f790452dd4dca7ef.bin","assets/763f83e1aeb0c80a33c99a3876041f50848e6bd4.bin","assets/78e4927564ca3338032e781996e9be8c790d9efa.bin","assets/79b75ef571fcb639c58a0c52ce05af89666e1826.bin","assets/7afc0fefeea8ead929ae1cbd8687406235565475.bin","assets/7be2dffc001955c87e66e4e1bbc36de23483b548.bin","assets/7c5ef66e9357ec1e2a4d2c386c85247b2a859cbc.bin","assets/7c74d8effdc8d37009a82bbea561f48b085467a0.bin","assets/7c761ab8a3ea896c359409761e4679a31f9b03cd.bin","assets/7cd91cf5162fc71107a5ec5125708ec3135e083b.bin","assets/7cfb9133d7067600aea4370ad73044d89cf98f14.bin","assets/7effcce5bfef706f695fb28d968b1311d53ca406.bin","assets/7ff20443728863c78be2da0c1450d235472ce2b1.bin","assets/815608fad72b7713a3c34b0c08cd3b65f98a2530.bin","assets/815ef80b06e2ac989890e0acd38f9a62168de92b.bin","assets/81d08fc67aeab19880df83458d1f1a11b539f07c.bin","assets/81ff0f32c57cb92900d3ba89d16fb90ccb41fff6.bin","assets/82823a446e1516cbfaf581364bfd99cb2518fa88.bin","assets/829ee32ee18d85d5e337a0938ec5a1c77739bf49.bin","assets/82b51c47ceb70402539afae2edc59789995b30f1.bin","assets/830994b8d409f65d97d15b603de99f9a83c7b310.bin","assets/835c81bebc049c5623af436460976dcb314b6591.bin","assets/8364b868c764bc4c42a844ac3227498270ab49ac.bin","assets/837e05c621e4fc46af63ae1d0a423983c39d29c5.bin","assets/838a7df09f1b3a13d783a77f1e8efd2ddf588d19.bin","assets/8466b8923bff3a59c7795b9e92bba4eae4fddd0c.bin","assets/875085972d3bd17d11ff717677891a74b4365e3a.bin","assets/87ecd075a7652f3ecd0d8e00650dd1d23689d26f.bin","assets/87fc40d24308cb5c0354ed3f905bd8b723b48454.bin","assets/89d02a35f8db2c972c4be4cf21c5f877f89fc0d3.bin","assets/8b8f9340b35d89531d37ab3ce31e5b6527d17432.bin","assets/8c425a6c0beb83b7448fb90e6abeeed43ae4d345.bin","assets/8c7cbae25662ff584103d804b99711bb26c5e696.bin","assets/8cbd2cc17494fa2cd8cc97fea41ca4701ee21212.bin","assets/8dcf69c5b1041434c89a1c503cf13410fc15a827.bin","assets/902785070be977b1d35e161f9a49f844927b17fc.bin","assets/912e41d569341aaafa14c07d3dde3fe5cd1fc25a.bin","assets/92516d22578629e77c9a5f6bd4ac0d9f4749d552.bin","assets/930eb796ffbb655bf2e27cf8cad299168959044f.bin","assets/932eb903a301475d65d08bf85df58a2c99b31c34.bin","assets/9366184e0b43227d7a6c60a4eb88a56b2c85ec8b.bin","assets/9429c3099c082298cf794486c590ef38719e5215.bin","assets/971dfe8b6afb716f425751f64e8bacec64be8271.bin","assets/97c33b3c4a1c4a30e137f0097dec1f277dc68133.bin","assets/98111ba89a44a6baeaae174bf20cdcebe6985ff8.bin","assets/988c6c6c63e16c1b57266fb0c1ca1ea08927b5dc.bin","assets/995d4f28b68f5f9dc56ca369fd76874d10987928.bin","assets/99f6226f943ad078fbb5bb43d6faaefef044badf.bin","assets/9df6c2d079dd4cbac4d39778a326fba203805240.bin","assets/a054960504bc32de4b539d88b8f961714e37b149.bin","assets/a24681a31a84620ce162d6dacd1382c16a12c95a.bin","assets/a24a9cf4936773dc65a0bbb0b373b158ea541f60.bin","assets/a2d68f167d80d4bebc00a6bc195ff6874447d0e2.bin","assets/a2d93bbb549d006030c88b0079b11028083f86d2.bin","assets/a3abedcd90ad808066872f6d3fdf722b11f07ef9.bin","assets/a53064059546cab0b0866b549b0f3e505ea3a399.bin","assets/a561bf002dbbabae0c51c175375e199b472ecce0.bin","assets/a5d07ce544cf09c35c74b573e580d2685753b4fe.bin","assets/a6f91ee61e0f3634a0041bf7149666527cd78e14.bin","assets/a9560f007138b0fa5ee1978998334b854e8b22e4.bin","assets/ace775603df1f503928fba481c6ff066d3f94dba.bin","assets/ad7a8e219078334d4491214b32e629093457feaa.bin","assets/ad9c27340c62387fb1c32614fc89c465a81cb062.bin","assets/adcbecc7535feb2f09c9ede3996b76610cc7b60a.bin","assets/addcbe2279eae380ee66ee835a12629a33180fa4.bin","assets/adeb523f7aec647af668b6ed151f57c3b170fba1.bin","assets/ae7da08c8bf3ff88ca829ebea89b966de2e432a1.bin","assets/af518bb47b77a3396c11d68175bec03efc4065f2.bin","assets/af813d7548ef2e92ae264cfe556ef1063837793a.bin","assets/b0153c3316119b7f6847fe65be2b0cde1d2916d4.bin","assets/b0c3291df77aee7b1154b61292ef0b7d4a1a3077.bin","assets/b0dd5b158a63e53215760b0a170c1aada184ac50.bin","assets/b29c9baf103368e8f8e851f589bad8b6c3e8d2d5.bin","assets/b320562256b7d11c10e792e13e926aa0abf0b6ee.bin","assets/b3c2375faf426d64ded4f4c6f25db07c4d57cbd7.bin","assets/b3d7b7d1641721b2b590628db60ca322cfe99cf7.bin","assets/b41d61e50558b140331bfa204e566bc37c220898.bin","assets/b4d6f23ebc3d530de8c096908bf392155b779425.bin","assets/b54c8f08d063fe6059a5bf553260eb6dd8aa14c2.bin","assets/b5ce358b726293641c077dac94a9051cb597df2d.bin","assets/b6f5deda98cca3c46cc7de201b8117e8f57bf53a.bin","assets/b732dc8aae551b367877eed5476117e9449e8a01.bin","assets/b9ebc8115acc1f4d41de52e3480b902cfd95d778.bin","assets/baa1767ef7ead3973b405157cd07dd1a3f206248.bin","assets/baee4b1db43ff179a7d2ce9261890f8e542e28b5.bin","assets/bb1be373edfe1329d1d6d09a1f956950723830f0.bin","assets/bb4d432889534c9e3a52ecf338d1c23bd6f3c2e6.bin","assets/bc7472c5d708947a0d5d67a9fcb2a8f0708ea94c.bin","assets/bc791fc031f91dc934e92baaab98ab66b807fb59.bin","assets/bce83dcf9cc05473abfe43fa0420a9c9e927e75c.bin","assets/bd744b9cafbfe8fbc4750745a952bc6861798032.bin","assets/bd8cd5fc85757b7220d087b6e318ecdc9b59b743.bin","assets/be2ae3638de0122875a5cf0ba3b5fc4771822159.bin","assets/bf2253bffa7619e27f0c45d857e83948b26d5e64.bin","assets/bf2df71475326584a7154a93da2d9debe6258480.bin","assets/bfc2f19c85ac48e69b68b16c87b6a694ec312bf4.bin","assets/c03c2d1d5c4f38f55b60fd3603f4db68a7c3838f.bin","assets/c1cc6c1799c1a9ffd58077c64b97f86a833dddd7.bin","assets/c1ceba584d8e7b536c38ebf0f6e4e0212e9867c4.bin","assets/c22720a71bc0fb7bbb758a380eaef9a6efc5ec74.bin","assets/c2e15ef5fb642cd0145f2967824ef26710902dfb.bin","assets/c30b9bd7cf61acb4da01d6563275214f792d5935.bin","assets/c4536c1b691b1d39ac2eb0bc168c126164ac3168.bin","assets/c558f7bba7762197f6f58d6943edb889df9b2c5c.bin","assets/c7ea1c82dfb740a58ceb3cf261a55a51311d1f3d.bin","assets/c802cd1f1953d348d222214aec2c108b740a1dd4.bin","assets/c949d678cd2261b92f016487f413264ac1841dcd.bin","assets/c9cb7bd14f4572510318425418b69ca35fde7d9c.bin","assets/ca6f6cefd4bde6591df182b2312d78095adcffa1.bin","assets/cb17d16361821d82ef7eb84eaf974b07fd9d5683.bin","assets/cc27bc79ececb46d3d8772de1b81914de5a48190.bin","assets/cc91a7dc5b03c50c65eec64a60b2f49fd9f38fe9.bin","assets/cde59e65911717b6b7e1686f3121785edaadf62f.bin","assets/ce694525611a8dc58b64bd3c3965abb482944e41.bin","assets/d32bf0405c1f86006ab93d8dfe777ec0053316cb.bin","assets/d48bcec2a019274434fdaca81eff6681df72445b.bin","assets/d53db4f3b15f1aa37b8e3f9fd28c601dcca24c8d.bin","assets/d6030b398bde02e6e69347e41fb84abfe42c3f11.bin","assets/d6ca4622eea1fd55d142ce2132d19409d931b857.bin","assets/d79b77dc6fef6cd26a608164817f01be17abc08b.bin","assets/d7b4f82477a7d66e22a8832c04c07b427522d9d0.bin","assets/d8108e4d4458202dc2b88b51298ac90327654ea7.bin","assets/d85e644a8b3c120b75d3b8ec6da1967d5dafc791.bin","assets/db9f4bb7e615302db3c1543157cbe68fcabf39f1.bin","assets/dbc1c4bd4078bb2d41188caeb828dd584f7326c9.bin","assets/dd8d85dcf74270c5b39c09fee84861757b8f0012.bin","assets/ddc17cbf1de649b634523b1d4caf5b3008acc20e.bin","assets/dfa11cfe3e9ba560fe1443e161e1e4e9306d3fba.bin","assets/e1869fe1e91cbdaef87b134ce0ff44823133fcd1.bin","assets/e331091ece08141b9290a64a039838a89ccf0617.bin","assets/e3778480479d0f9807821f8d3aff146cf1cb0fc9.bin","assets/e6644ffe15dd15629cfc5013570ec11b9c1da171.bin","assets/e71243a3dc844e6a303277208b92d62963fad506.bin","assets/e8329b7feb7a5ca81b8a0dc7d824c0c273789d7b.bin","assets/e8fb3171239a569fd97912a468651d271d951477.bin","assets/e975407a0edc183cff5175efa2e889c8b710319a.bin","assets/e9e5dfdc48e564b01c991911280e281b6b8d12cc.bin","assets/f007a01a2027b9fab53f7cf87b81c07c1749c55a.bin","assets/f175a6dbdf16b07265a74e3c04b20b77d258c55f.bin","assets/f24265ee5396afba39cfec3c537503317beb4873.bin","assets/f247d4409227c3c27342b2945b4eac3be285d158.bin","assets/f2dd16529a29cd5aa49a859e8bae78a82472aede.bin","assets/f449708017d49a9b9f855739aac3e26c1cfc4847.bin","assets/f5f02b302bbd382e9256891cd3494dcae70dac5b.bin","assets/f7fc7c5575a5dcd98f4e0c34e99a3810f823bf66.bin","assets/f9438009616ea1944a302570cc307bb163d36302.bin","assets/f98982794d8d47f17d1dfc3fea76f3420d4c66ff.bin","assets/fa032f703c08973898aba00c16482c739de3279c.bin","assets/fb316e482152781ebbff4552d23940fba43d1d36.bin","assets/fbafe57d2d4cc31200abc773e8fad05f27af2cca.bin","assets/fc018999e082b3200bd6492288f13564967634f2.bin","assets/fc59501444c74f7e0e4170c096b6d59528647cd8.bin","assets/fed301050b97574d43c68a9df9ebfd60e8d39e7d.bin","assets/ffc7ba3ddfb8725e4e4ebe01dabb870ec775be17.bin"]);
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
