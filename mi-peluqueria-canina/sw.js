// La app se mudó a https://app.nahuelcerbin.com/mi-peluqueria-canina/. Este archivo saca la versión guardada; no toca los datos.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil((async () => { const mias = await self.clients.matchAll({ type: "window", includeUncontrolled: true }); await self.registration.unregister(); for (const c of mias) if (c.url.startsWith(self.registration.scope)) c.navigate(c.url).catch(() => {}); })()));
