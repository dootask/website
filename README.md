# DooTask Website & Docs

DooTask 官网（基于 Nuxt 3 + Tailwind CSS v4 构建）与帮助文档中心（`docs/`，基于 Mintlify 规范构建，支持中英双语）。

## 目录结构

```text
├── pages/               # 官网页面（首页、产品、AI、价格、下载、日志、关于、隐私/Cookie）
├── components/          # 公共组件（页头、页脚、顾问弹窗、Cookie 提示）
├── composables/         # 站点配置、深浅主题、弹窗状态
├── i18n/locales/        # 中英双语文案（zh.json / en.json）
├── server/              # Nitro 服务端路由（R2 下载分发、客户端自动更新、/healthz、/help 301 跳转）
├── public/              # 品牌图标、二维码、备案图标、精修截图与法律协议
└── docs/                # Mintlify 文档站源码（docs.json + 中英双语 MDX + images/）
```

## 本地开发与构建

```bash
npm install
npm run dev        # 启动官网开发服务
npm run lint       # ESLint 检查
npm run typecheck  # TypeScript 类型检查
npm run build      # 构建生产产物 .output/
```

### 预览帮助文档（Mintlify）

```bash
cd docs
npx mintlify dev
```

在 Mintlify 控制台绑定本仓库并将根目录设为 `/docs`，按子路径 `/docs` 挂载至 `https://www.dootask.com/docs` 即可上线；旧版 `/help` 与 `/help/*` 路径已通过 Nitro 服务端自动 301 重定向到 `/docs`。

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
