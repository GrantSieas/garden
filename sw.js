// Offline support: app files are served fresh when online and from cache when offline.
const CACHE = 'garden-v2';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('garden-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const save = res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res; };
  if (url.origin === location.origin) {
    // Network first, so updates arrive; cache when offline.
    e.respondWith(fetch(req).then(save).catch(() => caches.match(req).then(m => m || caches.match('./index.html'))));
  } else if (/^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    // Fonts rarely change: cache first.
    e.respondWith(caches.match(req).then(m => m || fetch(req).then(save)));
  }
});

// Reminders sent by the scheduled job in .github/workflows/reminders.yml.
// An empty message means: look at the garden and write one.
const plants = () => new Promise(done => {
  try {
    const q = indexedDB.open('garden', 1);
    q.onupgradeneeded = () => q.result.createObjectStore('s');
    q.onerror = () => done([]);
    q.onsuccess = () => {
      const g = q.result.transaction('s').objectStore('s').get('plants');
      g.onsuccess = () => { q.result.close(); done(g.result || []); };
      g.onerror = () => { q.result.close(); done([]); };
    };
  } catch (e) { done([]); }
});
const dayNo = k => { const [y, m, d] = k.split('-').map(Number); return Date.UTC(y, m - 1, d) / 864e5; };

function write(list, now) {
  const p = n => String(n).padStart(2, '0');
  const key = now.getFullYear() + '-' + p(now.getMonth() + 1) + '-' + p(now.getDate()), day = dayNo(key);
  const pick = a => a[day % a.length];
  if (!list.length) return 'Your garden is ready for its first seed.';
  const dry = list.filter(x => x.l !== key), last = list.map(x => x.l).sort().pop();
  if (!dry.length) return pick(['Everything is watered. The owl approves.', 'All done today. The snail moved.', 'Nothing left to water. Enjoy your evening.', 'All watered. The monkey is looking for something to steal.']);
  const one = '\u201c' + dry[day % dry.length].n + '\u201d', away = last ? day - dayNo(last) : 0;
  if (away >= 5) return pick(['The garden kept your roots. One plant is enough today.', 'Come and see who moved in. Just water ' + one + '.', 'No catching up needed. Start with ' + one + '.']);
  if (dry.length === 1) return pick(['Only ' + one + ' is still thirsty.', 'One left: ' + one + '.', one + ' is the last one to water.']);
  return pick([dry.length + ' plants still to water. Did you do ' + one + ' today?', 'The snail is waiting. ' + dry.length + ' still to water.', 'Did ' + one + ' happen today? Come and water it.', 'Somebody may turn up if you water something. ' + dry.length + ' still dry.', 'Two minutes in the garden? ' + dry.length + ' still to water.']);
}

self.addEventListener('push', e => {
  let d = {};
  try { d = e.data.json(); } catch (err) {}
  e.waitUntil((async () => self.registration.showNotification(d.title || 'My 2027 garden', { body: d.body || write(await plants(), new Date()), icon: 'icon-192.png', tag: 'garden' }))());
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' })
    .then(list => list.length ? list[0].focus() : self.clients.openWindow('./')));
});
