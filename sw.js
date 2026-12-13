/* Service worker: guarda todos os arquivos para uso sem internet */
const CACHE = 'estudos-ima-v17';
const FILES = ['./','./index.html','./manifest.webmanifest','./plano-estudos.pdf',
  './data/port.js','./data/rlm.js','./data/adm.js','./data/leg.js','./data/esp1.js','./data/esp2.js','./data/banco.js','./data/flash.js','./data/metodo.js','./data/pod.js',
  './data/irga/base.js','./data/irga/leg.js','./data/irga/inf.js','./data/irga/esp.js','./data/irga/esp2.js','./data/irga/prova2013.js','./data/irga/flash.js','./data/irga/pod.js',
  './icons/icon-192.png','./icons/icon-512.png','./icons/maskable-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;            /* links externos (YouTube, Planalto) vão direto à internet */
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request).then(resp => {
    const copy = resp.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return resp;
  }).catch(() => caches.match('./index.html'))));
});
