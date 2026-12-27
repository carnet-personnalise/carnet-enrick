const NOM="carnet-enrick-v9-1";
const FICHIERS=["./","./index.html","./manifest.json","./Icone-Vie-Partagee-192.png","./Icone-Vie-Partagee-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(NOM).then(c=>c.addAll(FICHIERS)));self.skipWaiting();});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==NOM).map(x=>caches.delete(x)))));self.clients.claim();});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(NOM).then(ch=>ch.put(e.request,c));return r;}).catch(()=>caches.match(e.request).then(r=>r||caches.match("./index.html"))));
});
