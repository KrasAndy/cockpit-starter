# Changelog

## [0.1.0] - 2026-08-21

### Added
- 完整 AppShell(LayoutShell + Sidebar + Header + 主题切换)
- 7 个 PageTemplate demo:
  - GIS / BigScreen / PersonnelRealtime / TrackPlayback / LocationOverview / DeviceDetail / PipelineMap
- Storybook + 3 个核心 stories(LayoutShell / DataTable / ResponsiveGrid)
- 集成 `@krasandy/cockpit-ui`(Layout + DataTable + VisualStyleSystem)
- 集成 `@krasandy/react-cockpit-map`(地图 widget,17 类设备 SVG)
- dev-cheatsheet.md(完整 CSS 变量 / 类名 / 动画清单)
- 配套 Claude Code skill `cockpit-ui`

### Notes
- EncapsulationFormat 决策产物(来自 deep-interview uiux-skill-extraction spec)
- degit 模板:`npx degit krasandy/cockpit-starter my-app`