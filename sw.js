/* Service worker da versão PWA: guarda o app inteiro no aparelho para funcionar sem internet.
   O scripts/pwa.mjs troca os marcadores __VERSION__ e __FILES__ a cada geração. */
const PREFIX = 'jogos-bernardo-';
const CACHE = PREFIX + "713d8c12b942";
const FILES = ["_expo/static/js/web/__common-add66319f1d80a355ebffe0e098f2882.js","_expo/static/js/web/__expo-metro-runtime-a75cbb0a3bb0b930e7b6db73a09a7b53.js","_expo/static/js/web/_layout-05a0ca457a8bb546ce5d6fce19514e75.js","_expo/static/js/web/entry-5c2c28b4caf7556746407d5b32f80249.js","_expo/static/js/web/index-bf0ee5c823ecf1a106e61c9dcee105a0.js","_expo/static/js/web/letras-149b58f01a0f440f60679bd0dff12af1.js","_expo/static/js/web/memoria-0a193040c138361fc35c8df3b9e81fdc.js","_expo/static/js/web/numeros-29bee0e63a56cb6725b28169c5376f23.js","_expo/static/js/web/pega-letra-2efb7cec7ea43745d8c70fe01f80c928.js","_expo/static/js/web/qual-animal-f00dd70f0c81e9fba11bfb81f1b1367a.js","assets/assets/acerto.73977636b308ca505101e38e52194b7c.wav","assets/assets/bichos/aranha.bdba547e40dc40817b16617843d5f866.png","assets/assets/bichos/baleia.e21d573d6695feedde0dd09280b783e3.png","assets/assets/bichos/borboleta.a106e55d985719422a191b22b7c459d7.png","assets/assets/bichos/cachorro.a49be6d393b29b21d526f3a0c9daf52c.png","assets/assets/bichos/camelo.63ae7a52d76ad325a77afb7e98f5bab1.png","assets/assets/bichos/canguru.b2ba3f00022d3877d760dae9115e9440.png","assets/assets/bichos/caracol.878e75778d09bcc83a02f58c96f742c3.png","assets/assets/bichos/caranguejo.580347875ddd6acf6dc5d59f7b2eaf52.png","assets/assets/bichos/cavalo.b3dd6ebedc71bcdfc7f82c2f1bc8323a.png","assets/assets/bichos/coelho.15128cb6aefa67aecc3547086ab2d381.png","assets/assets/bichos/coruja.60e1de8988be4f01246f9410be3283f0.png","assets/assets/bichos/dinossauro.897aa275fa656c4282858f64b158ca7d.png","assets/assets/bichos/elefante.05529799c191051cb7f04f795d1ed0c4.png","assets/assets/bichos/esquilo.c5d01bcb2e560fad243bd263b1575c76.png","assets/assets/bichos/flamingo.dc4e0ac186e119c8c993ac1621708474.png","assets/assets/bichos/galo.ffe7fe5c6af4033bdfffd32c71ad9c07.png","assets/assets/bichos/gato.cce49ac221a838708dd6272b69590ed5.png","assets/assets/bichos/girafa.6fac7d9b39ff4158c3add8975acf2fb6.png","assets/assets/bichos/golfinho.7b70accc2d9aa90575e13aca8ad090d7.png","assets/assets/bichos/hipopotamo.4a4cf77459b576f260b36517be5391c5.png","assets/assets/bichos/jacare.6847beefaa3bde0e5a724e103dfbfbc9.png","assets/assets/bichos/macaco.432f0082a5a00cde063d932a3d7c099b.png","assets/assets/bichos/morcego.a937f57cb11397f7dfcbda9a438760f6.png","assets/assets/bichos/ovelha.2dd57966a1f4a5773afdab833c9fc586.png","assets/assets/bichos/papagaio.04a677ae194dca3cf202f855d590a18e.png","assets/assets/bichos/pato.286f8a1833467b9303281427cf6ace55.png","assets/assets/bichos/peixe.fc777de2a40ee8a2bffbd834f87c7194.png","assets/assets/bichos/pinguim.700ed4fb45649f85664c2cc74a8b5e28.png","assets/assets/bichos/polvo.2d140938c21b591bf47abdb6e6115373.png","assets/assets/bichos/porco.c6d1580fa84864b988111f04db5d12fe.png","assets/assets/bichos/rato.8714e61bdca20b3440ec0794773c5ed1.png","assets/assets/bichos/rinoceronte.9c1ee44c26e52cd0e7245f84cf1c7c47.png","assets/assets/bichos/tartaruga.313beb5dbc9e5187665f22ee3f61425b.png","assets/assets/bichos/tubarao.869fae461a1b1d69fd239996aaf4f162.png","assets/assets/bichos/vaca.86e6a8a6ac2ffa55d3b935f1a0631085.png","assets/assets/erro.8e4213cf891ceef3837cb4fe2d841b4d.wav","assets/assets/flip.fa2edb94c89e7e87be61482731107db6.wav","assets/assets/sounds/abelha.440425aa1392d956b284d06556486808.m4a","assets/assets/sounds/cachorro.57f5a028a266cd06ab2dbcd93d50d703.m4a","assets/assets/sounds/cavalo.5837717ce5e16669d43d61ac77e3bfbc.m4a","assets/assets/sounds/galinha.d958f191a397720c53e6affedca1119c.m4a","assets/assets/sounds/gato.039b0d298e8ff3b9875412e20e7393d7.m4a","assets/assets/sounds/leao.632c42edd74d2307775f99b51e2cd0b7.m4a","assets/assets/sounds/macaco.c1236d7fa35a6ff078c81afc72da4ade.m4a","assets/assets/sounds/ovelha.c400c15687a71333aa25548555b089d2.m4a","assets/assets/sounds/pato.cd371a692d8a8c88a713c98f46dc78a2.m4a","assets/assets/sounds/porco.6023eb1b51004f57ac40699850d0a274.m4a","assets/assets/sounds/sapo.9e64cc88c2fe9ed9666b30d689a9bbb0.m4a","assets/assets/sounds/vaca.9f9c43663b57cd490a80cc024f7d9531.m4a","assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","creditos.txt","favicon.ico","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","./","manifest.json"];
const BASE = new URL('./', self.location).href;

self.addEventListener('install', (event) => {
  const requests = FILES.map((f) => new Request(new URL(f, BASE), { cache: 'reload' }));
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(requests)));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// A página pede a troca de versão só na abertura do app, nunca no meio de um jogo.
self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(BASE)) return;
  // Qualquer tela do app é a mesma página; o resto sai do que foi guardado.
  const wanted = request.mode === 'navigate' ? BASE : request;
  event.respondWith(
    caches
      .open(CACHE)
      .then((cache) => cache.match(wanted, { ignoreSearch: true }))
      .then((hit) => hit || fetch(request)),
  );
});
