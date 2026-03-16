const CACHE = "clubsuite-v1";
const ASSETS = [
  "./", "index.html", "styles.css",
  "app.js", "db.js", "router.js",
  "pages/dashboard.js", "pages/members.js", "pages/events.js",
  "pages/finances.js", "pages/polls.js", "pages/gallery.js", "pages/settings.js",
  "utils/csv.js", "utils/stats.js",
  "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
});
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.map(k => k!==CACHE ? caches.delete(k) : null)))
  );
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  // Cache-first for our ASSETS, network-first for others
  if (ASSETS.some(p => url.pathname.endsWith(p.replace('./','')))) {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
  } else {
    e.respondWith(fetch(e.request).catch(() => caches.match("index.html")));
  }
});
