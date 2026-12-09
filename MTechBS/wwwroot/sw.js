/* M-Tech service worker: makes the site installable and lets visited pages open offline.
   Pages: network first (always the latest), cached copy when offline.
   Styles, scripts, fonts and images: served from cache, refreshed in the background. */
const VERSION = 'mtech-v17';
const SCOPE = self.registration.scope;               // e.g. https://mathonsimm.github.io/M-Tech-Business-Solutions/
const CORE = ['', 'site.webmanifest', 'images/brand/mtech-logo.png', 'images/brand/icon-192.png'].map(p => SCOPE + p);

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  // never cache form posts or the backend; never cache Operations Centre data calls
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req).then(r => r || caches.match(SCOPE))));
    return;
  }
  if (/\.(css|js|woff2|png|jpe?g|webp|svg|ico)$/.test(url.pathname)) {
    e.respondWith(caches.open(VERSION).then(c => c.match(req).then(hit => {
      const net = fetch(req).then(res => { if (res.ok) c.put(req, res.clone()); return res; }).catch(() => hit);
      return hit || net;
    })));
  }
});
