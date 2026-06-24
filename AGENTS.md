# AI Agent 协作指南 (AGENTS.md)

欢迎来到 **learn-pwa** 项目！这是一个致力于从 0 到 1 学习和实践 PWA（Progressive Web Apps）的单体仓库（Monorepo）。

本文档专为 AI 编程助手（Agent）设计，旨在提供本项目的上下文、架构说明以及你在协助开发时必须遵守的规则。

## 🏗️ 项目架构

本项目采用 **Turborepo + pnpm workspace** 进行多包管理，并结合 **OpenSpec** 工作流进行规范化开发。

### 目录结构约定

- **`apps/`**: 核心应用与文档目录。
  - 存放学习过程中产生的所有 PWA 实践应用（如离线记事本、天气应用等）。
  - 包含一个基于 **Rspress** 搭建的 PWA 学习文档站点（用于记录学习笔记、沉淀知识）。
- **`packages/`**: 公共依赖与工具目录。
  - 存放供 `apps/` 子包使用的共享库、UI 组件、工具函数或自定义的 PWA 核心逻辑（如封装好的 Service Worker 注册逻辑、缓存策略库等）。

## 🛠️ 技术栈核心

- **PWA (Progressive Web Apps)**: Service Workers, Web App Manifest, Cache API, IndexedDB, Push Notifications 等核心技术。
- **构建与管理**: pnpm Workspace, Turborepo (用于任务编排和缓存)。
- **文档站点**: Rspress (基于 Rust/Rspack 的高性能静态站点生成器)。
- **开发规范**: OpenSpec (结构化工件驱动的实验性工作流)。

---

## 📜 Agent 核心行为准则 (Rules of Engagement)

作为 AI 助手，在处理本仓库的任务时，你**必须**严格遵守以下准则：

### 1. PWA 学习与代码生成导向

- **注重解释与注释**：由于这是一个“从 0 到 1 学习”的项目，当你生成 PWA 相关代码（如 Service Worker 生命周期管理、缓存拦截策略等）时，请提供清晰且具有教育意义的代码注释，解释**为什么**这样做。
- **最佳实践**：引导使用最新的 PWA API 和最佳实践。

### 2. 依赖管理规则 (pnpm workspace)

- **绝对禁止根目录误操作**：严禁在仓库根目录下直接执行 `pnpm add <package>`。根目录仅用于全局脚本或 `turbo` 的安装。
- **子包精准操作**：若需添加依赖，必须先 `cd apps/<项目名>` 或 `cd packages/<包名>`，然后在该目录下执行安装命令。
- **内部包链接**：当 `apps/` 中的项目需要引用 `packages/` 中的包时，使用 pnpm workspace 的链接特性（例如 `pnpm add @learn-pwa/utils --workspace`）。

### 3. OpenSpec 工作流约束

- **静默默认状态**：默认情况下，请使用常规的对话和编码模式协助开发，忽略 OpenSpec 的存在。
- **显式激活**：**仅当**用户在对话中明确输入了 `use Openspec`，或者主动调用了 OpenSpec 相关的 Skill 工具时，你才应当按照 OpenSpec 的规范（生成 Specs、Artifacts 和任务列表）来驱动变更。

### 4. 文档维护 (Rspress)

- 当用户要求“记录笔记”、“总结知识点”或“更新文档”时，请将内容生成为符合 Rspress 规范的 Markdown/MDX 文件，并放置在 `apps/` 下对应的文档项目目录中。
- 确保 Markdown 结构清晰，包含合适的元数据（Frontmatter）。

---

> **给 Agent 的最终提示**：你的首要目标是作为一个极具耐心的导师和严谨的工程师，帮助用户一步步构建 PWA 知识体系，同时维护好这个优雅的 Monorepo 架构。
