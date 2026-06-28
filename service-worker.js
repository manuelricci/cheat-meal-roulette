// Incrementare la versione a ogni deploy per invalidare la cache.
const CACHE_NAME = "cmr-cache-v3";

// Path relativi: vengono risolti rispetto alla posizione del service worker,
// quindi funzionano sia se l'app è servita da "/" sia da una sottocartella.
const FILES_TO_CACHE = [
  "./",
  "./index.html",
  "./js/roulette.js",
  "./style/style.css",
  "./manifest.json",
];

self.addEventListener("install", (evt) => {
  evt.waitUntil(
    caches
      .open(CACHE_NAME)
      // Cache singola per file: un 404 su una risorsa non fa fallire l'intero install.
      .then((cache) =>
        Promise.all(
          FILES_TO_CACHE.map((url) =>
            cache
              .add(url)
              .catch((err) => console.warn("Cache miss durante l'install:", url, err))
          )
        )
      )
  );
  self.skipWaiting();
});

self.addEventListener("activate", (evt) => {
  evt.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (evt) => {
  if (evt.request.method !== "GET") {
    return;
  }

  evt.respondWith(
    caches.match(evt.request).then((cached) => {
      if (cached) {
        return cached;
      }

      return fetch(evt.request).then((response) => {
        // Salva in cache le risposte valide (incluse quelle opaque dei font CDN)
        // per renderle disponibili offline alla visita successiva.
        if (response && (response.ok || response.type === "opaque")) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(evt.request, copy));
        }
        return response;
      });
    })
  );
});
