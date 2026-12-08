import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const DOCS_DIR = path.join(ROOT, 'docs')
const DATA_FILE = path.join(ROOT, 'server/assets/docs-data.json')

if (!fs.existsSync(DATA_FILE)) {
  console.error('[check:docs] Missing server/assets/docs-data.json. Run `npm run kb:sync` first.')
  process.exit(1)
}

const docsConfig = JSON.parse(fs.readFileSync(path.join(DOCS_DIR, 'docs.json'), 'utf8'))
const dataset = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'))

const errors = []
const validUrls = new Set(['/docs', '/docs/', '/docs/en', '/docs/en/'])

for (const page of Object.values(dataset.pages || {})) {
  validUrls.add(page.url)
  validUrls.add(page.url.replace(/\/+$/, ''))
}

// 1. Every slug in docs.json must exist as an .mdx file and compiled page
let navPageCount = 0
for (const langObj of docsConfig.navigation?.languages || []) {
  for (const tab of langObj.tabs || []) {
    for (const grp of tab.groups || []) {
      for (const slug of grp.pages || []) {
        navPageCount++
        const mdxPath = path.join(DOCS_DIR, `${slug}.mdx`)
        if (!fs.existsSync(mdxPath)) {
          errors.push(`Missing MDX file: docs/${slug}.mdx`)
        }
        if (!dataset.pages[slug]) {
          errors.push(`Page not compiled in docs-data.json: ${slug}`)
        }
      }
    }
  }
}

// 2. Validate every compiled page: zero leftover JSX, valid internal /docs links, existing /docs/images files
let imgCount = 0
let internalLinkCount = 0

for (const [slug, page] of Object.entries(dataset.pages || {})) {
  const html = page.html || ''
  const noCode = html.replace(/<pre\b[\s\S]*?<\/pre>/g, '')

  const leftover = noCode.match(/<(?:Frame|Steps|Step|CardGroup|Card|Tabs|Tab|AccordionGroup|Accordion|Tip|Note|Warning|Update)\b|@@(?:HTML|CODE)_BLOCK_\d+@@/g)
  if (leftover) {
    errors.push(`[${slug}] Leftover uncompiled MDX tags: ${leftover.join(', ')}`)
  }

  for (const m of html.matchAll(/src="([^"]+)"/g)) {
    const src = m[1]
    if (src.startsWith('/images/')) {
      errors.push(`[${slug}] Unrewritten image path: ${src}`)
    }
    else if (src.startsWith('/docs/images/')) {
      imgCount++
      const rel = src.replace(/^\/docs\/images\//, '')
      const full = path.join(DOCS_DIR, 'images', rel)
      if (!fs.existsSync(full)) {
        errors.push(`[${slug}] Broken image: ${src} (expected ${full})`)
      }
    }
  }

  for (const m of noCode.matchAll(/href="(\/docs[^"]*)"/g)) {
    const rawHref = m[1].split('#')[0].split('?')[0]
    if (rawHref.startsWith('/docs/images/')) continue
    internalLinkCount++
    const normalized = rawHref.replace(/\/+$/, '') || '/docs'
    if (!validUrls.has(rawHref) && !validUrls.has(normalized)) {
      errors.push(`[${slug}] Broken internal doc link: ${m[1]}`)
    }
  }
}

if (errors.length) {
  console.error(`[check:docs] FAILED with ${errors.length} error(s):`)
  for (const err of errors) {
    console.error(`  - ${err}`)
  }
  process.exit(1)
}

console.log(
  `[check:docs] OK — ${navPageCount} pages, ${internalLinkCount} internal doc links, ${imgCount} image references verified with 0 errors.`,
)
