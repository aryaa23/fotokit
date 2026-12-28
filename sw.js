const C="fotokit-v41",A=["./","index.html","styles.css","js/core.js","js/kompres.js","js/pasfoto.js","js/format.js","js/bg.js","js/pdf.js","js/potong.js","js/gabung.js","js/kecilpdf.js","js/ocr.js","js/ttd.js","js/beranda.js","icon-baru-192.png","icon-baru-512.png","logo-baru.png","manifest.webmanifest"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("fotokit-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
 const u=new URL(e.request.url);
 if(u.hostname.endsWith("jsdelivr.net")||u.hostname.endsWith("imgly.com")){
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok){const salin=r.clone();caches.open("fotokit-model-ai").then(c=>c.put(e.request,salin))}return r})));
  return;
 }
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const salin=r.clone();caches.open(C).then(c=>c.put(e.request,salin))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:e.request.url.startsWith(self.location.origin)})))});
