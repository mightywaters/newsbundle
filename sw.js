/* News Bundle service worker: keeps the app itself available offline.
   News is fetched fresh each time (and remembered by the app for 15 minutes). */
const CACHE = 'newsbundle-v1';
const SHELL = ['./', 'index.html', 'app.js', 'sources.js', 'manifest.json', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'Chomsky.otf'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  const isFont = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (url.origin === location.origin || isFont) {
    // Network first for the app (so updates on GitHub show up), cache as backup.
    e.respondWith(
      fetch(e.request).then(r => {
        if (r && (r.ok || r.type === 'opaque')) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
        return r;
      }).catch(() => caches.match(e.request).then(m => m || caches.match('index.html')))
    );
  }
});
