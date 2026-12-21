/* PolyDaily service worker：離線可用。改了任何檔案就把 VERSION 加 1，使用者下次開啟會自動更新。 */
const VERSION = "polydaily-v4";
const ASSETS = ["./", "./index.html", "./content.js", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(ASSETS); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
// 同網域檔案：先給快取、背景更新；Gemini 等跨網域請求完全不攔截
self.addEventListener("fetch", function (e) {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin) return;
  e.respondWith(caches.match(req).then(function (hit) {
    const net = fetch(req).then(function (res) {
      if (res && res.ok) { const copy = res.clone(); caches.open(VERSION).then(function (c) { c.put(req, copy); }); }
      return res;
    }).catch(function () { return hit || (req.mode === "navigate" ? caches.match("./index.html") : undefined); });
    return hit || net;
  }));
});
