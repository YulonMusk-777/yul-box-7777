/* 여행 계획(fukuoka-trip-2026) 서비스워커
 * - 스코프: /yul-box-7777/fukuoka-trip-2026/
 * - 비행기 안(오프라인)에서도 앱이 열리고, localStorage 에 저장된 여행 일정·예약·체크리스트가 그대로 보이도록 함
 * - Supabase(.supabase.co) 요청은 캐시하지 않고 그대로 네트워크로 보냄
 */
const VERSION = 'v1.2.0';
const CACHE = 'fukuoka-trip-' + VERSION;

// 아이콘·매니페스트는 ?v= 쿼리로 옛 캐시를 강제로 무효화한다.
// (index.html 의 <link> 와 manifest.webmanifest 의 icons src 와 같은 값이어야 함)
const ASSET_V = '?v=2';
const SCOPE_PATH = new URL(self.registration.scope).pathname;

const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest' + ASSET_V,
  './icon-192.png' + ASSET_V,
  './icon-512.png' + ASSET_V,
  './icon-512-maskable.png' + ASSET_V,
  './apple-touch-icon.png' + ASSET_V
];

// 아이콘·매니페스트 요청인지 (쿼리 제외 경로로 판단)
function isIconOrManifest(url) {
  const p = url.pathname;
  if (p.indexOf(SCOPE_PATH) !== 0) return false;
  return /(?:^|\/)(?:apple-touch-icon|icon-[^\/]*)\.png$/.test(p) || /(?:^|\/)manifest\.webmanifest$/.test(p);
}

const FONT_CSS = 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css';

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(SHELL).catch(() => {});
    // 웹폰트(CSS)도 미리 받아 두면 오프라인에서 글꼴이 깨지지 않는다.
    try {
      const res = await fetch(FONT_CSS, { mode: 'cors' });
      if (res && res.ok) await cache.put(FONT_CSS, res.clone());
    } catch (e) { /* 오프라인 설치 등은 무시 */ }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys.filter((k) => k.startsWith('fukuoka-trip-') && k !== CACHE).map((k) => caches.delete(k))
    );
    await self.clients.claim();
  })());
});

/* GitHub Pages 의 Cache-Control: max-age=600 때문에 옛 index.html 이 남는 문제 회피.
 * cache: 'no-cache' 로 HTTP 캐시를 조건부 재검증으로 통과시킨다.
 * navigate 모드 요청은 Request 생성자로 다시 만들 수 없는 브라우저가 있어 URL 로 대체한다. */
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
  if (cached) return cached;
  const fresh = await network;
  if (fresh) return fresh;
  return Response.error();
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  let url;
  try { url = new URL(request.url); } catch (e) { return; }

  // Supabase(동기화 API)는 캐시하지 않고 그대로 통과 — 오프라인에서는 앱이 localStorage 로 동작
  if (url.hostname.endsWith('supabase.co')) return;

  // 다른 사이트로의 이동(지도·티켓 링크 등)은 브라우저에 맡긴다
  if (request.mode === 'navigate' && url.origin !== self.location.origin) return;

  // 이 앱 페이지 이동은 네트워크 우선 → 오프라인에서는 캐시된 index.html
  if (request.mode === 'navigate') {
    event.respondWith(networkFirst(request, './index.html'));
    return;
  }

  // 아이콘·매니페스트는 네트워크 우선 → 캐시에 옛 아이콘이 남아 있어도 새로 받는다
  if (isIconOrManifest(url)) {
    event.respondWith(networkFirst(request, request.url));
    return;
  }

  // 그 밖의 같은 출처 리소스와 웹폰트 CDN 은 캐시 우선 + 백그라운드 갱신
  event.respondWith(staleWhileRevalidate(request));
});

self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});
