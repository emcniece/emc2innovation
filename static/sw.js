/* eslint-env serviceworker */
/* eslint-disable no-restricted-globals -- self is the worker's global scope */
// Replaces the service worker that gatsby-plugin-offline used to install.
// Browsers that still have the old worker fetch this file when checking for
// updates; it clears the old caches, unregisters itself and reloads open tabs,
// so returning visitors stop seeing stale pages. Safe to delete once old
// visitors have had time to pick it up.
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.map((key) => caches.delete(key)));
      await self.registration.unregister();
      const windows = await self.clients.matchAll({ type: 'window' });
      windows.forEach((client) => client.navigate(client.url));
    })()
  );
});
