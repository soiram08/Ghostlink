const CACHE = 'ghostlink-v1';
const LOCAL = ['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./icon-512-maskable.png','./icon-180.png'];
const CDN = [
  'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/gif.js/0.2.0/gif.js',
  'https://cdnjs.cloudflare.com/ajax/libs/gif.js/0.2.0/gif.worker.js'
];
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await Promise.allSettled(LOCAL.map(u => c.add(u)));
    await Promise.allSettled(CDN.map(async u => {
      try { const r = await fetch(u, {mode:'no-cors'}); await c.put(u, r); } catch(_){}
    }));
    self.skipWaiting();
  })());
});
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', e => {
  e.respondWith((async () => {
    const hit = await caches.match(e.request);
    if (hit) return hit;
    try {
      const res = await fetch(e.request);
      return res;
    } catch(_) {
      return hit || Response.error();
    }
  })());
});
