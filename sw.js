const CACHE_NAME = 'colibri-releasevault-v1.3';
const ASSETS = [
  './',
  './index.html',
  './ru/',
  './ru/index.html',
  './de/',
  './de/index.html',
  './es/',
  './es/index.html',
  './zh/',
  './zh/index.html',
  './ja/',
  './ja/index.html',
  './ko/',
  './ko/index.html',
  './get/',
  './get/index.html',
  './legal/',
  './legal/index.html',
  './assets/rv-core.js',
  './assets/mark.svg',
  './manifest.webmanifest'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const reqUrl = new URL(event.request.url);
  if (reqUrl.origin !== self.location.origin) return;
  reqUrl.hash = '';
  const cleanKey = reqUrl.toString();
  event.respondWith(
    caches.match(cleanKey).then(cached => cached || caches.match(event.request)).then(res => {
      return res || fetch(event.request).then(netRes => {
        if (netRes && netRes.status === 200) {
          const clone = netRes.clone();
          caches.open(CACHE_NAME).then(c => c.put(cleanKey, clone));
        }
        return netRes;
      });
    })
  );
});
