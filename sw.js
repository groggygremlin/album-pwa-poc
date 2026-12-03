/*
 * Album POC service worker — generated at build time by vite.config.js.
 * The precache list and a content hash are injected below. The app shell and
 * icons are cached so the PWA can start with no network. Music itself lives in
 * IndexedDB, not in the service worker cache.
 */
const PRECACHE = [
  "./assets/APEv2Parser-DwCaSur-.js",
  "./assets/AbstractID3v1Parser-D-YqdFyL.js",
  "./assets/AdtsFrameHeader-Cpn3ANL5.js",
  "./assets/AiffParser-CMG0HGrf.js",
  "./assets/AsfParser-ChqoDRTZ.js",
  "./assets/CafParser-BUjL-TCH.js",
  "./assets/DsdiffParser-D8ewdZ0k.js",
  "./assets/DsfParser-B66inKws.js",
  "./assets/EmbeddedID3v2-DOmGaZCn.js",
  "./assets/FlacParser-DtQodh8S.js",
  "./assets/FlacStream-C9h83WiN.js",
  "./assets/FrameParser-B641vGLx.js",
  "./assets/ID3v2Parser-0EsVdoaS.js",
  "./assets/MP4Parser-BFWeclwL.js",
  "./assets/MatroskaParser-DTGBQtHy.js",
  "./assets/MpegParser-ol0eiz1o.js",
  "./assets/MusepackParser-BjIQarZ8.js",
  "./assets/OggParser-0oD91Rvw.js",
  "./assets/TokenizerView-DLNBy4VW.js",
  "./assets/VorbisStream-rDCfCepi.js",
  "./assets/WavPackParser-DczaK2-a.js",
  "./assets/WaveParser-oBF1vCNP.js",
  "./assets/core-CFR6yZfS.js",
  "./assets/id3v2-B_juXnnW.js",
  "./assets/index-C_iBwvAA.css",
  "./assets/index-DWRMlwLi.js",
  "./assets/wav-DOl9e5Vg.js",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./index.html",
  "./manifest.webmanifest"
];
const CACHE_NAME = 'album-poc-17fcf08e67';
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
