// Lufinn Portfolio Service Worker — Offline Ready & Background Refresh
const CACHE_NAME = 'lufinn-portfolio-v14';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './404.html',
  './src/styles.css',
  './src/app.js',
  './manifest.json',
  './assets/logo.svg',
  './assets/avatar.png',
  './assets/logos/zcl-hub.svg',
  './assets/logos/zcl-teleport.svg',
  './assets/logos/zcl-remote.svg',
  './assets/logos/zcl-mind.svg',
  './assets/logos/zcl-study.svg',
  './assets/pwa/icon-192.png',
  './assets/pwa/icon-512.png',
  './assets/pwa/icon-maskable-512.png',
  './assets/pwa/apple-touch-icon.png',
  './assets/screenshots/capta-benchmark.png',
  './assets/screenshots/neorag-banner.png',
  './assets/screenshots/gnivol-ingame.jpg',
  './assets/screenshots/tim-may-moi.png',
  './assets/screenshots/hoi-nhan-file.png',
  './assets/screenshots/web-qr-khach.png',
  './assets/screenshots/tu-dong-hoa-cai-dat.png',
  './assets/screenshots/en-device-discovery.png',
  './assets/screenshots/en-receive-prompt.png',
  './assets/screenshots/en-web-guest.png',
  './assets/screenshots/en-transfer-settings.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.map((key) => (key !== CACHE_NAME ? caches.delete(key) : null)))
    )
  );
  self.clients.claim();
});

self.addEventListener('message', (event) => {
  if (!event.data || !event.data.type) return;
  if (event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const reqUrl = new URL(event.request.url);
  if (reqUrl.origin !== self.location.origin) return;

  const isNetworkFirst =
    event.request.mode === 'navigate' ||
    reqUrl.pathname.endsWith('.html') ||
    reqUrl.pathname.endsWith('.css') ||
    reqUrl.pathname.endsWith('.js');

  if (isNetworkFirst) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        fetch(event.request)
          .then((networkResponse) => {
            if (networkResponse && networkResponse.ok && networkResponse.status === 200) {
              cache.put(event.request, networkResponse.clone());
            }
            return networkResponse;
          })
          .catch(() =>
            cache.match(event.request).then((cachedResponse) => {
              if (cachedResponse) return cachedResponse;
              if (event.request.mode === 'navigate') {
                return caches.match('./index.html');
              }
              return undefined;
            })
          )
      )
    );
    return;
  }

  event.respondWith(
    caches.open(CACHE_NAME).then((cache) =>
      cache.match(event.request).then((cachedResponse) => {
        const networkFetch = fetch(event.request)
          .then((networkResponse) => {
            if (networkResponse && networkResponse.ok && networkResponse.status === 200) {
              cache.put(event.request, networkResponse.clone());
            }
            return networkResponse;
          })
          .catch(() => {
            if (event.request.mode === 'navigate') {
              return caches.match('./index.html');
            }
            return cachedResponse;
          });

        return cachedResponse || networkFetch;
      })
    )
  );
});
