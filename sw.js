const cache='pyo-dk27-shell-97'
const assets=['./','index.html','manifest.webmanifest','style.css?v=50','lan/protected.mjs','lan/group-store.mjs','lan/unlock.mjs?v=97','app.bundle.js?v=97','lan/lp.mjs?v=97','lan/house.css?v=96','lan/house.mjs?v=96','lan/house-math.mjs?v=96','lan/house-store.mjs?v=96','lan/house-xlsx.mjs?v=95','lan/install.js?v=83','lan/app.css?v=94','lan/aram.css?v=85','lan/aram-ui.mjs?v=85','lan/aram.mjs?v=84','lan/aram-sky.svg?v=84','lan/challenge-coast.svg','lan/icon180.png','lan/icon192.png','lan/icon512.png']
const url=x=>new URL(x,self.registration.scope).href
const allowed=new Set(assets.map(url))
self.addEventListener('install',e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(assets.map(url))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('pyo-dk27-shell-')&&k!==cache).map(k=>caches.delete(k))))))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!allowed.has(e.request.url))return
 e.respondWith(fetch(e.request).catch(async()=>{
  if(e.request.mode==='navigate')return new Response('<!doctype html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>pYo offline</title><body style="background:#061927;color:#ecd299;font:20px system-ui;padding:8vw"><h1>pYo · Houstrup</h1><p>Du bist offline. Für persönliche Daten, Tipps und Buchungen brauchst du eine Verbindung.</p><a style="color:white" href="./">Erneut versuchen</a></body></html>',{headers:{'Content-Type':'text/html;charset=utf-8'}})
  return (await caches.match(e.request))||Response.error()
 }))
})
