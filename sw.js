/* Service worker: guarda todos os arquivos para uso sem internet */
const CACHE = 'estudos-ima-v25';
const FILES = ['./','./index.html','./manifest.webmanifest','./plano-estudos.pdf',
  './data/port.js','./data/rlm.js','./data/adm.js','./data/leg.js','./data/esp1.js','./data/esp2.js','./data/banco.js','./data/flash.js','./data/metodo.js','./data/pod.js',
  './data/irga/base.js','./data/irga/leg.js','./data/irga/inf.js','./data/irga/esp.js','./data/irga/esp2.js','./data/irga/prova2013.js','./data/irga/flash.js','./data/irga/pod.js',
  './data/sefaz/base.js','./data/sefaz/gerais.js','./data/sefaz/adm.js','./data/sefaz/trib.js','./data/sefaz/rs.js','./data/sefaz/cont.js','./data/sefaz/banco.js','./data/sefaz/flash.js','./data/sefaz/pod.js',
  './data/atre/base.js','./data/atre/gerais.js','./data/atre/juridicas.js','./data/atre/fiscal.js','./data/atre/flash.js','./data/atre/pod.js',
  './data/cmpa/base.js','./data/cmpa/leg.js','./data/cmpa/esp.js','./data/cmpa/gestao.js','./data/cmpa/red.js','./data/cmpa/assist.js','./data/cmpa/assess.js','./data/bcb/base.js','./data/bcb/gerais.js','./data/bcb/dir.js','./data/bcb/gestao.js','./data/bcb/log.js','./data/bcb/afo.js','./data/bcb/seg.js','./data/bcb/red.js','./data/bcb/tecnico.js','./data/rfb/base.js','./data/rfb/gerais.js','./data/rfb/dados.js','./data/rfb/dir.js','./data/rfb/agp.js','./data/rfb/cont.js','./data/rfb/trib.js','./data/rfb/prev.js','./data/rfb/legt.js','./data/rfb/legt2.js','./data/rfb/adu.js','./data/rfb/disc.js','./data/rfb/analista.js','./data/furb2.js',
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
