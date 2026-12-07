export interface KbChunk {
  id: string
  source: 'site' | 'docs' | 'ai-kb'
  locale: 'zh' | 'en'
  category: string
  title: string
  url: string
  aliases: string[]
  content: string
}

export interface KbIndexPayload {
  version: number
  builtAt: string
  stats: {
    total: number
    site: number
    docs: number
    aiKb: number
  }
  chunks: KbChunk[]
}

export interface KbSearchHit {
  chunk: KbChunk
  score: number
}

interface IndexedDoc {
  chunk: KbChunk
  titleLower: string
  aliasesLower: string[]
  tf: Map<string, number>
  len: number
}

interface SearchIndex {
  stats: KbIndexPayload['stats']
  builtAt: string
  docs: IndexedDoc[]
  df: Map<string, number>
  avgLen: number
}

const STOPWORDS = new Set([
  'the', 'is', 'are', 'a', 'an', 'of', 'to', 'in', 'for', 'on', 'with', 'and', 'or', 'how', 'do', 'does', 'can', 'i', 'we', 'you', 'what', 'why', 'where', 'when', 'it', 'this', 'that',
  '的', '了', '吗', '呢', '吧', '啊', '呀', '和', '与', '或', '是', '在', '有', '我', '你', '他', '她', '它', '们', '什么', '怎么', '如何', '请问', '一下', '可以', '能不能', '有没有',
])

// Cross-lingual domain expansion so English queries can also hit the 473 ZH ai-kb chunks (and vice versa)
const SYNONYM_MAP: Record<string, string[]> = {
  price: ['价格', '收费', '买断', '专业版', '开源版'],
  pricing: ['价格', '收费', '买断', '专业版', '开源版'],
  license: ['授权', '买断', '专业版', '离线授权'],
  pro: ['专业版', '商业版', '授权'],
  docker: ['部署', '安装', '容器', '升级'],
  deploy: ['部署', '安装', 'docker', '运维'],
  install: ['安装', '部署', 'docker'],
  upgrade: ['升级', '更新', '迁移'],
  backup: ['备份', '恢复', '数据'],
  kanban: ['看板', '项目', '任务列'],
  task: ['任务', '子任务', '甘特图'],
  gantt: ['甘特图', '排期', '日程'],
  calendar: ['日历', '日程'],
  chat: ['消息', '即时通讯', '群聊', '会话'],
  im: ['消息', '即时通讯', '群聊'],
  file: ['文件', '网盘', '文档', 'webdav'],
  doc: ['文档', 'onlyoffice', '协作'],
  ppt: ['演示文稿', '商务ppt', 'ai生成'],
  ai: ['ai中心', 'ai员工', 'ai助手', '大模型', 'ollama', 'mcp'],
  ollama: ['本地模型', '私有模型', '内网'],
  ldap: ['域账号', 'ad', '单点登录', '同步'],
  approval: ['审批', '请假', '报销'],
  approve: ['审批', '请假', '报销'],
  okr: ['目标', '关键结果'],
  crm: ['客户', '商机', '线索'],
  api: ['接口', '开发', 'token', 'pat', '鉴权'],
  sdk: ['微应用', '插件', '开发'],
  microapp: ['微应用', '应用商店', '插件'],
  notify: ['通知', '推送', '弹窗'],
  notification: ['通知', '推送', '桌面通知'],
  permission: ['权限', '角色', '管理员'],
  download: ['下载', '客户端', '桌面端', '手机端'],
  offline: ['离线', '内网', '私有化'],
  '价格': ['price', 'pricing', 'license'],
  '买断': ['one-time', 'license', 'pro'],
  '部署': ['deploy', 'docker', 'install'],
  '升级': ['upgrade', 'update'],
  '离线': ['offline', 'air-gapped', 'intranet'],
  '客户端': ['client', 'download', 'desktop', 'mobile'],
  '微应用': ['microapp', 'sdk', 'appstore'],
  '接口': ['api', 'pat', 'token'],
}

let cachedIndex: SearchIndex | null = null

function tokenize(text: string): string[] {
  const clean = text.toLowerCase().replace(/[`*_~#[\](){}<>|\\/"'.,!?;:，。！？；：、（）【】《》—\-+=]/g, ' ')
  const tokens: string[] = []

  // Extract ASCII/alphanumeric words (including version numbers like v1.11 or terms like pat/mcp)
  const wordMatches = clean.match(/[a-z0-9][a-z0-9_-]{1,}/g)
  if (wordMatches) {
    for (const w of wordMatches) {
      if (!STOPWORDS.has(w)) tokens.push(w)
    }
  }

  // Extract CJK segments into overlapping bigrams + unigrams for strong Chinese recall
  const cjkSegments = clean.match(/[\u4e00-\u9fff]+/g)
  if (cjkSegments) {
    for (const seg of cjkSegments) {
      if (seg.length === 1) {
        if (!STOPWORDS.has(seg)) tokens.push(seg)
      }
      else {
        for (let i = 0; i < seg.length; i++) {
          const ch = seg[i]
          if (!STOPWORDS.has(ch)) tokens.push(ch)
          if (i < seg.length - 1) {
            const bi = seg.slice(i, i + 2)
            if (!STOPWORDS.has(bi)) tokens.push(bi)
          }
        }
      }
    }
  }

  return tokens
}

function buildSearchIndex(payload: KbIndexPayload): SearchIndex {
  const df = new Map<string, number>()
  const docs: IndexedDoc[] = []
  let totalLen = 0

  for (const chunk of payload.chunks) {
    const titleTokens = tokenize(chunk.title)
    const aliasTokens = tokenize(chunk.aliases.join(' '))
    const bodyTokens = tokenize(chunk.content)

    const tf = new Map<string, number>()
    const add = (list: string[], weight: number) => {
      for (const tok of list) {
        tf.set(tok, (tf.get(tok) || 0) + weight)
      }
    }
    // Weight titles and aliases higher than body occurrences
    add(titleTokens, 3.2)
    add(aliasTokens, 2.8)
    add(bodyTokens, 1.0)

    const len = bodyTokens.length + titleTokens.length + aliasTokens.length + 1
    totalLen += len

    for (const tok of tf.keys()) {
      df.set(tok, (df.get(tok) || 0) + 1)
    }

    docs.push({
      chunk,
      titleLower: chunk.title.toLowerCase(),
      aliasesLower: chunk.aliases.map(a => a.toLowerCase()),
      tf,
      len,
    })
  }

  return {
    stats: payload.stats,
    builtAt: payload.builtAt,
    docs,
    df,
    avgLen: docs.length ? totalLen / docs.length : 1,
  }
}

export async function getKbIndex(): Promise<SearchIndex> {
  if (cachedIndex) return cachedIndex

  const storage = useStorage('assets:server')
  let raw = await storage.getItem<KbIndexPayload | string>('ai-kb-index.json')
  if (typeof raw === 'string') {
    raw = JSON.parse(raw) as KbIndexPayload
  }
  if (!raw || !Array.isArray(raw.chunks)) {
    throw createError({ statusCode: 500, statusMessage: 'AI knowledge base index is unavailable.' })
  }
  cachedIndex = buildSearchIndex(raw)
  return cachedIndex
}

function buildWeightedQueryTokens(query: string): Map<string, number> {
  const base = tokenize(query)
  const weights = new Map<string, number>()
  for (const tok of base) {
    weights.set(tok, 1.0)
  }
  for (const tok of base) {
    const syns = SYNONYM_MAP[tok]
    if (syns) {
      for (const s of syns) {
        for (const st of tokenize(s)) {
          if (!weights.has(st)) {
            weights.set(st, 0.25)
          }
        }
      }
    }
  }
  return weights
}

export async function searchKb(
  query: string,
  options: { locale?: 'zh' | 'en', routePath?: string, limit?: number } = {},
): Promise<KbSearchHit[]> {
  const idx = await getKbIndex()
  const locale = options.locale === 'en' ? 'en' : 'zh'
  const limit = options.limit ?? 8
  const qLower = query.toLowerCase().trim()
  const qWeights = buildWeightedQueryTokens(query)
  if (!qWeights.size) return []

  const N = idx.docs.length
  const k1 = 1.4
  const b = 0.65

  const routeHint = (options.routePath || '').toLowerCase()

  const scored: KbSearchHit[] = []

  for (const doc of idx.docs) {
    let score = 0
    for (const [tok, qWeight] of qWeights.entries()) {
      const freq = doc.tf.get(tok)
      if (!freq) continue
      const docFreq = idx.df.get(tok) || 1
      const idf = Math.log(1 + (N - docFreq + 0.5) / (docFreq + 0.5))
      score += qWeight * idf * ((freq * (k1 + 1)) / (freq + k1 * (1 - b + b * (doc.len / idx.avgLen))))
    }

    if (score <= 0) continue

    // Exact substring bonus on title or aliases (huge precision win for specific features/errors)
    if (qLower.length >= 2) {
      if (doc.titleLower.includes(qLower)) score *= 1.65
      for (const al of doc.aliasesLower) {
        if (al.length >= 2 && (qLower.includes(al) || al.includes(qLower))) {
          score *= 1.45
          break
        }
      }
    }

    // Strongly prefer same-locale chunks while still allowing cross-lingual ai-kb recall
    if (doc.chunk.locale === locale) {
      score *= 1.45
    }
    else if (locale === 'en' && doc.chunk.source === 'ai-kb') {
      score *= 0.82
    }
    else {
      score *= 0.65
    }

    // Slight boost for site pricing/overview chunks & route-relevant chunks
    if (doc.chunk.source === 'site') score *= 1.12
    if (routeHint.includes('/price') && doc.chunk.category === 'pricing') score *= 1.2
    if (routeHint.includes('/ai') && (doc.chunk.category.includes('ai') || doc.chunk.url.includes('/ai'))) score *= 1.15
    if (routeHint.includes('/download') && (doc.chunk.category === 'download' || doc.chunk.url.includes('/clients') || doc.chunk.url.includes('/deploy'))) score *= 1.15

    scored.push({ chunk: doc.chunk, score })
  }

  scored.sort((a, bHit) => bHit.score - a.score)

  // Diversify results so we don't pack 5 chunks from the exact same page when other relevant docs exist
  const picked: KbSearchHit[] = []
  const urlCounts = new Map<string, number>()

  for (const hit of scored) {
    if (picked.length >= limit) break
    const uCount = urlCounts.get(hit.chunk.url) || 0
    if (uCount >= 2 && scored.length > limit) continue
    urlCounts.set(hit.chunk.url, uCount + 1)
    picked.push(hit)
  }

  return picked
}
