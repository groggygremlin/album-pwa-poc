/*
 * Album POC service worker — generated at build time by vite.config.js.
 * The precache list and a content hash are injected below. The app shell and
 * icons are cached so the PWA can start with no network. Music itself lives in
 * IndexedDB, not in the service worker cache.
 */
const PRECACHE = [
  "./assets/APEv2Parser-BRKVGaWs.js",
  "./assets/AbstractID3v1Parser-DkW-cpFX.js",
  "./assets/AdtsFrameHeader-D4z6WuEx.js",
  "./assets/AiffParser-ESJeNTdZ.js",
  "./assets/AsfParser-bs5eWwTM.js",
  "./assets/CafParser-CVmaESi_.js",
  "./assets/DsdiffParser-DuE_r2AE.js",
  "./assets/DsfParser-FWTWqDBN.js",
  "./assets/EmbeddedID3v2-ByoXekKk.js",
  "./assets/FlacParser-Dkpu-5I6.js",
  "./assets/FlacStream-DLqdTKK_.js",
  "./assets/FrameParser-B3aT8Sjl.js",
  "./assets/ID3v2Parser-4w3sB1Mk.js",
  "./assets/MP4Parser-CstXHwL_.js",
  "./assets/MatroskaParser-CJBp03dU.js",
  "./assets/MpegParser-CEbbF87V.js",
  "./assets/MusepackParser-BvsXmg0t.js",
  "./assets/OggParser-ryKz2FmJ.js",
  "./assets/TokenizerView-DnKWnfDB.js",
  "./assets/VorbisStream-C71P5c2E.js",
  "./assets/WavPackParser-0zw4DXo1.js",
  "./assets/WaveParser-macbqu7S.js",
  "./assets/core-BwRjz1QD.js",
  "./assets/id3v2-CdaysaKt.js",
  "./assets/index-B9HCfXW_.css",
  "./assets/index-v5sXR-hH.js",
  "./assets/wav-DcOIVMAf.js",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./index.html",
  "./manifest.webmanifest"
];
const CACHE_NAME = 'album-poc-c52938ad75';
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
