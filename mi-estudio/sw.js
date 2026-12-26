// Guarda la app entera en el aparato para que abra sin internet. Una versión nueva espera a que se cierren las ventanas.
const CAJA = "tatuajes-propio-4d4a61fc271e", LISTA = ["./","app.webmanifest","app/archivo.woff2","app/chunk-G62QI53I.js","app/chunk-NPFLKYBE.js","app/ejemplo-54CPBQPC.js","app/entrada.js","app/estilo.css","app/grenze-gotisch.woff2","app/icono-192.png","app/icono-512.png","app/icono.svg","app/panel-EX2MQIQV.js"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(CAJA).then((c) => c.addAll(LISTA.map((u) => new Request(u, { cache: "reload" }))))));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((k) => k.startsWith("tatuajes-propio-") && k !== CAJA).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(CAJA).then((c) => c.match(e.request.mode === "navigate" ? "./" : e.request, { ignoreSearch: true })).then((r) => r ?? fetch(e.request)));
});
