// Keeps the page working offline. The newest version is used whenever there is a connection.
const CACHE = 'harmony-2', FILES = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'sounds.json'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('harmony-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), font = u.host === 'fonts.googleapis.com' || u.host === 'fonts.gstatic.com';
  if (e.request.method !== 'GET' || (u.origin !== location.origin && !font)) return;
  const key = e.request.mode === 'navigate' ? new URL('./', self.registration.scope).href : e.request.url;
  e.respondWith(caches.open(CACHE).then(async c => {
    const old = await c.match(key);
    if (font && old) return old;
    const fresh = fetch(e.request).then(r => { if (r.ok || r.type === 'opaque') c.put(key, r.clone()); return r; });
    if (!old) return fresh;
    fresh.catch(() => {});
    return Promise.race([fresh.catch(() => old), new Promise(y => setTimeout(() => y(old), 4000))]);
  }));
});
