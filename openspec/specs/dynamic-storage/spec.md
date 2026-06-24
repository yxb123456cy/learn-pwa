# Dynamic Storage
Purpose: TBD

## Requirements

### Requirement: 在本地持久化用户笔记
系统必须使用 IndexedDB 将记事本的内容本地存储在用户的设备上，确保数据在不同会话和网络状态之间得以保留。

#### Scenario: 用户输入笔记
- **WHEN** 用户在记事本区域输入文本并触发保存操作（如失焦 blur、防抖 debounce）
- **THEN** 系统必须将当前文本内容保存到 IndexedDB 中

#### Scenario: 用户重新加载应用
- **WHEN** 用户打开应用程序
- **THEN** 系统必须从 IndexedDB 检索之前保存的笔记，并填充到记事本区域

### Requirement: 处理离线数据保存
系统必须允许用户在没有网络连接的情况下保存数据，并且不能抛出错误或丢失数据。

#### Scenario: 用户在离线时保存笔记
- **WHEN** 用户处于离线状态，并在记事本中输入文本
- **THEN** 系统必须成功将文本保存到 IndexedDB，并可选择显示一条消息指示数据已在本地保存
