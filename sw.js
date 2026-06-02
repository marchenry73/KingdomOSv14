self.addEventListener('install',e=>e.waitUntil(caches.open('kingdomos-v13').then(c=>c.addAll(['./','index.html','app.js','manifest.json','icons/icon.svg']))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
