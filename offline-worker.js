// Only serve explicitly downloaded, same-scope distribution assets.
const rootDB=self.registration.scope, prefixDB='db10:'+rootDB;
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const req=e.request,url=new URL(req.url);
 if(url.searchParams.has('download'))return;
 if(req.method!=='GET'||!url.href.startsWith(rootDB))return;
 const file=url.pathname.slice(new URL(rootDB).pathname.length)||'index.html';
 if(!/^(index\.html|db8-[\w.-]+|db8\.css|manifest\.webmanifest|icon-\d+\.png)$/.test(file))return;
 e.respondWith((async()=>{
  const meta=await caches.open(prefixDB+'meta'),ptr=await meta.match(rootDB+'active');
  if(ptr){const {name}=await ptr.json();const c=await caches.open(name),res=await c.match(rootDB+file);if(res)return res}
  return fetch(req)
 })());
});
