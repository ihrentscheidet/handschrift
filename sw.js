/* Offline-Speicher für die App auf dem Home-Bildschirm.
   Die Seite selbst: erst aus dem Netz (damit Updates ankommen), sonst aus dem Speicher.
   Vorlagen, Bibliotheken, Schriften und Bilder: aus dem Speicher, sonst aus dem Netz. */
const V = 'hs-v1';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable.png', 'apple-touch-icon.png',
  'templates/liniert.goodnotes', 'templates/kariert.goodnotes', 'templates/gepunktet.goodnotes'];
const LIBS = ['https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js', 'https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js',
  'https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Figtree:wght@400;500;600;700&display=swap'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(async c => {
    await c.addAll(CORE);
    await Promise.all(LIBS.map(u => fetch(u, { mode: 'cors' }).then(r => r.ok && c.put(u, r)).catch(() => { })));
  }).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const q = e.request;
  if (q.method !== 'GET') return;
  const u = new URL(q.url);
  const page = q.mode === 'navigate' || (u.origin === location.origin && /\/(index\.html)?$/.test(u.pathname));
  if (page) {
    e.respondWith(fetch(q).then(r => { if (r.ok) { const c = r.clone(); caches.open(V).then(ca => ca.put('index.html', c)) } return r })
      .catch(() => caches.match(q, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
    return;
  }
  const ours = u.origin === location.origin || /(^|\.)(cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)$/.test(u.hostname);
  if (!ours) return;
  e.respondWith(caches.match(q).then(hit => hit || fetch(q).then(r => {
    if (r.ok || r.type === 'opaque') { const c = r.clone(); caches.open(V).then(ca => ca.put(q, c)) }
    return r;
  })));
});
