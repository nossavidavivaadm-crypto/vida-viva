// Vida Viva — versão 20261206131057
const CACHE='vida-viva-20261206131057';
const FILES=["./", "index.html", "manifest.webmanifest", "vendor/react.js", "vendor/react-dom.js", "vendor/htm.js", "vendor/lucide.js", "fonts/fraunces-latin-400-normal.woff2", "fonts/fraunces-latin-500-normal.woff2", "fonts/nunito-sans-latin-600-normal.woff2", "fonts/fraunces-latin-500-italic.woff2", "fonts/nunito-sans-latin-800-normal.woff2", "fonts/fraunces-latin-400-italic.woff2", "fonts/nunito-sans-latin-400-normal.woff2", "fonts/nunito-sans-latin-700-normal.woff2", "icons/maskable-512.png", "icons/icon-192.png", "icons/apple-touch-icon.png", "icons/favicon-32.png", "icons/icon.svg", "icons/icon-512.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put('index.html',cp));return res}).catch(()=>caches.match('index.html')));return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r)));
});
