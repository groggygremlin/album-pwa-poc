/*
 * Album POC service worker — generated at build time by vite.config.js.
 * The precache list and a content hash are injected below. The app shell and
 * icons are cached so the PWA can start with no network. Music itself lives in
 * IndexedDB, not in the service worker cache.
 */
const PRECACHE = [
  "./assets/APEv2Parser-cFDFT5GI.js",
  "./assets/AbstractID3v1Parser-BHxakUEA.js",
  "./assets/AdtsFrameHeader-CNTpHeo8.js",
  "./assets/AiffParser-_0P5m6q_.js",
  "./assets/AsfParser-gKh6GEmD.js",
  "./assets/CafParser-BXhV1SO8.js",
  "./assets/DsdiffParser-CZ2i1PQ-.js",
  "./assets/DsfParser-DcDkLr4B.js",
  "./assets/EmbeddedID3v2-CF1byw22.js",
  "./assets/FlacParser-B7Ky765o.js",
  "./assets/FlacStream-D5HdGaCw.js",
  "./assets/FrameParser-mh5MVWpb.js",
  "./assets/ID3v2Parser-C_Ndu_VR.js",
  "./assets/MP4Parser-C_FnvTlj.js",
  "./assets/MatroskaParser-DCOGOwZ_.js",
  "./assets/MpegParser-CRzBDmyg.js",
  "./assets/MusepackParser-DQp4ga_Y.js",
  "./assets/OggParser-EIoobca1.js",
  "./assets/TokenizerView-DT4JjONj.js",
  "./assets/VorbisStream-K5WBkoAr.js",
  "./assets/WavPackParser-g_FLQSi9.js",
  "./assets/WaveParser-DWyJBuau.js",
  "./assets/core-CglhB7bj.js",
  "./assets/id3v2-FwgZhppZ.js",
  "./assets/index-9T9J2EbT.js",
  "./assets/index-B9yaO1_D.css",
  "./assets/wav-Co2WTABu.js",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./index.html",
  "./manifest.webmanifest"
];
const CACHE_NAME = 'album-poc-a2ccca98a4';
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
