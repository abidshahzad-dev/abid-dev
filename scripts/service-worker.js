/* The offline copy of the site. scripts/build-offline.mjs adds VERSION, PAGES, FILES and IMAGES above this line
   and writes the result to public/sw.js during every build. */

const CACHE = `site-${VERSION}`;

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      // All or nothing: if a file fails, the browser drops this version and tries again on the next visit.
      await cache.addAll(PAGES.map((path) => new Request(path, { cache: 'reload' })));
      await cache.addAll([...FILES, ...Object.values(IMAGES)]);
    })()
  );
});

// A new version waits until every tab of the old one is closed, so an open page never loses the files it still needs.
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      await Promise.all(names.filter((name) => name.startsWith('site-') && name !== CACHE).map((name) => caches.delete(name)));
      await self.clients.claim();
    })()
  );
});

const saved = async (path) => (await caches.open(CACHE)).match(path, { ignoreSearch: true, ignoreVary: true });

const offlineMessage = () =>
  new Response(
    '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>You are offline</title><body style="font-family:sans-serif;background:#050816;color:#e2e8f0;display:grid;place-items:center;min-height:100vh;margin:0;text-align:center"><main><h1>You are offline</h1><p>This page is not saved on your device.</p><p><a style="color:#818cf8" href="/">Go to the home page</a></p></main>',
    { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
  );

/** Pages: always the latest from the network, and the saved copy when there is none. */
async function page(request, path) {
  try {
    return await fetch(request);
  } catch {
    return (await saved(path)) ?? offlineMessage();
  }
}

/** Build files have a unique name per version, so a saved one is always right. Others are saved when first used. */
async function buildFile(request, path) {
  const found = await saved(path);
  if (found) return found;
  const response = await fetch(request);
  if (response.status === 200) await (await caches.open(CACHE)).put(path, response.clone());
  return response;
}

/** Project screenshots: the full picture online, the small saved copy offline. */
async function image(request, path) {
  try {
    return await fetch(request);
  } catch (error) {
    const small = await saved(IMAGES[path]);
    if (small) return small;
    throw error;
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  const path = url.pathname.length > 1 ? url.pathname.replace(/\/$/, '') : url.pathname;
  if (request.mode === 'navigate') event.respondWith(page(request, path));
  else if (path.startsWith('/_next/static/')) event.respondWith(buildFile(request, path));
  else if (IMAGES[path]) event.respondWith(image(request, path));
  else if (FILES.includes(path)) event.respondWith(fetch(request).catch(() => saved(path)));
});
