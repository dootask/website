import type { KbChunk } from '~/server/utils/aiKb'
import { getSiteLocaleMeta, normalizeSiteLocale, type SiteLocaleCode } from '~/utils/locales'

interface RawAppstoreItem {
  id: string
  name?: string
  description?: string
  icon?: string
  categories?: string[]
  tags?: string[]
  official?: boolean
  community?: boolean
  versions?: string[]
}

export interface AppstoreHighlightItem {
  id: string
  zhName: string
  enName: string
  zhDesc: string
  enDesc: string
  icon: string
  categories: string[]
  official: boolean
  url: string
}

export interface AppstoreCatalogSnapshot {
  version: number
  fetchedAt: string
  total: number
  chunks: KbChunk[]
  highlights: AppstoreHighlightItem[]
}

const DEFAULT_APPSTORE_URL = 'https://appstore.dootask.com'
const CACHE_TTL_MS = 10 * 60 * 1000 // 10 minutes
const FETCH_TIMEOUT_MS = 8000

const CATEGORY_LABELS: Record<string, { zh: string, en: string }> = {
  collaboration: { zh: '协作办公', en: 'Collaboration' },
  productivity: { zh: '效率工具', en: 'Productivity' },
  office: { zh: '文档办公', en: 'Office & Docs' },
  knowledge: { zh: '知识文档', en: 'Knowledge' },
  crm: { zh: '客户服务', en: 'CRM & Service' },
  sales: { zh: '销售客户', en: 'Sales & CRM' },
  hr: { zh: '人事行政', en: 'HR & People' },
  admin: { zh: '行政后勤', en: 'Admin & Operations' },
  finance: { zh: '财务法务', en: 'Finance & Legal' },
  legal: { zh: '法务合规', en: 'Legal & Compliance' },
  dev: { zh: '研发效能', en: 'Engineering & Dev' },
  developer: { zh: '研发安全', en: 'Developer & Security' },
  security: { zh: '安全运维', en: 'Security & Ops' },
  operations: { zh: '运营管理', en: 'Operations' },
  manufacturing: { zh: '制造质量', en: 'Manufacturing & QMS' },
  field: { zh: '工地外勤', en: 'Field Service' },
  marketing: { zh: '营销增长', en: 'Marketing' },
  commerce: { zh: '电商贸易', en: 'Commerce & Trade' },
  ai: { zh: 'AI 智能', en: 'AI & Automation' },
  system: { zh: '系统扩展', en: 'System' },
  other: { zh: '其他应用', en: 'Other' },
}

// Curated priority slugs for homepage marquee diversity (covers every major business category)
const FEATURED_SLUGS = [
  'ai',
  'approve',
  'okr',
  'office',
  'drawio',
  'minder',
  'search',
  'meeting-room',
  'community_kuaifan_wiki',
  'community_kuaifan_crm',
  'community_kuaifan_contracts',
  'community_kuaifan_expenses',
  'community_kuaifan_fleet',
  'community_kuaifan_seals',
  'community_kuaifan_forms',
  'community_kuaifan_tables',
  'community_kuaifan_helpdesk',
  'community_kuaifan_announcements',
  'community_kuaifan_recruiting',
  'community_kuaifan_roster',
  'community_kuaifan_inventory',
  'community_kuaifan_asset-hub',
  'community_kuaifan_kpi',
  'community_kuaifan_payslip',
  'community_kuaifan_bom',
  'community_kuaifan_qms',
  'community_kuaifan_fieldservice',
  'community_kuaifan_site-log',
  'community_kuaifan_test-hub',
  'community_kuaifan_api-lab',
  'community_kuaifan_mailroom',
  'community_kuaifan_lunch',
  'community_kuaifan_legalcase',
  'community_kuaifan_warranty',
  'community_kuaifan_sop',
  'community_kuaifan_memos',
]

let snapshot: AppstoreCatalogSnapshot | null = null
let lastFetchedMs = 0
let inflight: Promise<AppstoreCatalogSnapshot> | null = null
let versionSeq = 0

function getAppstoreOrigin(): string {
  const raw = (process.env.APPSTORE_API_URL || process.env.NUXT_PUBLIC_APPSTORE_URL || DEFAULT_APPSTORE_URL).trim()
  return raw.replace(/\/+$/, '')
}

function shortSlug(appId: string): string {
  return appId.replace(/^community_[^_]+_/, '')
}

function categoryName(slug: string, lang: 'zh' | 'en'): string {
  const found = CATEGORY_LABELS[slug.toLowerCase()]
  if (found) return found[lang]
  return slug
}

async function fetchAppList(origin: string, lang: string): Promise<RawAppstoreItem[]> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS)
  const meta = getSiteLocaleMeta(lang)
  try {
    const res = await fetch(`${origin}/api/v1/list?include=all`, {
      headers: {
        'Language': meta.code,
        'Accept-Language': `${meta.language},${meta.code};q=0.9`,
        'Accept': 'application/json',
      },
      signal: controller.signal,
    })
    if (!res.ok) return []
    const json = await res.json() as { data?: unknown }
    return Array.isArray(json?.data) ? (json.data as RawAppstoreItem[]) : []
  }
  catch {
    return []
  }
  finally {
    clearTimeout(timer)
  }
}

function buildSnapshot(origin: string, zhList: RawAppstoreItem[], enList: RawAppstoreItem[]): AppstoreCatalogSnapshot {
  const enMap = new Map<string, RawAppstoreItem>()
  for (const item of enList) {
    if (item?.id) enMap.set(item.id, item)
  }
  const zhMap = new Map<string, RawAppstoreItem>()
  for (const item of zhList) {
    if (item?.id) zhMap.set(item.id, item)
  }

  const allIds = Array.from(new Set([...zhMap.keys(), ...enMap.keys()]))
  const chunks: KbChunk[] = []
  const byCategoryZh = new Map<string, string[]>()
  const byCategoryEn = new Map<string, string[]>()
  const highlightMap = new Map<string, AppstoreHighlightItem>()

  for (const id of allIds) {
    const zh = zhMap.get(id)
    const en = enMap.get(id)
    const base = zh || en
    if (!base) continue

    const zhName = (zh?.name || en?.name || id).trim()
    const enName = (en?.name || zh?.name || id).trim()
    const zhDesc = (zh?.description || en?.description || '').trim()
    const enDesc = (en?.description || zh?.description || '').trim()
    const cats = Array.isArray(base.categories) ? base.categories.filter(Boolean) : []
    const tags = Array.from(new Set([
      ...(Array.isArray(zh?.tags) ? zh.tags : []),
      ...(Array.isArray(en?.tags) ? en.tags : []),
    ].map(t => String(t).trim()).filter(Boolean)))
    const isOfficial = Boolean(base.official && !base.community)
    const appUrl = `${origin}/apps/${encodeURIComponent(id)}`
    const slug = shortSlug(id)

    const catZhList = cats.map(c => categoryName(c, 'zh'))
    const catEnList = cats.map(c => categoryName(c, 'en'))
    const primaryCatZh = catZhList[0] || '扩展应用'
    const primaryCatEn = catEnList[0] || 'Extensions'

    byCategoryZh.set(primaryCatZh, [...(byCategoryZh.get(primaryCatZh) || []), `${zhName}（${id}）`])
    byCategoryEn.set(primaryCatEn, [...(byCategoryEn.get(primaryCatEn) || []), `${enName} (${id})`])

    const aliases = Array.from(new Set([
      id,
      slug,
      zhName,
      enName,
      ...tags,
      ...catZhList,
      ...catEnList,
    ].filter(Boolean)))

    chunks.push({
      id: `appstore:${id}:zh`,
      source: 'appstore',
      locale: 'zh',
      category: `appstore:${cats[0] || 'other'}`,
      title: `${zhName}`,
      url: appUrl,
      aliases,
      content: [
        `应用名称：${zhName}${enName !== zhName ? `（${enName}）` : ''}`,
        `应用 ID：${id}（${isOfficial ? '官方应用' : '社区应用'}）`,
        catZhList.length ? `业务分类：${catZhList.join('、')}` : '',
        zhDesc ? `功能简介：${zhDesc}` : '',
        tags.length ? `关键词标签：${tags.join('、')}` : '',
        `安装方式：在 DooTask 管理员后台打开「应用商店」，搜索「${zhName}」即可一键安装；应用详情页：${appUrl}`,
      ].filter(Boolean).join('\n'),
    })

    chunks.push({
      id: `appstore:${id}:en`,
      source: 'appstore',
      locale: 'en',
      category: `appstore:${cats[0] || 'other'}`,
      title: `${enName}`,
      url: appUrl,
      aliases,
      content: [
        `App Name: ${enName}${zhName !== enName ? ` (${zhName})` : ''}`,
        `App ID: ${id} (${isOfficial ? 'Official App' : 'Community App'})`,
        catEnList.length ? `Categories: ${catEnList.join(', ')}` : '',
        enDesc ? `Overview: ${enDesc}` : '',
        tags.length ? `Tags: ${tags.join(', ')}` : '',
        `Install: Open App Store inside DooTask as an admin and search "${enName}" for one-click install. Details: ${appUrl}`,
      ].filter(Boolean).join('\n'),
    })

    if (base.icon) {
      highlightMap.set(id, {
        id,
        zhName,
        enName,
        zhDesc,
        enDesc,
        icon: base.icon,
        categories: cats,
        official: isOfficial,
        url: appUrl,
      })
    }
  }

  // Add catalog summary chunks so broad questions like "有哪些插件 / how many apps" have an accurate live overview
  if (allIds.length > 0) {
    const zhLines = Array.from(byCategoryZh.entries())
      .map(([cat, names]) => `- **${cat}**（${names.length} 款）：${names.slice(0, 12).join('、')}${names.length > 12 ? ' 等' : ''}`)
    chunks.push({
      id: 'appstore:catalog-summary:zh',
      source: 'appstore',
      locale: 'zh',
      category: 'appstore:summary',
      title: `DooTask 应用商城实时目录（共 ${allIds.length} 款官方与社区应用）`,
      url: origin,
      aliases: ['应用商店', '应用商城', '插件列表', '有哪些插件', '多少个应用', '微应用清单', 'appstore'],
      content: [
        `DooTask 应用商城当前实时上架共 **${allIds.length} 款** 官方与社区扩展应用，均适配桌面端与移动端，可在 DooTask 内部一键安装启用。`,
        `按业务分类概览：`,
        ...zhLines,
        `浏览完整应用商城：${origin}`,
      ].join('\n'),
    })

    const enLines = Array.from(byCategoryEn.entries())
      .map(([cat, names]) => `- **${cat}** (${names.length}): ${names.slice(0, 12).join(', ')}${names.length > 12 ? ', etc.' : ''}`)
    chunks.push({
      id: 'appstore:catalog-summary:en',
      source: 'appstore',
      locale: 'en',
      category: 'appstore:summary',
      title: `DooTask App Store Live Directory (${allIds.length} Official & Community Apps)`,
      url: origin,
      aliases: ['app store', 'plugins', 'micro-apps', 'extensions', 'how many apps', 'appstore'],
      content: [
        `The DooTask App Store currently offers **${allIds.length} official and community apps**, responsive across desktop and mobile, installable with one click inside DooTask.`,
        `Categories overview:`,
        ...enLines,
        `Browse the full App Store: ${origin}`,
      ].join('\n'),
    })
  }

  // Build curated + remaining highlights list (up to 36 real apps with icons)
  const highlights: AppstoreHighlightItem[] = []
  const picked = new Set<string>()
  for (const slug of FEATURED_SLUGS) {
    const item = highlightMap.get(slug)
    if (item && !picked.has(item.id)) {
      highlights.push(item)
      picked.add(item.id)
    }
  }
  for (const item of highlightMap.values()) {
    if (highlights.length >= 36) break
    if (!picked.has(item.id)) {
      highlights.push(item)
      picked.add(item.id)
    }
  }

  versionSeq += 1
  return {
    version: versionSeq,
    fetchedAt: new Date().toISOString(),
    total: allIds.length,
    chunks,
    highlights,
  }
}

async function refreshSnapshot(): Promise<AppstoreCatalogSnapshot> {
  const origin = getAppstoreOrigin()
  const [zhList, enList] = await Promise.all([
    fetchAppList(origin, 'zh'),
    fetchAppList(origin, 'en'),
  ])

  if (zhList.length > 0 || enList.length > 0) {
    snapshot = buildSnapshot(origin, zhList, enList)
    lastFetchedMs = Date.now()
    return snapshot
  }

  // Keep stale cache if refresh fails; otherwise return empty non-crashing snapshot
  if (snapshot) {
    lastFetchedMs = Date.now() - CACHE_TTL_MS + 60_000 // retry in 1 min
    return snapshot
  }

  return {
    version: 0,
    fetchedAt: '',
    total: 0,
    chunks: [],
    highlights: [],
  }
}

export async function getAppstoreCatalog(): Promise<AppstoreCatalogSnapshot> {
  const now = Date.now()
  if (snapshot && now - lastFetchedMs < CACHE_TTL_MS) {
    return snapshot
  }
  // Stale-while-revalidate when we already have a warm cache
  if (snapshot) {
    if (!inflight) {
      inflight = refreshSnapshot().finally(() => {
        inflight = null
      })
    }
    return snapshot
  }
  if (!inflight) {
    inflight = refreshSnapshot().finally(() => {
      inflight = null
    })
  }
  return inflight
}

export interface LocalizedAppstoreHighlight extends AppstoreHighlightItem {
  name: string
  desc: string
}

const langListCache = new Map<SiteLocaleCode, { fetchedAtMs: number, map: Map<string, { name: string, desc: string }> }>()
const langListInflight = new Map<SiteLocaleCode, Promise<Map<string, { name: string, desc: string }>>>()

async function getLocalizedAppMetaMap(lang: SiteLocaleCode): Promise<Map<string, { name: string, desc: string }>> {
  const now = Date.now()
  const cached = langListCache.get(lang)
  if (cached && now - cached.fetchedAtMs < CACHE_TTL_MS) {
    return cached.map
  }

  const running = langListInflight.get(lang)
  if (running) return running

  const task = (async () => {
    const list = await fetchAppList(getAppstoreOrigin(), lang)
    const map = new Map<string, { name: string, desc: string }>()
    for (const item of list) {
      if (!item?.id) continue
      const name = String(item.name || '').trim()
      const desc = String(item.description || '').trim()
      if (name || desc) {
        map.set(item.id, { name, desc })
      }
    }
    if (map.size > 0) {
      langListCache.set(lang, { fetchedAtMs: Date.now(), map })
      return map
    }
    return cached?.map || map
  })().finally(() => {
    langListInflight.delete(lang)
  })

  langListInflight.set(lang, task)
  return task
}

export async function getLocalizedAppstoreHighlights(rawLang?: string): Promise<{
  total: number
  fetchedAt: string
  apps: LocalizedAppstoreHighlight[]
}> {
  const lang = normalizeSiteLocale(rawLang)
  const catalog = await getAppstoreCatalog()

  if (lang === 'zh' || lang === 'en') {
    return {
      total: catalog.total,
      fetchedAt: catalog.fetchedAt,
      apps: catalog.highlights.map(item => ({
        ...item,
        name: lang === 'zh' ? item.zhName : item.enName,
        desc: lang === 'zh' ? item.zhDesc : item.enDesc,
      })),
    }
  }

  const locMap = await getLocalizedAppMetaMap(lang)
  return {
    total: catalog.total,
    fetchedAt: catalog.fetchedAt,
    apps: catalog.highlights.map((item) => {
      const loc = locMap.get(item.id)
      const fallbackName = lang === 'zh-CHT' ? item.zhName : item.enName
      const fallbackDesc = lang === 'zh-CHT' ? item.zhDesc : item.enDesc
      return {
        ...item,
        name: loc?.name || fallbackName,
        desc: loc?.desc || fallbackDesc,
      }
    }),
  }
}
