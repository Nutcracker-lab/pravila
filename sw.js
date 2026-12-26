// Приложение лежит на устройстве и открывается без интернета. Новая версия скачивается в фоне и видна со следующего открытия.
const CACHE = 'russkiy-f687638a3040', KEEP = ["./", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-512.png"];
self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(KEEP.map(u => new Request(u, {cache:'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(all => Promise.all(all.filter(k => k.startsWith('russkiy-') && k!==CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method!=='GET' || u.origin!==location.origin) return;
  const page = e.request.mode==='navigate';
  e.respondWith(caches.open(CACHE).then(c => c.match(page ? './' : e.request, {ignoreSearch:true})).then(hit => hit || fetch(e.request)));
});
