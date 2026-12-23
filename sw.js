// Tiene la scheda disponibile senza internet; con la rete scarica gli aggiornamenti in sottofondo.
const NOME='scheda-1';
const FILES=['./','figs.js','manifest.json','barlow-500.woff2','barlow-600.woff2','barlow-condensed-800.woff2','icona-180.png','icona-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(NOME).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  const key=e.request.mode==='navigate'?'./':e.request;
  e.respondWith(caches.open(NOME).then(async c=>{
    const old=await c.match(key);
    const net=fetch(e.request,{cache:'no-cache'}).then(async r=>{if(r.ok)await c.put(key,r.clone());return r});
    if(old){e.waitUntil(net.catch(()=>{}));return old}
    return net;
  }));
});
