// Offline copy of the site: the two pages are fetched fresh when online (and kept for offline); pictures, fonts and the
// rest come from the copy once seen, refreshed in the background. Sound clips always come from the network: the
// browser asks for them in ranges, which the cache can't keep.
const CACHE = 'nbajam-v1';
const CORE = ['./', 'codes.html', 'manifest.webmanifest', 'img/icon-192.png'];

self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || r.destination === 'audio' || r.headers.has('range') || r.url.includes('googletagmanager')) return;
  const put = res => { if (res.status === 200 || res.type === 'opaque') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); } return res; };
  if (r.mode === 'navigate') {   // a page: the network first, so updates show; the kept copy when offline
    e.respondWith(fetch(r).then(put).catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match('codes.html'))));
    return;
  }
  e.respondWith(caches.match(r).then(m => { const net = fetch(r, { cache: 'no-cache' }).then(put).catch(() => m); return m || net; }));
});
