// Sampler La Grappe : garde la page et les sons dans le téléphone pour jouer sans réseau.
// Changer VERSION à chaque mise en ligne pour que les téléphones prennent la nouvelle page.
// Les sons vivent dans un cache à part (SONS) qui survit aux mises à jour : seuls les sons nouveaux se téléchargent.
// Un son modifié doit changer de nom de fichier, sinon le téléphone garde l'ancien.
const VERSION = 'sampler-4.1';
const SONS = 'sampler-sons';
const FONTS = 'sampler-polices';
const CORE = ['./', 'index.html', 'bibliotheque.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];

// lit la bibliothèque : un son par ligne, avec son onglet
function lister(txt) {
  const out = [];
  for (const l of txt.split('\n')) {
    const f = l.match(/fichier:\s*"([^"]+)"/); if (!f) continue;
    const o = l.match(/onglet:\s*"(\w+)"/);
    out.push({ f: f[1], o: o ? o[1] : '' });
  }
  return out;
}
const abs = f => new URL(f, self.registration.scope).href;

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    await cache.addAll(CORE);
    // bruitages et ambiances : gardés tout de suite. Les musiques Pur : au premier appui ou avec « Tout télécharger ».
    const txt = await (await cache.match('bibliotheque.js')).text();
    const sons = await caches.open(SONS);
    for (const s of lister(txt)) {
      if (s.o === 'pur') continue;
      try { if (!(await sons.match(abs(s.f)))) await sons.add(s.f); } catch (err) { /* son absent : signalé par la page */ }
    }
    self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (![VERSION, SONS, FONTS].includes(k)) await caches.delete(k);
    // retire les sons qui ne sont plus dans la bibliothèque
    try {
      const page = await caches.open(VERSION), r = await page.match('bibliotheque.js');
      if (r) {
        const garder = new Set(lister(await r.text()).map(s => abs(s.f)));
        const sons = await caches.open(SONS);
        for (const req of await sons.keys()) if (!garder.has(req.url.split('?')[0])) await sons.delete(req);
      }
    } catch (err) { /* sans gravité */ }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    if (req.mode === 'navigate') { e.respondWith(fresh(req, './')); return; }
    if (/\.(mp3|wav)$/.test(url.pathname)) { e.respondWith(son(req)); return; }
    if (/\.png$/.test(url.pathname)) { e.respondWith(firstCache(req)); return; }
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
// un son déjà joué reste dans le téléphone
async function son(req) {
  const cache = await caches.open(SONS);
  const hit = await cache.match(req, { ignoreSearch: true });
  if (hit) return hit;
  const r = await fetch(req); if (r.ok && r.status === 200) cache.put(req, r.clone()); return r;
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
