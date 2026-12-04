/*
 * Album POC service worker — generated at build time by vite.config.js.
 * The precache list and a content hash are injected below. The app shell and
 * icons are cached so the PWA can start with no network. Music itself lives in
 * IndexedDB, not in the service worker cache.
 */
const PRECACHE = [
  "./assets/APEv2Parser-BNc_CR7s.js",
  "./assets/AbstractID3v1Parser-CBbci7S2.js",
  "./assets/AdtsFrameHeader-DAykkxDl.js",
  "./assets/AiffParser-BkV5JFRe.js",
  "./assets/AsfParser-nqBSwXKI.js",
  "./assets/CafParser-J5fphLY4.js",
  "./assets/DsdiffParser-UTe0SIHF.js",
  "./assets/DsfParser-BAv_EZKL.js",
  "./assets/EmbeddedID3v2-oQ-8XtQb.js",
  "./assets/FlacParser-DsxJHbYb.js",
  "./assets/FlacStream-Bt_oLrTo.js",
  "./assets/FrameParser-B63vSWvV.js",
  "./assets/ID3v2Parser-Cq10E1f6.js",
  "./assets/MP4Parser-COVuFYTa.js",
  "./assets/MatroskaParser-BfEIuMqT.js",
  "./assets/MpegParser-CiI5NSSa.js",
  "./assets/MusepackParser-C9-XYors.js",
  "./assets/OggParser-BwCvSe9V.js",
  "./assets/TokenizerView-BkKP_MuO.js",
  "./assets/VorbisStream-dh4e1BjX.js",
  "./assets/WavPackParser-Bhiq1Za2.js",
  "./assets/WaveParser-BPs1Url2.js",
  "./assets/core-Ysq63f_S.js",
  "./assets/id3v2-R4y37N1O.js",
  "./assets/index-BrGQR4D3.js",
  "./assets/index-DGCD9s4w.css",
  "./assets/wav-CUGXJgJo.js",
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
const CACHE_NAME = 'album-poc-0ef0662226';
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
