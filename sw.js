// MyGuitar static distribution. Cache names and all URLs belong to this Pages scope.
const ROOT = new URL('./', self.location.href);
const CACHE = `myguitar-pages-${ROOT.pathname.replace(/[^a-z0-9]/gi, '-')}-c1b81d4320af755671c1`;
const PREFIX = CACHE.slice(0, CACHE.lastIndexOf('-') + 1);
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll([ROOT.href, new URL('index.html', ROOT).href])));
  self.skipWaiting();
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request, url = new URL(request.url);
  if (request.method !== 'GET' || request.headers.has('range') || url.origin !== ROOT.origin || !url.pathname.startsWith(ROOT.pathname)) return;
  const relative = url.pathname.slice(ROOT.pathname.length);
  if (relative.startsWith('api/') || relative.startsWith('__codex/')) return;
  const code = request.mode === 'navigate' || /^(?:assets|fonts|format|vendor)\//.test(relative);
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const saved = await cache.match(request);
    if (saved && !code) return saved;
    try {
      const response = await fetch(request);
      if (response.ok && response.type === 'basic') event.waitUntil(cache.put(request, response.clone()).catch(() => {}));
      return response;
    } catch (error) {
      if (saved) return saved;
      if (request.mode === 'navigate') return (await cache.match(new URL('index.html', ROOT).href)) || Response.error();
      throw error;
    }
  })());
});
