// Guarda la app entera en el aparato para que abra sin internet. Una versión nueva espera a que se cierren las ventanas.
const CAJA = "barberia-propia-a6f55bc0251d", LISTA = ["./","app.webmanifest","app/chunk-GXNYW7S4.js","app/chunk-WQDHG4AS.js","app/conexion-L72BQFO2.js","app/entrada.js","app/estilo.css","app/icono-192.png","app/icono-512.png","app/icono.svg","app/oswald.woff2","app/panel-KLBHV3QF.js","app/sql-wasm-browser-NDVBILPF.wasm","app/work-sans.woff2"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(CAJA).then((c) => c.addAll(LISTA.map((u) => new Request(u, { cache: "reload" }))))));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((k) => k.startsWith("barberia-propia-") && k !== CAJA).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(CAJA).then((c) => c.match(e.request.mode === "navigate" ? "./" : e.request, { ignoreSearch: true })).then((r) => r ?? fetch(e.request)));
});
