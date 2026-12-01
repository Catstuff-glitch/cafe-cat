// Mandula's Café offline cache. Bump V with each app version.
const V='cafe-2.17.4';
const FILES=['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './maskable-512.png', './apple-touch-icon.png', './pussycat1.svg', './pussycat10.svg', './pussycat11.svg', './pussycat12.svg', './pussycat13.svg', './pussycat14.svg', './pussycat15.svg', './pussycat16.svg', './pussycat17.svg', './pussycat18.svg', './pussycat19.svg', './pussycat2.svg', './pussycat20.svg', './pussycat21.svg', './pussycat22.svg', './pussycat23.svg', './pussycat24.svg', './pussycat25.svg', './pussycat26.svg', './pussycat27.svg', './pussycat28.svg', './pussycat29.svg', './pussycat3.svg', './pussycat30.svg', './pussycat31.svg', './pussycat4.svg', './pussycat5.svg', './pussycat6.svg', './pussycat7.svg', './pussycat8.svg', './pussycat9.svg'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).catch(()=>{}))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  // the page itself: try the network first so updates arrive, fall back to the saved copy offline
  if(r.mode==='navigate'||r.url.endsWith('.html')||r.url.endsWith('/')||r.url.includes('.webmanifest')||r.url.endsWith('sw.js')){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put(r,c));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))));return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put(r,c));return res})))});
