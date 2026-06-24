## 为什么 (Why)

渐进式 Web 应用 (PWA) 的核心价值在于它能够在任何网络条件下提供可靠的体验。阶段 1 (Phase 1) 奠定了基础（可安装性和静态资源缓存），但现实世界的应用程序需要优雅地处理动态数据和不可预测的网络状态。我们需要实现路线图中的阶段 2 (Phase 2)：一个离线记事本应用 (`apps/offline-notepad`)，以演示高级缓存策略、离线数据持久化以及兜底体验。

## 变更内容 (What Changes)

- 创建一个新的基于 Vite 的应用 `apps/offline-notepad`。
- 实现一个自定义的 Service Worker，包含高级路由和缓存策略（例如，对资源使用 Stale-while-revalidate（过期验证），对导航使用 Network-first（网络优先））。
- 集成 IndexedDB 用于用户笔记的本地持久化，确保即使在离线状态下也能保存数据。
- 添加离线兜底 UI（例如 `offline.html`），以便在导航到未缓存的路由时优雅地处理网络故障。
- 提供一个反映当前网络状态（在线/离线）的 UI 指示器。

## 能力 (Capabilities)

### 新增能力 (New Capabilities)
- `offline-fallback`: 能够检测离线状态，并在导航请求失败时提供自定义兜底页面的能力。
- `dynamic-storage`: 能够使用 IndexedDB 在本地持久化存储和检索用户生成的数据（笔记）的能力。
- `advanced-caching`: 能够对不同类型的资源应用特定缓存策略（如 Stale-while-revalidate），以平衡性能和新鲜度的能力。

### 修改的能力 (Modified Capabilities)

## 影响 (Impact)

- **新应用**: 在工作区中引入 `apps/offline-notepad`。
- **学习路线图**: 完成 PWA 学习路线图的里程碑 2。
- **依赖项**: 可能需要一个轻量级的 IndexedDB 包装库（例如 `idb-keyval`），以便在新应用中更轻松地管理数据。