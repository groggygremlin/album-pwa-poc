/*
 * Album POC service worker — generated at build time by vite.config.js.
 * The precache list and a content hash are injected below. The app shell and
 * icons are cached so the PWA can start with no network. Music itself lives in
 * IndexedDB, not in the service worker cache.
 */
const PRECACHE = [
  "./assets/APEv2Parser-B0jp__BY.js",
  "./assets/AbstractID3v1Parser-DWGHpnXg.js",
  "./assets/AdtsFrameHeader-BXhu6ySE.js",
  "./assets/AiffParser-OmUe8Zqc.js",
  "./assets/AsfParser-Cc1bmZhp.js",
  "./assets/CafParser-CUr0SFaw.js",
  "./assets/DsdiffParser-DGHYW1wR.js",
  "./assets/DsfParser-BD_Zb23V.js",
  "./assets/EmbeddedID3v2-x5L8KZRu.js",
  "./assets/FlacParser-CmEPrsCU.js",
  "./assets/FlacStream-C3Ds_IoC.js",
  "./assets/FrameParser-CDlVVKn1.js",
  "./assets/ID3v2Parser-DG8d--vL.js",
  "./assets/MP4Parser-BKts2sIH.js",
  "./assets/MatroskaParser-CZWm5Upu.js",
  "./assets/MpegParser-Bscb1KPS.js",
  "./assets/MusepackParser-CGYVi_1F.js",
  "./assets/OggParser-BCE86Hae.js",
  "./assets/TokenizerView-CEQfngek.js",
  "./assets/VorbisStream-BktimGbA.js",
  "./assets/WavPackParser-3vPRCsJW.js",
  "./assets/WaveParser-C5TTBkja.js",
  "./assets/core-D8WdZiV9.js",
  "./assets/id3v2-CdNdIqYl.js",
  "./assets/index-C-K7Gt2R.js",
  "./assets/index-DhRS6qrO.css",
  "./assets/wav-B8gRtfSn.js",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./index.html",
  "./manifest.webmanifest"
];
const CACHE_NAME = 'album-poc-d24c441648';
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
