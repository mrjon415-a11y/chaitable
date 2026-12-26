/* Mehfil service worker — app shell offline, API network-first */
const VERSION = "chaitable-v14";
const SHELL = ["./", "index.html", "app.css?v=8", "i18n.js?v=8", "api.js?v=8", "app.js?v=8",
  "manifest.webmanifest", "icon-192.png", "icon-512.png",
  "venues/pak-continental-hotel-restaurant.html", "venues/al-usmania-restaurant.html", "venues/biryani-house.html", "venues/niazi-hotel.html", "venues/uk-hotel.html", "venues/style-restaurant.html", "venues/kbr-khushab.html", "venues/new-al-shams-restaurant.html", "venues/khan-hotel.html",
  "venues/al-shamas-hotel-old-bus-stand.html", "venues/khan-biryani-house.html",
  "venues/foodmine.html", "venues/amin-dhodha-house.html", "venues/jhal-chkiyan-taste.html",
  "venues/jhaal-chakian-ki-mashoor-daal.html", "venues/haji-khurram-shahzad-lahori-dahi-bhally.html", "venues/quetta-khushab-cafe-new-adda.html", "venues/quetta-khushab-cafe-purana-adda.html"];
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
  // API: SIRF public tables/settings offline cache. Private/auth data
  // (/api/me, notifications, blocks...) KABHI cache nahi — shared phone par
  // doosre user ko pehle user ka data mil sakta tha (audit SEC-01, P0).
  if (url.hostname === API_HOST) {
    const publicApi = ["/api/tables", "/api/settings"].includes(url.pathname)
      && !e.request.headers.has("Authorization");
    if (!publicApi) return; // network only, koi cache fallback nahi
    e.respondWith(fetch(e.request).then(async res => {
      if (res.ok) {
        const copy = res.clone();
        const c = await caches.open(VERSION);
        await c.put(e.request, copy);
      }
      return res;
      }).catch(async () => (await caches.match(e.request)) ||
      new Response(JSON.stringify({ok: false, error: "offline"}),
        {status: 503, headers: {"Content-Type": "application/json"}})));
    return;
  }
  // page navigation: network first, shell offline
  if (e.request.mode === "navigate") {
    e.respondWith(fetch(e.request).catch(async () =>
      (await caches.match(e.request)) || caches.match("index.html")));
    return;
  }
  // static + CDN (Leaflet/QR/tiles): sirf allowlist hosts, cache bounded
  const cacheable = url.origin === self.location.origin ||
    ["unpkg.com", "cdnjs.cloudflare.com", "tile.openstreetmap.org"].includes(url.hostname);
  if (!cacheable) return;
  e.respondWith(caches.match(e.request).then(hit => {
    const net = fetch(e.request).then(async res => {
      if (res.ok || res.type === "opaque") {
        const copy = res.clone();
        const c = await caches.open(VERSION);
        await c.put(e.request, copy);
        const keys = await c.keys();
        if (keys.length > 160) await Promise.all(keys.slice(0, keys.length - 160).map(k => c.delete(k)));
      }
      return res;
    }).catch(() => hit);
    return hit || net;
  }));
});
