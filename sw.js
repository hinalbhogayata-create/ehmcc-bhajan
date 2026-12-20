// EHMCC भजन टीम — service worker: ऐप तुरंत खुले (फ़ोन में रखी कॉपी से), और पीछे से नया संस्करण ले आए
const C="ehmcc-v88",SHELL=["./","index.html","app.js","intro.js","nitya.js","firebase-config.js","app.webmanifest","fonts/fonts.css","fonts/kalam-intro.woff2","fonts/greatvibes-intro.woff2","img/banner.jpg","img/logo-256.jpg","img/icon-192.png"];
const CDN=/^https:\/\/(www\.gstatic\.com\/firebasejs\/|cdnjs\.cloudflare\.com\/ajax\/libs\/|cdn\.jsdelivr\.net\/npm\/[^/]+@\d)/;
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(SHELL.map(u=>fetch(new Request(u,{cache:"reload"})).then(r=>r.ok&&c.put(u,r)).catch(()=>{})))));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=="ehmcc-cdn").map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;const u=new URL(e.request.url);
 // fixed-version library files (Firebase, PDF, QR, OCR): keep forever after the first download
 if(CDN.test(u.href)){e.respondWith(caches.open("ehmcc-cdn").then(c=>c.match(e.request).then(h=>h||fetch(e.request).then(r=>{if(r.ok||r.type==="opaque")c.put(e.request,r.clone());return r}))));return}
 if(u.origin!==location.origin||u.pathname.endsWith("devlog.json"))return;
 // app files: answer at once from the phone's copy, refresh that copy in the background
 const key=e.request.mode==="navigate"?"./":e.request;
 e.respondWith(caches.open(C).then(c=>c.match(key,{ignoreSearch:true}).then(h=>{
  const net=fetch(e.request.mode==="navigate"?new Request("./",{cache:"no-cache"}):new Request(e.request.url,{cache:"no-cache"})).then(r=>{if(r.ok)c.put(key,r.clone());return r});
  if(h){e.waitUntil(net.catch(()=>{}));return h}return net.catch(()=>caches.match("./"))})))});
// tapping the LIVE notification opens the app
self.addEventListener("notificationclick",e=>{e.notification.close();const u=(e.notification.data&&e.notification.data.url)||"./";e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(l=>{for(const c of l){if("focus" in c){if(u!=="./"&&"navigate" in c)c.navigate(u).catch(()=>{});return c.focus()}}return self.clients.openWindow(u)}))});
// सुबह 8 बजे की भजन याद (GitHub से भेजी गई सूचना)
self.addEventListener("push",e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){d={body:e.data&&e.data.text()}}
 e.waitUntil(self.registration.showNotification(d.title||"EHMCC भजन टीम",{body:d.body||"",icon:"img/icon-192.png",badge:"img/icon-192.png",tag:d.tag||"ehmcc-remind",data:{url:d.url||"./#attend"}}))});
