const C='scaletune-v102',F=['./','./index.html','./xps10.html','./piano.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// network-first, and bypass the browser's HTTP cache for pages so a new version shows up right away
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const page=e.request.mode==='navigate'||/\.html?$|\/$/.test(new URL(e.request.url).pathname);
 e.respondWith(fetch(e.request,page?{cache:'no-store'}:{}).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))))});
