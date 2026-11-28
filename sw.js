const CACHE = 'police-committee-v5-active-recall-spaced-review-20261128';
const FILES = [
 './','./index.html','./manifest.webmanifest',
 './icons/icon-192.png','./icons/icon-512.png',
 './assets/p12.jpg','./assets/p13.jpg','./assets/p14.jpg','./assets/p15.jpg',
 './assets/p16.jpg','./assets/p17.jpg','./assets/p18.jpg','./assets/p19.jpg',
 './assets/p20.jpg','./assets/p21.jpg','./assets/p22.jpg','./assets/p23.jpg',
 './assets/p24.jpg','./assets/p25.jpg','./assets/p26.jpg','./assets/p27.jpg','./assets/p28.jpg'
];
self.addEventListener('install',event=>event.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(FILES);await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim()})()));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET')return;event.respondWith((async()=>{const c=await caches.open(CACHE);const hit=await c.match(event.request);if(hit)return hit;try{const r=await fetch(event.request);if(r.ok)await c.put(event.request,r.clone());return r}catch(e){return Response.error()}})())});
