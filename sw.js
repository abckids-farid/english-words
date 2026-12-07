const PREFIX='words-';
const CACHE=PREFIX+'v10';
const CORE=["./","index.html","data.js","manifest.json","icon-180.png","icon-192.png","icon-512.png",
 "fonts/cairo-arabic.woff2","fonts/cairo-latin.woff2","fonts/inter-latin.woff2","fonts/midate.ttf",
 "audio/sfx/sfx_correct.mp3","audio/sfx/sfx_wrong.mp3","audio/sfx/tryagain_soft.mp3"];
const SCOPE=self.registration.scope;
const INDEX=SCOPE+'index.html';
const keyOf=u=>{const x=new URL(u,location.href);return x.origin+x.pathname+x.search};
const NET=['data.js','index.html','sw.js','manifest.json'];
const isNet=u=>NET.some(n=>u.pathname.endsWith(n));
self.addEventListener('install',e=>{
 e.waitUntil(caches.open(CACHE).then(c=>Promise.all(CORE.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))
  .then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
 e.waitUntil(caches.keys()
  .then(ks=>Promise.all(ks.filter(k=>k.indexOf(PREFIX)===0&&k!==CACHE).map(k=>caches.delete(k))))
  .then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
 const req=e.request;
 if(req.method!=='GET')return;
 const url=new URL(req.url);
 if(url.origin!==location.origin)return;
 const isDoc=req.mode==='navigate'||url.pathname.endsWith('/')||url.pathname.endsWith('.html');
 const k=keyOf(req.url);
 /* الصفحة والبيانات: من الشبكة الأول عشان أي تحديث يبان فورًا */
 if(isDoc||isNet(url)){
  e.respondWith(fetch(req).then(r=>{
   if(r&&r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(k,c)).catch(()=>{});}
   return r;
  }).catch(()=>caches.match(k).then(m=>m||(isDoc?(caches.match(INDEX).then(a=>a||caches.match(SCOPE))):null))));
  return;
 }
 /* الصوت والصور والخطوط: من الكاش الأول (ملفات ثابتة) */
 e.respondWith(caches.match(k).then(m=>{
  if(m)return m;
  return fetch(req).then(r=>{
   if(r&&r.ok&&r.type==='basic'){const c=r.clone();caches.open(CACHE).then(x=>x.put(k,c)).catch(()=>{});}
   return r;
  });
 }));
});
