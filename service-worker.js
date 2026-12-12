const CACHE_NAME = "antonio-gym-v20";
// Precache every alternative illustration so swiping also works offline.
const APP_FILES = [
  "./",
  "./index.html",
  "./styles.css?v=16",
  "./storage.js?v=18",
  "./app.js?v=20",
  "./manifest.webmanifest",
  "./icon.svg",
  "./assets/training/antonio-aperturas-contractor.png",
  "./assets/training/antonio-cruces-poleas.png",
  "./assets/training/antonio-curl-biceps-barra.png",
  "./assets/training/antonio-curl-biceps-sentado.png",
  "./assets/training/antonio-dominadas-semipronacion.png",
  "./assets/training/antonio-elevaciones-laterales-polea.png",
  "./assets/training/antonio-estiramiento-dorsal.png",
  "./assets/training/antonio-estiramiento-hombro.png",
  "./assets/training/antonio-estiramiento-lumbares.png",
  "./assets/training/antonio-estiramiento-pectoral.png",
  "./assets/training/antonio-estiramiento-triceps.png",
  "./assets/training/antonio-fondos-paralelas.png",
  "./assets/training/antonio-gemelos-prensa-generado.webp",
  "./assets/training/antonio-jalon-frente-amplio.png",
  "./assets/training/antonio-curl-femoral-generado.webp",
  "./assets/training/antonio-pajaros-maquina.png",
  "./assets/training/antonio-press-banca-barra.png",
  "./assets/training/antonio-press-frances-mancuerna.png",
  "./assets/training/antonio-press-horizontal-maquina.png",
  "./assets/training/antonio-press-inclinado-mancuernas.png",
  "./assets/training/antonio-press-militar-pie-generado.webp",
  "./assets/training/antonio-prensa-cuadriceps-generado.webp",
  "./assets/training/antonio-pullover-unilateral-generado.webp",
  "./assets/training/antonio-remo-barra-t.png",
  "./assets/training/antonio-remo-barra.png",
  "./assets/training/antonio-remo-sentado-polea-baja.png",
  "./assets/training/antonio-remo-suspension.png",
  "./assets/training/antonio-rotadores-goma-generado.webp",
  "./assets/training/antonio-triceps-unilateral-tras-nuca-generado.webp",
  "./assets/training/antonio-press-banca-plano-maquina-generado.jpg",
  "./assets/training/antonio-press-inclinado-maquina-generado.jpg",
  "./assets/training/antonio-elevaciones-laterales-mancuernas-generado.jpg",
  "./assets/training/antonio-curl-biceps-maquina-generado.jpg",
  "./assets/training/antonio-press-militar-maquina-generado.jpg",
  "./assets/training/antonio-aductores-maquina-generado.jpg",
  "./assets/training/antonio-patada-gluteo-maquina-generado.jpg",
  "./assets/training/antonio-patada-gluteo-polea-generado.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put("./index.html", copy));
          return response;
        })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request).then((response) => {
      const copy = response.clone();
      caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
      return response;
    }))
  );
});
