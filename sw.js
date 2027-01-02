self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
// 화면 파일은 항상 서버에 새 버전이 있는지 확인(바뀐 게 없으면 빠르게 기존 것 사용)
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(fetch(e.request.url, { cache: 'no-cache' }).catch(function () { return fetch(e.request); }));
});
