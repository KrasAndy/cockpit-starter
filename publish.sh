#!/usr/bin/env bash
# ============================================================================
# publish.sh — 发布 cockpit-starter 到 GitHub(degit 模板源)
# ============================================================================
# 注意:cockpit-starter 是 **模板项目**,不发布到 npm
#       只发布到 GitHub,通过 `npx degit` 引用
# ============================================================================
set -euo pipefail

REPO="git@github.com:KrasAndy/cockpit-starter.git"

echo "🚀 Publishing cockpit-starter (degit template)"
echo ""

# 1. Build 验证
echo "[1/4] Build verification..."
npm run build

# 2. Storybook 构建(快照)
echo "[2/4] Storybook snapshot..."
npm run build-storybook

# 3. Git init + commit
echo "[3/4] Git commit + tag..."
cat > .gitignore << 'EOF'
node_modules/
dist/
storybook-static/
*.log
.DS_Store
.env
.env.local
EOF
git add -A
git commit -m "chore(release): v0.1.0 — 初始发布 7 PageTemplate + Storybook 主题快照"

# 4. GitHub push
if git remote get-url origin >/dev/null 2>&1; then
  echo "  Pushing to origin..."
  git push -u origin main
  git tag "v0.1.0"
  git push --tags
else
  echo "  ⚠ 未配置 origin remote,请先:"
  echo "    gh repo create KrasAndy/cockpit-starter --public --source=. --push"
fi

# 5. GitHub Release(可选)
if command -v gh &>/dev/null && gh auth status &>/dev/null; then
  echo "[4/4] GitHub release..."
  gh release create v0.1.0 \
    --title "Cockpit Starter v0.1.0" \
    --notes "初始发布:7 PageTemplate + Storybook 主题快照 + dev-cheatsheet" \
    dist/storybook-static/
fi

echo ""
echo "✅ Done! cockpit-starter 已发布到 GitHub"
echo "   使用: npx degit KrasAndy/cockpit-starter my-app"
