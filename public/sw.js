const CACHE_NAME = "nurture-interface-v3";
const APP_ASSETS = [
  "/offline.html",
  "/branding/nurture-logo.png",
  "/pwa/icon-192.png",
  "/pwa/icon-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))),
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    // Network-only navigation prevents care or account pages from entering a
    // public service-worker cache. Only the static offline notice is cached.
    event.respondWith(fetch(request).catch(() => caches.match("/offline.html")));
    return;
  }

  // Next.js assets use content-hashed URLs and are managed by the browser/CDN.
  // Do not runtime-cache them: an incomplete deployment could otherwise leave
  // an invalid CSS or JavaScript response installed on the device indefinitely.
});
