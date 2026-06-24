# PWA 从 0 到 1 学习与实战路线图 (Learning Roadmap)

这是一个专为 `learn-pwa` 项目设计的渐进式学习路线。通过理论与 Monorepo 实战结合，带你掌握 PWA 核心技术。

```text
      PWA LEARNING ROADMAP
      ═══════════════════════════════════════════════════════

      Phase 1: 核心支柱 (The Core Pillars) 🏗️
          │
          ├─▶ Web App Manifest (应用清单：图标、启动页、沉浸式全屏)
          ├─▶ Service Workers (核心大脑：生命周期、注册、更新机制)
          └─▶ Cache API 基础 (预缓存静态资源)
                  │
                  ▼
          [ 🚀 Milestone 1: 第一个可安装、支持离线访问的 Demo 应用 (apps/pwa-quickstart-demo) ]


      Phase 2: 动态离线与存储 (Data & Dynamic Offline) 💾
          │
          ├─▶ 高阶缓存策略 (Cache First, Network First, Stale-while-revalidate 等)
          ├─▶ IndexedDB 基础 (离线动态数据持久化)
          └─▶ 离线降级体验 (优雅的断网提示与兜底页面)
                  │
                  ▼
          [ 🚀 Milestone 2: 离线记事本 / Todo App (apps/offline-notepad) ]


      Phase 3: 类原生能力与交互 (App-like Capabilities) 📱
          │
          ├─▶ Background Sync (后台同步：断网发送，连网自动重发)
          ├─▶ Push Notifications (Web 推送通知)
          └─▶ Web APIs 集成 (Web Share, Badging API, File System Access 等)
                  │
                  ▼
          [ 🚀 Milestone 3: 拥有消息推送的仿原生级应用 (apps/chat-app) ]


      Phase 4: 工程化与进阶 (Engineering & Architecture) ⚙️
          │
          ├─▶ Workbox 集成 (抛弃手写冗长的 SW，使用 Google 官方库)
          ├─▶ Monorepo 拆分 (将共用缓存逻辑、SW 注册工具抽离至 packages/pwa-utils)
          └─▶ Lighthouse 审计 (性能调优与 100 分 PWA 达成)
                  │
                  ▼
          [ 🚀 Milestone 4: 在 apps/docs 中沉淀一套生产级的 PWA 解决方案文档 ]
```

## 执行建议

1. **学习模式**：每进入一个 Phase，都可以使用 `openspec-explore` 来探讨该阶段的核心概念。
2. **开发模式**：使用 `openspec-new-change` 为每个 Milestone 创建一个标准化的变更流程（包含设计、任务划分和实施）。
3. **沉淀模式**：在完成功能后，将知识点总结到 `apps/docs` 中，形成你个人的 PWA 知识库。
