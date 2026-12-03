/*
 * Album POC service worker — generated at build time by vite.config.js.
 * The precache list and a content hash are injected below. The app shell and
 * icons are cached so the PWA can start with no network. Music itself lives in
 * IndexedDB, not in the service worker cache.
 */
const PRECACHE = [
  "./assets/APEv2Parser-D_su84ld.js",
  "./assets/AbstractID3v1Parser-BfsPZ8Pq.js",
  "./assets/AdtsFrameHeader-7vhosAC3.js",
  "./assets/AiffParser-BXfSb1A-.js",
  "./assets/AsfParser-E7SE1Nug.js",
  "./assets/CafParser-kMTgXKz5.js",
  "./assets/DsdiffParser-BG-VTOm-.js",
  "./assets/DsfParser-3vQtCebO.js",
  "./assets/EmbeddedID3v2-C5SfqV7Z.js",
  "./assets/FlacParser-B2uD9rzs.js",
  "./assets/FlacStream-BaxpUnaY.js",
  "./assets/FrameParser-D9ou5u6F.js",
  "./assets/ID3v2Parser-SjbIoUA2.js",
  "./assets/MP4Parser-BWPP0taA.js",
  "./assets/MatroskaParser-WMmH8N-B.js",
  "./assets/MpegParser-0RX-F6l2.js",
  "./assets/MusepackParser-pXLHuENA.js",
  "./assets/OggParser-BD0Dh8Cc.js",
  "./assets/TokenizerView-DdcmwAcV.js",
  "./assets/VorbisStream-BK6eSbFh.js",
  "./assets/WavPackParser-CkGClvvG.js",
  "./assets/WaveParser-3PsYPj2j.js",
  "./assets/core-BGQDZjKz.js",
  "./assets/id3v2-ClXhGms0.js",
  "./assets/index-NOQYEtu2.js",
  "./assets/index-o4GZNlPw.css",
  "./assets/wav-C-P3H_s6.js",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./index.html",
  "./manifest.webmanifest"
];
const CACHE_NAME = 'album-poc-28c876227f';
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
