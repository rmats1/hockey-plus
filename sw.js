/* Hockey Plus — Service Worker
   Hace que la web funcione sin conexión y se pueda instalar como app (PWA).
   Archivos en caché: HTML, CSS, JS, datos JSON y assets estáticos. */

const CACHE_NAME = 'hockey-plus-v1';
const STATIC_ASSETS = [
  './',
  './index.html',
  './division.html',
  './noticia.html',
  './noticias.html',
  './buscador.html',
  './calendario.html',
  './clubes.html',
  './goleo.html',
  './galeria.html',
  './sumate.html',
  './contacto.html',
  './sobre.html',
  './css/style.css',
  './js/app.js',
  './manifest.json',
  './data/buenos-aires.json',
  './data/cordoba.json',
  './data/santa-fe.json',
  './data/clubes.json',
  './data/noticias.json',
];

// Instalar: guardar en caché los recursos estáticos
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS);
    })
  );
  self.skipWaiting();
});

// Activar: limpiar cachés viejas
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    })
  );
  self.clients.claim();
});

// Fetch: servir desde caché, si falla ir a la red
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Solo manejar peticiones del mismo origen
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        // Guardar en caché las respuestas de datos JSON y HTML
        if (response.ok && (
          url.pathname.endsWith('.html') ||
          url.pathname.endsWith('.json')
        )) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      }).catch(() => {
        // Si falla la red y no está en caché, devolver página offline
        if (event.request.destination === 'document') {
          return caches.match('./index.html');
        }
      });
    })
  );
});
