interface CachedChangelog {
  updateLog: string
  source: 'r2' | 'github' | 'snapshot'
  expiresAt: number
}

const CACHE_TTL_MS = 15 * 60 * 1000
const DEFAULT_GITHUB_CHANGELOG = 'https://raw.githubusercontent.com/kuaifan/dootask/pro/CHANGELOG.md'

let cache: CachedChangelog | null = null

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

export default defineEventHandler(async (event) => {
  const now = Date.now()
  if (cache && cache.expiresAt > now) {
    return {
      data: {
        updateLog: cache.updateLog,
        source: cache.source,
      },
    }
  }

  const config = useRuntimeConfig(event)
  const r2Base = (process.env.R2_PUBLIC_URL || config.public.r2PublicUrl || '').replace(/\/+$/, '')
  const githubUrl = (process.env.CHANGELOG_GITHUB_URL || DEFAULT_GITHUB_CHANGELOG).trim()

  // Tier 1: Cloudflare R2 (primary production source)
  if (r2Base) {
    const r2Text = await fetchTextWithTimeout(`${r2Base}/changelog.md`, 4000)
    if (r2Text) {
      const normalized = normalizeChangelog(r2Text)
      cache = { updateLog: normalized, source: 'r2', expiresAt: now + CACHE_TTL_MS }
      return { data: { updateLog: normalized, source: 'r2' } }
    }
  }

  // Tier 2: GitHub raw CHANGELOG.md (dynamic fallback when R2 is not configured/unreachable)
  if (githubUrl) {
    const ghText = await fetchTextWithTimeout(githubUrl, 4000)
    if (ghText && ghText.includes('## ')) {
      const normalized = normalizeChangelog(ghText)
      cache = { updateLog: normalized, source: 'github', expiresAt: now + CACHE_TTL_MS }
      return { data: { updateLog: normalized, source: 'github' } }
    }
  }

  // Tier 3: Bundled full CHANGELOG.md snapshot (instant offline-safe fallback)
  const storage = useStorage('assets:server')
  const snapRaw = await storage.getItem<string>('changelog-snapshot.md')
  const normalized = snapRaw ? normalizeChangelog(String(snapRaw)) : ''
  if (normalized) {
    cache = { updateLog: normalized, source: 'snapshot', expiresAt: now + 5 * 60 * 1000 }
  }

  return {
    data: {
      updateLog: normalized,
      source: 'snapshot',
    },
  }
})
