// Guarda la app entera en el aparato para que abra sin internet. Una versión nueva espera a que se cierren las ventanas.
const CAJA = "canina-propia-05ad507bd407", LISTA = ["./","app.webmanifest","app/baloo-2.woff2","app/chunk-FKNXL2AK.js","app/chunk-R3KQTL2H.js","app/ejemplo-6S72AM6U.js","app/entrada.js","app/estilo.css","app/figtree.woff2","app/icono-192.png","app/icono-512.png","app/icono.svg","app/panel-7EUUMDAV.js"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(CAJA).then((c) => c.addAll(LISTA.map((u) => new Request(u, { cache: "reload" }))))));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((k) => k.startsWith("canina-propia-") && k !== CAJA).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(CAJA).then((c) => c.match(e.request.mode === "navigate" ? "./" : e.request, { ignoreSearch: true })).then((r) => r ?? fetch(e.request)));
});
