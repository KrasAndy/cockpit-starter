# 发布 cockpit-starter 到 GitHub + degit

## 当前状态

✅ 仓库骨架:`F:/.../.omc/build/cockpit-starter/`
✅ 完整 AppShell + 7 个 PageTemplate
✅ Storybook + cheatsheet
✅ 依赖集成(react-cockpit-map + cockpit-ui + antd)

⏳ 待办:推到 GitHub → degit 模板

## 步骤 1:创建 GitHub repo

```bash
# 浏览器: https://github.com/new
# - repo name: cockpit-starter
# - description: 暗色 cockpit 风格的 Vite + React + TypeScript starter
# - public
# - 不要初始化任何文件(本地已有)
```

## 步骤 2:push 本地代码

```bash
cd F:/.../.omc/build/cockpit-starter

git init
git add .
git commit -m "feat: cockpit-starter v0.1.0 — 7 PageTemplate + Storybook + cheatsheet

- AppShell(LayoutShell + Sidebar + Header + ThemeProvider)
- 7 PageTemplate:GIS / BigScreen / PersonnelRealtime / TrackPlayback / LocationOverview / DeviceDetail / PipelineMap
- Storybook:LayoutShell / DataTable / ResponsiveGrid 三个 stories
- dev-cheatsheet.md:CSS 变量 + 类名 + 动画清单
- 集成 @krasandy/cockpit-ui + @krasandy/react-cockpit-map

Co-Authored-By: Claude <noreply@anthropic.com>"

git remote add origin https://github.com/KrasAndy/cockpit-starter.git
git branch -M main
git push -u origin main
```

## 步骤 3:tag + release

```bash
git tag v0.1.0
git push origin v0.1.0
# GitHub 自动创建 release(可选手动编辑 release notes)
```

## 步骤 4:发布后供 degit 使用

发布后,用户可以:

```bash
npx degit krasandy/cockpit-starter my-app
cd my-app
npm install
npm run dev
```

## degit 模板字段

`package.json` 已包含:

```json
{
  "name": "cockpit-starter",
  "private": true,
  "description": "..."
}
```

degit 默认拉取 main 分支,不需要额外配置。

## License

MIT