/* Работа без сети: страница открывается из памяти телефона, свежая версия скачивается в фоне к следующему запуску. */
const C='naladchik',L=['./','manifest.webmanifest','icon-180.png','icon-512.png'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(L.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(registration.scope))return;
 const k=q.mode==='navigate'?registration.scope:q.url,
 net=fetch(k,{cache:'no-cache'}).then(async r=>{if(r.ok)await(await caches.open(C)).put(k,r.clone());return r});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith(caches.open(C).then(c=>c.match(k)).then(m=>m||net))});
