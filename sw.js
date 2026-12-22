// Service worker du portfolio : garde les fichiers en cache
// pour que le site fonctionne aussi sans connexion.
// Quand tu modifies le site, change v1 en v2, puis v3, etc.
const CACHE = "portfolio-ihsan-v2";

const FICHIERS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./assets/css/style.css",
  "./assets/js/app.js",
  "./data/projets.json",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png"
];

self.addEventListener("install", function (evenement) {
  evenement.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(FICHIERS);
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", function (evenement) {
  evenement.waitUntil(
    caches.keys().then(function (cles) {
      return Promise.all(
        cles
          .filter(function (cle) { return cle !== CACHE; })
          .map(function (cle) { return caches.delete(cle); })
      );
    })
  );
  self.clients.claim();
});

// Reseau d'abord pour avoir la derniere version,
// cache en secours quand il n'y a pas de connexion.
self.addEventListener("fetch", function (evenement) {
  if (evenement.request.method !== "GET") {
    return;
  }
  evenement.respondWith(
    fetch(evenement.request)
      .then(function (reponse) {
        if (reponse.ok) {
          const copie = reponse.clone();
          caches.open(CACHE).then(function (cache) {
            cache.put(evenement.request, copie);
          });
        }
        return reponse;
      })
      .catch(function () {
        return caches.match(evenement.request).then(function (enCache) {
          return enCache || caches.match("./index.html");
        });
      })
  );
});