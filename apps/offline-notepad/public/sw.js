const CACHE_NAME = "offline-notepad-v1";
const CORE_ASSETS = [
  "/",
  "/index.html",
  "/offline.html",
  "/style.css",
  "/app.js",
  "/manifest.json",
  "/icon.svg",
];

// 4.2 预缓存核心资源
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log("预缓存核心资源");
      return cache.addAll(CORE_ASSETS);
    }),
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        }),
      );
    }),
  );
  self.clients.claim();
});

// 4.3 & 4.4 & 4.5 路由和缓存策略
self.addEventListener("fetch", (event) => {
  const { request } = event;

  // 4.3 如果 request.mode === 'navigate'，使用 Network-first
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          // 网络请求成功，更新缓存
          const responseClone = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            if (request.url.startsWith("http")) {
              cache.put(request, responseClone);
            }
          });
          return response;
        })
        .catch(async () => {
          // 4.4 请求失败，尝试返回缓存的所请求 HTML
          const cache = await caches.open(CACHE_NAME);
          const cachedResponse = await cache.match(request);
          if (cachedResponse) {
            return cachedResponse;
          }
          // 如果这也失败了，则返回缓存的 offline.html
          return cache.match("/offline.html");
        }),
    );
    return;
  }

  // 4.5 为 CSS 和 JS 资源实现 Stale-while-revalidate 策略
  if (request.destination === "style" || request.destination === "script") {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) => {
        return cache.match(request).then((cachedResponse) => {
          const fetchPromise = fetch(request).then((networkResponse) => {
            if (request.url.startsWith("http")) {
              cache.put(request, networkResponse.clone());
            }
            return networkResponse;
          });
          // 优先返回缓存（如果有），同时后台请求更新缓存
          return cachedResponse || fetchPromise;
        });
      }),
    );
    return;
  }

  // 其他请求：Cache First 兜底
  event.respondWith(
    caches.match(request).then((response) => {
      return response || fetch(request);
    }),
  );
});
