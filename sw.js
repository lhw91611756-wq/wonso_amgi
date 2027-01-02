const CACHE_NAME = "element-amkipping-v2";

const APP_FILES = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

// 1. 서비스 워커 설치
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(async cache => {
        await Promise.all(
          APP_FILES.map(async file => {
            try {
              const response = await fetch(file, {
                cache: "reload"
              });

              if (response.ok) {
                await cache.put(file, response);
              } else {
                console.warn("캐싱 실패:", file, response.status);
              }
            } catch (error) {
              console.warn("파일 불러오기 실패:", file, error);
            }
          })
        );
      })
      .then(() => self.skipWaiting())
  );
});

// 2. 이전 캐시 정리 및 활성화
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys =>
        Promise.all(
          keys
            .filter(key =>
              key.startsWith("element-amkipping-") &&
              key !== CACHE_NAME
            )
            .map(key => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

// 3. 네트워크 요청 처리
self.addEventListener("fetch", event => {
  const request = event.request;

  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // 외부 사이트 요청은 가로채지 않음
  if (url.origin !== self.location.origin) return;

  // 페이지 이동은 최신 버전을 우선 사용
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then(response => {
          if (response.ok) {
            const copy = response.clone();

            caches.open(CACHE_NAME)
              .then(cache => cache.put("./index.html", copy));
          }

          return response;
        })
        .catch(async () => {
          return await caches.match("./index.html") ||
                 await caches.match("./");
        })
    );

    return;
  }

  // 나머지 파일은 캐시 우선
  event.respondWith(
    caches.match(request)
      .then(cached => {
        if (cached) return cached;

        return fetch(request).then(response => {
          if (response.ok) {
            const copy = response.clone();

            caches.open(CACHE_NAME)
              .then(cache => cache.put(request, copy));
          }

          return response;
        });
      })
  );
});
