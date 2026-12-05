// Makes repeat visits load at once without ever pinning an old version of the site.
// - Pages and files (the CV): network first, so a new version shows up on the next visit; the
//   cached copy is only used when the network is slow (over 2.5 s) or offline.
// - Build files under /_astro/ have a content hash in their name, so a name never changes
//   meaning: served straight from the cache. Only the newest 120 are kept.
// - Other files (favicon, share image): served from the cache, refreshed in the background.
// Other projects hosted on this origin (/<repo>/ pages) are never touched.
// Bump VERSION to drop every cache this worker made.
const VERSION = 'v2';
const PREFIX = 'rrr-';
const PAGES = `${PREFIX}pages-${VERSION}`;
const ASSETS = `${PREFIX}assets-${VERSION}`;
const FILES = `${PREFIX}files-${VERSION}`;
const OURS = /^\/(?:$|index\.html$|404\.html$|research(?:\/|$)|projects(?:\/|$)|_astro\/|files\/|favicon-\d+\.png$|apple-touch-icon\.png$|og\.png$)/;

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keep = [PAGES, ASSETS, FILES];
      for (const key of await caches.keys()) if (key.startsWith(PREFIX) && !keep.includes(key)) await caches.delete(key);
      if (self.registration.navigationPreload) await self.registration.navigationPreload.enable();
      await self.clients.claim();
    })(),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || req.headers.has('range')) return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || !OURS.test(url.pathname)) return;
  if (req.mode === 'navigate') event.respondWith(networkFirst(event, PAGES, event.preloadResponse));
  else if (url.pathname.startsWith('/_astro/')) event.respondWith(cacheFirst(req));
  else if (url.pathname.startsWith('/files/')) event.respondWith(networkFirst(event, FILES));
  else event.respondWith(staleWhileRevalidate(event));
});

// the page hands over the build files it already loaded, so the first visit fills the cache too
self.addEventListener('message', (event) => {
  if (event.data?.type !== 'warm' || !Array.isArray(event.data.urls)) return;
  event.waitUntil(
    (async () => {
      const cache = await caches.open(ASSETS);
      for (const u of event.data.urls) {
        const url = new URL(u, self.location.origin);
        if (url.origin !== self.location.origin || !url.pathname.startsWith('/_astro/') || (await cache.match(url))) continue;
        try {
          const res = await fetch(url);
          if (res.ok) await cache.put(url, res);
        } catch {}
      }
      await trim(cache, 120);
    })(),
  );
});

async function networkFirst(event, name, preload) {
  const cache = await caches.open(name);
  const net = (async () => {
    const res = (await preload) || (await fetch(event.request));
    if (res.ok && res.type === 'basic') await cache.put(event.request, res.clone());
    return res;
  })();
  event.waitUntil(net.catch(() => {}));
  try {
    return await Promise.race([net, new Promise((_, reject) => setTimeout(reject, 2500))]);
  } catch {
    return (await cache.match(event.request, { ignoreSearch: true })) || net;
  }
}

async function cacheFirst(req) {
  const cache = await caches.open(ASSETS);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) {
    await cache.put(req, res.clone());
    trim(cache, 120);
  }
  return res;
}

async function staleWhileRevalidate(event) {
  const cache = await caches.open(FILES);
  const hit = await cache.match(event.request);
  const net = fetch(event.request).then(async (res) => {
    if (res.ok) await cache.put(event.request, res.clone());
    return res;
  });
  if (!hit) return net;
  event.waitUntil(net.catch(() => {}));
  return hit;
}

// keys come back oldest first, so trimming drops builds the site no longer uses
async function trim(cache, max) {
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - max; i++) await cache.delete(keys[i]);
}
