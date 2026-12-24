const CACHE_NAME = 'joyeria-aravena-v134';
// Archivos propios de la app (se guardan al instalar)
const ASSETS = [
  './',
  './Calculadora_Joyeria.html',
  './index.html',
  './manifest.webmanifest',
  './vendor/react.production.min.js',
  './vendor/react-dom.production.min.js',
  './app.bundle.js?v=153f6d81eb',
];
// Librerías externas con versión fija en la URL: nunca cambian, se sirven desde el celular
const IMMUTABLE_HOSTS = ['www.gstatic.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Uno por uno, para que un archivo que falle no impida guardar los demás
    await Promise.all(ASSETS.map((a) => cache.add(new Request(a, { cache: 'reload' })).catch(() => {})));
  })());
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)));
    await self.clients.claim();
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach((c) => c.postMessage({ type: 'SW_UPDATED', cache: CACHE_NAME }));
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Librerías externas: primero el caché del celular, red solo si no está
  if (IMMUTABLE_HOSTS.includes(url.hostname)) {
    // Firestore/Auth no pasan por aquí: solo los archivos de librerías
    if (url.hostname === 'www.gstatic.com' && !url.pathname.startsWith('/firebasejs/')) return;
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const hit = await cache.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
      return res;
    })());
    return;
  }

  // Otros dominios (Firestore, login, etc.): sin intervenir
  if (url.origin !== self.location.origin) return;

  // Archivos de la app: se muestran al instante desde el caché y se actualizan en segundo plano.
  // Cada versión nueva cambia CACHE_NAME, se instala aparte y recarga la página (SW_UPDATED).
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const hit = await cache.match(req, { ignoreSearch: req.mode === 'navigate' });
    const update = fetch(req).then((res) => {
      if (res && res.status === 200 && res.type === 'basic') cache.put(req, res.clone());
      return res;
    }).catch(() => null);
    if (hit) { event.waitUntil(update); return hit; }
    return (await update) || cache.match('./Calculadora_Joyeria.html') || Response.error();
  })());
});
