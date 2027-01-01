export type HeroViewTab = 'dashboard' | 'kanban' | 'gantt' | 'im' | 'ai'

export type HeroProjectEmoji = 'rocket' | 'sparkles' | 'palette' | 'puzzle' | 'chart'

export const HERO_EMOJI = {
  rocket: '/images/emoji/rocket.png',
  sparkles: '/images/emoji/sparkles.png',
  palette: '/images/emoji/palette.png',
  puzzle: '/images/emoji/puzzle.png',
  chart: '/images/emoji/chart.png',
  imCheck: '/images/emoji/im-check.png',
  imOk: '/images/emoji/im-ok.png',
  imParty: '/images/emoji/im-party.png',
  imRefresh: '/images/emoji/im-refresh.png',
  imRocket: '/images/emoji/im-rocket.png',
  imSparkles: '/images/emoji/im-sparkles.png',
} as const

export const HERO_AVATARS = {
  groupProject: '/avatars/default_group_project.png',
  dooai: '/avatars/default_dooai.png',
  openai: '/avatars/default_openai.png',
  claude: '/avatars/default_claude.png',
  deepseek: '/avatars/default_deepseek.png',
  gemini: '/avatars/default_gemini.png',
  grok: '/avatars/default_grok.png',
  ollama: '/avatars/default_ollama.png',
  zhipu: '/avatars/default_zhipu.png',
} as const

export interface HeroProjectItem {
  id: 'v2' | 'ai' | 'brand' | 'micro' | 'q4'
  emoji: HeroProjectEmoji
  zh: string
  en: string
  pinned: boolean
  count: number
}

export const HERO_PROJECTS: readonly HeroProjectItem[] = [
  { id: 'v2', emoji: 'rocket', zh: 'DooTask v2.0 发布', en: 'DooTask v2.0 Launch', pinned: true, count: 3 },
  { id: 'ai', emoji: 'sparkles', zh: 'AI 员工与记忆引擎', en: 'AI Employees & Memory', pinned: false, count: 1 },
  { id: 'brand', emoji: 'palette', zh: '品牌设计与官网改版', en: 'Brand & Website Redesign', pinned: false, count: 1 },
  { id: 'micro', emoji: 'puzzle', zh: '企业微应用生态', en: 'Microapp Ecosystem', pinned: false, count: 0 },
  { id: 'q4', emoji: 'chart', zh: 'Q4 客户成功与增长', en: 'Q4 Customer Growth', pinned: false, count: 1 },
] as const

export const HERO_PROJECT_MAP = {
  v2: HERO_PROJECTS[0],
  ai: HERO_PROJECTS[1],
  brand: HERO_PROJECTS[2],
  micro: HERO_PROJECTS[3],
  q4: HERO_PROJECTS[4],
} as const

/**
 * Latest flagship AI model display names shown across Hero / AI Center DOM views.
 * Maintained centrally (updated monthly via scheduled model-refresh task).
 */
export const HERO_AI_MODELS = {
  dooai: 'Doo AI',
  openai: 'GPT-6.3 Astra',
  claude: 'Claude Opus 5.6',
  deepseekPro: 'DeepSeek Flash',
  deepseekFlash: 'DeepSeek Flash',
  gemini: 'Gemini 4 Carbon',
  grok: 'Grok 5',
  ollama: 'qwen4:35b',
  zhipu: 'GLM-5.4',
  qwen: 'Qwen4 Max',
} as const

/** Canonical 12 tasks of "DooTask v2.0 发布" shared across Dashboard, Kanban, and Gantt */
export const HERO_V2_TASKS = {
  workspaceSwitcher: { zh: '企业多工作区快速切换方案', en: 'Multi-Workspace Fast Switcher', accent: '#3B82F6' },
  webhookTriggers: { zh: '插件市场 Webhook 自动化触发器', en: 'Plugin Marketplace Webhook Triggers', accent: '#84C56A' },
  offlineDrafts: { zh: '客户端离线草稿与断点续传优化', en: 'Offline Drafts & Resumable Upload', accent: '#84C56A' },
  darkTokens: { zh: '深色主题高对比度语义色板定稿', en: 'Dark Mode Semantic Token Polish', accent: '#F59E0B' },
  mobileGesture: { zh: '移动端手势侧滑与浮窗交互规范', en: 'Mobile Gesture & Floating Sheet Spec', accent: '#3B82F6' },
  ganttMilestone: { zh: '甘特图关键路径与里程碑高亮视图', en: 'Gantt Critical Path & Milestone View', accent: '#3B82F6' },
  aiMemory: { zh: 'AI 员工长期记忆与主动触达上线', en: 'AI Employee Memory & Proactive Digest', accent: '#EF4444' },
  microappProtocol: { zh: '微应用窗口协议 v2 与应用令牌鉴权', en: 'Microapp Window Protocol v2 & AppToken', accent: '#EF4444' },
  electronMultiTab: { zh: 'Electron 桌面端多标签与截图标注', en: 'Electron Multi-Tab & Screenshot Tool', accent: '#F59E0B' },
  vuePerfAudit: { zh: 'Vue 3 + Tailwind v4 全量页面性能验收', en: 'Vue 3 + Tailwind v4 Performance Audit', accent: '#F59E0B' },
  webdavAcl: { zh: 'WebDAV 企业网盘元数据锁与权限校验', en: 'WebDAV Metadata Lock & ACL Verification', accent: '#3B82F6' },
  pluginSdk32: { zh: '官方 10 款微应用 SDK 3.2 统一升级', en: 'Upgrade 10 Official Plugins to SDK 3.2', accent: '#F59E0B' },
} as const
