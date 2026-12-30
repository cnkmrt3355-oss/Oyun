const F=['./','index.html','ulkeler.js','arazi-1.js','arazi-2.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open('oyun').then(c=>c.addAll(F))));
// internet varsa yeni sürüm, yoksa cihazdaki kopya
self.addEventListener('fetch',e=>{if(new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open('oyun').then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
