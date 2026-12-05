/*
 * Album POC service worker — generated at build time by vite.config.js.
 * The precache list and a content hash are injected below. The app shell and
 * icons are cached so the PWA can start with no network. Music itself lives in
 * IndexedDB, not in the service worker cache.
 */
const PRECACHE = [
  "./assets/APEv2Parser-BYk8PY94.js",
  "./assets/AbstractID3v1Parser-Cz6rTvrW.js",
  "./assets/AdtsFrameHeader-BADE1lds.js",
  "./assets/AiffParser-CuQvboOY.js",
  "./assets/AsfParser-BRsG6Bcs.js",
  "./assets/CafParser-C6NH5x5D.js",
  "./assets/DsdiffParser-Dlok1euL.js",
  "./assets/DsfParser-BqLG2RNM.js",
  "./assets/EmbeddedID3v2-5Uk-d_lW.js",
  "./assets/FlacParser-B42g2_nA.js",
  "./assets/FlacStream-DJ7SYY7K.js",
  "./assets/FrameParser-BRJ2PCQd.js",
  "./assets/ID3v2Parser-BO_e_Ici.js",
  "./assets/MP4Parser-DQ1RLDaj.js",
  "./assets/MatroskaParser-CjXn8o7i.js",
  "./assets/MpegParser-CghCRuxJ.js",
  "./assets/MusepackParser-Db5jTU4h.js",
  "./assets/OggParser-CuCMk0DH.js",
  "./assets/TokenizerView-CDJmONfO.js",
  "./assets/VorbisStream-C4L4mXru.js",
  "./assets/WavPackParser-DeDYGJjy.js",
  "./assets/WaveParser-CHhaTyrw.js",
  "./assets/core-DqZUNQJj.js",
  "./assets/id3v2-CHbrbCA2.js",
  "./assets/index-3Ty6WQ3q.js",
  "./assets/index-B1w1Zv5c.css",
  "./assets/wav-BpNk5nMy.js",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./images/tompi-fy-logo.png",
  "./index.html",
  "./manifest.webmanifest"
];
const CACHE_PREFIX = 'album-poc-';
const CACHE_NAME = 'album-poc-d215dba69e';
const SCOPE = self.registration.scope;
const INDEX_URL = new URL('index.html', SCOPE).href;
const PRECACHED_URLS = new Set(PRECACHE.map((path) => new URL(path, SCOPE).href));

self.addEventListener('install', (event) => {
  // Cache the complete new shell before this worker can activate. Do NOT call
  // skipWaiting(): an open page continues using the old worker/cache (including
  // lazy-loaded hashed chunks) until all clients are gone. This keeps the
  // offline version internally consistent and avoids interrupting playback.
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      cache.addAll(PRECACHE.map((path) => new Request(new URL(path, SCOPE), { cache: 'reload' }))),
    ),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        // This origin is shared by other apps on GitHub Pages. Only remove
        // obsolete shell caches owned by this app; never touch unrelated caches.
        Promise.all(
          keys
            .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  let url;
  try {
    url = new URL(request.url);
  } catch {
    return;
  }
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(cacheFirstNavigation(request));
    return;
  }

  if (PRECACHED_URLS.has(url.href)) {
    event.respondWith(cacheFirst(request));
  }
});

async function cacheFirstNavigation(request) {
  // Serve the shell from THIS worker's versioned cache. It is only populated by
  // install(), which writes the whole matching precache set before the worker can
  // activate. Never overwrite it with an unpaired HTML response from the network:
  // that was the interrupted-update failure mode.
  const cache = await caches.open(CACHE_NAME);
  const index = await cache.match(INDEX_URL);
  if (index) return index;
  const exact = await cache.match(request);
  if (exact) return exact;
  // First load before a worker controls the page, or a cache miss: network only.
  try {
    return await fetch(request);
  } catch {
    return new Response('This app has not been cached yet. Connect to the network and reload once.', {
      status: 503,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);
  if (cached) return cached;
  return fetch(request);
}
