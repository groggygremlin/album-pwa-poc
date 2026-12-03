/*
 * Album POC service worker — generated at build time by vite.config.js.
 * The precache list and a content hash are injected below. The app shell and
 * icons are cached so the PWA can start with no network. Music itself lives in
 * IndexedDB, not in the service worker cache.
 */
const PRECACHE = [
  "./assets/APEv2Parser-F5WpMDmP.js",
  "./assets/AbstractID3v1Parser-DYSdTf3X.js",
  "./assets/AdtsFrameHeader-BjxZWv4A.js",
  "./assets/AiffParser-DIhsB5wR.js",
  "./assets/AsfParser-ZJbWxZqK.js",
  "./assets/CafParser-BN-Bv6J7.js",
  "./assets/DsdiffParser-CDJtuq9e.js",
  "./assets/DsfParser-DOPE9nQ6.js",
  "./assets/EmbeddedID3v2-CYNC9VCr.js",
  "./assets/FlacParser-DndIfvUU.js",
  "./assets/FlacStream-Bnya8r5p.js",
  "./assets/FrameParser-5JJzpdIb.js",
  "./assets/ID3v2Parser-ELANKHFR.js",
  "./assets/MP4Parser-CRSS5WVx.js",
  "./assets/MatroskaParser-DFnhr-l_.js",
  "./assets/MpegParser-DCd4OnVo.js",
  "./assets/MusepackParser-BJ9jJF8d.js",
  "./assets/OggParser-BWxFnew9.js",
  "./assets/TokenizerView-Boy77Nh7.js",
  "./assets/VorbisStream-CmWlmjaf.js",
  "./assets/WavPackParser-CmzjoOFK.js",
  "./assets/WaveParser-NHTGtPM9.js",
  "./assets/core-BYQiJPSs.js",
  "./assets/id3v2-CxKPa11J.js",
  "./assets/index-CUbeWWZQ.css",
  "./assets/index-j7QBpvox.js",
  "./assets/wav-C5uolXoP.js",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./index.html",
  "./manifest.webmanifest"
];
const CACHE_NAME = 'album-poc-9e79c30b1a';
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
