// Absichtlich leer: dieser Service Worker loescht sich selbst und alle Caches.
// Die App braucht offline keine Funktion, aber veraltete Caches haben mehrfach
// Aenderungen blockiert (08.12.). Deshalb: kein Caching mehr.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map(k => caches.delete(k)));
    await self.registration.unregister();
    const clients = await self.clients.matchAll();
    clients.forEach(c => c.navigate(c.url));
  })());
});
