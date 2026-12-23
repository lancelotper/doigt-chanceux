// Garde une copie de la liste sur le téléphone pour la consulter sans réseau (version en ligne en priorité).
const CACHE = "courses-v2";
const FICHIERS = ["./", "index.html", "manifest.webmanifest", "logo-L.png", "logo-C.png", "logo-I.png", "logo-U.png", "L64.jpg", "C64.jpg", "I64.jpg", "U64.jpg", "panier-180.png", "panier-192.png", "panier-512.png", "barlow-400.woff2", "barlow-500.woff2", "barlow-600.woff2", "barlow-700.woff2", "barlow-condensed-700.woff2"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(n => n.startsWith("courses-") && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then(r => {
    if (r.ok) { const copie = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copie)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
