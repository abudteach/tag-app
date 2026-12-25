// Erst das Netz, damit Änderungen sofort da sind. Ohne Netz der letzte Stand. Ton und Schriften bleiben im Speicher
const C = 'tag-17';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(["./", "app.css", "app.js", "boot.js", "clips.js", "core.js", "course.js", "en/app.js", "en/core.js", "en/course.js", "en/epub.js", "en/games.js", "en/ideas.js", "en/leser.js", "en/level.js", "en/plan.js", "en/prog.js", "en/uebersicht.js", "epub.js", "games.js", "ideas.js", "index.html", "inter.woff2", "kurs-ar.js", "leser.js", "level.js", "plan.js", "prog.js", "sprachen.js", "uebersicht.js"]))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('tag-') && x !== C && x !== 'tag-ton').map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || e.request.headers.has('range')) return;
  if (/\.(mp3|woff2)$/.test(u.pathname)) return e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(n => { if (n.ok && n.status === 200) { const k = n.clone(); caches.open('tag-ton').then(c => c.put(e.request, k)); } return n; })));
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(n => { if (n.ok) { const k = n.clone(); caches.open(C).then(c => c.put(e.request, k)); } return n; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || Response.error())));
});
