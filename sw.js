importScripts('messages.js');
// Offline support: app files are served fresh when online and from cache when offline.
const CACHE = 'garden-v6';
const CORE = ['./', './index.html', './manifest.webmanifest', './messages.js', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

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
// An empty message means: look at the garden and pick a line from messages.js.
const openDb = () => new Promise((yes, no) => {
  const q = indexedDB.open('garden', 1);
  q.onupgradeneeded = () => q.result.createObjectStore('s');
  q.onsuccess = () => yes(q.result); q.onerror = () => no(q.error);
});
const read = async k => { const d = await openDb(); return new Promise((yes, no) => { const g = d.transaction('s').objectStore('s').get(k); g.onsuccess = () => { d.close(); yes(g.result); }; g.onerror = () => { d.close(); no(g.error); }; }); };
const save = async (k, v) => { const d = await openDb(); return new Promise((yes, no) => { const t = d.transaction('s', 'readwrite'); t.objectStore('s').put(v, k); t.oncomplete = () => { d.close(); yes(); }; t.onabort = () => { d.close(); no(t.error); }; }); };

async function remind(d) {
  let title = d.title || 'My 2027 garden', body = d.body, voice = '';
  if (!body) {
    // Something must always be shown, even if the garden cannot be read.
    try {
      const r = compose(await read('plants') || [], await read('memory') || {}, new Date());
      title = r.title; body = r.body; voice = r.voice;
      await save('memory', r.mem).catch(() => {});
    } catch (err) { body = body || 'Your garden is open. Come and see who turned up.'; }
  }
  return self.registration.showNotification(title, { body, icon: 'icon-192.png', tag: 'garden', data: { voice } });
}

self.addEventListener('push', e => {
  let d = {};
  try { d = e.data.json(); } catch (err) {}
  e.waitUntil(Promise.all([remind(d), save('received', Date.now()).catch(() => {})]));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  const v = e.notification.data && e.notification.data.voice;
  const learn = async () => { if (!v) return; try { const m = await read('memory') || {}; m.taps = { ...m.taps, [v]: ((m.taps || {})[v] || 0) + 1 }; await save('memory', m); } catch (err) {} };
  e.waitUntil(Promise.all([learn(), self.clients.matchAll({ type: 'window' })
    .then(list => list.length ? list[0].focus() : self.clients.openWindow('./'))]));
});
