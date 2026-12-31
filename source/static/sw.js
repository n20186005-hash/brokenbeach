// Retire the legacy offline page shell so errors and consent retain current network behaviour.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>/broken|bb-/i.test(k)).map(k=>caches.delete(k)))).then(()=>self.registration.unregister())));

// During retirement, never substitute a cached homepage for a map navigation.
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||req.mode!=='navigate'||url.origin!==self.location.origin||
    !/^\/(?:id\/)?travel-map(?:\.html|\/(?:index\.html)?)?$/.test(url.pathname))return;
 event.respondWith(fetch(req,{cache:'no-store'}).catch(()=>new Response(
  url.pathname.startsWith('/id/')?'Peta sementara tidak tersedia.':'Map temporarily unavailable.',
  {status:503,headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store'}}
 )));
});
