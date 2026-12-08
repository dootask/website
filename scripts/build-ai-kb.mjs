import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const outFile = path.join(rootDir, 'server/assets/ai-kb-index.json')

const aiKbDir = path.resolve(
  rootDir,
  process.env.DOOTASK_AI_KB_DIR || '../dootask/resources/ai-kb',
)

const FEATURE_URL_MAP = {
  project: '/docs/guide/projects',
  view: '/docs/guide/projects',
  task: '/docs/guide/tasks',
  dashboard: '/docs/guide/dashboard',
  calendar: '/docs/guide/calendar',
  messenger: '/docs/guide/messenger',
  bot: '/docs/guide/messenger',
  meeting: '/docs/guide/messenger',
  file: '/docs/guide/files',
  favorite: '/docs/guide/files',
  'user-account': '/docs/guide/account',
  'user-settings': '/docs/guide/account',
  'desktop-notify': '/docs/guide/account',
  'mobile-notify': '/docs/guide/account',
  'push-notice': '/docs/guide/account',
  'email-notice': '/docs/guide/account',
  'org-department': '/docs/guide/team',
  'role-permission': '/docs/guide/team',
  checkin: '/docs/guide/team',
  report: '/docs/guide/team',
  'system-setting': '/docs/guide/system-settings',
  'system-functions': '/docs/guide/system-settings',
  'data-export': '/docs/guide/system-settings',
  'abuse-report': '/docs/guide/system-settings',
  compliance: '/docs/guide/system-settings',
  'menu-navigation': '/docs/guide/system-settings',
  'system-update': '/docs/deploy/upgrade',
  ldap: '/docs/deploy/integrations',
  license: '/docs/deploy/license',
  application: '/docs/apps/appstore',
  apps: '/docs/apps/appstore',
  appstore: '/docs/apps/appstore',
  'micro-app': '/docs/developers/microapps',
  'electron-client': '/docs/clients',
  'mobile-client': '/docs/clients',
  'web-client': '/docs/clients',
  'common-faq': '/docs/deploy/faq',
}

function unquote(val) {
  const s = val.trim()
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    return s.slice(1, -1)
  }
  return s
}

function parseFrontmatter(raw) {
  const normalized = raw.replace(/\r\n/g, '\n')
  if (!normalized.startsWith('---\n')) {
    return { meta: {}, body: normalized.trim() }
  }
  const endIdx = normalized.indexOf('\n---\n', 4)
  if (endIdx === -1) {
    return { meta: {}, body: normalized.trim() }
  }
  const yamlBlock = normalized.slice(4, endIdx)
  const body = normalized.slice(endIdx + 5).trim()
  const meta = {}
  let currentListKey = null

  for (const line of yamlBlock.split('\n')) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue

    if (trimmed.startsWith('- ') && currentListKey) {
      meta[currentListKey].push(unquote(trimmed.slice(2)))
      continue
    }

    const colonIdx = line.indexOf(':')
    if (colonIdx > 0 && !line.startsWith(' ')) {
      const key = line.slice(0, colonIdx).trim()
      const val = line.slice(colonIdx + 1).trim()
      if (val === '' || val === '[]') {
        meta[key] = []
        currentListKey = val === '' ? key : null
      }
      else if (val.startsWith('[') && val.endsWith(']')) {
        meta[key] = val
          .slice(1, -1)
          .split(',')
          .map(x => unquote(x))
          .filter(Boolean)
        currentListKey = null
      }
      else {
        meta[key] = unquote(val)
        currentListKey = null
      }
    }
  }
  return { meta, body }
}

function cleanMdx(text) {
  let out = text
  // Remove image tags and markdown images (keep alt only if meaningful, else strip)
  out = out.replace(/<img\b[^>]*>/gi, '')
  out = out.replace(/!\[[^\]]*\]\([^)]+\)/g, '')
  // Convert Card/Step/Accordion/Tab titles to plain headings/bullets
  out = out.replace(/<(?:Card|Step|Accordion|Tab)\b[^>]*\btitle=["']([^"']+)["'][^>]*>/gi, '\n**$1**\n')
  // Strip remaining JSX wrapper tags while keeping inner text
  out = out.replace(/<\/?(?:CardGroup|Card|Steps|Step|Note|Tip|Warning|Info|Check|CodeGroup|AccordionGroup|Accordion|Tabs|Tab|Frame|Tooltip|div|span)\b[^>]*>/gi, '')
  // Clean internal ai-kb wiki links [[id]]
  out = out.replace(/\[\[([^\]]+)\]\]/g, '($1)')
  // Collapse excessive blank lines
  out = out.replace(/\n{3,}/g, '\n\n').trim()
  return out
}

function walkFiles(dir, ext) {
  const results = []
  if (!fs.existsSync(dir)) return results
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, ext))
    }
    else if (entry.name.endsWith(ext)) {
      results.push(full)
    }
  }
  return results.sort()
}

function splitByH2(body, maxLen = 1400) {
  const sections = []
  const lines = body.split('\n')
  let heading = ''
  let buf = []

  const flush = () => {
    const text = buf.join('\n').trim()
    if (!text) return
    sections.push({ heading, text })
  }

  let inFence = false
  for (const line of lines) {
    if (line.trim().startsWith('```')) {
      inFence = !inFence
    }
    if (!inFence && line.startsWith('## ')) {
      flush()
      heading = line.replace(/^##\s+/, '').trim()
      buf = []
    }
    else {
      buf.push(line)
    }
  }
  flush()

  // Merge tiny sections into neighbors so chunks carry enough context
  const merged = []
  for (const sec of sections) {
    const prev = merged[merged.length - 1]
    if (prev && prev.text.length + sec.text.length < 750 && prev.text.length < maxLen) {
      prev.text = `${prev.text}\n\n${sec.heading ? `## ${sec.heading}\n` : ''}${sec.text}`.trim()
    }
    else {
      merged.push({ ...sec })
    }
  }
  return merged
}

function buildDocsChunks() {
  const docsRoot = path.join(rootDir, 'docs')
  const files = walkFiles(docsRoot, '.mdx')
  const chunks = []

  for (const file of files) {
    const rel = path.relative(docsRoot, file).replace(/\\/g, '/')
    const isEn = rel.startsWith('en/')
    const locale = isEn ? 'en' : 'zh'
    const slug = rel.replace(/\.mdx$/, '').replace(/\/index$/, '').replace(/^index$/, '')
    const url = slug ? `/docs/${slug}` : '/docs'
    const raw = fs.readFileSync(file, 'utf8')
    const { meta, body } = parseFrontmatter(raw)
    const docTitle = typeof meta.title === 'string' && meta.title ? meta.title : slug || 'DooTask Docs'
    const docDesc = typeof meta.description === 'string' ? meta.description : ''
    const cleaned = cleanMdx(body)
    const parts = splitByH2(cleaned)

    parts.forEach((part, idx) => {
      const title = part.heading ? `${docTitle} — ${part.heading}` : docTitle
      const content = [docDesc && idx === 0 ? docDesc : '', part.text].filter(Boolean).join('\n\n').trim()
      if (content.length < 30) return
      chunks.push({
        id: `docs:${slug || 'index'}:${idx}`,
        source: 'docs',
        locale,
        category: rel.split('/')[isEn ? 1 : 0] || 'docs',
        title,
        url,
        aliases: [],
        content: content.slice(0, 2200),
      })
    })
  }
  return chunks
}

function buildSiteChunks() {
  const chunks = []
  for (const locale of ['zh', 'en']) {
    const filePath = path.join(rootDir, `i18n/locales/${locale}.json`)
    if (!fs.existsSync(filePath)) continue
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'))
    const prefix = locale === 'en' ? '/en' : ''
    const isEn = locale === 'en'

    // 1. Overview & Positioning
    const metricsText = (data.home?.metrics || []).map(m => `${m.value} ${m.label}`).join('；')
    chunks.push({
      id: `site:${locale}:overview`,
      source: 'site',
      locale,
      category: 'overview',
      title: isEn ? 'DooTask Product Overview & Core Capabilities' : 'DooTask 产品定位与核心能力总览',
      url: `${prefix}/product`,
      aliases: isEn
        ? ['what is dootask', 'features', 'overview', 'open source', 'self-hosted']
        : ['DooTask 是什么', '功能介绍', '产品特点', '开源', '私有化部署'],
      content: [
        `${data.home?.heroTitleLine1 || ''} ${data.home?.heroTitleLine2 || ''}`.trim(),
        data.home?.heroSub || '',
        data.home?.heroFootnote || '',
        metricsText ? `${isEn ? 'Key Highlights' : '核心指标'}: ${metricsText}` : '',
        ...(data.home?.bentoCards || []).map(c => `- ${c.title} (${c.tag}): ${c.desc}`),
      ].filter(Boolean).join('\n'),
    })

    // 2. AI Capabilities
    chunks.push({
      id: `site:${locale}:ai`,
      source: 'site',
      locale,
      category: 'ai',
      title: isEn ? 'DooTask AI Center, AI Employees & Model Support' : 'DooTask AI 中心、专属 AI 员工与多模型支持',
      url: `${prefix}/ai`,
      aliases: isEn
        ? ['ai center', 'ai employees', 'ollama', 'deepseek', 'claude', 'openai', 'mcp', 'ppt']
        : ['AI 中心', 'AI 员工', '大模型', 'Ollama', 'DeepSeek', 'PPT 生成', 'MCP', '本地模型'],
      content: [
        data.ai?.heroTitle || '',
        data.ai?.heroSub || '',
        ...(data.ai?.pillars || []).map(p => `- ${p.title}: ${p.desc} (${(p.points || []).join(' / ')})`),
        data.ai?.modelsTitle ? `${data.ai.modelsTitle}: ${data.ai.modelsSub || ''}` : '',
      ].filter(Boolean).join('\n'),
    })

    // 3. Pricing & Licensing
    const tiers = [data.price?.open, data.price?.saas, data.price?.pro].filter(Boolean)
    const compareRows = (data.price?.compareRows || []).map(r => `${r.name}: 开源版=${r.open} | 商业专业版=${r.pro}`).join('\n')
    chunks.push({
      id: `site:${locale}:pricing`,
      source: 'site',
      locale,
      category: 'pricing',
      title: isEn ? 'DooTask Pricing, Open Source vs Pro Edition & Licensing' : 'DooTask 价格方案、开源版与专业版对比、买断授权',
      url: `${prefix}/price`,
      aliases: isEn
        ? ['price', 'pricing', 'license', 'pro edition', 'open source', 'one-time', 'seats', 'free']
        : ['价格', '多少钱', '收费', '买断', '开源版和专业版区别', '授权', '不限人数', '免费'],
      content: [
        data.price?.heroTitle || '',
        data.price?.heroSub || '',
        ...tiers.map(t => `【${t.name}】${t.price || ''} ${t.unit || ''} — ${t.desc || ''}\n${(t.features || []).map(f => `  - ${f}`).join('\n')}`),
        data.price?.welfareTitle ? `${data.price.welfareTitle}: ${data.price.welfareDesc || ''}` : '',
        compareRows ? `\n${isEn ? 'Feature Comparison' : '版本对比'}:\n${compareRows}` : '',
      ].filter(Boolean).join('\n'),
    })

    // 4. Website FAQs
    const faqs = [...(data.home?.faqs || []), ...(data.price?.faqs || [])]
    if (faqs.length) {
      chunks.push({
        id: `site:${locale}:faq`,
        source: 'site',
        locale,
        category: 'faq',
        title: isEn ? 'DooTask Frequently Asked Questions (Deployment, Licensing, AI)' : 'DooTask 官网常见问题解答（部署、授权、AI、数据安全）',
        url: `${prefix}/#faq`,
        aliases: isEn
          ? ['faq', 'questions', 'intranet', 'offline', 'migrate', 'upgrade', 'security']
          : ['常见问题', '内网部署', '离线授权', '迁移', '升级', '数据安全'],
        content: faqs.map(f => `Q: ${f.q}\nA: ${f.a}`).join('\n\n'),
      })
    }

    // 5. Clients & Download
    chunks.push({
      id: `site:${locale}:download`,
      source: 'site',
      locale,
      category: 'download',
      title: isEn ? 'DooTask Desktop & Mobile Clients Download (macOS, Windows, Linux, iOS, Android)' : 'DooTask 全平台客户端下载（macOS、Windows、Linux、iOS、Android）',
      url: `${prefix}/download`,
      aliases: isEn
        ? ['download', 'mac', 'windows', 'linux', 'ios', 'android', 'app', 'client', 'docker']
        : ['下载', '客户端', '桌面端', '手机端', 'App', 'macOS', 'Windows', 'iOS', 'Android'],
      content: [
        data.download?.heroTitle || '',
        data.download?.heroSub || '',
        data.download?.desktopDesc || '',
        data.download?.mobileDesc || '',
        data.download?.dockerCmd ? `Docker quick deploy: ${data.download.dockerCmd}` : '',
      ].filter(Boolean).join('\n'),
    })
  }
  return chunks
}

function buildAiKbChunks() {
  if (!fs.existsSync(aiKbDir)) {
    // Preserve previously synced ai-kb chunks when building in standalone CI without ../dootask
    if (fs.existsSync(outFile)) {
      try {
        const existing = JSON.parse(fs.readFileSync(outFile, 'utf8'))
        const preserved = (existing.chunks || []).filter(c => c.source === 'ai-kb')
        console.log(`[kb:sync] ai-kb dir not found at ${aiKbDir}, preserved ${preserved.length} synced chunks.`)
        return preserved
      }
      catch {
        return []
      }
    }
    return []
  }

  const chunks = []
  for (const locale of ['zh', 'en']) {
    const localeDir = path.join(aiKbDir, locale)
    const files = walkFiles(localeDir, '.md')
    for (const file of files) {
      const raw = fs.readFileSync(file, 'utf8')
      const { meta, body } = parseFrontmatter(raw)
      const rel = path.relative(localeDir, file).replace(/\\/g, '/')
      const segs = rel.split('/')
      const type = (typeof meta.type === 'string' && meta.type) || segs[0] || 'kb'
      const feature = (typeof meta.feature === 'string' && meta.feature) || segs[1] || 'general'
      const id = (typeof meta.id === 'string' && meta.id) || rel.replace(/\.md$/, '').replace(/\//g, '.')
      const title = (typeof meta.title === 'string' && meta.title) || id
      const aliases = Array.isArray(meta.aliases) ? meta.aliases : []
      const negatives = Array.isArray(meta.negative) ? meta.negative : []

      let cleaned = cleanMdx(body)
      // Remove duplicate top H1 if identical to title
      cleaned = cleaned.replace(/^#\s+.+\n+/, '').trim()
      if (negatives.length) {
        const label = locale === 'en' ? 'Limitations / Important Notes:' : '注意事项与不支持的场景：'
        cleaned = `${cleaned}\n\n${label}\n${negatives.map(n => `- ${n}`).join('\n')}`
      }
      if (cleaned.length < 20) continue

      const baseUrl = FEATURE_URL_MAP[feature] || '/docs'
      const url = locale === 'en' ? baseUrl.replace(/^\/docs/, '/docs/en') : baseUrl

      chunks.push({
        id: `ai-kb:${id}`,
        source: 'ai-kb',
        locale,
        category: `${type}/${feature}`,
        title,
        url,
        aliases,
        content: cleaned.slice(0, 2200),
      })
    }
  }
  return chunks
}

const siteChunks = buildSiteChunks()
const docsChunks = buildDocsChunks()
const aiKbChunks = buildAiKbChunks()
const allChunks = [...siteChunks, ...docsChunks, ...aiKbChunks]

fs.mkdirSync(path.dirname(outFile), { recursive: true })
const payload = {
  version: 1,
  builtAt: new Date().toISOString(),
  stats: {
    total: allChunks.length,
    site: siteChunks.length,
    docs: docsChunks.length,
    aiKb: aiKbChunks.length,
  },
  chunks: allChunks,
}
fs.writeFileSync(outFile, JSON.stringify(payload))

const sizeKB = Math.round(fs.statSync(outFile).size / 1024)
console.log(
  `[kb:sync] Built ${outFile} (${sizeKB} KB) -> total=${allChunks.length} (site=${siteChunks.length}, docs=${docsChunks.length}, ai-kb=${aiKbChunks.length})`,
)

// Sync full CHANGELOG.md & CHANGELOG.en.md snapshots from main DooTask repo as Tier-3 fallbacks for /api/changelog
const changelogPairs = [
  {
    src: path.resolve(rootDir, process.env.DOOTASK_CHANGELOG_FILE || '../dootask/CHANGELOG.md'),
    dest: path.join(rootDir, 'server/assets/changelog-snapshot.md'),
  },
  {
    src: path.resolve(rootDir, process.env.DOOTASK_CHANGELOG_EN_FILE || '../dootask/CHANGELOG.en.md'),
    dest: path.join(rootDir, 'server/assets/changelog-en-snapshot.md'),
  },
]
for (const { src, dest } of changelogPairs) {
  if (fs.existsSync(src)) {
    const rawLog = fs.readFileSync(src, 'utf8')
    fs.writeFileSync(dest, rawLog)
    console.log(`[kb:sync] Synced ${dest} (${Math.round(rawLog.length / 1024)} KB)`)
  }
}

