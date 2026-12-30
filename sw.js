/* PLURderapolis offline support: keeps the crisis pages usable with zero bars.
   Homepage opening speed, Maddi Room width, and panic peach toggle: cache v135. */
const CACHE_NAME = 'plurderapolis-v135';

// The pages someone might need at a festival with no signal.
const PRECACHE_URLS = [
  '/',
  '/emergency.html',
  '/symptoms.html',
  '/badtrip.html',
  '/spiking.html',
  '/panic.html',
  '/overdose.html',
  '/overdose-es.html',
  '/mentalhealth.html',
  '/snorting.html',
  '/aftercare.html',
  '/test-strips.html',
  '/polydrug.html',
  '/manifest-checker.json',
  '/offline.html',
  '/checklist.html',
  '/offline-bundle.html',
  '/js/section-nav.js',
  '/resources.html',
  '/rights-safety.html',
  '/ride-safety.html',
  '/ride-safety-es.html',
  '/consent.html',
  '/fake.html',
  '/health.html',
  '/rx-combos.html',
  '/psychedelics.html',
  '/start.html',
  '/install.html',
  '/sober.html',
  '/images/logo-small.svg',
  '/images/logo-hero.svg',
  '/favicon.svg',
  '/images/ride-map.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    try {
      const cache = await caches.open(CACHE_NAME);
      // One at a time, so opening the homepage does not compete with a
      // burst of offline downloads. The same pages still get saved.
      for (const u of PRECACHE_URLS) {
        try { await cache.add(u); } catch (e) { /* try the next page */ }
      }
    } catch (e) { /* first visit on flaky connection: try again next time */ }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  const sameOrigin = url.origin === self.location.origin;

  if (event.request.mode === 'navigate') {
    // Network-first for pages: fresh crisis content when online, cache offline.
    event.respondWith(
      fetch(event.request).then((response) => {
        if (sameOrigin && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      }).catch(() => caches.match(event.request).then((cached) => cached || caches.match('/offline.html')))
    );
    return;
  }

  // Cache-first for subresources; runtime-cache same-origin assets on first
  // use (matrix picture, lockscreen picture, logos) so they work offline after.
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (sameOrigin && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      }).catch(() => new Response('', { status: 504, statusText: 'Offline' }));
    })
  );
});

// One-tap full-site caching for offline-bundle.html: the page posts
// {type:'CACHE_ALL', urls:[...]} and gets progress messages back.
self.addEventListener('message', (event) => {
  const msg = event.data || {};
  // Update toast on the homepage posts {type:'SKIP_WAITING'} when a new
  // version is waiting; activate it so the page can reload onto it.
  if (msg.type === 'SKIP_WAITING') { self.skipWaiting(); return; }
  if (msg.type !== 'CACHE_ALL' || !Array.isArray(msg.urls)) return;
  const replyTo = event.source && event.source.id;
  const reply = (m) => {
    const send = (c) => c && c.postMessage(m);
    if (replyTo) clients.get(replyTo).then(send);
    else clients.matchAll().then((cs) => cs.forEach(send));
  };
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    let done = 0; const ok = []; const failed = [];
    for (const url of msg.urls) {
      try { await cache.add(url); ok.push(url); }
      catch (e) { failed.push(url); }
      reply({ type: 'CACHE_PROGRESS', done: ++done, total: msg.urls.length });
    }
    reply({ type: 'CACHE_DONE', done: ok.length, total: msg.urls.length, ok, failed });
  })());
});
/* Deploy retrigger 2026-11-01: favicon repairs for health.html and venues-guide.html are on main; earlier Pages deploys were rejected over a stuck in progress deployment. */
