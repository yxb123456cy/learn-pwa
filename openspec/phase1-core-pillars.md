# Phase 1: 核心支柱 (The Core Pillars) - 实现指南

本文档是对 PWA 学习路线中 **Phase 1** 的详细技术剖析与实现规划。我们的目标是构建 Milestone 1：`apps/pwa-quickstart-demo`，一个具备“可安装性”和“离线访问能力”的基础 PWA 应用。

## 1. 架构与执行流概览

在浏览器中，PWA 的核心是将 Web 应用与 Service Worker (SW) 进行绑定。

```text
┌────────────────┐      (1) Register      ┌──────────────────────┐
│                │ ─────────────────────▶ │                      │
│   Main Thread  │                        │    Service Worker    │
│  (app.js / UI) │ ◀───────────────────── │    (sw.js / WebWkr)  │
│                │      (2) Control       │                      │
└───────┬────────┘                        └──────────┬───────────┘
        │                                            │ (3) Intercept & Cache
        ▼                                            ▼
┌────────────────┐                        ┌──────────────────────┐
│  DOM / Render  │                        │      Cache API       │
│  & Manifest    │                        │  (Static Assets)     │
└────────────────┘                        └──────────────────────┘
```

## 2. Web App Manifest (应用清单)

**目标**：告诉浏览器这个网站可以作为一个独立的 App 运行（添加到桌面、沉浸式体验）。

**实现细节**：
- **文件**：`public/manifest.json`
- **核心字段配置**：
  - `name` & `short_name`: 应用名称。
  - `start_url`: 启动页路径（通常为 `/` 或 `/?source=pwa` 以便统计）。
  - `display`: 设置为 `standalone`，去除浏览器原生的地址栏和底部工具栏，实现类似 Native App 的沉浸感。
  - `theme_color` & `background_color`: 状态栏颜色与启动加载时的背景色。
  - `icons`: 至少提供 192x192 和 512x512 两种分辨率的图标，用于主屏幕和启动页。

**集成方式**：
在 `index.html` 的 `<head>` 中引入：
```html
<link rel="manifest" href="/manifest.json">
<meta name="theme-color" content="#ffffff">
```

## 3. Service Worker 生命周期与注册 (核心大脑)

**目标**：建立独立于网页的后台脚本，使其具备拦截网络请求的能力。

**生命周期 (Lifecycle)**：
1. **Parsed (解析)**: 浏览器获取并解析 SW 文件。
2. **Install (安装)**: 初始化阶段。**实现点**：在此事件中打开 Cache 并预缓存核心的“App Shell”（如 HTML, CSS, JS 骨架）。
3. **Wait (等待)**: 如果有旧的 SW 正在控制页面，新的 SW 会进入等待状态。
4. **Activate (激活)**: 新 SW 接管页面。**实现点**：在此事件中清理旧版本的冗余缓存。

**实现逻辑**：
- **注册代码 (`app.js`)**：
  ```javascript
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js')
        .then(reg => console.log('SW Registered!', reg.scope))
        .catch(err => console.error('SW Registration failed:', err));
    });
  }
  ```

## 4. Cache API 基础 (预缓存静态资源)

**目标**：即使断网，应用依然能加载出核心 UI。

**缓存策略**：对于 Phase 1，我们采用最基础的 **Cache First (缓存优先)** 策略来处理静态资源。

**`sw.js` 核心实现骨架**：
```javascript
const CACHE_NAME = 'pwa-v1';
const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/styles.css',
  '/app.js',
  '/manifest.json'
];

// 1. 安装阶段：预缓存核心资源
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
});

// 2. 激活阶段：清理旧版本缓存
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((name) => {
          if (name !== CACHE_NAME) return caches.delete(name);
        })
      );
    })
  );
});

// 3. 拦截请求：优先从缓存读取
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      // 命中缓存则直接返回，否则发起网络请求
      return cachedResponse || fetch(event.request);
    })
  );
});
```

## 5. Milestone 1 落地任务建议 (Tasks)

当你准备好开始写代码时，建议通过 `openspec-new-change` 将以下步骤转化为具体的实施任务：
1. 在 `apps/pwa-quickstart-demo` 目录下初始化基础的前端工程（纯 HTML/JS 或简单的 Vite 模板）。
2. 添加并配置 `manifest.json` 及应用图标。
3. 编写 `app.js` 完成 Service Worker 的注册。
4. 编写 `sw.js` 完成 Install, Activate, Fetch 三大生命周期的缓存逻辑。
5. 通过 Chrome DevTools 的 Application 面板测试断网（Offline）情况下的表现。
