# Cockpit UI Dev Cheatsheet

> 快速查阅 cockpit-ui 的交互词匵、CSS 变量、动画类名、主题切换。

## 1. 三主题

| 主题 | 用途 | 主色 |
|---|---|---|
| `light` | 桌面 / 移动端亮色 | `#1677ff` |
| `bigScreenTheme` | 大屏驾驶舱(默认) | `#00d4ff` |
| `brandColor` | 品牌色(强调) | `#7c3aed` |

```tsx
import { ThemeProvider, useTheme } from '@krasandy/cockpit-ui';

<ThemeProvider defaultTheme="bigScreenTheme">
  <App />
</ThemeProvider>

const { theme, setTheme } = useTheme();
setTheme('light');
```

## 2. CSS 变量

`ThemeProvider` 注入到 `:root` 的 CSS 变量:

```css
:root {
  --color-primary: #00d4ff;
  --color-primary-hover: #33dfff;
  --bg-base: #0a0e1a;
  --bg-container: #0f1729;
  --bg-elevated: #1a2332;
  --color-text: #e8eef7;
  --color-text-secondary: #8896ab;
  --color-success: #00ff88;
  --color-warning: #ffaa00;
  --color-danger: #ff3366;
  --border-color: #1f2a3d;
  --font-family: -apple-system, BlinkMacSystemFont, sans-serif;
}
```

任意 CSS 都可以引用:

```css
.my-component {
  background: var(--bg-container);
  color: var(--color-text);
  border: 1px solid var(--border-color);
}
```

## 3. 字号梯度

| Token | px |
|---|---|
| `--font-size-xs` | 11 |
| `--font-size-sm` | 13 |
| `--font-size-base` | 14 |
| `--font-size-lg` | 16 |
| `--font-size-xl` | 20 |
| `--font-size-2xl` | 28 |
| `--font-size-3xl` | 36 |

## 4. 间距

| Token | px |
|---|---|
| `--space-xs` | 4 |
| `--space-sm` | 8 |
| `--space-md` | 16 |
| `--space-lg` | 24 |
| `--space-xl` | 32 |

## 5. 8 个交互类名

来自 `InteractionVocabulary` 决策。

```css
.hover-elevate   /* hover 抬升 + 微缩放 */
.hover-glow      /* hover 增强发光 */
.click-pulse     /* click 触发脉冲 */
.focus-ring      /* 键盘 focus 环 */
.drag-handle     /* 拖拽抓手 */
.active-highlight /* active 状态高亮 */
.dimmed          /* 暗化(非激活态) */
.lift            /* 抬升 + 阴影增强 */
```

## 6. 8 个动画 keyframe

| 名称 | 用途 | duration |
|---|---|---|
| `pulse-line` | 线段脉冲流动 | 2s |
| `pulse-ring` | 同心圆扩散 | 1.5s |
| `pulse-lens` | 沿线光刃滑动 | 3s |
| `halo` | 光晕呼吸 | 2.5s |
| `glow` | 发光增强 | 1.8s |
| `fade-in` | 淡入 | 0.3s |
| `lift` | 抬升过渡 | 0.2s |
| `marquee` | 无缝循环滚动 | 30s |

用法:

```tsx
<div className={styles.pulseRing} style={{ animation: 'pulse-ring 1.5s ease-out infinite' }} />
```

CSS 内:

```css
@keyframes pulse-ring {
  0% { transform: scale(0.8); opacity: 1; }
  100% { transform: scale(2.5); opacity: 0; }
}
```

## 7. Layout Primitives 用法

### LayoutShell

```tsx
import { LayoutShell } from '@krasandy/cockpit-ui';

<LayoutShell
  sidebar={<Sidebar />}
  header={<Header />}
  sidebarWidth={240}
  headerHeight={56}
>
  <Main />
</LayoutShell>
```

### SplitPane

```tsx
import { SplitPane } from '@krasandy/cockpit-ui';

<SplitPane
  left={<List />}
  right={<Detail />}
  defaultSplitPercent={40}
  resizable
  onSplitChange={(p) => console.log('split:', p)}
/>
```

### ResponsiveGrid

```tsx
import { ResponsiveGrid, GridCell } from '@krasandy/cockpit-ui';

<ResponsiveGrid preset="bigScreen" gap={8}>
  <GridCell x={1} y={1} w={4} h={2}>设备分布</GridCell>
  <GridCell x={5} y={1} w={4} h={2}>告警趋势</GridCell>
</ResponsiveGrid>
```

`preset`:
- `bigScreen` — 8x6 网格(大屏)
- `desktop` — 12x4 网格(桌面)
- `mobile` — 4x6 网格(移动)

## 8. DataTable 用法

```tsx
import { DataTable } from '@krasandy/cockpit-ui';

<DataTable
  dataSource={data}
  stateMode="uncontrolled"   // 'uncontrolled' | 'controlled'
  pageSize={20}
  rowKey="id"
>
  <DataTable.Toolbar
    title="设备"
    showFilter
    showExport
    showRefresh
    onSearch={(v) => console.log(v)}
  />
  <DataTable.Column dataIndex="name" title="名称" sorter />
  <DataTable.Column
    dataIndex="status"
    title="状态"
    filters={[
      { text: '在线', value: 'online' },
      { text: '告警', value: 'warning' },
    ]}
    onFilter={(v, r) => r.status === v}
  />
  <DataTable.Column
    dataIndex="health"
    title="健康度"
    sorter={(a, b) => a.health - b.health}
    render={(v) => <span>{v}/100</span>}
  />
</DataTable>
```

## 9. i18n 可选 Hook

```tsx
import { useI18n } from '@krasandy/cockpit-ui';

const { t, locale, setLocale } = useI18n({ locale: 'zh-CN' });
t('gis.title'); // → 'GIS 总览'

setLocale('en-US');
```

## 10. 性能提示

- `LayoutState` 使用 `forwardRef`,可以直接传 ref
- `DataTable` 默认 `stateMode="uncontrolled"`,不需要父组件监听
- `ResponsiveGrid` 不做 viewport 监听,大屏/桌面/移动各跑各的 preset

## 11. 已知限制

- ThemeProvider 一次只能激活一个主题(不支持多主题并行)
- ResponsiveGrid 不响应式 — 大屏/桌面/移动各一套独立 preset
- DataTable 暂不支持虚拟滚动(数据 > 1000 行请用 Antd Table 直接)

---

来源:`.omc/specs/deep-interview-uiux-skill-extraction.md` 决策 R10-R20。