const CACHE = 'ryadom-shell-v5';
const SOUND_PACKS = ['classic', 'winter'];
const SOUND_KINDS = ['micOn', 'micOff', 'outputOn', 'outputOff', 'voiceJoin', 'micTestStart', 'micTestStop', 'newMessage', 'currentChannel', 'incomingCall', 'streams', 'anniversary', 'friendsOnline', 'serverEvents', 'profileUpdates', 'reactions', 'notification-preview'];
const SOUND_ASSETS = SOUND_PACKS.flatMap((pack) => SOUND_KINDS.map((kind) => `/sounds/${pack}-${kind}.wav`));
const CORE = ['/', '/styles.css', '/app.js', '/manifest.webmanifest', '/icon.png', ...SOUND_ASSETS];
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(CORE)));
  self.skipWaiting();
});
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))));
  self.clients.claim();
});
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (url.pathname === '/signal' || url.pathname === '/rtc-config.js') return;
  event.respondWith(caches.match(event.request).then((cached) => cached || fetch(event.request)));
});
