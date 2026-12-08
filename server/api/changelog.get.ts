type ChangelogLang = 'zh' | 'en'

interface CachedChangelog {
  updateLog: string
  source: 'r2' | 'github' | 'snapshot'
  lang: ChangelogLang
  expiresAt: number
}

const CACHE_TTL_MS = 15 * 60 * 1000
const DEFAULT_GITHUB_CHANGELOG_ZH = 'https://raw.githubusercontent.com/kuaifan/dootask/pro/CHANGELOG.md'
const DEFAULT_GITHUB_CHANGELOG_EN = 'https://raw.githubusercontent.com/kuaifan/dootask/pro/CHANGELOG.en.md'

const caches: Record<ChangelogLang, CachedChangelog | null> = {
  zh: null,
  en: null,
}

function normalizeChangelog(raw: string): string {
  let out = raw.replace(/\r\n/g, '\n').trim()
  // Strip top "# Changelog" boilerplate so the rendered page starts directly at the latest version
  out = out.replace(/^#\s+Changelog\s*\n+(?:All notable changes[^\n]*\n+)?/i, '').trim()
  // Format "## [1.11.0]" into crisp "## v1.11.0"
  out = out.replace(/^##\s+\[?v?(\d+\.\d+\.\d+(?:[-.\w]*)?)\]?/gm, '## v$1')
  return out
}

async function fetchTextWithTimeout(url: string, timeoutMs = 4000): Promise<string> {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), timeoutMs)
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: { Accept: 'text/plain, text/markdown' },
    })
    if (!res.ok) return ''
    return (await res.text()).trim()
  }
  catch {
    return ''
  }
  finally {
    clearTimeout(timer)
  }
}

async function resolveChangelogForLang(
  lang: ChangelogLang,
  r2Base: string,
  now: number,
): Promise<{ updateLog: string, source: 'r2' | 'github' | 'snapshot' } | null> {
  const cached = caches[lang]
  if (cached && cached.expiresAt > now) {
    return { updateLog: cached.updateLog, source: cached.source }
  }

  const r2File = lang === 'en' ? 'changelog-en.md' : 'changelog.md'
  const githubUrl = (
    lang === 'en'
      ? (process.env.CHANGELOG_EN_GITHUB_URL || DEFAULT_GITHUB_CHANGELOG_EN)
      : (process.env.CHANGELOG_GITHUB_URL || DEFAULT_GITHUB_CHANGELOG_ZH)
  ).trim()
  const snapshotKey = lang === 'en' ? 'changelog-en-snapshot.md' : 'changelog-snapshot.md'

  // Tier 1: Cloudflare R2 (primary production source)
  if (r2Base) {
    const r2Text = await fetchTextWithTimeout(`${r2Base}/${r2File}`, 4000)
    if (r2Text && r2Text.includes('## ')) {
      const normalized = normalizeChangelog(r2Text)
      caches[lang] = { updateLog: normalized, source: 'r2', lang, expiresAt: now + CACHE_TTL_MS }
      return { updateLog: normalized, source: 'r2' }
    }
  }

  // Tier 2: GitHub raw CHANGELOG(.en).md
  if (githubUrl) {
    const ghText = await fetchTextWithTimeout(githubUrl, 4000)
    if (ghText && ghText.includes('## ')) {
      const normalized = normalizeChangelog(ghText)
      caches[lang] = { updateLog: normalized, source: 'github', lang, expiresAt: now + CACHE_TTL_MS }
      return { updateLog: normalized, source: 'github' }
    }
  }

  // Tier 3: Bundled full snapshot (instant offline-safe fallback)
  const storage = useStorage('assets:server')
  const snapRaw = await storage.getItem<string>(snapshotKey)
  const normalized = snapRaw ? normalizeChangelog(String(snapRaw)) : ''
  if (normalized) {
    caches[lang] = { updateLog: normalized, source: 'snapshot', lang, expiresAt: now + 5 * 60 * 1000 }
    return { updateLog: normalized, source: 'snapshot' }
  }

  return null
}

export default defineEventHandler(async (event) => {
  const now = Date.now()
  const query = getQuery(event)
  const requestedLang: ChangelogLang = String(query.lang || '').toLowerCase().startsWith('en') ? 'en' : 'zh'

  const config = useRuntimeConfig(event)
  const r2Base = (process.env.R2_PUBLIC_URL || config.public.r2PublicUrl || '').replace(/\/+$/, '')

  const primary = await resolveChangelogForLang(requestedLang, r2Base, now)
  if (primary) {
    return {
      data: {
        updateLog: primary.updateLog,
        source: primary.source,
        lang: requestedLang,
      },
    }
  }

  // Graceful fallback to zh if en source is unavailable
  if (requestedLang === 'en') {
    const fallback = await resolveChangelogForLang('zh', r2Base, now)
    if (fallback) {
      return {
        data: {
          updateLog: fallback.updateLog,
          source: fallback.source,
          lang: 'zh',
        },
      }
    }
  }

  return {
    data: {
      updateLog: '',
      source: 'snapshot',
      lang: requestedLang,
    },
  }
})
