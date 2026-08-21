# Cockpit Starter

> 暗色驾驶舱风格 + 完整 AppShell + 7 个 PageTemplate 的 Vite + React + TypeScript starter。

## 快速开始

```bash
npx degit krasandy/cockpit-starter my-cockpit-app
cd my-cockpit-app
npm install
npm run dev
```

打开 http://localhost:5173 查看 7 个 PageTemplate demo。

## 包含内容

### Layout Primitives(`@krasandy/cockpit-ui`)
- `LayoutShell` — AppShell 外壳(侧边栏 + 顶部 + 内容区)
- `SplitPane` — 可拖拽分栏
- `ResponsiveGrid` — 不响应式,大屏/桌面/移动各一套

### DataTable(`@krasandy/cockpit-ui`)
- `DataTable.Toolbar` — toolbar + filter + pagination
- `DataTable.Column` — 列定义
- 双模式 state:controlled + uncontrolled(threshold 调节)

### Visual Style System(`@krasandy/cockpit-ui`)
- 3 主题并列:light / bigScreenTheme(dark) / brandColor
- CSS variables + Antd ConfigProvider token 桥接

### 7 个 PageTemplate demo

| 路由 | 模板 | 说明 |
|---|---|---|
| `/gis` | GISTemplate | GIS 总览 — 多设备分布 |
| `/bigscreen` | BigScreenTemplate | 大屏 — 暗色驾驶舱 |
| `/personnel-realtime` | PersonnelRealtimeTemplate | 人员实时 — 区域热力 |
| `/track-playback` | TrackPlaybackTemplate | 轨迹回放 — 数字沿线 |
| `/location-overview` | LocationOverviewTemplate | 定位总览 — 设备聚合 |
| `/device-detail` | DeviceDetailTemplate | 设备详情 — 健康度 |
| `/pipeline-map` | PipelineMapTemplate | 管线地图 — 桩线分布 |

### Specialized Widgets

集成 `@krasandy/react-cockpit-map`(已发布 v0.1.0):
- 17 类设备 SVG icon
- 多 CDN tile fallback(高德 + 腾讯 + OSM)
- 设备归属关系拓扑
- pulse-line / pulse-ring / pulse-lens 3 套脉冲动画

### Interaction Vocabulary

详见 [`docs/dev-cheatsheet.md`](./docs/dev-cheatsheet.md):
- 8 个 hover/click 类名
- 8 个动画 keyframe
- token 变量表

## Storybook

```bash
npm run storybook
```

每个组件都有 Story,主题切换可对照。

## License

MIT