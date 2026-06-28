const cacheName = "ssb-v1";
const assets = [
  "/",
  "/index.html",
  "/dashboard.html",
  "/administrasi.html",
  "/absen.html",
  "/input.html",
  "/leaderboard-coach.html",
  "/leaderboard.html",
  "/profile.html",
  "/app.js",
  "/style.css",
  "/assets/logo.png",
  "/assets/logo.jpg"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(cacheName).then((cache) => {
      console.log("Caching assets...");
      return cache.addAll(assets);
    })
  );
});

self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => {
      return res || fetch(e.request);
    })
  );
});