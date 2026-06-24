## 1. 项目初始化

- [x] 1.1 在 `apps/offline-notepad` 搭建一个新的 Vite 项目 (原生 JS)。
- [x] 1.2 安装 `idb-keyval` 依赖 (`pnpm add idb-keyval --filter offline-notepad`)。
- [x] 1.3 在 `package.json` 中添加标准的 npm 脚本 (`dev`, `build`, `preview`)，并在 `vite.config.ts` 中配置 host 访问。
- [x] 1.4 将新应用添加到根工作区 (如果尚未被通配符覆盖)。

## 2. 基础 UI 与 PWA 设置

- [x] 2.1 在 `index.html` 中创建主 UI（一个用于记笔记的 `<textarea>`，以及一个网络状态指示器元素）。
- [x] 2.2 在 `style.css` 中为记事本以及在线/离线状态徽章创建基础样式。
- [x] 2.3 创建 `public/manifest.json` 和 `public/icon.svg`，使其成为有效的 PWA。
- [x] 2.4 创建一个基础的 `public/offline.html` 页面作为兜底 UI。

## 3. 动态存储 (IndexedDB)

- [x] 3.1 在 `app.js` 中引入 `idb-keyval`，并实现一个在启动时加载已保存笔记的函数。
- [x] 3.2 在 `<textarea>` 上实现事件监听器（如 `input` 或 `blur`），使用 `idb-keyval` 将内容保存到 IndexedDB。
- [x] 3.3 为 `window` 添加 `online` 和 `offline` 事件监听器，以动态更新 UI 状态指示器。

## 4. 高级 Service Worker 实现

- [x] 4.1 创建 `public/sw.js` 并在 `app.js` 中注册它。
- [x] 4.2 在 `sw.js` 的 `install` 事件中，预缓存核心资源：`/`, `/index.html`, `/offline.html`, `/style.css`, `/app.js`, `/manifest.json`。
- [x] 4.3 在 `sw.js` 的 `fetch` 事件中，实现路由逻辑：如果 `request.mode === 'navigate'`，则使用 Network-first (网络优先) 策略。
- [x] 4.4 在 Network-first 策略中，如果请求失败，则尝试返回缓存的所请求的 HTML；如果这也失败了，则返回缓存的 `offline.html`。
- [x] 4.5 在 `sw.js` 的 `fetch` 事件中，为 CSS 和 JS 资源 (`request.destination === 'style' || request.destination === 'script'`) 实现 Stale-while-revalidate (过期验证) 策略。

## 5. 验证与测试

- [x] 5.1 运行开发服务器并验证 PWA 的可安装性。
- [x] 5.2 测试离线兜底：在 DevTools 中模拟离线模式，导航到一个随机 URL (例如 `/non-existent.html`)，验证是否显示 `offline.html`。
- [x] 5.3 测试动态存储：输入笔记，刷新页面，验证笔记是否持久存在。模拟离线模式，输入笔记，刷新，验证其是否持久存在。
- [x] 5.4 测试 Stale-while-revalidate：修改 `style.css`，重新加载页面。第一次加载应该显示旧样式（由缓存提供），第二次加载应该显示新样式（缓存在后台更新）。
