/*
 * Album POC service worker — generated at build time by vite.config.js.
 * The precache list and a content hash are injected below. The app shell and
 * icons are cached so the PWA can start with no network. Music itself lives in
 * IndexedDB, not in the service worker cache.
 */
const PRECACHE = [
  "./assets/APEv2Parser-YwePbjCU.js",
  "./assets/AbstractID3v1Parser-DPc7mwgV.js",
  "./assets/AdtsFrameHeader-BE-6hEkA.js",
  "./assets/AiffParser-ChjsRM_u.js",
  "./assets/AsfParser-B07mNJ4a.js",
  "./assets/CafParser-BQpcMI8W.js",
  "./assets/DsdiffParser-DeScLVET.js",
  "./assets/DsfParser-BBNbL6AB.js",
  "./assets/EmbeddedID3v2-BW6Gz421.js",
  "./assets/FlacParser-Bhzn5Ape.js",
  "./assets/FlacStream-BlucNF8C.js",
  "./assets/FrameParser-yyZI-uXO.js",
  "./assets/ID3v2Parser-DN9nsE8z.js",
  "./assets/MP4Parser-CrMNiUPi.js",
  "./assets/MatroskaParser-DCGDDu7_.js",
  "./assets/MpegParser-CZkarSaD.js",
  "./assets/MusepackParser-CadT1k4_.js",
  "./assets/OggParser-48GOhR3U.js",
  "./assets/TokenizerView-HCQmJ2i5.js",
  "./assets/VorbisStream-AShby7-C.js",
  "./assets/WavPackParser-avLD1CFR.js",
  "./assets/WaveParser-48kLoaAQ.js",
  "./assets/core-D8ElIbEJ.js",
  "./assets/id3v2-BGnFIL7R.js",
  "./assets/index-DGCD9s4w.css",
  "./assets/index-DkMOFhSG.js",
  "./assets/wav-DeatjHOO.js",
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
const CACHE_NAME = 'album-poc-aa420dc5c7';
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
