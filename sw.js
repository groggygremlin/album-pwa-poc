/*
 * Album POC service worker — generated at build time by vite.config.js.
 * The precache list and a content hash are injected below. The app shell and
 * icons are cached so the PWA can start with no network. Music itself lives in
 * IndexedDB, not in the service worker cache.
 */
const PRECACHE = [
  "./assets/APEv2Parser-HoLmLqyt.js",
  "./assets/AbstractID3v1Parser-pA1Po5u9.js",
  "./assets/AdtsFrameHeader-Cvf2wEyH.js",
  "./assets/AiffParser-BvoefM00.js",
  "./assets/AsfParser-DndAgEEN.js",
  "./assets/CafParser-BQQ9jh4m.js",
  "./assets/DsdiffParser-KcFP9ztv.js",
  "./assets/DsfParser-DH_ozKrs.js",
  "./assets/EmbeddedID3v2-eEV_a3_x.js",
  "./assets/FlacParser-CN2co9GN.js",
  "./assets/FlacStream-BqS57mvF.js",
  "./assets/FrameParser-6jIES2Cj.js",
  "./assets/ID3v2Parser-Yu9Uwv6g.js",
  "./assets/MP4Parser-DeguQZzs.js",
  "./assets/MatroskaParser-CYaIAaJH.js",
  "./assets/MpegParser-CAOUw4WG.js",
  "./assets/MusepackParser-wLdrt5cD.js",
  "./assets/OggParser-DbHD98NJ.js",
  "./assets/TokenizerView-CdJhUo9K.js",
  "./assets/VorbisStream-DCVSysxQ.js",
  "./assets/WavPackParser-DO_AOume.js",
  "./assets/WaveParser-UnXyvtAY.js",
  "./assets/core-BKCIjPtS.js",
  "./assets/id3v2-CnbaAftc.js",
  "./assets/index-Cpqanr2J.css",
  "./assets/index-J56zTUM6.js",
  "./assets/wav-Dtr6KghH.js",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./index.html",
  "./manifest.webmanifest"
];
const CACHE_NAME = 'album-poc-185f2a24c7';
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
