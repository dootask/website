---
name: dootask-website-sync
description: 主程序 DooTask 发版后，同步更新官网（i18n、首页公告、价格对比、更新日志快照）、Mintlify 中英帮助文档、按需增量重拍 4 态截图 / Hero 主视觉，并重建 AI 知识库与文档全文搜索索引。
---

# DooTask 官网与文档发版同步流程

将 `dootask-website`（官网 + Mintlify `docs/`）与主程序 `dootask`（`CHANGELOG.md`、`package.json`、`resources/ai-kb/`）对齐。按顺序执行、关键节点经用户确认、失败即停，**默认不自动推送**。

- 官网仓库：当前工作目录（`.`，默认分支 `main`）
- 主程序仓库：按 `--main-repo=<path>` → 环境变量 `DOOTASK_MAIN_REPO` → 同级兄弟目录 `../dootask` 顺序解析（默认分支 `pro`）

---

## 前置检查

1. 确认两个仓库路径可访问，`node --version` ≥ 20。
2. 在官网仓库执行 `git status --short`，若有未提交改动，先告知用户是否保留或清理后再继续。
3. 提醒：仅在涉及截图重拍（Step 3）时才需要本地 DooTask 服务与 Playwright；纯文档/文案同步无需启动主程序。

开始前将以下清单输出并逐项推进：

```
同步进度：
- [ ] Step 1 变更感知（解析主程序版本、CHANGELOG 与 ai-kb 增量）
- [ ] Step 2 中英文档与官网内容同步
- [ ] Step 3 按需增量重拍 4 态截图 / Hero 主视觉（可选，用户确认）
- [ ] Step 4 索引重建与门禁校验（kb:sync / broken-links / typecheck / build）
- [ ] Step 5 汇总变更 → 用户确认 → 分离提交（不自动 push）
```

---

## Step 1: 变更感知

运行差异分析脚本：

```shell
node .claude/skills/dootask-website-sync/scripts/diff-release.mjs
```

脚本会比对 `dootask/package.json`、`dootask/CHANGELOG.md`、`server/assets/changelog-snapshot.md`、`docs/changelog.mdx` 及本次区间的 `git log` / `resources/ai-kb/` 改动，输出 JSON：
- `isUpToDate === true`：版本与更新日志已完全对齐；询问用户是否仍要手动指定 `--from=<旧版本>` 或跳到 Step 3 单独重拍截图。
- `isUpToDate === false`：向用户汇报本次增量版本、待同步更新日志摘要、涉及的 `docs/` 页面与建议重拍的截图场景（`suggestedScreenshotScenes`），**经用户确认同步范围后再进入 Step 2**。

---

## Step 2: 中英文档与官网内容同步

核对主程序 `resources/ai-kb/`、`language/original-web.txt` 与真实源码确认菜单名、字段名与权限边界（禁止凭空臆造），按以下清单同步：

1. **官网中英文更新日志离线快照**：`npm run kb:sync` 会自动将主程序 `CHANGELOG.md` 与 `CHANGELOG.en.md` 同步到 `server/assets/changelog-snapshot.md` 与 `server/assets/changelog-en-snapshot.md`（官网 `/log`、`/en/log` 与文档站 `/docs/changelog`、`/docs/en/changelog` 运行时均按语言实时拉取同一 `/api/changelog?lang=zh|en` 接口，无需逐版本手写 `docs/changelog.mdx`；仅在发布大版本里程碑时顺手更新 `docs/changelog.mdx` / `docs/en/changelog.mdx` 内的离线兜底摘要即可）。
2. **版本覆盖说明**：检查 `docs/index.mdx` 与 `docs/en/index.mdx` 底部的版本号与应用生态覆盖说明是否需要递增。
3. **功能文档页（中英对称）**：
   - 中文更新在 `docs/<section>/<page>.mdx`，英文镜像更新在 `docs/en/<section>/<page>.mdx`。
   - 新增页面须同步登记到 `docs/docs.json` 的中文与英文两棵导航树中。
   - 新增截图引用须采用亮/深色双图写法：
     ```jsx
     <Frame caption="...">
       <img className="block dark:hidden" src="/images/<name>.png" alt="..." />
       <img className="hidden dark:block" src="/images/<name>-dark.png" alt="..." />
     </Frame>
     ```
     英文页对应 `/images/en/<name>.png` 与 `/images/en/<name>-dark.png`（欢迎页 Hero 为 `/images/hero-{zh,en}{,-dark}.png`）。
4. **官网文案与展示**：
   - 检查 `i18n/locales/zh.json` 与 `i18n/locales/en.json`：首页顶部 `home.announcements` 多条通知轮播（数组，每项含 `tag` / `text` / `to`；第 1 条固定为最新版本公告并指向 `/log`，其余保留 2–3 条核心特性入口并各自精准指向对应路由如 `/ai`、`/docs/guide/...`）、版本号提及、核心能力介绍。
   - **手机单行字数红线**：`home.announcements` 每条 `text` 须严格控制在 **≤ 18 个中文字 / ≤ 36 个英文字符**，确保 375px 手机屏单行完整展示不触发省略号截断。
   - 同步检查 `pages/log.vue` 内的 `fallbackZh` / `fallbackEn` 离线兜底摘要是否跟随最新大版本更新。
   - 若新版本新增了面向套餐差异化的功能，同步更新 `pages/price.vue` 及其 `i18n` 版本能力对比矩阵。
   - 若官网法律/公司信息被触及，保持公司主体为「广西阿贾克斯网络科技有限公司 / Guangxi Ajax Network Technology Co., Ltd.」。

---

## Step 3: 按需增量重拍截图 / Hero（可选，用户确认）

**不要默认全量重拍 25 个场景**。只列出本次 UI 有实质变化的场景，经用户确认后再执行。

### 3.1 常规页面 4 态截图（`2232×1392`，中/英 × 亮/深）

查看全部 25 个受支持场景 ID：

```shell
node .claude/skills/dootask-website-sync/scripts/capture-scenes.mjs --list
```

按场景增量采集并自动合成（**统一优先走 HTTPS 访问域名**，以确保微应用 SVG 图标与 512px AI 头像正常加载；OnlyOffice 编辑器自动独立浏览器实例防崩溃）：

```shell
node .claude/skills/dootask-website-sync/scripts/capture-scenes.mjs \
  --scenes=kanban,ai-assistant \
  --locales=zh,en \
  --themes=light,dark \
  --origin=https://<your-dootask-host>
```

> `--origin` 解析优先级：命令行 `--origin` → 环境变量 `DOOTASK_CAPTURE_ORIGIN` → `<main-repo>/tests/e2e/.env` 中的 `DOOTASK_CAPTURE_ORIGIN` 或 `E2E_BASE_URL`。如均未配置会报错提示。

脚本会自动调用 `scripts/composite-scenes.py`：
- 严格对齐原 macOS Electron 像素基线（`SW=395`、`profile_y=80`、原装红黄绿三点 `traffic_diff=0`）。
- 自动同步写入 `public/screenshots/`（含 `en/` 与深色别名）及 `docs/images/`（含 `en/`）。
- **必须用看图工具抽检新生成的亮/深色中英截图**，确认无中文残留、无头像/图标缺失、无布局裁切。

### 3.2 Hero 主视觉 4 态合成（`2400×1440`）

仅当首页工作台整体视觉或演示数据更新时执行：

```shell
node .claude/skills/dootask-website-sync/scripts/build-hero.mjs \
  --locales=zh,en \
  --themes=light,dark
```

- 使用内置 `assets/demo-data.mjs` 拦截 `/api/*` 并冻结 Node 与浏览器双端时钟（零污染数据库、亮深色日期和角标 100% 一致）。
- 默认写入 `docs/images/hero-{zh,en}{,-dark}.png`；若用户同意一并更新主程序 README 主视觉，追加 `--sync-main-repo` 同步写入 `../dootask/resources/screenshots/hero-{cn,en}{,-dark}.png`。

---

## Step 4: 索引重建与质量门禁

依次执行以下 4 项校验（任一失败立即停止修复）：

```shell
# 1. 重建官网 AI 知识库（server/assets/ai-kb-index.json）与内置文档数据（server/assets/docs-data.json，含 Shiki 高亮与搜索索引）
npm run kb:sync

# 2. 校验内置文档死链、缺失图片与未编译标签
npm run check:docs

# 3. TypeScript 类型检查
npm run typecheck

# 4. 生产构建（刷新 Nitro 静态资源清单元数据，防止静态图片 Content-Length 过期）
npm run build
```

---

## Step 5: 分离汇报与人工确认提交

1. 展示 `git status --short` 与精简改动摘要（明确区分 **代码/文档/索引变更** 与 **二进制截图变更**）。
2. **等待用户明确确认后再执行 `git commit`**；推荐将「文案/文档/索引」与「大批量截图」分成两次提交，提交信息清晰规范。
3. **默认不 `git push`**，也不要误提交未跟踪的 `.agents` 软链。
4. 提交完成后提示用户：如需正式发版构建官网镜像，可接着执行 `/dootask-website-release`。
