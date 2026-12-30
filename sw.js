// Offline service worker template. vite.config.ts stamps the two placeholders below
// at build time and emits the result as dist/sw.js.
const VERSION = "21e0e537e54c";
const CACHE = "urban-front-" + VERSION;
const PRECACHE = ["./","./index.html","./apple-touch-icon.png","./assets/main-BAb1mxAB.js","./assets/main-C2beKkNw.css","./assets/models-BxVvPEhL.js","./favicon.svg","./icon-192.png","./icon-512.png","./manifest.webmanifest"];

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
      .then((keys) =>
        Promise.all(keys.filter((k) => k.startsWith("urban-front-") && k !== CACHE).map((k) => caches.delete(k))),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  if (new URL(req.url).origin !== self.location.origin) return;
  // Zombie Response Team lives under zrt/ with its own service worker and caches; never answer (or cache) for it here.
  if (new URL(req.url).pathname.startsWith(new URL("./zrt/", self.registration.scope).pathname)) return;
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
