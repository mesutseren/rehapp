// RehApp Offline iOS PWA Service Worker (rehapp-pwa-v5.6.1)
const CORE_CACHE = 'rehapp-pwa-v5.6.1';
const MEDIA_CACHE = 'rehapp-pwa-media-v1';
const CORE_ASSETS = [
  "/rehapp/",
  "/rehapp/index.html",
  "/rehapp/manifest.json",
  "/rehapp/media-manifest.json",
  "/rehapp/apple-touch-icon.png",
  "/rehapp/icon-192.png",
  "/rehapp/icon-512.png",
  "/rehapp/favicon.ico",
  "/rehapp/_expo/static/js/web/index-02ecbc88d435706832dedf6866da66f6.js",
  "/rehapp/_expo/static/js/web/index-db775a15690b8a9b8053b728c0542ba3.js"
];
const LIGHT_MEDIA_ASSETS = [
  "/rehapp/assets/assets/body_pain_back_female_v3.3428f5c374502ec9006744e0b541269c.png",
  "/rehapp/assets/assets/body_pain_back_v3.bd56bffd63dc048c1b692bf009e4d8b8.png",
  "/rehapp/assets/assets/body_selector_female_v3.741aaddc28ea88fcb36edd2d01a842b8.png",
  "/rehapp/assets/assets/body_selector_v3.070c1e2038728ff819d3934e5de5a88f.png",
  "/rehapp/assets/assets/posters/diz_hafta_1_2.369667b99db3d7ad3d4261af2b3d63ed.jpg",
  "/rehapp/assets/assets/posters/diz_hafta_3_4.4d8f5b3fff5ec3cb2998e5bfeef31108.jpg",
  "/rehapp/assets/assets/posters/diz_hafta_5_6.fab8a1902c14be4bf8001c3adc708bef.jpg",
  "/rehapp/assets/assets/posters/diz_hafta_7_8.bda2ef14d5da01275f9ef6fa0287009e.jpg"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CORE_CACHE).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith('rehapp-pwa-') && k !== CORE_CACHE && k !== MEDIA_CACHE)
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
      .then(async () => {
        const conn = self.navigator && self.navigator.connection;
        if (conn && conn.saveData) return;
        const cache = await caches.open(MEDIA_CACHE);
        for (let i = 0; i < LIGHT_MEDIA_ASSETS.length; i += 6) {
          const batch = LIGHT_MEDIA_ASSETS.slice(i, i + 6);
          await Promise.all(
            batch.map((url) =>
              cache.match(url).then((hit) =>
                hit || fetch(url).then((res) => (res.ok ? cache.put(url, res).catch(() => null) : null)).catch(() => null)
              )
            )
          );
        }
      })
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const reqUrl = event.request.url;
  const isSameOrigin = reqUrl.startsWith(self.location.origin);

  // Network-first for HTML navigations so same-version hotfixes load immediately when online
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response && response.ok && isSameOrigin) {
            const copy = response.clone();
            caches.open(CORE_CACHE).then((cache) => cache.put(event.request, copy).catch(() => null));
          }
          return response;
        })
        .catch(() => caches.match('/rehapp/index.html'))
    );
    return;
  }

  const targetCache = reqUrl.includes('/assets/') ? MEDIA_CACHE : CORE_CACHE;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          if (response && response.ok && isSameOrigin) {
            const copy = response.clone();
            caches.open(targetCache).then((cache) => cache.put(event.request, copy).catch(() => null));
          }
          return response;
        })
        .catch(() => new Response('', { status: 504 }));
    })
  );
});
