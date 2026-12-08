// Sampler La Grappe : garde la page et les sons dans le téléphone pour jouer sans réseau.
// Changer VERSION à chaque mise en ligne pour que les téléphones prennent la nouvelle version.
const VERSION = 'sampler-3.2';
const FONTS = 'sampler-polices';
const CORE = ['./', 'index.html', 'bibliotheque.js', 'sons-test.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    await cache.addAll(CORE);
    // les fichiers de sons sont lus dans la bibliothèque
    const txt = await (await cache.match('bibliotheque.js')).text();
    const sons = [...txt.matchAll(/fichier:\s*"([^"]+)"/g)].map(m => m[1]);
    for (const s of sons) { try { await cache.add(s); } catch (err) { /* son absent : signalé par la page */ } }
    self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== VERSION && k !== FONTS) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    if (req.mode === 'navigate') { e.respondWith(fresh(req, './')); return; }
    if (/\.(mp3|wav|png)$/.test(url.pathname)) { e.respondWith(firstCache(req)); return; }
    e.respondWith(fresh(req, url.pathname.split('/').pop() || './'));
    return;
  }
  if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) e.respondWith(fonts(req));
});

// réponse immédiate depuis le téléphone, mise à jour en arrière-plan
async function fresh(req, key) {
  const cache = await caches.open(VERSION);
  const hit = await cache.match(key, { ignoreSearch: true });
  const net = fetch(req).then(r => { if (r.ok) cache.put(key, r.clone()); return r; }).catch(() => null);
  return hit || (await net) || new Response('Hors ligne', { status: 503 });
}
async function firstCache(req) {
  const cache = await caches.open(VERSION);
  const hit = await cache.match(req, { ignoreSearch: true });
  if (hit) return hit;
  const r = await fetch(req); if (r.ok) cache.put(req, r.clone()); return r;
}
async function fonts(req) {
  const cache = await caches.open(FONTS);
  const hit = await cache.match(req);
  const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') cache.put(req, r.clone()); return r; }).catch(() => null);
  return hit || (await net) || new Response('', { status: 503 });
}
