/* The Collective app service worker.
   - Network-first (cache:'no-store' to skip the HTTP cache) for HTML and JSON, so numbers are always live.
   - The cache is only an offline fallback (last good copy); a successful network response always replaces it.
   - Icons/images: stale-while-revalidate. Never touches cross-origin requests (ntfy etc.), media, or the office TV board
     (tv.html, and tv_data.json when requested by tv.html) so the TV's own reload logic is never affected. */
const VER = 'collective-v35';
const SCOPE = self.registration.scope;
const PRECACHE = ['app/', 'app/road150k.html', 'app/data/road150k.json', 'kpis/mobile.html', 'kpis/tv_data.json', 'board/', 'board/totals.html', 'board/daily.html', 'kpis/', 'offline.html',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon-180.png'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(VER).then(c => Promise.all(PRECACHE.map(u =>
    fetch(new Request(new URL(u, SCOPE), {cache: 'reload'})).then(r => r.ok ? c.put(new URL(u, SCOPE), r) : 0).catch(() => 0)))));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VER).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
const isTV = (req) => /tv\.html/i.test(req.url) || /tv\.html/i.test(req.referrer || '');
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;          // cross-origin: browser handles it
  if (isTV(req)) return;                                    // office TV: never intercept
  if (req.headers.has('range') || /\.(mp3|wav|mp4|m4a)$/i.test(url.pathname)) return;
  const isImg = /\.(png|jpe?g|svg|ico|webp|gif)$/i.test(url.pathname);
  if (isImg) {
    e.respondWith(caches.open(VER).then(async c => {
      const hit = await c.match(req);
      const net = fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    }));
    return;
  }
  // HTML + JSON + everything else: network-first, cache only as offline fallback
  e.respondWith((async () => {
    try {
      const r = await fetch(req.url, {cache: 'no-store', credentials: 'same-origin'});
      if (r.redirected && req.mode === 'navigate') return Response.redirect(r.url, 302);
      if (r.ok) { const c = await caches.open(VER); c.put(url.origin + url.pathname, r.clone()); }
      return r;
    } catch (err) {
      const c = await caches.open(VER);
      const hit = await c.match(url.origin + url.pathname);
      if (hit) { const h = new Headers(hit.headers); h.set('x-collective-offline', '1'); return new Response(hit.body, {status: hit.status, statusText: hit.statusText, headers: h}); }
      if (req.mode === 'navigate') return (await c.match(new URL('offline.html', SCOPE))) || Response.error();
      return Response.error();
    }
  })());
});
