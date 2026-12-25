/* ChaiTable service worker — app shell offline, API network-first */
const VERSION = "chaitable-v3";
const SHELL = ["./", "index.html", "app.css?v=3", "app.js?v=3", "manifest.webmanifest", "icon-192.png", "icon-512.png"];
const API_HOST = "chaitable-api.qazifiaz704.workers.dev";

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  // API: network first, cached tables as offline fallback
  if (url.hostname === API_HOST) {
    e.respondWith(fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(VERSION).then(c => c.put(e.request, copy));
      return res;
      }).catch(async () => (await caches.match(e.request)) ||
      new Response(JSON.stringify({ok: false, error: "offline"}),
        {status: 503, headers: {"Content-Type": "application/json"}})));
    return;
  }
  // page navigation: network first, shell offline
  if (e.request.mode === "navigate") {
    e.respondWith(fetch(e.request).catch(() => caches.match("index.html")));
    return;
  }
  // static + CDN (Leaflet/QR): cache first, refresh in background
  e.respondWith(caches.match(e.request).then(hit => {
    const net = fetch(e.request).then(res => {
      if (res.ok || res.type === "opaque") {
        const copy = res.clone();
        caches.open(VERSION).then(c => c.put(e.request, copy));
      }
      return res;
    }).catch(() => hit);
    return hit || net;
  }));
});
