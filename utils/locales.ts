export type SiteLocaleCode = 'zh' | 'zh-CHT' | 'en' | 'ja' | 'ko' | 'de' | 'fr' | 'ru' | 'id'

export interface SiteLocaleMeta {
  code: SiteLocaleCode
  language: string
  name: string
  aiName: string
}

export const SITE_LOCALES: readonly SiteLocaleMeta[] = [
  { code: 'en', language: 'en-US', name: 'English', aiName: 'English' },
  { code: 'de', language: 'de-DE', name: 'Deutsch', aiName: 'German (Deutsch)' },
  { code: 'fr', language: 'fr-FR', name: 'Français', aiName: 'French (Français)' },
  { code: 'id', language: 'id-ID', name: 'Indonesia', aiName: 'Indonesian (Bahasa Indonesia)' },
  { code: 'ru', language: 'ru-RU', name: 'Русский', aiName: 'Russian (Русский)' },
  { code: 'zh', language: 'zh-CN', name: '简体中文', aiName: 'Simplified Chinese (简体中文)' },
  { code: 'zh-CHT', language: 'zh-TW', name: '繁體中文', aiName: 'Traditional Chinese (繁體中文)' },
  { code: 'ja', language: 'ja-JP', name: '日本語', aiName: 'Japanese (日本語)' },
  { code: 'ko', language: 'ko-KR', name: '한국어', aiName: 'Korean (한국어)' },
] as const

export const SITE_LOCALE_CODES: readonly SiteLocaleCode[] = SITE_LOCALES.map(l => l.code)

const LOCALE_SET = new Set<string>(SITE_LOCALE_CODES)
const LOCALE_META_MAP = new Map<SiteLocaleCode, SiteLocaleMeta>(SITE_LOCALES.map(l => [l.code, l]))

export function normalizeSiteLocale(input?: string | null): SiteLocaleCode {
  if (!input) return 'zh'
  const raw = String(input).trim()
  if (LOCALE_SET.has(raw)) return raw as SiteLocaleCode
  const lower = raw.toLowerCase()
  if (lower === 'zh-cht' || lower === 'zh-tw' || lower === 'zh-hk' || lower === 'zh-hant') return 'zh-CHT'
  if (lower.startsWith('zh')) return 'zh'
  if (lower.startsWith('ja')) return 'ja'
  if (lower.startsWith('ko')) return 'ko'
  if (lower.startsWith('de')) return 'de'
  if (lower.startsWith('fr')) return 'fr'
  if (lower.startsWith('ru')) return 'ru'
  if (lower.startsWith('id')) return 'id'
  if (lower.startsWith('en')) return 'en'
  return 'en'
}

export function isZhLocale(code?: string | null): boolean {
  const normalized = normalizeSiteLocale(code)
  return normalized === 'zh' || normalized === 'zh-CHT'
}

export function toBilingualLocale(code?: string | null): 'zh' | 'en' {
  return isZhLocale(code) ? 'zh' : 'en'
}

export function getSiteLocaleMeta(code?: string | null): SiteLocaleMeta {
  return LOCALE_META_MAP.get(normalizeSiteLocale(code)) || LOCALE_META_MAP.get('zh')!
}
