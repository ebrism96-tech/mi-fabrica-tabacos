/* Mi Fábrica de Tabacos — Service Worker v13 */
const CACHE_PREFIX = 'mi-fabrica-tabacos-';
const CACHE_NAME = `${CACHE_PREFIX}v13`;
const SCOPE_URL = new URL(self.registration.scope);
const APP_ROOT = new URL('./', SCOPE_URL).href;
const APP_SHELL = new URL('./index.html', SCOPE_URL).href;
const ASSETS = [
  APP_ROOT,
  APP_SHELL,
  new URL('./manifest.webmanifest', SCOPE_URL).href,
  new URL('./icon-192.png', SCOPE_URL).href,
  new URL('./icon-512.png', SCOPE_URL).href
];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(ASSETS);
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith(CACHE_PREFIX) && k !== CACHE_NAME).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});
async function navigation(request) {
  try {
    const response = await fetch(request);
    if (response && response.ok) {
      const cache = await caches.open(CACHE_NAME);
      await cache.put(APP_SHELL, response.clone());
    }
    return response;
  } catch (_) {
    const cache = await caches.open(CACHE_NAME);
    return (await cache.match(APP_SHELL)) || (await cache.match(APP_ROOT)) || Response.error();
  }
}
async function asset(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);
  if (cached) return cached;
  try {
    const response = await fetch(request);
    if (response && response.ok && response.type === 'basic') await cache.put(request, response.clone());
    return response;
  } catch (_) { return Response.error(); }
}
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== SCOPE_URL.origin || !url.href.startsWith(SCOPE_URL.href)) return;
  event.respondWith(request.mode === 'navigate' ? navigation(request) : asset(request));
});
