// Macht die Seite auch ohne Internet nutzbar. Gespeichert werden nur Seite und Symbol, keine Beträge.
const LAGER = 'konten-seite', DATEIEN = ['./', 'icon.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(LAGER).then(c => c.addAll(DATEIEN))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(a => {
    if (a.ok) { const k = a.clone(); e.waitUntil(caches.open(LAGER).then(c => c.put(e.request, k))); }
    return a;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(a => a || caches.match('./'))));
});
