const C="fotokit-v35",A=["./","index.html","styles.css","js/core.js","js/kompres.js","js/pasfoto.js","js/format.js","js/bg.js","js/pdf.js","js/potong.js","js/gabung.js","js/kecilpdf.js","js/ocr.js","js/ttd.js","js/beranda.js","icon-192.png","icon-512.png","manifest.webmanifest"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(fetch(e.request).then(r=>{const salin=r.clone();caches.open(C).then(c=>c.put(e.request,salin));return r}).catch(()=>caches.match(e.request)))});
