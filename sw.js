// WeGaming offline support: keeps the Kids app and every Ready to Play game
// saved on the device. Online it always fetches the newest version first.
const CACHE = "wegaming-kids-v1";
const CORE = [
  "/kids/",
  "/kids/manifest.webmanifest",
  "/kids/apple-touch-icon.png",
  "/kids/icon-192.png",
  "/kids/icon-512.png",
  "/games.json"
];

async function cacheGames(cache, listResponse) {
  try {
    const games = await listResponse.clone().json();
    await Promise.all(games.map(g => cache.add("/" + g.file).catch(() => {})));
  } catch (e) {}
}

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(CORE);
    const list = await cache.match("/games.json");
    if (list) await cacheGames(cache, list);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const fresh = await fetch(url.href, { cache: "no-store" });
      if (fresh.ok) {
        const key = url.pathname;
        await cache.put(key, fresh.clone());
        if (key === "/games.json") event.waitUntil(cacheGames(cache, fresh));
      }
      return fresh;
    } catch (e) {
      const saved = await cache.match(url.pathname, { ignoreSearch: true });
      if (saved) return saved;
      if (req.mode === "navigate") {
        const home = await cache.match("/kids/");
        if (home) return home;
      }
      return new Response("Offline", { status: 503, headers: { "Content-Type": "text/plain" } });
    }
  })());
});
