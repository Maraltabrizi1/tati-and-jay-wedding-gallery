const apiOrigin = 'https://tati-jay-gallery-service.vercel.app';
const collectionBase = new URL('./',import.meta.url);
const catalogPath = 'media/album-r77.bin';
const printRoot = 'https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/770a07121683c4f6486c28c1a5cd6653017b8d8b/';
const r6Roots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/9efeea5e6a33854e5cbe30c50b7c966880afd67c/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/bf0aeb16d54da58a27937d47d96f3a0176d44b07/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/dbf687710a944c410515d308c4ad5b5a6e8fab24/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/d1344fc098f8f91e62506164d5d70fe34817e0c5/"];
const r6Files = new Set(["0155b1822bc540d3522b9b65070f99ba.bin","0399518ffe19d29f5aedd82878071861.bin","046131c31f86b85123c4e5505ed7e7b4.bin","04b10fc91b37b37b2cecf292f64e7200.bin","04ffb5fd70faa12f7f5e997a96d30dea.bin","05069b5de8b963aa3cc9a4cd9439ac3b.bin","074354ad7590220d8af1feeb59e79e44.bin","0756da652a7b5103219861a94b706f5d.bin","077faf364b4a89bbc94e9165e0d0e72d.bin","0936739300e6951d9037a9d1e71ed4eb.bin","0a9a8382f994cd29f986087571479e2f.bin","0aba49d195d88d47049b54ee777cf914.bin","0b1131fadb6afb550dabf5f22b0280d9.bin","0b43eec641589031bd8f88ba57ff7ba9.bin","0e88e4bdd37074d0f620d1d3b0881921.bin","0fdce4cc5681a5aa779fd864f0e1c3f7.bin","106f93d0959083bfaa6ff6d2b7e9b5b7.bin","11548aeb5157ded92f9c375cca7ff87a.bin","121ab110950fe430122dfb0563ccc0d8.bin","12d6ae86a9a4bcf836ae0feb44f62755.bin","13bbfc543ac8531a603f69339845360f.bin","149c209596f4b0ad60e8ac65a8f7a3a5.bin","14f5191ed4f82f657f98488df51b6526.bin","1503b27a10e05125c482b433d73a2244.bin","16030f6ac971b5e80aeb1a5c40f307a2.bin","18378e4707988a601e5dcf91a3b1e184.bin","18907c84423f429e1885c2d232635c98.bin","189a4c2280d70a2ae0bb0813a9bdc02f.bin","1ad5519ec4d621c62e20aadaabfb540c.bin","1c6041c664f2c607f037bb52e6c14295.bin","1e03a76ae759b1d018dcb69b7f672601.bin","1fc5253d6e5b769bd0f4012a081f8720.bin","218619f2a3e9b7654aef30f23db6477f.bin","21b6774bf3f9db6c119587efd253408a.bin","2280d2e9e6fe52d4ecb7be345afc83a9.bin","22a80992d5052bf9cb11e7fe7e0b9b36.bin","2384eecfdaf8e75282294ec3e11652db.bin","238d2815184416af44afcbfef6850ab2.bin","23f7724a1fac6e21a5549c0db36cbffe.bin","24d09fa9b33c2fc17a0c2438df1a3521.bin","24e27b773d955ad11ebee0cfd5438780.bin","253d0cfe0c0408e459d31c0d7183cd93.bin","2592c6a8848cfd490e95f4cbb4eddcb1.bin","25a727b03548828306bf75991a21606c.bin","27653b8d68c3462aa654e7e537fbfdd8.bin","29495497ad9a80a6ecf923ac6cf55e68.bin","29fd3f97220c88877dc44e37d4266379.bin","2a0790b5bba69ed717b1d7d9cd5e1e39.bin","2a1a616e0c34844b19f503099da4895e.bin","2a70c1d65acade45128dd786ae9fc845.bin","2adc27c9fc72b6aeec5f5e7c282b6681.bin","2b26eb440caf78d21bb79a31250f9798.bin","2bbaead0800d737e226a83b0c9c32344.bin","2c6a16a25e46983fe6dd2d1476284a00.bin","2cd9d252252a94dbb9f791de18026748.bin","2f9f682ec63cab408ea5b8332f968629.bin","304f29f775398b6fa289a502c8807481.bin","30b06db60294fba25268804150071206.bin","328bd7af866917944d4ca0cdd921ca81.bin","3567e8dd36ebdfb16eaf5393f6cc82ef.bin","35eaab5dc72930436beecab32e78c261.bin","37227c570ce1a959323aeb067520a603.bin","38e2b9a5899ef59f8f67dd8e94c35939.bin","3a4dd71a13ecaf4ffcd7fbcbeda9fd6c.bin","3a97c65416af98163fed60dae30fe763.bin","3ac034e245ac305308c108e2e35338f6.bin","3b8e1f724347533c8342e093851c33d7.bin","3c34cb3deeb1e0702a043baa3dbc4cf5.bin","3ccf8f118bc796efaa7af5dfde5c66b9.bin","3ce72806b0654e13e9f91f0d71a8634a.bin","3e005c797e0207c8f50627756230fe64.bin","3e315bca852b18cbb709de8ef195600d.bin","3f282823f32e4e3c773acee56db78bfc.bin","3f5e6cca9be252ef1c0865a40f293fc7.bin","408042cf25cb40abcd9ef52dd9c1f67a.bin","40bfa3f9f2e51205279fdf5db5cf2e1d.bin","42d647dccc68bc091c8702f85e747e92.bin","43b2f04c28e461891896796211e553e1.bin","43c8581b3dccc8e42dff89d26470608c.bin","4414f961bd64cf7e0202cfb776fc40e3.bin","4431d26b80d1c70424a073d2b69652c8.bin","44f48d7e34fdfea39e7b6af9c5278194.bin","454a3f9ce9dc7f42777359a65abd58ce.bin","45da6ed627fbde80c063995dab58b799.bin","463496809ec53710818b51d04c5bceaa.bin","471e420090ae19bb3890296fb650126b.bin","47ec58f2ff2953449d71477ec8e09cb6.bin","4a6d2279cc02af22e952a7262e031a56.bin","4ab30930f5afa92df9bd37ff82054202.bin","4b4c049cc94eb2e1d2ac40296c7d04d1.bin","4c759f86fbe9c6bb27fa6ab84d4e914f.bin","4d3b83b5a7fdf55956c3f6e4d3797feb.bin","4ebd88ccdf16c22ca79d7b3786e2aae4.bin","5228e99b1caea3e1e8e64bf523ceff49.bin","52e92e0d29652ed8f494ecc2a66c92c9.bin","5414fcc9e4027c17ddd5a5f059ef8f96.bin","550251a2361b3b539ac39a02d1a95f23.bin","55f3dd948e47d1756b7b1c381f11d622.bin","5665da252b2f39fd9f30ac151a96cdb0.bin","5694a44ea16fed94942b10af3d10c925.bin","56a305dd5aed2325bacc7aaf6571fd79.bin","56b90a456ff03e4913eff92fc895ccc4.bin","56c5221690aad38183a412af77b83a85.bin","570545eae5846e1cdc7407c04a6ac360.bin","57ce5c434f46df7bdcf95bd66b9c370c.bin","582afec6d717baa2507934e8a285ef06.bin","5959a9e109a1857648abfa9bc0fce7d6.bin","59e92f779e25bc3a40ad3a8bcac4fd9c.bin","5af7ec086271083b02748101e3b7926c.bin","5b0dbc673269282a2032eb719568d84f.bin","5b1de01959f4fea367e8472fb7fb836c.bin","5b4b29f09c204efc5d68889b2aca7545.bin","5e62e713b3cceb39cc162c3bb46d0161.bin","5f7044857cc7f122dcc682e3c454a3bd.bin","60ad8c75d4938518bcdaf228e6476d61.bin","61148d44cb4cfc79f240322c23237b79.bin","62ae95615f516373a102ab7066b64b6f.bin","6315bd63d9c12bdd6c38107105d9b353.bin","66322b7c05b7e342bda1f39845f4448c.bin","67172bb30d482ecc48ba862bf0d772c2.bin","67caed97b49aed2ffec213ce32a65d6d.bin","68492ac90691bb4c19ba3377d2ca328c.bin","692a7f393b04d8f2254106a2ea77fcfa.bin","695a208a64fadbf4786756e1e1f62132.bin","696a010ed8dbd5376c06187fae630734.bin","69dfe82cebfa1e4739b8d9de5abfc0c5.bin","6a4797864c6ec1e7bdf52c36dcc95144.bin","6a6cd5e64def309e9e3c3b1efd554029.bin","6b1f5d96a335825d8b1973cc1a8e8baa.bin","6b4e290cca9b8bd52d64c82a96d2294e.bin","6ceb607341455718fa65cba809c1c170.bin","6dc297ae1a15cc2d7cc7c230e48ce0a0.bin","6dd00b654eb562464cc07dc1c1b8a79e.bin","6e453cfe25b7e59754b3bb0389cce852.bin","6e7de8e43452f60aade242ab450f44ec.bin","6f1ccee44a139cfe956738eb947a7ba6.bin","6f864f31069c9e8657eac131203691ee.bin","6ff5325fa6653bc17b89efaebf16065c.bin","73721549ebcc0c842e7c9f30cc52c113.bin","74d6567b8cc2b741229284b69f6f4014.bin","76722f24892d7b960b4bc44557a197d4.bin","7a38c6cce82021e082bc5d8d7ae7d62c.bin","7a611fd713c50c93607a95d8838666a7.bin","7bc70fb3cab8bb567ac84246db9ee37a.bin","7cb8cd815e12af0d4abb4a501b56e575.bin","7dba3831bba5bca97fe21ad89795290a.bin","7e535ca67f4daf65872bc78763753d73.bin","7e65377457e0165223b84d8e74043ee5.bin","7ebc61c0eee1ae68577ea2e19f0bfbc3.bin","7f51c845be22152e88e56c8d541bd01a.bin","7fd23689df780a9a4b734f67eccad6a8.bin","7fe699ba6f76be7ce140dd1d6982958d.bin","7ffef82eb921c25cd2b35c5827ef31be.bin","834541184dc6a5fbe62b7151d4f3c63a.bin","837b11101dbc47cd99ec7a1b7a714eac.bin","83b3363692567880a72167b47cf7dd59.bin","852726878b3d2f9eca693f3a0ab8c4c9.bin","860df6e99cd30c28e5c435081d2d20dd.bin","86ea0bb5302409eeb416aca60fe1e084.bin","881f63c21faf68aa0e8f71fc28f682c9.bin","8861caef7f6fe82f45f65d1f56a57a69.bin","88b0c9a6ebd7226bbff7b1eaad6aa2d6.bin","88de932f5ec56c4e117411e22e134f91.bin","890dac6e65cca462f29790452ba40e47.bin","8925b21bee6ae7c4495d264e6cdaefb8.bin","8a66157b0458230747b28663de1fd5f5.bin","8a6c2e1406ef238ee82a7a42e426130a.bin","8ed1ffb35aecc77cf2a546009f42f759.bin","91a4f0b77216c04b7334a1a11167e594.bin","92764874d7cd7e9f4fb05f654c0601f4.bin","92c56cbc53286dc26aecac99fefcfd77.bin","933231face8af4c7eab58bb6d345bac4.bin","933d0fcdc0eb94788d78126338f28fab.bin","943048e2a32c93fa29781a6d5628dc17.bin","947091327c52e3d034b30dc9622a60f7.bin","95a904f551da1cc626dcc9b108a47a07.bin","96bb2f722ed5280d0667dc2f4c62df81.bin","97326b94f8a9815d00fecd3401ebbf36.bin","974b14ad829e99939174ca0e05e17c30.bin","9794203dc652cfc1848a9d5d0fa823d9.bin","97980bb0334ecbc9a89db160753d0837.bin","9850a3228f840498110c0ae999807b1c.bin","99869f88d29bb40c2a377045cc962936.bin","9a9d371247ac2f398114d0a868807163.bin","9aec1ad451ac760c5b0291085b6623d6.bin","9c35edea81085e2cadb4966641f2c347.bin","9cc99ce92905a60259fabb214835d62b.bin","9d3c63307afe64ba0865cfdbff8e38b1.bin","9e62f340a8047da532d39de0ae5a9ad7.bin","9f429386a734743efe9e50eba1ce7825.bin","a132bd794ab2ada5e8953f9a86dfd70c.bin","a3a0b2814e253b3869dd04bce969b00d.bin","a4ab4b55677041b333825078a735906e.bin","a4dcd74b08438b08c2f9a7010f4ebebc.bin","a4dcfb12159ad47c8410bc94ac8faa25.bin","a516cbfe575904b5c84408509986d2d9.bin","a51cdad48a4f4e5eebea6a6799629607.bin","a7293093fcfde41c93f2e6654ea27059.bin","a99974c0a05b730fc398614bce53c6a3.bin","aa1034c3b15ed0f9a9058d46c5ad6dac.bin","aae86e4ab35c209f7bf12e65f1157dd6.bin","aae8caafe1b030d7574abe7ee7ea2fc1.bin","ab74d6c26d48b4a5c181c1b89f9c226e.bin","ac4c95634fb6eced45d380b731c4ac20.bin","ac5b11b666cae4425d7dcf564eff1db1.bin","acddb70a7a01217031ca4fd2cd4bed6b.bin","ad9e57aa001153d56e8be0660e9f3ec9.bin","ade0c9c75e727e5f6a5ed7ff001b5e7a.bin","aea4d8065c62433275ee2d617c3b15a1.bin","afc1e4618c9443cbbba5f20e64d4f982.bin","afc54b4b3a21253ba9fbedb2f5b0b0b5.bin","b071453e227594ef97dfc11e0626c07e.bin","b07731e3764dcf44b6802cac32ef4a25.bin","b14c8eda2c5de15cc36eef69e2f3eb63.bin","b1acaa09bd5d6f40ad0eae80370df627.bin","b2a1490086f4180e896ecdff0463666b.bin","b2eddca3aafb61a3f8ed556d8335052a.bin","b4a72726525d898210461cf1ecd18d3f.bin","b588e41cbc24158fd10a42eeced244c1.bin","b681caf1d94316aeb8090d26f28b51be.bin","b7899c26d00caaf46f31cf84fe71f0ce.bin","b7e96b69dcfd9e97ec2cf7f686480a10.bin","b86fcadb31aa6e85a948317f2567ab64.bin","b99feba5eb61884e42b97455616a0e0c.bin","b9fb643a4259e79ef0ba2803c991e599.bin","ba23d85ad5216039394c1f91d59f8539.bin","bd2f0246a86bb54cd7aa8e6d606d41bc.bin","be48a8b513d5d5db7af1c26e9b1be4bd.bin","bed4af4d76fefc37c96f0b000e4da4a0.bin","bfb388fe74f0145a076a816b98455120.bin","c17c6b88112b00592a30234b4b7c4131.bin","c2bf302795c1364f2e39f673da0a4ccb.bin","c387b0dcc071e12ed9943fa600aa372f.bin","c7321881345ade494c2164c127f88a56.bin","c87c6fbee76808056212c1d943c3df9b.bin","c944e06b9b9f273d2153b94ec4b8b57a.bin","ca031609142a9c0752ff67d36d086c2c.bin","ccdb1369044e2ac4feb84fc9c242bad5.bin","cd421b5a99c200414cc9ae06a1c4917c.bin","ce3f490286a1961baf0dda56508c02cb.bin","ce69e441d923539b4e82831d5bc42675.bin","cece4985b8c11e000544fe3d868ae333.bin","cf1a4303f20f56262bca218ae88237b0.bin","cf4516805f2616f9aaa5a021ec93233a.bin","d0af465222b5f9d7e1542ae9c9ba75d9.bin","d15b48d6b3f446afd84011a76112a46a.bin","d19ba4398d2c6685273b0849e1216df0.bin","d298a935716d1d0c86a585cf7db92679.bin","d638d14f0f98ce7f7d0d5671184ec487.bin","d75070088bb3b1c6f655a5bd3045f6ee.bin","d7edc875eee76122f74638efef690512.bin","d8a7df660e5fabe6cbdfd01c0abc7306.bin","da23260bf4c3d3525291b503c3e1b865.bin","dab5d66b4ef77f12554f69a87eff718a.bin","db69662fcedf96faef88096bb91bcdba.bin","dbaa66c226a6a500e1a401cc068d64ee.bin","dd7d0014f919d19b9b281016630be79a.bin","ddcd4205500ee2ebd2c3dc82b2fd43e3.bin","df1487db24aabd82bb957dd5f2020d6e.bin","df4a54392d91289fbee17cc113cd98b6.bin","df72fff65bab3f61faf9fc70c8316ec1.bin","df9d9cc89260b5894dde933bb3ed27b7.bin","e014c33e63c19930bdbab1695a34bba3.bin","e0284c361e80b2709ed5b55df5eca343.bin","e09530876d2192de40d14c738db3c3fd.bin","e1661483c3a6fbc06837b611e67acc62.bin","e30c4ce5854a03f9141a56c2170d195d.bin","e3576957f4ef51dd9e926476101aec26.bin","e47b8aa7b08c0edcf8f2dc13d1f2f079.bin","e66da1f18f8c3c7e81aecb8af16c15b9.bin","e681612acdc05100c93192775af98d35.bin","e6adfbaee690125f03f60aad061c41b7.bin","e815072b3b0d257d7aff430ce07977fd.bin","e8d067bcc19f1d777709b73849408b58.bin","ea51112d933b8595884386f3e3a99eeb.bin","ed13a6e78f94fdfa09d7d6cc4a720830.bin","ee5277495e2df9c61b50713e3c099b6f.bin","ef02a6f547c81aac706fe28993f9b71f.bin","efd4d71c30e5f5702b11e34359d07100.bin","f12122f8822046ab1e307d625dd591cd.bin","f24ebaf2bb18b771ad06141eff216094.bin","f63f47a376efc3120dcbf241406671b4.bin","f7262b8cf2265b59c0378aae78faac5d.bin","f88814bff2aa1e1c01beb41568dbff6d.bin","f910625546929c6eaef1be83e2af5e8b.bin","fa3c7033248c0d87ca5a683a2f3e75f2.bin","fa97e1630a604665d3e20ffcf9827a70.bin","fba8d6df0625af46252e328f6370f11a.bin","fbab8e37c0caea02e74045b0bb7a6e8d.bin","fc60100df82ac0d5bba600fb52bb66d3.bin","fd0a788edddb366a2aa87d7f5c61b69c.bin"]);
const r7Roots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/25bcd2bd1791e192cca597b54998eaab84ef8589/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/707a01f6cd3de0b557b3f89916c5ac8af0b9b301/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/e872181b542261da0643e52fa5fcdd6434d72ef9/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/42ecd9f29c3ae792a6d5cfdb48802daede7999e1/"];
const r7Files = new Set(["028ce127b2f5f40314fb8bdea729da53.bin","1b45a614da8b6caed1f2cb16fcda1aba.bin","26596f328ae57e38418067ddf40a7c54.bin","2ef334bdbfcdef323a5c755aa5983085.bin","2f0f71132a342d36665a2ef827ef16e8.bin","3307cb3200a778e417e5e42965d576cc.bin","362f192667f973824dad1e8fd9394e28.bin","367bde63ac9e9311214d90d147ecafb7.bin","36e73fa1891ba89dc5f3fe04e78211be.bin","43f43fa0178608a3a6b7ab5ea11a0d88.bin","51704ae9e51c8586fe3359c9a06626ea.bin","5470893348b343b4004697722ef923da.bin","575197ccba18b92bca149222492d4d53.bin","5b0201b1615a7044dbc327a163cb0479.bin","5f7fecae32d0e2442a3b9a1d92b407c1.bin","651e454dd48277d38a44e661b2beeda3.bin","715ac610ca3ee463d6811b234107b969.bin","76562f38cf43bddd879fe370ad3f4f27.bin","77f76a6c5a07b7159527466b0e54d5ae.bin","88fe5380fbdd04708b6acc489daf9190.bin","8c7be38a9491caa355e82f6630d7fca8.bin","9149a7bccf6418fb24a99d2d8445e565.bin","920315d1896aa5409d4a80d19bdee787.bin","957666922d2358c941d84d1b51acea06.bin","98dd3cd87fda8a0caa51ffe0b3058ed4.bin","a3c56801545719f5820235d2f0c57798.bin","aa418507f8c57570de851491b96d9682.bin","ac377383c86848de5f9e306dd1b97ef1.bin","b31cb3d7d85949d2fd4ee72a0eb354ba.bin","b9da2ce62f389a779ae35c29e105e54d.bin","b9e2a46af46f0aadd8271db85a0bf81c.bin","c074452ebdc15fa2f0e9ab71778d4e2d.bin","c318267cd18293aa949827848321f3c8.bin","c34755ab19c423bc501f05efaa08630a.bin","c8248764e3dee7b6b894d8b41330b6e8.bin","ce761c3096302d38579d390c4ecda983.bin","cfc1b1ee521770dd5cfab08173f4e427.bin","d369dec6ebad93fca2b76e875c94b316.bin","d4be9c37327c37c362c6b2e690a1e01c.bin","d8692e44f1a0dda18e2d87950f67fbe8.bin","e1089f84a0d0f1bb47e9f6cafb7f74c6.bin","e704f7456efec7212651f684f38c06b7.bin","ecf53dfac46c7793165aea112bf10f41.bin","ee01cf30098b4668a0db411dbcb8720e.bin","f56eeba44079f04b60f09c70a6051fe8.bin","f5ca87ea1ad2e5ebc1ea421ea80c502d.bin","fa69737e8007190e2532d52e877452f1.bin","fa9aa570d4833b348d8aca08634b7411.bin","ffb2386757b1ec13d952989c0f963a3a.bin"]);
const r8Roots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/66e05310a0d5ff2bc6b354cd888b9ae2957b38c1/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/bab377925eb895425928e02350d89746fb967c44/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/13186d08b95d96290284ccbb676c97f0c572ac26/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/5c9a88f4c835f209221ebf5d4d2b58220979c7c9/"];
const r8Files = new Set(["26c0f2f519e1997de057643ead7f537e.bin","3b0744054908d86d5579b90fea784f77.bin","529e9f7c66869859b19e2804a04ccf3d.bin","64519a471e4740aa95e21030f75663c8.bin","67db85878ff491a419f13efbc7bd8c22.bin","7ffa0d1951995a11f7b3e7989267482d.bin","859ab6d674c88e0fc788e192e62044d0.bin","950fc9b1783d701f8a4062a7ec5ace98.bin","98e126a6a9cafe2bb7ae84dadbad6aa4.bin","b1df7c9343235f56ab78c1b2beba3542.bin","d1162f1251515bc3f7aaf6d579c31995.bin"]);
const r9Roots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/768121c2ce3321b189a67c781a4ec619753a190b/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/bab377925eb895425928e02350d89746fb967c44/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/13186d08b95d96290284ccbb676c97f0c572ac26/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/5c9a88f4c835f209221ebf5d4d2b58220979c7c9/"];
const r9Files = new Set(["405e03587d1aa934c8adbd1e0ecec00f.bin"]);
const r11Roots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/768121c2ce3321b189a67c781a4ec619753a190b/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/fc174e1ecec6e983a5a76aa55f595f2392a4dca8/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/13186d08b95d96290284ccbb676c97f0c572ac26/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/ba38cdfa3d009b7b7e17f23fa9d22c553db503bc/"];
const r11Files = new Set(["14be09a2e272c7a8e3a75c03bee10641.bin","7a13bdf0cabf700effbc3a47a749eebd.bin"]);
const r12Roots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/768121c2ce3321b189a67c781a4ec619753a190b/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/affe6b2871ae1e74d2df9a6fa6205ccebf301368/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/13186d08b95d96290284ccbb676c97f0c572ac26/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/2766b99cd1da882d36d04a563640f56dc0684f13/"];
const r12Files = new Set(["d631e1de9eaae27e080f7c3f1e608ff4.bin","f602160b394cdc97ec67bfc55d461a07.bin"]);
const r14Roots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/e0193fbff87d6b5c94e99935499d1c12fa46d36a/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/affe6b2871ae1e74d2df9a6fa6205ccebf301368/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/13186d08b95d96290284ccbb676c97f0c572ac26/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/2766b99cd1da882d36d04a563640f56dc0684f13/"];
const r14Files = new Set(["8f268e8b38cb6f62c4552de2c86d49e3.bin"]);
const r15Roots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/e0193fbff87d6b5c94e99935499d1c12fa46d36a/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/affe6b2871ae1e74d2df9a6fa6205ccebf301368/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/19c9f97db0cc47997e2e3412b3227013fa39545c/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/42b62f27c05d6fa23a891990e311f5a5a3b01acf/"];
const r15Files = new Set(["244cd22cc7d6b343214075e0f21862c1.bin","b69eb8ba1b8e2ca8c09290a46a586c93.bin"]);
const r18Roots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/def09609d07c3a98b84209b92159d6fb3fd352aa/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/1b7231343e8d65641112db6b8d31d1a946ccf137/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/19c9f97db0cc47997e2e3412b3227013fa39545c/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/bdbda6544deaaa09c5005c962c7f9bcf8e3d2db0/"];
const r18Files = new Set(["549ba44406872988cf4979d6b808aafd.bin","7e0a8c6c808fbd32628042db55965899.bin","8c725fc5c2d831ef8bebb71c1d3a94dc.bin"]);
const r19Roots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/def09609d07c3a98b84209b92159d6fb3fd352aa/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/14c8634c2433b7b42a578ce550da06806ece1eff/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/19c9f97db0cc47997e2e3412b3227013fa39545c/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/bdbda6544deaaa09c5005c962c7f9bcf8e3d2db0/"];
const r19Files = new Set(["5aaa5a772fec661b3590f4983cbdd69f.bin"]);
const r23Roots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/def09609d07c3a98b84209b92159d6fb3fd352aa/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/3a4e2c95145e94015056d3c0b3d2e14dc4f0a0e2/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/19c9f97db0cc47997e2e3412b3227013fa39545c/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/bdbda6544deaaa09c5005c962c7f9bcf8e3d2db0/"];
const r23Files = new Set(["54dc330960b39db51c532df706507d88.bin"]);
const r24Roots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/29025ec1eb25e720bcb638c748f76ba879ebfe44/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/aca8ac0d26394baa14307ee4a644690c6ab5885c/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/19c9f97db0cc47997e2e3412b3227013fa39545c/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/bdbda6544deaaa09c5005c962c7f9bcf8e3d2db0/"];
const r24Files = new Set(["11203241e6324fcdbcc2275d72c85bf4.bin","c314db406b5d25f07a9d7137a32aa531.bin","d2ece74f535a6d636b36b45be4cf38b4.bin"]);
const r25Roots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/29025ec1eb25e720bcb638c748f76ba879ebfe44/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/e01dc86f83206a1e28142f5dde6a4f1886bf5e79/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/19c9f97db0cc47997e2e3412b3227013fa39545c/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/bdbda6544deaaa09c5005c962c7f9bcf8e3d2db0/"];
const r25Files = new Set(["1647da0727c0e354a06cfc0ea48655c6.bin","1fc6a62ecffc5f828a0c431b56122e72.bin","d4cbc660891df5b064f07a1fc61006e1.bin"]);
const r26Roots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/29025ec1eb25e720bcb638c748f76ba879ebfe44/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/fe0995f2c59a94830b8cc06a012238e4f536f405/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/19c9f97db0cc47997e2e3412b3227013fa39545c/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/bdbda6544deaaa09c5005c962c7f9bcf8e3d2db0/"];
const r26Files = new Set(["10f4ac1a8be7a98bbef70258fbe6c331.bin"]);
const r27Roots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/01b6e41e23147b8111c297fd83b7637a1213f17b/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/fe0995f2c59a94830b8cc06a012238e4f536f405/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/19c9f97db0cc47997e2e3412b3227013fa39545c/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/bdbda6544deaaa09c5005c962c7f9bcf8e3d2db0/"];
const r27Files = new Set(["4168dbb4188f4b876f0ba20e31505f56.bin"]);
const r28Roots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/f1193141223719a2dbd77afd78d2b40eda88bbfa/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/c9e15217df39106ff4da6b1eb7ea358e9a1b1908/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/19c9f97db0cc47997e2e3412b3227013fa39545c/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/bdbda6544deaaa09c5005c962c7f9bcf8e3d2db0/"];
const r28Files = new Set(["086cbed1d8730f0e66edc7d5aeb18b4f.bin","cdad620a40eaecd0cc2c879a29dc8048.bin","d5cb82857c881ce6c9d3b4fd627ae031.bin","d75e92f4c0d69acab49c852d9e434e4f.bin"]);
const r31Roots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/e8f2fd76ae242257a61cdd724eff5e8a8c310741/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/c9e15217df39106ff4da6b1eb7ea358e9a1b1908/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/19c9f97db0cc47997e2e3412b3227013fa39545c/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/bdbda6544deaaa09c5005c962c7f9bcf8e3d2db0/"];
const r31Files = new Set(["078043b50f91c94fd68e15301bdb8621.bin"]);
const r32Roots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/e8f2fd76ae242257a61cdd724eff5e8a8c310741/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/c9e15217df39106ff4da6b1eb7ea358e9a1b1908/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/0a562f1a13501fd1fff3ed33dda21f06e8f933b7/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/bdbda6544deaaa09c5005c962c7f9bcf8e3d2db0/"];
const r32Files = new Set(["25ca68496af4e2db7e53f338b21d2eff.bin","60724f2ae026e348b83cdaa1ec5b4402.bin"]);
const r35Roots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/e8f2fd76ae242257a61cdd724eff5e8a8c310741/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/171891421102d23fed90d0a0ec8e12e9945fba39/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/0a562f1a13501fd1fff3ed33dda21f06e8f933b7/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/bdbda6544deaaa09c5005c962c7f9bcf8e3d2db0/"];
const r35Files = new Set(["9d74be72e85f2edecddab8716f4da5ee.bin"]);
const r37Roots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/baec73ab255d1e926d478162787348eb7bf2deb7/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/171891421102d23fed90d0a0ec8e12e9945fba39/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/998ff7a6c73e279878b62d519ced82d7ea4b792c/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/bdbda6544deaaa09c5005c962c7f9bcf8e3d2db0/"];
const r37Files = new Set(["409b8a39f2edc5b26a558ea1212227bd.bin","4aac4fa885065b158de3f5aad7834cfe.bin","ae0c34787cb3b3588811c0323a9c62b6.bin"]);
const r39Roots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/ee7da5eb1ca0bbdb6d10b8e9d75517deca6f1dee/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/171891421102d23fed90d0a0ec8e12e9945fba39/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/998ff7a6c73e279878b62d519ced82d7ea4b792c/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/bdbda6544deaaa09c5005c962c7f9bcf8e3d2db0/"];
const r39Files = new Set(["827aad345859f0f29f692a5de2341955.bin"]);
const r40Roots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/ee7da5eb1ca0bbdb6d10b8e9d75517deca6f1dee/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/a6ba41554dd2440293095b23c3def7881fc0ec2d/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/3b69f3dad55ac7ad892a26808feb41c4c650795b/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/bdbda6544deaaa09c5005c962c7f9bcf8e3d2db0/"];
const r40Files = new Set(["1d5a7c5f967508afdcc548bbefefb5cd.bin","242f783f09cf97595c3dc470a141d4c1.bin","2f7bba613c2b8b3ef2151a7b500b8860.bin"]);
const r41Roots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/f0b2b308f3a703c2bc44f92b997225041f97c6fc/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/a6ba41554dd2440293095b23c3def7881fc0ec2d/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/3b69f3dad55ac7ad892a26808feb41c4c650795b/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/bdbda6544deaaa09c5005c962c7f9bcf8e3d2db0/"];
const r41Files = new Set(["0638ec2cbbb40c749e385188d6f3aed6.bin"]);
const r42Roots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/43063c1250698c9c944a18568c53ba63d01f72e8/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/11213ecd88b853e11bd4a5be8fea3ff30b89743b/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/60ebbc9b809184f414912e7abb577981458bab48/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/7e2ab9a6130ada71433925e57c22c001623601d1/"];
const r42Files = new Set(["0369f5a0ef488a84bcc38d5551d807a8.bin","04be14e1ca365f9c1167a4fbf1affa20.bin","0590f8819c067cedba873747302171aa.bin","1457b63d0a1bdb95896c251ec3ac56dd.bin","228c7f9250b7a53e275cdf59c2e9f8fb.bin","2644bc5d2cd0223da883d9eb6a727df5.bin","28625c69bc703f57b282243cfe6380c0.bin","37db8208cc9505d5a867a7e7381d8e70.bin","382db545f4e8fbf79402467b81d3a99d.bin","4112bab0c14e960c06669098c40e822f.bin","476b078a38f746d22484093616b194d2.bin","4990c3c353e8bef694931b9d743363e2.bin","50db3d0d823c146e5028ad674897def1.bin","56e6de006d91002b3d771298917470c6.bin","5d84b135bd977ea9e23285342c48c634.bin","6258254abee7768343326a9035a62720.bin","65f5f4ee4280391d74bf0341687f1877.bin","6fce77630d8ade1265cdcc29bb097eaf.bin","73b0fa624d10d952fa29b1d22600bb0d.bin","74b4a72f52263e66cf95a633dc5bfbdb.bin","7687d2b20705abe5b09d4cfffe5776f3.bin","77e8f8274f7305139c44cc64f1952677.bin","843d7fb8009e7154c1df8aaa00ab443e.bin","8d5407b65d26d1409fd8c9cc4f6772db.bin","96eb68235e089facd3daf4cfb3ba4720.bin","978c09d3f3c25b43f7480b7c5533e59b.bin","9e0fb45d2939c08d287c0ff3e4f9d35b.bin","a006b0eac4862fe4b8261bf8ad7c04dc.bin","a10671f7051bb4e8c07bd169195bb5ee.bin","a528e57e895013bb7360221bf32d8fe4.bin","a8e577389acee21a2d2dfedca0e68452.bin","ab55a3b8fa815e43593eb260a505ace0.bin","ac267e115eea14c8c0f597fae267b096.bin","ae60ff0d2cc7d644131646cd3e3bb6f9.bin","bd43bbab1515218ab3303480d7865387.bin","c2ae921383e325755eb04f1b48983d8a.bin","c59d32af1a2df00a67f509e358a2199f.bin","d0fdfb9c268eadf40fcff2afd792bf3b.bin","e183a1fa0b63036c83e5625c069cd908.bin","eae69f055b18249d9a1a962c90efc005.bin","ecc8f57a25a2a019ffcd06ff9692c1fe.bin","f2b2538d9ab4e747a4c4577d9ed80fc4.bin","f9fe4bb2ccaf17c552bbf32fe966d135.bin"]);
const r43Roots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/4e6227336b8a2a5c0ed2efb43fd715942309d053/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/788c6553ddac6963d9df883f5b75dcf99b4ed904/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/8ce0cca4a859042e3adc420153718d1ed87db27a/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/0dab902fde51ab6be1106a185b4ccddc9a470475/"];
const r43Files = new Set(["12bcf4338d1281cde5a24fb8c88788d7.bin","17825332f758914690d6bb5e65f09c49.bin","1c9b43e7d0ad99e289a7ecdf06449caa.bin","21b609d2b3edf96c0303f61ebe71f1ff.bin","22759053c094cd8b40b6a80ff707b158.bin","239c228a46b63923f4783c1506d49ba9.bin","2758d7700f6cd1af90bf4159778f87f8.bin","2776e049c3e5abff68aeb597f11cbd77.bin","30f84f9fdf05b705c47b1838038b736e.bin","41b4a55fc52935bbc5163f42c56cd233.bin","421d60ad815ae8dbf1b54293f01c5538.bin","505f1a4129418f0519d4d2151ed3cb0a.bin","55fc7f5d5c5e4ef674cad7e4a2de1b95.bin","6156cc8cc8e5a47bee2aea859d9e8236.bin","637377d3c306a8ad1b314244a6069e59.bin","691894d588ee3298f2eb8b1768cf9461.bin","6da3e0556af87e07356c95562267b5a9.bin","6dd4e3f2002e97af1a443b7ac3d0e5e3.bin","7c058425ae3003366ee4fd79bdce0dd3.bin","7f71a19ced6bfa49e6a742de0d3d8dee.bin","80a63a84c75e2554dafed7fc5ae54939.bin","8435e148d0bced027a2dd252970df9cd.bin","867f69ff3bbee916b48e7f424cc69073.bin","8739158ef9b5faac62b06166ae46753b.bin","8ba375068a88229854f45d738335b946.bin","8d62231c2ed2c351eeff84130678a7e7.bin","949c733f85c199e204d4274ac3ca3a75.bin","9bd16d6d60907c579546e97e453853eb.bin","a163400f25969dda56289f8b2ff171de.bin","a4d331c214ffc70a6b0080d7a425e020.bin","aacad3415ec4ad8c33eb8dc63465b004.bin","aebfbc00717215ed3b4c1bc42b941b3d.bin","b0ec5eaedecd77c5eedeb6e3577dc4a0.bin","c4825b6c729bad2bcade9aa21be5c568.bin","d1381c865b3bbde42b5ac5a4d90d5771.bin","d329d7335b474b4d534a1332ebea28b0.bin","d51fdde2a8ac751a3eeb468292e2dc45.bin","db3951bbd36c7342e83d870af7c5d4bc.bin","ef089229cc636e6719db302b8f95f928.bin","f2e0b87505227426b4df81fa7581a161.bin","f3253ec4ca1ce602436df7834ce8bf45.bin","f8b369708c9d855eb4640ff907d3aeb8.bin","fd8c28757c240fd51cf5da393655b583.bin"]);
const r45Roots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/afc87b5ca1e2d336349804f7897aa5851e477265/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/788c6553ddac6963d9df883f5b75dcf99b4ed904/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/8ce0cca4a859042e3adc420153718d1ed87db27a/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/0dab902fde51ab6be1106a185b4ccddc9a470475/"];
const r45Files = new Set(["08c7409da6b4da83afd2f0fe7fdae3e4.bin"]);
const r46Roots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/76f150c96798f59b3f22553c96949ab2c219084a/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/2be703bfa693c903c33593cb0030c2efbdea1d9d/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/01300022e810bf4a63c9e022eb57375a661f7a07/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/e4017aad2b84415ee02e81abce3e4ee9038ca3fd/"];
const r46Files = new Set(["00f6a9298bd1643d7ed404fc4ec8a653.bin","0ef3917cc0cd1bbeee3dd3d90d1bc03d.bin","0fc3fb755684045f9e60ac358786a8c0.bin","13daa27b6f195f473caa68dcb83412c3.bin","1c6f934b508d8b00ed467ab99e1a72a0.bin","1cbbcb7f4b9fbd3d27c843cc3f025b9d.bin","1e9c0798dceef4ab8683db65b805df4f.bin","1ffded9a0e34e98615e987a9d90dd678.bin","2cdf17182d16c631363922a96a72449d.bin","2d39d0b211b9a0fda1c596fd9ecf87b4.bin","3d7c464dc742f0957b9195c81b91bbeb.bin","3edb060a166baf29b76ae8a8a3a7b23c.bin","4016bcb5a6aa49720e2c8c9b8ac44155.bin","41ee476991c95cfdf58bd1e0d08d7adf.bin","4294ceec1f5efab0bfdda8bd6dc65fa1.bin","43ecaf2f41452374abf2677ae7a12f00.bin","44fc92a3b2310dfdb5a279dddb162c3a.bin","48d73785c87ff11bf28fcaaee9519b53.bin","572434db844fbbc5d183eb5f0a87e1a6.bin","629030754fb9dc3865ef48046c90e018.bin","63a1651ab52db689ca52afcdb212be42.bin","74d0db28e954deecf41a094e4933be05.bin","75c1e3f22d8041bdae07b04dba8f9e7d.bin","778bdad46824436a109fc99cc92d05ca.bin","84e04d1c855f626810be09f11c3b0e20.bin","866675b7d66d29d212528d2d2f17a2c5.bin","8ecd527683ea4106d7844c31fa9b8c2a.bin","91b7f4b0440f4e3749465b61d01539fb.bin","944a37e597e99fd3620f8d2754cffdb6.bin","9814c404da7b14c65acb0e777b68d01b.bin","9965212385f3d3c2d2dc7e1932775ed6.bin","a777978bb08371fe03cb33de22264216.bin","a8d5b4586d9b02acbc4dd64baabfbdeb.bin","b2c0c20d40666b65eaec636ee951496c.bin","b33555ff53bf707ce7e0e8aace5ecff6.bin","b38fed9b4e8fa755900713b4331a4085.bin","bf2475811235fe41d63e459fe6c5f963.bin","cb6ab41121ee5657c8278f358592d96f.bin","ce6232c2679a4a8790c7d5804a8a8780.bin","cf41db851dc5abaa0ff1874b27d7d379.bin","d6ae77122a1c299e9aad79fb713a9e6c.bin","e48149db64d9d0dade94486adaa52d80.bin","f7a9be24336514cfbeabf62abb08f4f2.bin"]);
const r47Roots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/4e6227336b8a2a5c0ed2efb43fd715942309d053/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/788c6553ddac6963d9df883f5b75dcf99b4ed904/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/aad82157843427a755dcd952b025d366b38c8b26/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/0dab902fde51ab6be1106a185b4ccddc9a470475/"];
const r47Files = new Set(["e0a152209e02d370ce2d219107f02af1.bin"]);
const r49Roots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/4e6227336b8a2a5c0ed2efb43fd715942309d053/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/3d2edd4d31e6c165d64cf0503f302c8de6daa0c4/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/8ce0cca4a859042e3adc420153718d1ed87db27a/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/0dab902fde51ab6be1106a185b4ccddc9a470475/"];
const r49Files = new Set(["5d1d19905acc7808f1f828ed91d3e88a.bin"]);
const r50Roots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/aa4fa2ca0842604e51af5fa77404a00b9eb62ca6/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/fd84885f994372c71545ca76d1e01f15b5221834/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/55d5a0a5758bc43383e0d069591221c91da51a70/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/0dab902fde51ab6be1106a185b4ccddc9a470475/"];
const r50Files = new Set(["0c9438ab4a9c6262ceaa830d781e572e.bin","2f91908400d8abc687b180eea78a30a8.bin","48db6b94f18bbfe730ed8ddcabf83a39.bin","61e5d9272d7096d41e788bd92d5186ae.bin","80090ac02cc8cb76b67aaa5864d78760.bin","8b04cec46e7de7f3b240d3e150c4577a.bin","95e13891f73ef19c50e3e948429c2993.bin","c1b6d1d2bd03123c6e4c8efea790452d.bin"]);
const r51Roots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/8904b863d3f06e67c0c3c985f66bf63b40d87c45/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/936b36508fa880f6e574f5ab1d07476cd8b45469/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/55d5a0a5758bc43383e0d069591221c91da51a70/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/23c811c829d4aae3513f83dc1c2fe57afb046883/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/a4d157d6af632bb89624696e425203548df92196/"];
const r51Files = new Set(["2e68fe08e1e0c7c055c1d19c57d9b28c.bin","41fcd5aa3578d822bd151d0b40a70004.bin","4eb5a72a4857bbf8f329924b28f427be.bin","f4bf1c7b311141f63991ba84cddaed48.bin"]);
const r52Roots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/c34009f12e32caac3e80f5aba589bdfd6527e9a3/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/936b36508fa880f6e574f5ab1d07476cd8b45469/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/633e0a4e2cad8800c3bdbb572bcf155a355fb150/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/23c811c829d4aae3513f83dc1c2fe57afb046883/"];
const r52Files = new Set(["050a72b5c2610b7b7a1c4fe24ec31f07.bin","6d9eeb330cbc6631d7b16d448a7f523d.bin","ec627000a93b9ec13062b7e9cb609977.bin"]);
const r54Roots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/cc8feb46076b74040c6862d96374a9c75509de97/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/b771b62b9d04eb04236631a1925bee53d350057b/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/23ee903bddccb93641461e3cdab315f4fa253179/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/85e27d4e21fc8b6cbb1e9566f018ba5565fd5f39/"];
const r54Files = new Set(["010f038c428bc4cd404a5eb66051e4b1.bin","031ad529b970d54679ef19842afc57e9.bin","073aa03b5d7f591c94108d4af6597c53.bin","092b1484a4ec20f37a80e789edbcda23.bin","0a6a164916d1a6744aded3aafdc319fe.bin","103c92a94a311e7a7b8bb2956010b60e.bin","16bc93fee1089754fd91bbf4ca6ab0db.bin","1b304cc40e0943f4ae7accd938e4c808.bin","264f386d069014d7a92b6982b468b495.bin","2fc7c8ed4f806bcc3f9c122506a75a7f.bin","30b473dfac8078fd515ee619522dde6c.bin","3250e54223cbef909897f836769a3348.bin","33d380b3126632f1615294f4ae45a10f.bin","411db38cb8677d264c5175034d72e387.bin","4c7ee365532ec92996b9cc0281b2446b.bin","4df38bc7468f0031b5a254c4fc419de1.bin","505da281bc2187555e8d11c87c116489.bin","52b55a46fdc351a120751597d88c73d9.bin","573d0e1dfdbf17482e1897e529627962.bin","57f37a04be21e99278039eb0fc81df3a.bin","5863a0db9d74dccca99344c923f62566.bin","5f21926efd60f8c023dc790c7dbd97f9.bin","70a7255881c8c74ed51449fb1b202459.bin","74e91706b37a3f10247ccb66394b8304.bin","76e531383bd5ea7ca27c24be3c797c23.bin","815f304614244007c71e51a5fd9ad454.bin","8469c9fc06870791a34a923e2d20c782.bin","9436dc3b88ce70771ea147234d573ace.bin","9c76c98e2c8be7338aee0d74af78665e.bin","a4f6399c3c9b141e1a5480a9d87cf466.bin","aea84690aecb3f3b3008fefe9a2ad1c8.bin","b2ed5eff17b4639dfda8a0de71efe77c.bin","b4a194b58bac2864be12b5b6022a57cc.bin","b7dfdf1c95e5983cbf1904c998f64a92.bin","b9bafd349109bd949af4131ca9b72c0a.bin","b9dad30a94a878e2543706ed7a86bac3.bin","c027ea5b53b6e5a31bcab9838988c4cb.bin","c94ca71ea1b0a5acdd282914b16d331f.bin","cd59ddd13042f8aac12d15461d33d0c2.bin","d0944d74dea15794e9393a9c9051bfc2.bin","d0d4c0145ed786a599e56d6b9f39d4df.bin","d294c45749944483b72a798f6d0391f0.bin","d312acdda1d01583015dd0f793c10b8c.bin","dab766cb3982a791379c21a20d685844.bin","df75dfbbb0fdef389d2d383f71b9e38c.bin","e0b112a2ba0e507bbdf0bee11394267a.bin","e600c7151a4e3a31f663b406da23037b.bin","eaf37dab37a7c2aefdd6faa0b9e1607a.bin","f00a4248367f77e89b77d4aeac63ca8b.bin","f4a2a0c39b2bc9fee95b235a9086b1e3.bin","fc1d2591bfbd04fd86568b2c7e6a9a80.bin","fd830404ebe439ba74f91caf8d199de3.bin"]);
const r55Roots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/bda1e5494a9bed3c0c33ab526271afc929645d52/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/53def4dfbdb24ee5351d6bb5ff9e41f9a82f7da2/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/431934908756fbd58ba41f30db1498b9af519336/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/bd0c2c3984d10d1afff26a51b4b9da0bdc7123a7/"];
const r55Files = new Set(["02c62947880334eac50d687b2f19547e.bin","03361964a8babf65e6e903e6c32384b0.bin","03ef0e56010dea768c10b698e92368f6.bin","0a0afcbd0bae578396d665a1b85df3df.bin","0ad74f8a2a3b1815b55bd04fcd3e0aa5.bin","175bf3d13f93cefbeca45d5d654c907c.bin","1da05632673bc4f19395c0b75f792dd1.bin","1ef0d0813f96bd5b10ea2d8dea350e03.bin","2695f7b6b533c3d74b9a13eadb3484df.bin","279acff94536b64995c8e4dbdce1fd84.bin","3f088339c0e98ddc2620295086a6de06.bin","453f39f36bf6135cd9b22145f0b0afaf.bin","457a5fd10fe8b34886b6b16efb9e04e3.bin","4a75bae81b9ab01e8fa0874add167116.bin","4fca458f71c55e06f80b8fd68ec65044.bin","53c654cf3becba9f2e43519ff4e20982.bin","667d3ab7c313bbfe2a76f035db46dc74.bin","6d9327e33a530bcc957f87150cb40b9c.bin","73ce1915849766a74bb1c14e64468872.bin","74f53323ee22200d868832d47a701489.bin","763ab36c4a040a6c710ca102387bd19a.bin","78420b9fbd11f9a0fded7aacdc765614.bin","7ac3147da01651d0917adc46ae71ff34.bin","7d8f63a6c3ec8fbbf5ff070629e867c9.bin","809bcad6af147fa3634b0c9af30d74a1.bin","8311d4915e87f863b57bd2e9410be400.bin","839e438542cfd853c8b7c22025e4b43f.bin","85c3f2715665f64b2f8edbca7231e127.bin","88b26efb4752f6fe256b83eb37b08072.bin","88f1c37a541c1279572f290bbbbdfd43.bin","8cd34c0d642d144401a239fbfa1d8636.bin","8ef9bba8173f3b3a0f4e77cf1047b605.bin","919c909d5b0a5ce7153ad9acf86c156a.bin","94aa6a6d53c2c1b5f69b71e6b32f5492.bin","94fb3c9a024ff5b89e8a95b1a222d38c.bin","992ffe6c9fbc89f0d084c6635ab678d6.bin","a84f14f277e2fcac9b21a2929c31b5a5.bin","aa4785afc5a683264e7d670396e08888.bin","acfaea051d2e25659d40452e4b365308.bin","ad3da7b5d0b646b066b9c8064c48efc8.bin","b7c8632cf97316fcb4532dc9059f4340.bin","bc6ad66a5eee92fb4f2b65c856bed5cd.bin","bd3b284430aa912ce4a66d3829e667e9.bin","bdfb72a89f768637bf45903400bac0f9.bin","c7bd71e7100fa9d6aaa6ec0c3709352b.bin","c8038ca55fd255d7485855558ca34746.bin","cb037c5865ab7ac18c4512f42d3cad4a.bin","cd7cd7ad03dd6fea77daaecff6d5a511.bin","f16efd4e6094c1bbddc31d7929957f65.bin","f2457b0bf644ba260637a644577c6cd8.bin","f290cea9def06d21688277f5eea9ccd0.bin"]);
const r56Roots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/7fa4a93cca3adc83cf3dfc5d382f93cafd4fddb5/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/f6234dd51e2f201bf698172dbb591c9b72eab59e/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/eb3e4fd451e09631f3bde96f75d6ef0d8fdd2a95/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/0388f21ab72413f2a16c3187bdf4b0da196285f6/"];
const r56Files = new Set(["172e1850f1a1d1ebe7a818db944caf1d.bin","289f735134713838f2e02b1bba9d4588.bin","32e3b565f66d48f750c77e395ee33c78.bin","3ee619e9770ef0f88fc6dde1018fb0e8.bin","4a0e37e165101e6b49b446bc025bb355.bin","5248d43ac9cce99382ad5bf847c7b4c0.bin","52fb36ebc424665abf8a5cab5b0d66fe.bin","54c4fb8bb04ca30e8869439546bd20f1.bin","79b9c6c94767f88024cec1ba0f789ab9.bin","8b27b69233bc402cdc486d7c2051fc1b.bin","ad4b028d3e146d36abab8286dd9eeaec.bin","c0e123214aa1627918108fc049983625.bin","c956c37a59ded7b70b3fcd700dbbd677.bin","caf812a0c0d654b6fa3ab98addcc781d.bin","cdc782f7f20e2402c99fe2f373b79165.bin","d42769e358394bec1acc4a1ce77331eb.bin","dcf7fdd96ef826ad2d5d11980bd18e4e.bin","df6cdd1de2b033f0f1e7c74770d5f46d.bin","eb5a0bb43616788805c57c506b83f44b.bin","ed275bb3cc172d5c6241d994b6b14cab.bin","f7fcf6985ccd0ea444509b5fe9730711.bin","fcb8d0880d320938e3a08ea3aa02043c.bin"]);
const r58Roots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/d77f8fceaf8d78dc4f6d802ca14806ecc081960c/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/f1971a2b3d51d16edd00b3fb9b6640b120ed61a0/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/3939744a519eaf344fb35ba0dfb4537f1c80f8e0/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/bc089d0aa8712f7c756e83ea9162cb51f60a6ab2/"];
const r58Files = new Set(["00bd0840144de4b08125ad0c035472cc.bin","0436ebc0e1fd92bc838e856e7038b818.bin","05716a638a93e15ba5ee6f3ec9e65699.bin","0d112046f05b99bf49e9a7a46a816615.bin","0d18d2e350850d4872a5af893af53cd9.bin","13a38f620bbe6752d9d7ab26da2385a5.bin","1550aad9c5bfd1a1586b409917602b62.bin","1a7554171d95360e18b6b1881a114426.bin","1af0dbff6c3709c9c9872ce208418332.bin","1c2756c502659ca6ace69937d7341c91.bin","251bfe06ec04f8c6f211706184d1750b.bin","25d41d993138301f9ce619170c4d59b1.bin","2fba6395d2c451e4907883c3d53e930a.bin","315d7d072d7265753d758423e6485cd4.bin","49471f691ccc502f8306855abf18fed6.bin","494f96f0026c40110eb30a8a4e643321.bin","49f6b50799704c89753b1c31b39f1e61.bin","51359cb9b61df46ea00088dd8b9a7964.bin","516c19e373f40dc5c676b312c239b336.bin","53ccf497861b2d8ba2425e42b3124673.bin","5889aa3ec6bd3763df67cd4ea7f275ae.bin","5e60dfa2b57d1019241f626d76f82a9e.bin","5f161ca7ae2d3ac02c96fcc2a865ce6a.bin","626b69e7faab55befe8fdf6fc2e5b43d.bin","6618f95e5b5fce28c9e5eca7d099ee88.bin","6fc1f9591849d5b53bc2f697bbc40d08.bin","7438db8ec09c01c3a77e5302004df9b8.bin","7e5913a3000b4a8f9e79751685c0a124.bin","8f2d79f46cc40297ffe040574d05075c.bin","9215fdfe3b4ef904ebd11cf8c5e33768.bin","92454937ff21a4f17945329fec15855f.bin","94726e73e2b6bc8377b9d9d3c46066f1.bin","a4f89e1577a67d7ac42589d596dd3eca.bin","aa12094f6f3f9de2b2c82869403b98b9.bin","aab82691c5544fa00031c50fce663e99.bin","b168152a1a3a1886cfeb7c5be08d1792.bin","bb4a177c9aed6377e9a6000810123faa.bin","bd6a095aa9deefae52a3b3228c550831.bin","d5e4678319c868a4a28e06029170aef8.bin","eb1d5a89e6c1272fc69e2f22e6d7a290.bin","ed779718dfefbe8cdcc1cfeb681f9aa6.bin","eeddf7d9650ef3ee35fc3eb0e361bcbf.bin","fa447bfb687038934825c1884619921f.bin"]);
const r68Roots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/050cfa7fe501b05f1c7ce47a9124eebf81039b65/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/3fc998d17630f089b7cf5daa69a94517ba7f96bd/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/e9d9959fdbe9031df4d9fa31da9f4cc7808c2907/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/eea9400317d7e490835b4b70f2015bbeb017c92f/"];
const r68Files = new Set(["166ea58092cd1a48daaeb3f614911d27.bin","19646766f066599db184aeee7dddca32.bin","22a69afb9a6a7ff67166e1a2b1c7a36f.bin","22d296a17db79fb80e106984a19c34f2.bin","2d7a9738d9e5fd1a6a315562116d5736.bin","33a53d0d126fae9936e0e8117b302bef.bin","3423ed28c4f2a39095cb74b19c195d8b.bin","3d137464a5d0b323457dda91a30b3824.bin","57c26b7ade878e1b562b7cc00d26eb85.bin","5a3603a7323baf71829d82ea78677895.bin","5c316ac15ce71bb71bdde5e65f0ccaf4.bin","61e9ade17b74a9568afd59440893b591.bin","68f216a2db5546da13e720cabbc99205.bin","7cea0be926fd626217bfa9801502beb1.bin","822aa3c8190210f52cfb5720eb30fda9.bin","891a1cb8d40ab4d91132398aa4f0bde3.bin","8db4718de287c165950a6c38fcf2a1ce.bin","98f190f3dbc9434b6d39287ad4e154ee.bin","a352f0bad187a099000fd4e61ff6543a.bin","b278f9e2df71d0132c604a8f445ba8ea.bin","b63a1f92e639deb31f3d274d31e6636e.bin","c215ec001569baf317ee34b5a78c313d.bin","c4ce89a89e106d67e639eb4d30a6d76f.bin","cba2fe332e145c265006d67c941d2ca4.bin","ccdc9dae72f95a6ce63fbc0db7442016.bin","cf8fb4de0c74555cbec01a90d1eeb035.bin","da6b613161f6d253cc25b5056ff9eea1.bin","e49df4f09575fc786e1b638dbfe79e2e.bin","e5359ab6a46989e2b2c6a3fbd88c6d00.bin","f3b22bdf014f40147bb532e9ab123a91.bin","f818baf92157847cac2b76450d241d50.bin","f86efbb36d05fed554fd3617e9265df0.bin","f8ccd82116ce842bff7f94f91695bbad.bin","fff78aa3c86ebb1f58d6d50254c04363.bin"]);
const r69Roots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/0b71122d2bb8f1cce0200621ac79b037d4a48214/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/c96ede1d6b1dcbd279bede35de4f19ff5bd7b4c2/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/453a7fa6246f23126e02c8f310e551943b0e3afc/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/0388f21ab72413f2a16c3187bdf4b0da196285f6/"];
const r69Files = new Set(["1d6f60adc00f09f44c9def5846b8c789.bin","412f48d032cfaab28df93709beb7c8db.bin","c4d51097f2ab7b8201b07052ecaf86cc.bin","ed4ad1eac45d987552e3a7ac0c6d29fa.bin"]);
const r71Roots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/d1bca4bcd56b3a8084f4d7e8e417232e7605c269/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/0470da5fb93ad910ea333f7eb76dfeddb933a50b/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/830b3b72d8a93bde5434ed4eb4fecdb120c9e678/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/c2f1ff70a77888c78bbae2340a04ea1fc3fa0d51/"];
const r71Files = new Set(["101f0a288e924daccc3c9c4c4e4525b7.bin","1964acf11fb12e9fd282b81a2a8e11e8.bin","1b7b4a3effc43c5d4f75d979cc3312d7.bin","4c5906437f15180e9569a0894ae573bd.bin","56267261e97ec9ca8e67deb409df3cff.bin","634040bf7616153668a765182748d917.bin","6c52800136b0da424d563ab829aaced8.bin","6fe919c3310618d147584ca9757cd42c.bin","745c4733f29cfe37444f9d2dc1956c38.bin","769ffe1bcbbc8a9f0546e681672a174b.bin","7bbfdcd679126bc49adf54f0dd6041c6.bin","b614fd04d0676637f0d836c274c70801.bin","bb21a6b64b067223455c1eee4a2a88ae.bin","df3592a91b52dbe6dabe7ae3569b2dd1.bin","e535db666a9a84c7fa4d22179328206a.bin","f188f3ad40a5664466a3f24b8824ce5c.bin","f65fdbde681dc690d508151c41dfaef6.bin"]);
const r72Roots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/7fa4a93cca3adc83cf3dfc5d382f93cafd4fddb5/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/f6234dd51e2f201bf698172dbb591c9b72eab59e/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/eb3e4fd451e09631f3bde96f75d6ef0d8fdd2a95/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/7a4591445c8e6a2aa9697bfc0491ec923a290d74/"];
const r72Files = new Set(["ff1cb54b71c01bc4f4bc7ab6bfbc8b4c.bin"]);
const r77Roots = ["https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/6a12dff0a904f11fd8ee180ef5fd70a87f147174/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/2597cec130beed46f7ea871522c7099add84c34c/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/8c5bfbb9e29a83b86ede63e787b3eec51f07c9c0/","https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/c25d0c2f48595154eba2cd4619f49aadd1da08ae/"];
const r77Files = new Set(["092c26880b929abd9bb2d53609521566.bin","0ebdcda874900788eba774f35d65a4af.bin","21c4e78441511d05eb26dcd21c236032.bin","3d80f0ad79650f8f0464f39042d28282.bin","3f543e6abfa062b4705d4b769428df5c.bin","491fac1a2546fb1a62028e5deb8192b3.bin","69d666f7b4d9a30570e7c54613e4cdb4.bin","6d5d3ca692c28da0ed3068cced4a5398.bin","7b2d6133d336d6e00fa78c532d623818.bin","80077168a924514e796899726823202f.bin","88a51b69ecd61978f278de200ff1638f.bin","912266798c899422b07c0f3b4255e714.bin","922b8b5f6f92397cfbcb5277b592b8f4.bin","96916e7a2d80a7c08dcc3d69c48efa00.bin","99caeba47e616448858af13568f4040f.bin","ae3540a39c8fa4bdd1c0cd085a79db5e.bin","af144226ba317d698b9a398498501f6c.bin","cc49b50036886637c44a9b49669daa93.bin","dabdf71cac1bada0e55ca2fa944de7e8.bin","e5bb77de94a9f917b7b14e2e6ae085ac.bin","e633293e00774dbeace35ab767947744.bin","e86f38e32374f19b01ae6f604ab67d94.bin","ee5b0978f7533fef8fe61a94bb8cf9b0.bin","f04c919b34634a4c5bce9c19ac1ff4b4.bin"]);
function downloadRoot(file,previous){const bucket=parseInt(file[0],16)%4;return r77Files.has(file)?r77Roots[bucket]:r72Files.has(file)?r72Roots[bucket]:r71Files.has(file)?r71Roots[bucket]:r69Files.has(file)?r69Roots[bucket]:r68Files.has(file)?r68Roots[bucket]:r58Files.has(file)?r58Roots[bucket]:r56Files.has(file)?r56Roots[bucket]:r55Files.has(file)?r55Roots[bucket]:r54Files.has(file)?r54Roots[bucket]:r52Files.has(file)?r52Roots[bucket]:r51Files.has(file)?r51Roots[file==="2e68fe08e1e0c7c055c1d19c57d9b28c.bin"?4:bucket]:r50Files.has(file)?r50Roots[bucket]:r49Files.has(file)?r49Roots[bucket]:r47Files.has(file)?r47Roots[bucket]:r46Files.has(file)?r46Roots[bucket]:r45Files.has(file)?r45Roots[bucket]:r43Files.has(file)?r43Roots[bucket]:r42Files.has(file)?r42Roots[bucket]:r41Files.has(file)?r41Roots[bucket]:r40Files.has(file)?r40Roots[bucket]:r39Files.has(file)?r39Roots[bucket]:r37Files.has(file)?r37Roots[bucket]:r35Files.has(file)?r35Roots[bucket]:r32Files.has(file)?r32Roots[bucket]:r31Files.has(file)?r31Roots[bucket]:r28Files.has(file)?r28Roots[bucket]:r27Files.has(file)?r27Roots[bucket]:r26Files.has(file)?r26Roots[bucket]:r25Files.has(file)?r25Roots[bucket]:r24Files.has(file)?r24Roots[bucket]:r23Files.has(file)?r23Roots[bucket]:r19Files.has(file)?r19Roots[bucket]:r18Files.has(file)?r18Roots[bucket]:r15Files.has(file)?r15Roots[bucket]:r14Files.has(file)?r14Roots[bucket]:r12Files.has(file)?r12Roots[bucket]:r11Files.has(file)?r11Roots[bucket]:r9Files.has(file)?r9Roots[bucket]:r8Files.has(file)?r8Roots[bucket]:r7Files.has(file)?r7Roots[bucket]:r6Files.has(file)?r6Roots[bucket]:previous;}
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
  if(!Array.isArray(catalog.photos)||!catalog.photos.length||!['media/cover-r3.bin','media/cover-r5.bin','media/cover-r6.bin','media/cover-r7.bin','media/cover-r8.bin','media/cover-r9.bin','media/cover-r11.bin','media/cover-r12.bin','media/cover-r14.bin','media/cover-r15.bin','media/cover-r18.bin','media/cover-r19.bin','media/cover-r23.bin','media/cover-r24.bin','media/cover-r25.bin','media/cover-r26.bin','media/cover-r54.bin'].includes(catalog.hero)) throw Error('Invalid gallery catalog.');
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
  const url=new URL(file,downloadRoot(file,printRoot));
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
      const url=new URL(record.release.asset,downloadRoot(record.release.asset,'https://raw.githubusercontent.com/Maraltabrizi1/tati-and-jay-wedding-gallery/90212b4920b38b5773722616435f051d084d5341/'));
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

