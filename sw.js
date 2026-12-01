/* 체험단 기록🩷 서비스워커
 * - 루트 앱(https://yulonmusk-777.github.io/yul-box-7777/) 전용
 * - 여행 앱(/yul-box-7777/fukuoka-trip-2026/)과 Supabase 등 외부 요청은 절대 가로채지 않는다.
 * - HTML 은 네트워크 우선(Network-First), 아이콘·매니페스트는 캐시 우선(SWR).
 */
const VERSION = 'v1.5.2';
const CACHE = 'yulbox-tracker-' + VERSION;
const SCOPE = self.registration.scope;                 // .../yul-box-7777/
const SCOPE_PATH = new URL(SCOPE).pathname;            // /yul-box-7777/
const OTHER_APP = 'fukuoka-trip-2026/';                // 같은 도메인의 여행 앱 (이 앱 스코프 안의 하위 경로)

const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './icon-512-maskable.png',
  './apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(SHELL).catch(() => {});
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys.filter((k) => k.startsWith('yulbox-tracker-') && k !== CACHE).map((k) => caches.delete(k))
    );
    await self.clients.claim();
  })());
});

/* GitHub Pages 가 HTML 에 붙이는 Cache-Control: max-age=600(10분) 때문에
 * fetch(request) 만으로는 옛 index.html 이 그대로 올 수 있다.
 * cache: 'no-cache' 로 만들면 브라우저 HTTP 캐시를 조건부 재검증으로 통과해
 * 항상 서버에 최신 여부를 묻는다. (오프라인 fallback 은 아래 cache.match 그대로)
 * navigate 모드 요청은 Request 생성자로 그대로 다시 만들 수 없는 브라우저가 있어
 * 실패하면 URL 로 새로 만들어 요청한다. */
function noCacheRequest(request) {
  try {
    return new Request(request, { cache: 'no-cache' });
  } catch (err) {
    return new Request(request.url, { cache: 'no-cache' });
  }
}

async function networkFirst(request, fallbackUrl) {
  const cache = await caches.open(CACHE);
  try {
    const fresh = await fetch(noCacheRequest(request));
    if (fresh && fresh.ok) cache.put(request, fresh.clone()).catch(() => {});
    return fresh;
  } catch (err) {
    const cached = await cache.match(request, { ignoreSearch: true });
    if (cached) return cached;
    const fallback = await cache.match(fallbackUrl);
    if (fallback) return fallback;
    throw err;
  }
}

async function staleWhileRevalidate(request) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request);
  const network = fetch(request)
    .then((res) => {
      if (res && (res.ok || res.type === 'opaque')) cache.put(request, res.clone()).catch(() => {});
      return res;
    })
    .catch(() => null);
  return cached || network || fetch(request);
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  let url;
  try { url = new URL(request.url); } catch (e) { return; }

  // 1) 외부(Supabase·CDN 등)는 손대지 않고 그대로 통과
  if (url.origin !== self.location.origin) return;

  // 2) 여행 앱은 자기 서비스워커가 처리 → 즉시 통과
  if (url.pathname.startsWith(SCOPE_PATH + OTHER_APP)) return;

  // 3) 이 앱의 스코프 밖은 통과
  if (!url.pathname.startsWith(SCOPE_PATH)) return;

  // 4) 페이지 이동(HTML)은 네트워크 우선 → 오프라인이면 캐시된 index.html
  if (request.mode === 'navigate') {
    event.respondWith(networkFirst(request, './index.html'));
    return;
  }

  // 5) 그 밖의 같은 출처 리소스는 캐시 우선 + 백그라운드 갱신
  event.respondWith(staleWhileRevalidate(request));
});

// 새 버전을 바로 적용하고 싶을 때 페이지에서 보낼 수 있는 신호
self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});
