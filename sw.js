// Siempre la versión nueva de la app (red primero; sin red, lo guardado)
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;
 e.respondWith(fetch(e.request,{cache:'no-store'}).then(r=>{const c=r.clone();caches.open('nw5').then(k=>k.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
