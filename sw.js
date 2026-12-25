// Приложение открывается и без сети. Страницы — сначала сеть, файлы сборки — сначала запас (у них имя меняется с версией).
const CACHE = "kazakaz-2";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith("kazakaz-") && x !== CACHE).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || !u.pathname.startsWith("/kazakaz/")) return;
  const keep = (r) => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then((x) => x.put(e.request, c)); } return r; };
  if (u.pathname.includes("/assets/")) e.respondWith(caches.match(e.request).then((c) => c ?? fetch(e.request).then(keep)));
  else e.respondWith(fetch(e.request).then(keep).catch(() => caches.match(e.request).then((c) => c ?? caches.match("/kazakaz/app/")).then((c) => c ?? Response.error())));
});
