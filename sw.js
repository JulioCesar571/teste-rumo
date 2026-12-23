/* Rumo: modo offline (opcional). Guarda a página no aparelho. */
const VERSAO='rumo-unico-2026-12-22-2';
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSAO).then(c=>c.add('./')).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSAO).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(r.mode==='navigate'){
    e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(VERSAO).then(c=>c.put('./',cp));return res}).catch(()=>caches.match('./')));
  }
});
