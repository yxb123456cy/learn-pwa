# Advanced Caching
Purpose: TBD

## Requirements

### Requirement: 对静态资源使用过期验证 (Stale-while-revalidate) 策略
系统必须对 CSS 和 JS 等静态资源使用“Stale-while-revalidate (过期验证)”缓存策略，以确保快速的加载时间，同时在后台保持资源的最新状态。

#### Scenario: 请求已缓存的 CSS 文件
- **WHEN** 浏览器请求一个存在于缓存中的 CSS 文件
- **THEN** Service Worker 必须立即返回缓存的版本，并且异步从网络获取最新版本以更新缓存

### Requirement: 对导航请求使用网络优先 (Network-first) 策略
系统必须对 HTML 导航请求使用“Network-first, falling back to cache (网络优先，回退到缓存)”策略，以确保用户在在线时获得最新版本的应用。

#### Scenario: 用户在在线时导航到应用
- **WHEN** 用户在有网络连接的情况下导航到 `/index.html`
- **THEN** Service Worker 必须从网络获取最新的 HTML，更新缓存，并返回网络响应

#### Scenario: 用户在离线时导航到应用
- **WHEN** 用户在没有网络连接的情况下导航到 `/index.html`
- **THEN** Service Worker 必须尝试发起网络请求，在请求失败后，回退为提供缓存的 `/index.html`
