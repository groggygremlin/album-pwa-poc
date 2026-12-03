/*
 * Album POC service worker — generated at build time by vite.config.js.
 * The precache list and a content hash are injected below. The app shell and
 * icons are cached so the PWA can start with no network. Music itself lives in
 * IndexedDB, not in the service worker cache.
 */
const PRECACHE = [
  "./assets/APEv2Parser-C5QsBWx2.js",
  "./assets/AbstractID3v1Parser-DALZu9oN.js",
  "./assets/AdtsFrameHeader-C791YRt8.js",
  "./assets/AiffParser-kxVIjG8j.js",
  "./assets/AsfParser-C3M2cVOH.js",
  "./assets/CafParser-D8stxzOz.js",
  "./assets/DsdiffParser-BXZbJ8CY.js",
  "./assets/DsfParser-CXiFxGq_.js",
  "./assets/EmbeddedID3v2-tuVSSTGW.js",
  "./assets/FlacParser-tkA4qnSb.js",
  "./assets/FlacStream-CdbeERuX.js",
  "./assets/FrameParser-CFVaZ7yf.js",
  "./assets/ID3v2Parser-BcvRGYSp.js",
  "./assets/MP4Parser-BXH1vqpR.js",
  "./assets/MatroskaParser-Dct5xoBr.js",
  "./assets/MpegParser-CSQonMtG.js",
  "./assets/MusepackParser-B4-xw8Wg.js",
  "./assets/OggParser-DTBhqWcy.js",
  "./assets/TokenizerView-_m_p3y54.js",
  "./assets/VorbisStream-DlZkbkXw.js",
  "./assets/WavPackParser-Duw0nLh1.js",
  "./assets/WaveParser-Dp2vp74g.js",
  "./assets/core-Cj8aSrnE.js",
  "./assets/id3v2-Bk_Zx3I0.js",
  "./assets/index-B6JlFkNY.js",
  "./assets/index-B9yaO1_D.css",
  "./assets/wav-DU5pXiHA.js",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./index.html",
  "./manifest.webmanifest"
];
const CACHE_NAME = 'album-poc-cae6f4e6ee';
const SCOPE = self.registration.scope;
const INDEX_URL = new URL('index.html', SCOPE).href;
const PRECACHED_URLS = new Set(PRECACHE.map((path) => new URL(path, SCOPE).href));

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        cache.addAll(PRECACHE.map((path) => new Request(new URL(path, SCOPE), { cache: 'reload' }))),
      )
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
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
    event.respondWith(networkFirstNavigation(request));
    return;
  }

  if (PRECACHED_URLS.has(url.href)) {
    event.respondWith(cacheFirst(request));
  }
});

async function networkFirstNavigation(request) {
  try {
    const response = await fetch(request);
    if (response && response.ok) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(INDEX_URL, response.clone()).catch(() => {});
    }
    return response;
  } catch {
    const cache = await caches.open(CACHE_NAME);
    const index = await cache.match(INDEX_URL);
    if (index) return index;
    const exact = await cache.match(request);
    if (exact) return exact;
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
