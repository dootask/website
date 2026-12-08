# DooTask Website & Docs

DooTask 官网与原生内置帮助文档中心（基于 Nuxt 3 + Tailwind CSS v4 + Shiki 预编译构建，支持中英双语、单镜像自托管）。

## 目录结构

```text
├── pages/               # 官网页面（首页、产品、AI、价格、下载、日志、关于、隐私/Cookie）
├── components/          # 公共组件（页头、页脚、顾问弹窗、Cookie 提示）
├── composables/         # 站点配置、深浅主题、弹窗状态
├── i18n/locales/        # 中英双语文案（zh.json / en.json）
├── server/              # Nitro 服务端路由（R2 下载分发、客户端自动更新、/healthz、/help 301 跳转）
├── public/              # 品牌图标、二维码、备案图标、精修截图与法律协议
└── docs/                # 帮助文档源码（docs.json 导航 + 中英双语 MDX + images/，构建期预编译入 Nuxt）
```

## 本地开发与构建

```bash
npm install
npm run dev        # 启动官网与内置 /docs/ 开发服务（编辑 docs/**/*.mdx 自动热更新）
npm run kb:sync    # 同步 AI 知识库索引并预编译 /docs/ 文档数据（含 Shiki 语法高亮）
npm run check:docs # 校验所有文档页、内部链接与 /docs/images/ 截图完整性
npm run lint       # ESLint 检查
npm run typecheck  # TypeScript 类型检查
npm run build      # 预编译索引/文档并构建生产产物 .output/
```

### 内置帮助文档（`/docs`）

文档中心已完全内置于 Nuxt 应用，**无需 Mintlify 云端或额外预览端口**：
- 开发时直接访问 `http://localhost:3000/docs/` 与 `/docs/en/`，修改 `docs/**/*.mdx` 或 `docs/docs.json` 自动触发 `< 200ms` 重编与页面刷新；
- 生产构建时由 `npm run build` 自动预编译为 `server/assets/docs-data.json` 并通过 `nitro.publicAssets` 挂载 `docs/images/`，单 Docker 镜像直接服务全站与双语文档，旧版 `/help` 与 `/help/*` 路径自动 301 重定向到 `/docs/*`。

## 环境变量与 Docker 部署

复制 `.env.example` 为 `.env` 按需配置：

```bash
cp .env.example .env
docker compose up -d
```

| 环境变量 | 说明 | 默认值 |
| --- | --- | --- |
| `R2_PUBLIC_URL` | Cloudflare R2 发布产物公开根地址（必填） | — |
| `SITE_URL` | 官网公开域名 | `https://www.dootask.com` |
| `DOCS_URL` | 帮助文档入口路径或域名 | `/docs` |
| `DEMO_URL` | 在线体验环境地址 | `https://demo.dootask.com` |
| `SAAS_URL` | SaaS 入口地址（留空则隐藏） | — |
| `PRIVACY_REDIRECT_URL` | `/privacy.html` 跳转目标 | — |

## 保留的线上分发接口

- `GET /api/download/latest?platform=<win|mac|linux|android>&arch=<x64|arm64>`
- `GET /api/download/update/{filename}`
- `GET /desktop/publish/{filename}`（旧版桌面端自动更新兼容路径）
- `GET /api/changelog`
- `GET /healthz`
- `GET /help` 与 `GET /help/*`（301 重定向至 `/docs/*`）
