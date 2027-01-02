const C="mydreamlife-v17",F=["./","index.html","manifest.json","icon-192.png","icon-512.png"];
oninstall=e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))};
onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!=C).map(n=>caches.delete(n)))).then(()=>clients.claim()));
onfetch=e=>{if(e.request.method!="GET")return;e.respondWith(fetch(e.request).then(r=>{const x=r.clone();caches.open(C).then(c=>c.put(e.request,x));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))};
