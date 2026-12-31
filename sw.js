/* MathSoni: funciona sem internet. Com internet, sempre busca a versão mais nova. */
const C='mathsoni-v4',SDK=['https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js','https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore-compat.js'],PRE=['./','index.html','manifest.json','adm.html?v=1','info.html?v=1','quim.html?v=1','alim.html?v=1','edif.html?v=1','agro.html?v=1','icon-coruja-192.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all([...PRE.map(u=>fetch(u,{cache:'reload'}).then(r=>r.ok&&c.put(u,r)).catch(()=>0)),...SDK.map(u=>fetch(u,{mode:'no-cors'}).then(r=>c.put(u,r)).catch(()=>0))])))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=r.url;
 if(SDK.includes(u)){e.respondWith(caches.match(r).then(h=>h||fetch(r).then(x=>{const k=x.clone();caches.open(C).then(c=>c.put(r,k));return x})));return}
 if(!u.startsWith(self.location.origin))return;
 e.respondWith(fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok){const k=x.clone();caches.open(C).then(c=>c.put(r,k))}return x}).catch(()=>caches.match(r).then(h=>h||caches.match('./'))))});
