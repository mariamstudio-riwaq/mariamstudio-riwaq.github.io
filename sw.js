const V = 'sanad-shell-v13';
const SHELL = ['./', './index.html', './style.css', './app.js', './config.js', './banner.jpg', './edge.jpg', './manifest.webmanifest', './icon-192.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V && k !== 'sanad-files').map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // data always live from the network
  if (u.pathname.indexOf('/files/') === 0) { // PDFs: only copies the reader saved on purpose for offline use; otherwise straight from the network
    e.respondWith(caches.open('sanad-files').then((c) => c.match(e.request.url)).then((hit) => hit || fetch(e.request)));
    return;
  }
  // network first so edits show up on the next open; the cache is only the offline fallback
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const c = r.clone(); caches.open(V).then((x) => x.put(e.request, c)); } return r; }).catch(() => caches.match(e.request)));
});
