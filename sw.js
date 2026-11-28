const CACHE = 'police-committee-v3-card-20261128';
const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './assets/p12.jpg',
  './assets/p13.jpg',
  './assets/p14.jpg',
  './assets/p15.jpg',
  './assets/p16.jpg',
  './assets/p17.jpg',
  './assets/p18.jpg',
  './assets/p19.jpg',
  './assets/p20.jpg',
  './assets/p21.jpg',
  './assets/p22.jpg',
  './assets/p23.jpg',
  './assets/p24.jpg',
  './assets/p25.jpg',
  './assets/p26.jpg',
  './assets/p27.jpg',
  './assets/p28.jpg'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(FILES);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(request);
    if (cached) return cached;

    try {
      const response = await fetch(request);
      if (response.ok) await cache.put(request, response.clone());
      return response;
    } catch (error) {
      return cached || Response.error();
    }
  })());
});
