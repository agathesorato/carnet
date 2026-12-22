// Garde la coquille de l'app dans le téléphone, pour qu'elle s'ouvre sans réseau.
const CACHE = 'aventures-1ff4f503500f', FICHIERS = ["app.webmanifest","assets/barlow-condensed-latin-600-normal-DepVgxBB.woff2","assets/index-CQm7dTnD.css","assets/index-fyTv-KtN.js","assets/schibsted-grotesk-latin-ext-wght-normal-hsMS0n0O.woff2","assets/schibsted-grotesk-latin-wght-normal-Bb8VGrTG.woff2","icone-180.png","icone-512.png","icone.svg","index.html"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS.map(f => new Request('./' + f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('aventures-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith((async () => { const c = await caches.open(CACHE); return (r.mode === 'navigate' ? await c.match('./index.html') : await c.match(r, { ignoreSearch: true })) ?? fetch(r); })());
});
