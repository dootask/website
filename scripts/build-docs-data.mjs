import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { marked } from 'marked'
import { createHighlighter } from 'shiki'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const DOCS_DIR = path.join(ROOT, 'docs')
const OUT_FILE = path.join(ROOT, 'server/assets/docs-data.json')

const ICON_SVGS = {
  'rocket': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>',
  'sparkles': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/></svg>',
  'server': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg>',
  'grid-2': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>',
  'robot': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>',
  'file-pen': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12.5 22H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v9.5"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M13.378 15.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/></svg>',
  'globe': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>',
  'laptop': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16"/></svg>',
  'mobile': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>',
}

const CALLOUT_META = {
  Tip: {
    cls: 'dt-doc-callout-tip',
    labelZh: '提示',
    labelEn: 'Tip',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>',
  },
  Note: {
    cls: 'dt-doc-callout-note',
    labelZh: '说明',
    labelEn: 'Note',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',
  },
  Warning: {
    cls: 'dt-doc-callout-warning',
    labelZh: '注意',
    labelEn: 'Warning',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>',
  },
}

const SHIKI_LANGS = [
  'bash', 'sh', 'shell', 'yaml', 'json', 'ts', 'typescript', 'js', 'javascript',
  'nginx', 'dockerfile', 'php', 'html', 'css', 'sql', 'ini', 'dotenv', 'markdown', 'xml',
]
const SHIKI_LANG_SET = new Set(SHIKI_LANGS)

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function parseAttrs(attrStr) {
  const attrs = {}
  const re = /([a-zA-Z0-9_-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|\{([^}]*)\})/g
  let m
  while ((m = re.exec(attrStr || ''))) {
    attrs[m[1]] = m[2] ?? m[3] ?? m[4] ?? ''
  }
  return attrs
}

function dedent(str) {
  const lines = str.replace(/^\r?\n/, '').replace(/\r?\n[ \t]*$/, '').split(/\r?\n/)
  let min = Infinity
  for (const line of lines) {
    if (!line.trim()) continue
    const m = line.match(/^[ \t]*/)
    if (m && m[0].length < min) min = m[0].length
  }
  if (!Number.isFinite(min) || min === 0) return lines.join('\n')
  return lines.map(l => l.slice(min)).join('\n')
}

const SITE_TOP_PATHS = new Set(['/log', '/en/log', '/product', '/en/product', '/ai', '/en/ai', '/price', '/en/price', '/download', '/en/download'])

function rewriteDocHref(href) {
  if (!href) return href
  if (/^(https?:|mailto:|tel:|#)/i.test(href)) return href
  if (SITE_TOP_PATHS.has(href)) return href
  if (href.startsWith('/docs')) return href
  if (href.startsWith('/images/')) return `/docs${href}`
  if (href.startsWith('/')) {
    if (href === '/') return '/docs/'
    return `/docs${href}`
  }
  return href
}

function slugifyHeading(text, usedIds) {
  const clean = text
    .replace(/<[^>]+>/g, '')
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s_-]+/gu, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '') || 'section'
  let id = clean
  let idx = 2
  while (usedIds.has(id)) {
    id = `${clean}-${idx++}`
  }
  usedIds.add(id)
  return id
}

function parseFrontmatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!m) return { fm: {}, body: raw }
  const fm = {}
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/)
    if (kv) fm[kv[1]] = kv[2].replace(/^['"]|['"]$/g, '').trim()
  }
  return { fm, body: m[2] }
}

function stripMdxForSearch(body) {
  return body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`~|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function toCleanMarkdown({ title, description, body, url, lang }) {
  const codeBlocks = []
  let src = body.replace(/```[\s\S]*?```/g, (m) => {
    const k = `@@MD_CODE_${codeBlocks.length}@@`
    codeBlocks.push(m)
    return k
  })

  // <Frame> -> markdown image / caption
  src = src.replace(/<Frame\b([^>]*)>([\s\S]*?)<\/Frame>/g, (_, attrStr, inner) => {
    const attrs = parseAttrs(attrStr)
    const imgMatch = inner.match(/<img\b[^>]*src=(["'])([^"']+)\1[^>]*>/i)
    const altMatch = inner.match(/<img\b[^>]*alt=(["'])([^"']*)\1/i)
    const rawSrc = imgMatch ? imgMatch[2] : ''
    const imgUrl = rawSrc.startsWith('/images/') ? `https://www.dootask.com/docs${rawSrc}` : rawSrc
    const label = attrs.caption || altMatch?.[2] || ''
    if (imgUrl) return `\n\n![${label}](${imgUrl})\n\n`
    return label ? `\n\n_${label}_\n\n` : '\n\n'
  })

  // <Tabs><Tab>
  src = src.replace(/<Tabs\b[^>]*>([\s\S]*?)<\/Tabs>/g, (_, inner) => {
    const parts = []
    inner.replace(/<Tab\b([^>]*)>([\s\S]*?)<\/Tab>/g, (__, tAttr, tBody) => {
      const attrs = parseAttrs(tAttr)
      parts.push(`#### ${attrs.title || 'Tab'}\n\n${dedent(tBody).trim()}`)
      return ''
    })
    return `\n\n${parts.join('\n\n')}\n\n`
  })

  // <Steps><Step>
  src = src.replace(/<Steps\b[^>]*>([\s\S]*?)<\/Steps>/g, (_, inner) => {
    const parts = []
    let idx = 1
    inner.replace(/<Step\b([^>]*)>([\s\S]*?)<\/Step>/g, (__, sAttr, sBody) => {
      const attrs = parseAttrs(sAttr)
      parts.push(`### ${idx++}. ${attrs.title || ''}\n\n${dedent(sBody).trim()}`)
      return ''
    })
    return `\n\n${parts.join('\n\n')}\n\n`
  })

  // <CardGroup> & <Card>
  const cardToMd = (cAttr, cBody) => {
    const attrs = parseAttrs(cAttr)
    const href = rewriteDocHref(attrs.href || '')
    const fullHref = href.startsWith('/') ? `https://www.dootask.com${href}` : href
    const heading = fullHref ? `[${attrs.title || ''}](${fullHref})` : (attrs.title || '')
    const descText = dedent(cBody).trim().replace(/\s*\n+\s*/g, ' ')
    return `- **${heading}**${descText ? `: ${descText}` : ''}`
  }
  src = src.replace(/<CardGroup\b[^>]*>([\s\S]*?)<\/CardGroup>/g, (_, inner) => {
    const items = []
    inner.replace(/<Card\b([^>]*)>([\s\S]*?)<\/Card>/g, (__, cAttr, cBody) => {
      items.push(cardToMd(cAttr, cBody))
      return ''
    })
    return `\n\n${items.join('\n')}\n\n`
  })
  src = src.replace(/<Card\b([^>]*)>([\s\S]*?)<\/Card>/g, (_, cAttr, cBody) => `\n\n${cardToMd(cAttr, cBody)}\n\n`)

  // <AccordionGroup> & <Accordion>
  const accToMd = (aAttr, aBody) => {
    const attrs = parseAttrs(aAttr)
    return `### ${attrs.title || ''}\n\n${dedent(aBody).trim()}`
  }
  src = src.replace(/<AccordionGroup\b[^>]*>([\s\S]*?)<\/AccordionGroup>/g, (_, inner) => {
    const items = []
    inner.replace(/<Accordion\b([^>]*)>([\s\S]*?)<\/Accordion>/g, (__, aAttr, aBody) => {
      items.push(accToMd(aAttr, aBody))
      return ''
    })
    return `\n\n${items.join('\n\n')}\n\n`
  })
  src = src.replace(/<Accordion\b([^>]*)>([\s\S]*?)<\/Accordion>/g, (_, aAttr, aBody) => `\n\n${accToMd(aAttr, aBody)}\n\n`)

  // <Tip> / <Note> / <Warning>
  for (const tag of ['Tip', 'Note', 'Warning']) {
    const meta = CALLOUT_META[tag]
    const label = lang === 'en' ? meta.labelEn : meta.labelZh
    const re = new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'g')
    src = src.replace(re, (_, inner) => {
      const lines = dedent(inner).trim().split('\n').map((l, i) => (i === 0 ? `> **${label}**: ${l}` : `> ${l}`))
      return `\n\n${lines.join('\n')}\n\n`
    })
  }

  // <Update>
  src = src.replace(/<Update\b([^>]*)>([\s\S]*?)<\/Update>/g, (_, uAttr, inner) => {
    const attrs = parseAttrs(uAttr)
    const heading = [attrs.label, attrs.description ? `(${attrs.description})` : ''].filter(Boolean).join(' ')
    return `\n\n## ${heading}\n\n${dedent(inner).trim()}\n\n`
  })

  // Unwrap wrapper divs
  src = src.replace(/<div\s+id=["']dt-live-changelog["'][^>]*>([\s\S]*?)<\/div>/g, (_, inner) => inner)

  // Rewrite relative markdown links (/quickstart -> https://www.dootask.com/docs/quickstart)
  src = src.replace(/\[([^\]]+)\]\((\/[^)\s]+)\)/g, (_, text, href) => {
    const finalHref = rewriteDocHref(href)
    const abs = finalHref.startsWith('/') ? `https://www.dootask.com${finalHref}` : finalHref
    return `[${text}](${abs})`
  })

  src = src.replace(/@@MD_CODE_(\d+)@@/g, (_, i) => codeBlocks[Number(i)])
  src = src.replace(/\n{3,}/g, '\n\n').trim()

  const headerLines = [`# ${title}`]
  if (description) headerLines.push('', `> ${description}`)
  headerLines.push('', `Source: https://www.dootask.com${url}`, '', src)
  return headerLines.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n'
}

export async function buildDocsData() {
  const highlighter = await createHighlighter({
    themes: ['github-dark-default'],
    langs: SHIKI_LANGS,
  })

  function highlightCode(text, rawLang) {
    const langToken = (rawLang || '').trim().split(/\s+/)[0]?.toLowerCase() || ''
    const displayLang = langToken || 'text'
    const shikiLang = SHIKI_LANG_SET.has(langToken) ? langToken : 'text'
    const encoded = encodeURIComponent(text)

    let preHtml
    if (shikiLang === 'text') {
      preHtml = `<pre class="shiki"><code>${escapeHtml(text)}</code></pre>`
    }
    else {
      preHtml = highlighter.codeToHtml(text, {
        lang: shikiLang,
        theme: 'github-dark-default',
      })
    }

    return `<div class="dt-doc-codeblock"><div class="dt-doc-code-head"><span class="dt-doc-code-lang">${escapeHtml(displayLang)}</span><button type="button" class="dt-doc-code-copy" data-copy-code="${escapeHtml(encoded)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg><span>Copy</span></button></div><div class="dt-doc-code-body">${preHtml}</div></div>\n`
  }

  function renderMarkdown(mdText, tocCollector, usedIds) {
    const renderer = new marked.Renderer()

    renderer.heading = ({ tokens, depth }) => {
      const html = renderer.parser.parseInline(tokens)
      const plain = html
        .replace(/<[^>]+>/g, '')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .trim()
      const id = slugifyHeading(plain, usedIds)
      if (tocCollector && (depth === 2 || depth === 3)) {
        tocCollector.push({ id, text: plain, level: depth })
      }
      return `<h${depth} id="${escapeHtml(id)}"><a class="dt-doc-anchor" href="#${escapeHtml(id)}" aria-hidden="true">#</a>${html}</h${depth}>\n`
    }

    renderer.link = ({ href, title, tokens }) => {
      const text = renderer.parser.parseInline(tokens)
      const finalHref = rewriteDocHref(href || '')
      const isExt = /^https?:\/\//i.test(finalHref)
      const titleAttr = title ? ` title="${escapeHtml(title)}"` : ''
      const extAttrs = isExt ? ' target="_blank" rel="noopener noreferrer"' : ''
      return `<a href="${escapeHtml(finalHref)}"${titleAttr}${extAttrs}>${text}</a>`
    }

    renderer.image = ({ href, title, text }) => {
      const src = (href || '').startsWith('/images/') ? `/docs${href}` : (href || '')
      const titleAttr = title ? ` title="${escapeHtml(title)}"` : ''
      return `<img src="${escapeHtml(src)}" alt="${escapeHtml(text || '')}"${titleAttr} loading="lazy" />`
    }

    renderer.code = ({ text, lang }) => highlightCode(text, lang)

    renderer.table = ({ header, rows }) => {
      const headHtml = header.map(cell => `<th>${renderer.parser.parseInline(cell.tokens)}</th>`).join('')
      const bodyHtml = rows
        .map(row => `<tr>${row.map(cell => `<td>${renderer.parser.parseInline(cell.tokens)}</td>`).join('')}</tr>`)
        .join('')
      return `<div class="dt-doc-table-wrap"><table><thead><tr>${headHtml}</tr></thead><tbody>${bodyHtml}</tbody></table></div>\n`
    }

    return marked.parse(mdText, { gfm: true, breaks: false, renderer })
  }

  function compileMdx(rawBody, lang) {
    const toc = []
    const usedIds = new Set()

    const codePlaceholders = []
    let src = rawBody.replace(/```[\s\S]*?```/g, (match) => {
      const key = `@@CODE_BLOCK_${codePlaceholders.length}@@`
      codePlaceholders.push(match)
      return key
    })

    const htmlBlocks = []
    const stashHtml = (html) => {
      const key = `\n\n@@HTML_BLOCK_${htmlBlocks.length}@@\n\n`
      htmlBlocks.push(html)
      return key
    }

    const restoreCodes = text => text.replace(/@@CODE_BLOCK_(\d+)@@/g, (_, i) => codePlaceholders[Number(i)])
    const renderInner = (innerMd) => {
      const restored = restoreCodes(dedent(innerMd))
      const html = renderMarkdown(restored, null, usedIds)
      return html.replace(/(?:<p>)?@@HTML_BLOCK_(\d+)@@(?:<\/p>)?/g, (_, i) => htmlBlocks[Number(i)])
    }

    // <Frame>
    src = src.replace(/<Frame\b([^>]*)>([\s\S]*?)<\/Frame>/g, (_, attrStr, inner) => {
      const attrs = parseAttrs(attrStr)
      const caption = attrs.caption || ''
      const fixedInner = inner
        .replace(/\bclassName=/g, 'class=')
        .replace(/src=(["'])\/images\//g, 'src=$1/docs/images/')
        .replace(/<img\b/g, '<img loading="lazy" data-doc-zoomable="true"')
        .trim()
      const capHtml = caption ? `<figcaption class="dt-doc-frame-cap">${escapeHtml(caption)}</figcaption>` : ''
      return stashHtml(`<figure class="dt-doc-frame"><div class="dt-doc-frame-media">${fixedInner}</div>${capHtml}</figure>`)
    })

    // <Tabs><Tab> (before Steps so nested Tabs inside Step work)
    let tabGroupSeq = 0
    src = src.replace(/<Tabs\b[^>]*>([\s\S]*?)<\/Tabs>/g, (_, inner) => {
      const tabs = []
      inner.replace(/<Tab\b([^>]*)>([\s\S]*?)<\/Tab>/g, (__, tAttr, tBody) => {
        const attrs = parseAttrs(tAttr)
        tabs.push({ title: attrs.title || `Tab ${tabs.length + 1}`, body: renderInner(tBody) })
        return ''
      })
      if (!tabs.length) return ''
      const gid = `tabs-${tabGroupSeq++}`
      const btns = tabs
        .map((t, idx) => `<button type="button" class="dt-doc-tab-btn${idx === 0 ? ' is-active' : ''}" data-tab-btn="${idx}">${escapeHtml(t.title)}</button>`)
        .join('')
      const panels = tabs
        .map((t, idx) => `<div class="dt-doc-tab-panel${idx === 0 ? ' is-active' : ''}" data-tab-panel="${idx}">${t.body}</div>`)
        .join('')
      return stashHtml(`<div class="dt-doc-tabs" data-doc-tabs="${gid}"><div class="dt-doc-tab-list" role="tablist">${btns}</div><div class="dt-doc-tab-panels">${panels}</div></div>`)
    })

    // <Steps><Step>
    src = src.replace(/<Steps\b[^>]*>([\s\S]*?)<\/Steps>/g, (_, inner) => {
      const steps = []
      inner.replace(/<Step\b([^>]*)>([\s\S]*?)<\/Step>/g, (__, sAttr, sBody) => {
        const attrs = parseAttrs(sAttr)
        steps.push({ title: attrs.title || '', body: renderInner(sBody) })
        return ''
      })
      if (!steps.length) return ''
      const items = steps
        .map((s, idx) => `<li class="dt-doc-step"><div class="dt-doc-step-num">${idx + 1}</div><div class="dt-doc-step-content"><div class="dt-doc-step-title">${escapeHtml(s.title)}</div><div class="dt-doc-step-body">${s.body}</div></div></li>`)
        .join('')
      return stashHtml(`<ol class="dt-doc-steps">${items}</ol>`)
    })

    // <CardGroup> & <Card> (Mintlify icon-on-top card structure)
    const renderCard = (cAttr, cBody) => {
      const attrs = parseAttrs(cAttr)
      const href = rewriteDocHref(attrs.href || '')
      const isExt = /^https?:\/\//i.test(href)
      const iconSvg = attrs.icon && ICON_SVGS[attrs.icon] ? `<div class="dt-doc-card-icon">${ICON_SVGS[attrs.icon]}</div>` : ''
      const bodyHtml = renderInner(cBody)
      const arrow = href
        ? '<span class="dt-doc-card-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg></span>'
        : ''
      const innerHtml = `${arrow}${iconSvg}<div class="dt-doc-card-title">${escapeHtml(attrs.title || '')}</div><div class="dt-doc-card-body">${bodyHtml}</div>`
      if (href) {
        const extAttrs = isExt ? ' target="_blank" rel="noopener noreferrer"' : ''
        return `<a class="dt-doc-card dt-doc-card-link" href="${escapeHtml(href)}"${extAttrs}>${innerHtml}</a>`
      }
      return `<div class="dt-doc-card">${innerHtml}</div>`
    }

    src = src.replace(/<CardGroup\b([^>]*)>([\s\S]*?)<\/CardGroup>/g, (_, gAttr, inner) => {
      const attrs = parseAttrs(gAttr)
      const cols = Number(attrs.cols) === 3 ? 3 : 2
      const cards = []
      inner.replace(/<Card\b([^>]*)>([\s\S]*?)<\/Card>/g, (__, cAttr, cBody) => {
        cards.push(renderCard(cAttr, cBody))
        return ''
      })
      return stashHtml(`<div class="dt-doc-card-group dt-doc-cols-${cols}">${cards.join('')}</div>`)
    })
    src = src.replace(/<Card\b([^>]*)>([\s\S]*?)<\/Card>/g, (_, cAttr, cBody) => stashHtml(renderCard(cAttr, cBody)))

    // <AccordionGroup> & <Accordion>
    const renderAccordion = (aAttr, aBody) => {
      const attrs = parseAttrs(aAttr)
      return `<details class="dt-doc-accordion"><summary class="dt-doc-accordion-summary"><span>${escapeHtml(attrs.title || '')}</span><span class="dt-doc-accordion-chevron" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg></span></summary><div class="dt-doc-accordion-body">${renderInner(aBody)}</div></details>`
    }
    src = src.replace(/<AccordionGroup\b[^>]*>([\s\S]*?)<\/AccordionGroup>/g, (_, inner) => {
      const accs = []
      inner.replace(/<Accordion\b([^>]*)>([\s\S]*?)<\/Accordion>/g, (__, aAttr, aBody) => {
        accs.push(renderAccordion(aAttr, aBody))
        return ''
      })
      return stashHtml(`<div class="dt-doc-accordion-group">${accs.join('')}</div>`)
    })
    src = src.replace(/<Accordion\b([^>]*)>([\s\S]*?)<\/Accordion>/g, (_, aAttr, aBody) => stashHtml(renderAccordion(aAttr, aBody)))

    // <Tip> / <Note> / <Warning>
    for (const tag of ['Tip', 'Note', 'Warning']) {
      const re = new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'g')
      src = src.replace(re, (_, inner) => {
        const meta = CALLOUT_META[tag]
        const label = lang === 'en' ? meta.labelEn : meta.labelZh
        return stashHtml(`<div class="dt-doc-callout ${meta.cls}"><div class="dt-doc-callout-icon">${meta.icon}</div><div class="dt-doc-callout-body"><div class="dt-doc-callout-title">${label}</div>${renderInner(inner)}</div></div>`)
      })
    }

    // <Update>
    src = src.replace(/<Update\b([^>]*)>([\s\S]*?)<\/Update>/g, (_, uAttr, inner) => {
      const attrs = parseAttrs(uAttr)
      const label = attrs.label ? `<span class="dt-doc-update-label">${escapeHtml(attrs.label)}</span>` : ''
      const desc = attrs.description ? `<span class="dt-doc-update-desc">${escapeHtml(attrs.description)}</span>` : ''
      return stashHtml(`<section class="dt-doc-update"><div class="dt-doc-update-meta">${label}${desc}</div><div class="dt-doc-update-body">${renderInner(inner)}</div></section>`)
    })

    src = src.replace(/<div\s+id=["']dt-live-changelog["'][^>]*>([\s\S]*?)<\/div>/g, (_, inner) => inner)

    const finalMd = restoreCodes(src)
    let html = renderMarkdown(finalMd, toc, usedIds)

    for (let pass = 0; pass < 3; pass++) {
      const next = html.replace(/(?:<p>)?@@HTML_BLOCK_(\d+)@@(?:<\/p>)?/g, (_, i) => htmlBlocks[Number(i)])
      if (next === html) break
      html = next
    }

    html = html.replace(/src=(["'])\/images\//g, 'src=$1/docs/images/')
    return { html, toc }
  }

  const docsConfig = JSON.parse(fs.readFileSync(path.join(DOCS_DIR, 'docs.json'), 'utf8'))
  const navigation = { zh: [], en: [] }
  const pages = {}
  const searchIndex = { zh: [], en: [] }

  const pageUrlFromSlug = (slug) => {
    if (slug === 'index') return '/docs/'
    if (slug === 'en/index') return '/docs/en/'
    return `/docs/${slug}`
  }

  for (const langObj of docsConfig.navigation?.languages || []) {
    const lang = langObj.language === 'en' ? 'en' : 'zh'
    const flatOrder = []

    const tabs = (langObj.tabs || []).map((tabObj) => {
      const groups = (tabObj.groups || []).map((grpObj) => {
        const items = (grpObj.pages || []).map((slug) => {
          const mdxPath = path.join(DOCS_DIR, `${slug}.mdx`)
          if (!fs.existsSync(mdxPath)) {
            throw new Error(`Missing MDX file referenced in docs.json: ${mdxPath}`)
          }
          const raw = fs.readFileSync(mdxPath, 'utf8')
          const { fm, body } = parseFrontmatter(raw)
          const title = fm.title || slug
          const description = fm.description || ''
          const url = pageUrlFromSlug(slug)
          const entry = { slug, url, title, description, tab: tabObj.tab, group: grpObj.group }
          flatOrder.push({ ...entry, body, lang })
          return { slug, url, title }
        })
        return { group: grpObj.group, pages: items }
      })
      const firstUrl = groups[0]?.pages[0]?.url || (lang === 'en' ? '/docs/en/' : '/docs/')
      return { tab: tabObj.tab, firstUrl, groups }
    })

    navigation[lang] = tabs

    flatOrder.forEach((item, idx) => {
      const prev = idx > 0 ? { title: flatOrder[idx - 1].title, url: flatOrder[idx - 1].url } : null
      const next = idx < flatOrder.length - 1 ? { title: flatOrder[idx + 1].title, url: flatOrder[idx + 1].url } : null
      const { html, toc } = compileMdx(item.body, item.lang)
      const markdown = toCleanMarkdown({
        title: item.title,
        description: item.description,
        body: item.body,
        url: item.url,
        lang: item.lang,
      })

      pages[item.slug] = {
        slug: item.slug,
        lang: item.lang,
        url: item.url,
        title: item.title,
        description: item.description,
        tab: item.tab,
        group: item.group,
        toc,
        prev,
        next,
        html,
        markdown,
        isChangelog: item.slug === 'changelog' || item.slug === 'en/changelog',
      }

      searchIndex[lang].push({
        slug: item.slug,
        url: item.url,
        title: item.title,
        desc: item.description,
        tab: item.tab,
        group: item.group,
        headings: toc.map(h => h.text).slice(0, 12),
        text: stripMdxForSearch(item.body).slice(0, 1800),
      })
    })
  }

  highlighter.dispose()

  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true })
  const payload = { version: 1, navigation, searchIndex, pages }
  fs.writeFileSync(OUT_FILE, JSON.stringify(payload), 'utf8')
  const kb = Math.round(fs.statSync(OUT_FILE).size / 1024)
  console.log(`[docs-data] Built ${OUT_FILE} (${kb} KB) -> zh=${searchIndex.zh.length} pages, en=${searchIndex.en.length} pages (Shiki highlighted)`)
  return payload
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await buildDocsData()
}
