/*
 * Album POC service worker — generated at build time by vite.config.js.
 * The precache list and a content hash are injected below. The app shell and
 * icons are cached so the PWA can start with no network. Music itself lives in
 * IndexedDB, not in the service worker cache.
 */
const PRECACHE = [
  "./assets/APEv2Parser-ZB_n16jv.js",
  "./assets/AbstractID3v1Parser-D4tBICCa.js",
  "./assets/AdtsFrameHeader-CCUnhywz.js",
  "./assets/AiffParser-BR4kyBsn.js",
  "./assets/AsfParser-dBpVpxmF.js",
  "./assets/CafParser-BUF0z_Mr.js",
  "./assets/DsdiffParser-F6qi2ELD.js",
  "./assets/DsfParser-nHjmMqAa.js",
  "./assets/EmbeddedID3v2-DykJu6Kt.js",
  "./assets/FlacParser-D6RG1c_A.js",
  "./assets/FlacStream-IK0_F7h6.js",
  "./assets/FrameParser-BHPs3bmo.js",
  "./assets/ID3v2Parser-B6HZh05a.js",
  "./assets/MP4Parser-JrNW9Xq7.js",
  "./assets/MatroskaParser-I3aNM8vj.js",
  "./assets/MpegParser-CpC7R8uU.js",
  "./assets/MusepackParser-Doofyix3.js",
  "./assets/OggParser-DoxHoJpy.js",
  "./assets/TokenizerView-lb0Sg7zh.js",
  "./assets/VorbisStream-Cmgddntu.js",
  "./assets/WavPackParser-BrFfhs1P.js",
  "./assets/WaveParser-BOcQKE4i.js",
  "./assets/core-BoBdoH4B.js",
  "./assets/id3v2-BzQ4XZPT.js",
  "./assets/index-CUbeWWZQ.css",
  "./assets/index-DKCI5mhT.js",
  "./assets/wav-DhHf_q2n.js",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./index.html",
  "./manifest.webmanifest"
];
const CACHE_NAME = 'album-poc-e7097addbd';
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
