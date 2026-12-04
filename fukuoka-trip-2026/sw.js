/* 여행 계획(fukuoka-trip-2026) 서비스워커 — 은퇴(리다이렉트 전용)
 * - 이 경로의 앱은 /trip-planner/ 로 옮겼다. 이 주소는 새 주소로 넘기기만 한다.
 * - 남아 있던 옛 오프라인 캐시(fukuoka-trip-*)를 지워, 캐시에 남은 옛 앱 화면이 다시 서빙되지 않게 한다.
 * - 체험단 앱(루트 /yul-box-7777/)의 캐시는 건드리지 않는다.
 */
const VERSION = 'v2.0.0-retired';
const NEXT_URL = 'https://yulonmusk-777.github.io/trip-planner/';
const OLD_CACHE_PREFIX = 'fukuoka-trip-';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    // 옛 여행 앱 캐시만 삭제 (루트 체험단 앱 캐시는 유지)
    const keys = await caches.keys();
    await Promise.all(
      keys.filter((k) => k.startsWith(OLD_CACHE_PREFIX)).map((k) => caches.delete(k))
    );

    // 이 서비스워커에 붙잡혀 있던 옛 앱 창들을 새 주소로 넘긴다
    try {
      const clients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      await Promise.all(clients.map((c) => {
        try { return c.navigate(NEXT_URL); } catch (e) { return null; }
      }));
    } catch (e) { /* 무시 */ }

    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  let url;
  try { url = new URL(request.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return; // 외부 링크(지도·티켓 등)는 그대로

  // 이 경로의 모든 페이지 요청은 새 주소로 302
  if (request.mode === 'navigate') {
    event.respondWith(Response.redirect(NEXT_URL, 302));
    return;
  }

  // 그 밖의 정적 요청은 캐시 없이 네트워크로 (옛 캐시 재사용 금지)
  event.respondWith(fetch(request).catch(() => Response.error()));
});

self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});
