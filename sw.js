/* Insinya has moved. This replaces the old service worker at this address: it removes the app files saved
   for offline use here, then lets the page go to the new address. Copyright (C) 2026 Ryan Greg. GNU AGPL v3 or later. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return /^(stamp-admin-|class-status-shared-)/.test(k); })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.registration.unregister(); })
    .then(function () { return self.clients.matchAll({ type: 'window' }); })
    .then(function (cs) { cs.forEach(function (c) { try { c.navigate(c.url); } catch (x) {} }); }));
});
