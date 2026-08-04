/**
 * Service worker — makes Scam Scape installable and playable offline.
 *
 * Hand-rolled rather than pulled from a plugin: the app is a handful of hashed
 * static files with no API calls, so the whole policy is ~40 lines and avoids a
 * build dependency (the project's "no unnecessary dependencies" rule).
 *
 * Two strategies, split by what can go stale:
 *   - Navigations (the HTML shell): network-first. The HTML names the hashed JS
 *     and CSS, so serving it stale would pin players to an old build forever.
 *     Falls back to cache when offline.
 *   - Everything else same-origin: cache-first. Vite fingerprints asset
 *     filenames, so a cached hit is by definition the right bytes, and audio in
 *     particular (~6 MB) should never be re-fetched.
 *
 * Bump CACHE_VERSION to evict everything on the next activation.
 */

const CACHE_VERSION = 'scam-scape-v1';
const OFFLINE_URL = '/index.html';

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => cache.addAll([OFFLINE_URL])).then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // never touch cross-origin

  // HTML shell: network-first so a new deploy is picked up immediately.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_VERSION).then((cache) => cache.put(OFFLINE_URL, copy));
          return response;
        })
        .catch(() => caches.match(OFFLINE_URL).then((hit) => hit || Response.error())),
    );
    return;
  }

  // Hashed assets + audio + icons: cache-first, filled in as they're requested.
  event.respondWith(
    caches.match(request).then(
      (hit) =>
        hit ||
        fetch(request).then((response) => {
          // Only cache real, complete responses (skip opaque/range/error).
          if (response.ok && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy));
          }
          return response;
        }),
    ),
  );
});
