import fs from 'node:fs'
import path from 'node:path'

export interface DocNavPage {
  slug: string
  url: string
  title: string
}

export interface DocNavGroup {
  group: string
  pages: DocNavPage[]
}

export interface DocNavTab {
  tab: string
  firstUrl: string
  groups: DocNavGroup[]
}

export interface DocTocItem {
  id: string
  text: string
  level: number
}

export interface DocPageLink {
  title: string
  url: string
}

export interface DocPageData {
  slug: string
  lang: 'zh' | 'en'
  url: string
  title: string
  description: string
  tab: string
  group: string
  toc: DocTocItem[]
  prev: DocPageLink | null
  next: DocPageLink | null
  html: string
  markdown: string
  isChangelog?: boolean
}

export interface DocSearchItem {
  slug: string
  url: string
  title: string
  desc: string
  tab: string
  group: string
  headings: string[]
  text: string
}

export interface DocsDataset {
  version: number
  navigation: Record<'zh' | 'en', DocNavTab[]>
  searchIndex: Record<'zh' | 'en', DocSearchItem[]>
  pages: Record<string, DocPageData>
}

let cachedDataset: DocsDataset | null = null

export async function loadDocsDataset(): Promise<DocsDataset> {
  // In dev mode, read freshly from disk so docs hot-reload reflects immediately
  if (import.meta.dev) {
    const devPath = path.resolve(process.cwd(), 'server/assets/docs-data.json')
    if (fs.existsSync(devPath)) {
      return JSON.parse(fs.readFileSync(devPath, 'utf8')) as DocsDataset
    }
  }

  if (cachedDataset) return cachedDataset
  const storage = useStorage('assets:server')
  const raw = await storage.getItem<DocsDataset | string>('docs-data.json')
  if (!raw) {
    throw createError({ statusCode: 500, statusMessage: 'Docs dataset not built' })
  }
  const parsed: DocsDataset = typeof raw === 'string' ? JSON.parse(raw) : raw
  cachedDataset = parsed
  return parsed
}

export function resolveDocSlug(rawSlug: string): string {
  const cleaned = (rawSlug || '')
    .replace(/^\/+|\/+$/g, '')
    .replace(/\.mdx?$/i, '')
    .replace(/\.html?$/i, '')
  if (!cleaned) return 'index'
  if (cleaned === 'en') return 'en/index'
  return cleaned
}
