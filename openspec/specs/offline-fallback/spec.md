# Offline Fallback
Purpose: TBD

## Requirements

### Requirement: 提供自定义离线兜底页面
系统必须拦截因网络断开而失败的导航请求，并提供预缓存的自定义 `offline.html` 页面，而不是浏览器的默认离线错误页面。

#### Scenario: 用户在离线时导航到新页面
- **WHEN** 用户处于离线状态，并尝试导航到一个不在缓存中的页面时
- **THEN** Service Worker 必须捕获网络错误，并响应缓存的 `offline.html`

### Requirement: 指示网络状态
系统必须在 UI 中提供一个可见的指示器，反映当前的网络连接状态。

#### Scenario: 用户失去网络连接
- **WHEN** 设备失去网络连接（触发 `offline` 事件）
- **THEN** UI 必须更新以显示“离线 (Offline)”指示器

#### Scenario: 用户恢复网络连接
- **WHEN** 设备恢复网络连接（触发 `online` 事件）
- **THEN** UI 必须更新以显示“在线 (Online)”指示器（或隐藏离线警告）
