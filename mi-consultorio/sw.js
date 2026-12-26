// Guarda la app entera en el aparato para que abra sin internet. Una versión nueva espera a que se cierren las ventanas.
const CAJA = "consultorio-propio-63ac305434eb", LISTA = ["./","app.webmanifest","app/chunk-6Q6JAK5E.js","app/chunk-JI65ZMSI.js","app/ejemplo-4IU4WUVK.js","app/entrada.js","app/estilo.css","app/figtree.woff2","app/icono-192.png","app/icono-512.png","app/icono.svg","app/literata.woff2","app/panel-EXI2OZON.js"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(CAJA).then((c) => c.addAll(LISTA.map((u) => new Request(u, { cache: "reload" }))))));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((k) => k.startsWith("consultorio-propio-") && k !== CAJA).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(CAJA).then((c) => c.match(e.request.mode === "navigate" ? "./" : e.request, { ignoreSearch: true })).then((r) => r ?? fetch(e.request)));
});
