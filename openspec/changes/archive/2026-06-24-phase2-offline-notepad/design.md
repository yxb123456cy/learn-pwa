## 上下文 (Context)

在完成阶段 1 并构建了一个基础的可安装 PWA 之后，阶段 2 的重点是打造强大的离线体验。我们将构建 `apps/offline-notepad`，这是一个基于 Vite 的 Web 应用，允许用户编写笔记。核心挑战在于确保该应用在没有网络连接的情况下也能无缝运行。这需要我们在本地存储用户数据，拦截网络请求以提供缓存资源，并在资源不可用时提供优雅的兜底方案。

## 目标 / 非目标 (Goals / Non-Goals)

**目标:**
- 构建一个功能齐全、具备离线能力的记事本应用。
- 实现 IndexedDB，用于可靠、异步的本地数据存储。
- 演示高级 Service Worker 路由（Stale-while-revalidate 策略、Network-first 策略）。
- 提供清晰的 UI 来指示网络状态以及离线兜底页面。

**非目标:**
- 实现复杂的多笔记管理（例如文件夹、标签、搜索）。我们将仅实现一个简单的、自动保存的草稿本。
- 将数据同步到远程后端服务器（这部分保留到阶段 3：后台同步 中实现）。
- 使用 Workbox。我们将编写原生的 Service Worker 代码，以便在阶段 4 引入抽象库之前，深入理解底层 API。

## 决策 (Decisions)

**1. 数据存储: IndexedDB 通过 `idb-keyval` vs 原生 IndexedDB vs LocalStorage**
- *决策*: 使用 `idb-keyval` 库。
- *理由*: LocalStorage 是同步的，会阻塞主线程，不适合现代 Web 应用，尤其是在频繁保存时。原生 IndexedDB 的 API 以事件驱动为主，出了名的复杂。`idb-keyval` 在 IndexedDB 之上提供了一个简单的基于 Promise 的 API，在保持异步性能的同时减少了样板代码。

**2. 静态资源 (CSS, JS) 的缓存策略: Stale-while-revalidate (过期验证)**
- *决策*: 在 Service Worker 中为 `request.destination === 'style'` 或 `'script'` 实现 Stale-while-revalidate。
- *理由*: 这能确保应用从缓存中瞬间加载，同时在后台获取最新版本，以便下次访问时应用是最新的。

**3. 导航 (HTML) 的缓存策略: Network-first (网络优先) 配合兜底**
- *决策*: 为 `request.mode === 'navigate'` 实现网络优先策略。如果网络失败，则提供缓存的 `index.html`。如果请求的 URL 完全没有被缓存，则提供预缓存的 `offline.html`。
- *理由*: HTML 是入口点。在线时，我们始终希望获取最新的 HTML，以确保加载最新的 JS/CSS 哈希文件。如果离线，缓存的 HTML 也是完全可以接受的。

**4. 构建工具: Vite**
- *决策*: 继续使用在 Quickstart 演示中建立的 Vite。
- *理由*: 提供快速的开发服务器，开箱即用的 ESM 支持，并能干净地处理 `public` 目录资源（如我们的原生 `sw.js` 和 `manifest.json`）。

## 风险 / 权衡 (Risks / Trade-offs)

- **[风险] Service Worker 更新生命周期**: 如果 Service Worker 未正确更新，用户可能会卡在应用的旧版本上。
  - *缓解措施*: 我们将在 SW 的 install/activate 事件中实现基础的 "skipWaiting" 和 "clients.claim()" 流程，以主动接管控制权。虽然这有时可能会中断正在进行的操作（对于一个简单的记事本来说可以接受）。
- **[风险] 存储配额限制**: IndexedDB 有基于可用磁盘空间的限制。
  - *缓解措施*: 对于简单的文本记事本，达到此限制的可能性极小。在此里程碑中，我们不会实现复杂的配额管理。
- **[风险] 原生 SW 代码的复杂性**: 手动编写 fetch 事件处理程序容易出错。
  - *缓解措施*: 我们将保持路由逻辑的简单，并显式记录处理不同请求类型的 `if/else` 代码块。

## 迁移计划 (Migration Plan)
不适用 (N/A) - 这是一个全新的应用。