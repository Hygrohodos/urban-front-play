// ZRT offline service worker template. vite.config.ts stamps the two placeholders below at build time and emits the
// result as dist/zrt/sw.js (scope /urban-front-play/zrt/). It only ever touches caches prefixed "zrt-", so it can
// never evict Urban Front's "urban-front-*" caches that live on the same origin.
const VERSION = "eebefa0d2598";
const CACHE = "zrt-" + VERSION;
const PRECACHE = ["./","./index.html","../assets/models-DkfonAlv.js","../assets/zrt-DLmFNXc5.css","../assets/zrt-GmbeaIm2.js","./apple-touch-icon.png","./favicon.svg","./icon-192.png","./icon-512.png","./manifest.webmanifest"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.addAll(PRECACHE.map((u) => new Request(u, { cache: "reload" }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("zrt-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  if (new URL(req.url).origin !== self.location.origin) return;
  if (req.mode === "navigate") {
    // Network-first HTML so new deploys show up; fall back to the cached shell offline.
    const shell = new URL("./index.html", self.registration.scope).href;
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(shell, copy));
          }
          return res;
        })
        .catch(() => caches.match(shell).then((hit) => hit || caches.match(req, { ignoreSearch: true }))),
    );
    return;
  }
  // Hashed assets, icons, manifest: cache-first.
  event.respondWith(caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req)));
});
