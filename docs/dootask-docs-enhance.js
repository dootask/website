/* DooTask Docs Enhancement: Offline/Live Full-Text Search + H2 DooTask AI Assistant */
(function () {
  if (typeof window === 'undefined' || window.__DOOTASK_DOCS_ENHANCED__) return
  window.__DOOTASK_DOCS_ENHANCED__ = true

  function isEn() {
    return /^\/(docs\/)?en(\/|$)/i.test(window.location.pathname)
  }

  function resolveApiBase() {
    const { protocol, hostname, port } = window.location
    if ((hostname === 'localhost' || hostname === '127.0.0.1') && port === '3001') {
      return `${protocol}//${hostname}:3000`
    }
    if (/^3001--/i.test(hostname)) {
      return `${protocol}//${hostname.replace(/^3001--/i, '3000--')}`
    }
    if (/^docs\.dootask\.com$/i.test(hostname)) {
      return 'https://www.dootask.com'
    }
    return ''
  }

  const API_BASE = resolveApiBase()

  function escHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;')
  }

  /* ==================== 1. LOCAL FULL-TEXT SEARCH ==================== */
  let searchOverlay = null
  let searchInput = null
  let searchList = null
  let searchLangBtn = null
  let searchAskBtn = null
  let searchAllLangs = false
  let searchResults = []
  let activeIdx = 0

  function getSearchRecords() {
    return Array.isArray(window.__DOOTASK_DOCS_SEARCH__) ? window.__DOOTASK_DOCS_SEARCH__ : []
  }

  function highlightText(text, terms) {
    let out = escHtml(text)
    for (const term of terms) {
      if (!term) continue
      const safe = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      out = out.replace(new RegExp(`(${safe})`, 'gi'), '<mark>$1</mark>')
    }
    return out
  }

  function buildSnippet(rec, terms) {
    const src = rec.desc || rec.text || ''
    if (!terms.length) return escHtml(src.slice(0, 140))
    const lower = (rec.text || '').toLowerCase()
    let pos = -1
    for (const t of terms) {
      const idx = lower.indexOf(t.toLowerCase())
      if (idx !== -1) { pos = idx; break }
    }
    if (pos === -1) return highlightText(src.slice(0, 140), terms)
    const start = Math.max(0, pos - 36)
    const slice = (start > 0 ? '…' : '') + rec.text.slice(start, start + 150) + (start + 150 < rec.text.length ? '…' : '')
    return highlightText(slice, terms)
  }

  function runSearch(query) {
    const en = isEn()
    const curLang = en ? 'en' : 'zh'
    const records = getSearchRecords()
    const q = (query || '').trim()
    const terms = q.split(/\s+/).filter(Boolean)

    let pool = searchAllLangs ? records : records.filter(r => r.lang === curLang)
    if (!terms.length) {
      searchResults = pool.slice(0, 12)
    }
    else {
      const scored = []
      for (const r of pool) {
        const titleL = r.title.toLowerCase()
        const descL = r.desc.toLowerCase()
        const headL = (r.headings || []).join(' ').toLowerCase()
        const textL = r.text.toLowerCase()
        const qL = q.toLowerCase()

        let score = 0
        if (titleL === qL) score += 120
        else if (titleL.includes(qL)) score += 80
        if (headL.includes(qL)) score += 45
        if (descL.includes(qL)) score += 35
        if (textL.includes(qL)) score += 20

        let matchedAll = true
        for (const t of terms) {
          const tl = t.toLowerCase()
          let hit = false
          if (titleL.includes(tl)) { score += 30; hit = true }
          if (headL.includes(tl)) { score += 18; hit = true }
          if (descL.includes(tl)) { score += 14; hit = true }
          if (textL.includes(tl)) { score += 8; hit = true }
          if (!hit) matchedAll = false
        }
        if (score > 0 && (matchedAll || terms.length === 1)) {
          scored.push({ rec: r, score })
        }
      }
      scored.sort((a, b) => b.score - a.score)
      searchResults = scored.slice(0, 18).map(s => s.rec)
    }

    activeIdx = 0
    renderSearchResults(terms, q)
  }

  function renderSearchResults(terms, q) {
    const en = isEn()
    if (searchLangBtn) {
      searchLangBtn.textContent = searchAllLangs
        ? (en ? 'All Languages' : '全部语言')
        : (en ? 'English Only' : '仅中文文档')
    }
    if (searchAskBtn) {
      searchAskBtn.textContent = q
        ? (en ? `Ask AI: "${q.slice(0, 20)}" →` : `问 AI「${q.slice(0, 16)}」→`)
        : (en ? 'Ask DooTask AI →' : '直接问 DooTask AI →')
    }

    if (!searchResults.length) {
      searchList.innerHTML = `<div class="dt-search-empty">${en ? 'No matching docs found. Try asking DooTask AI below.' : '没有找到匹配文档，试试直接点击右下角问 DooTask AI。'}</div>`
      return
    }

    const basePrefix = window.location.pathname.startsWith('/docs/') ? '/docs' : ''
    searchList.innerHTML = searchResults.map((r, i) => {
      const href = basePrefix + r.url
      const crumb = [r.tab, r.group].filter(Boolean).join(' · ')
      return `
        <a class="dt-search-item${i === activeIdx ? ' active' : ''}" data-idx="${i}" href="${escHtml(href)}">
          <div class="dt-search-item-top">
            <span class="dt-search-item-title">${highlightText(r.title, terms)}</span>
            <span class="dt-search-item-crumb">${escHtml(crumb)}</span>
          </div>
          <div class="dt-search-item-snippet">${buildSnippet(r, terms)}</div>
        </a>
      `
    }).join('')
  }

  function ensureSearchModal() {
    if (searchOverlay) return
    searchOverlay = document.createElement('div')
    searchOverlay.id = 'dt-search-overlay'
    searchOverlay.innerHTML = `
      <div class="dt-search-dialog" role="dialog" aria-modal="true">
        <div class="dt-search-head">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <input class="dt-search-input" type="text" autocomplete="off" spellcheck="false" />
          <button type="button" class="dt-search-lang-btn"></button>
          <button type="button" class="dt-search-esc">ESC</button>
        </div>
        <div class="dt-search-list"></div>
        <div class="dt-search-foot">
          <span class="dt-search-hint">↑↓ · Enter · Esc</span>
          <button type="button" class="dt-search-ask-ai"></button>
        </div>
      </div>
    `
    document.body.appendChild(searchOverlay)
    searchInput = searchOverlay.querySelector('.dt-search-input')
    searchList = searchOverlay.querySelector('.dt-search-list')
    searchLangBtn = searchOverlay.querySelector('.dt-search-lang-btn')
    searchAskBtn = searchOverlay.querySelector('.dt-search-ask-ai')

    searchOverlay.addEventListener('click', (e) => {
      if (e.target === searchOverlay) closeSearch()
    })
    searchOverlay.querySelector('.dt-search-esc').addEventListener('click', closeSearch)
    searchLangBtn.addEventListener('click', () => {
      searchAllLangs = !searchAllLangs
      runSearch(searchInput.value)
      searchInput.focus()
    })
    searchAskBtn.addEventListener('click', () => {
      const q = searchInput.value.trim()
      closeSearch()
      openAiPanel()
      if (q) sendAiQuestion(q)
    })
    searchInput.addEventListener('input', () => runSearch(searchInput.value))
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { e.preventDefault(); closeSearch(); return }
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        if (searchResults.length) {
          activeIdx = (activeIdx + 1) % searchResults.length
          updateActiveSearchItem()
        }
      }
      else if (e.key === 'ArrowUp') {
        e.preventDefault()
        if (searchResults.length) {
          activeIdx = (activeIdx - 1 + searchResults.length) % searchResults.length
          updateActiveSearchItem()
        }
      }
      else if (e.key === 'Enter') {
        e.preventDefault()
        const target = searchList.querySelector(`.dt-search-item[data-idx="${activeIdx}"]`)
        if (target) {
          closeSearch()
          window.location.href = target.getAttribute('href')
        }
      }
    })
    searchList.addEventListener('mousemove', (e) => {
      const item = e.target.closest('.dt-search-item')
      if (!item) return
      const idx = Number(item.dataset.idx)
      if (!Number.isNaN(idx) && idx !== activeIdx) {
        activeIdx = idx
        updateActiveSearchItem()
      }
    })
  }

  function updateActiveSearchItem() {
    searchList.querySelectorAll('.dt-search-item').forEach((el, idx) => {
      el.classList.toggle('active', idx === activeIdx)
      if (idx === activeIdx) el.scrollIntoView({ block: 'nearest' })
    })
  }

  function openSearch() {
    ensureSearchModal()
    const en = isEn()
    searchInput.placeholder = en ? 'Search DooTask documentation…' : '搜索 DooTask 使用文档、部署与 API…'
    searchOverlay.querySelector('.dt-search-hint').textContent = en ? '↑↓ Navigate · Enter Open · Esc Close' : '↑↓ 选择 · Enter 打开 · Esc 关闭'
    searchOverlay.classList.add('open')
    runSearch(searchInput.value)
    setTimeout(() => searchInput.focus(), 20)
  }

  function closeSearch() {
    if (searchOverlay) searchOverlay.classList.remove('open')
  }

  // Intercept Mintlify search bar clicks & Cmd/Ctrl+K in capture phase
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('#search-bar-entry, #search-bar-entry-mobile')
    if (trigger) {
      e.preventDefault()
      e.stopPropagation()
      e.stopImmediatePropagation()
      openSearch()
    }
  }, true)

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault()
      e.stopPropagation()
      e.stopImmediatePropagation()
      if (searchOverlay && searchOverlay.classList.contains('open')) closeSearch()
      else openSearch()
    }
    else if (e.key === 'Escape') {
      if (leadModalOverlay && leadModalOverlay.classList.contains('open')) {
        e.preventDefault()
        e.stopPropagation()
        closeLeadModal()
      }
      else if (searchOverlay && searchOverlay.classList.contains('open')) {
        e.preventDefault()
        closeSearch()
      }
      else if (aiPanel && aiPanel.classList.contains('open')) {
        e.preventDefault()
        closeAiPanel()
      }
    }
  }, true)

  /* ==================== 2. DOOTASK AI ASSISTANT WINDOW ==================== */
  const THINKING_ZH = [
    '正在理解问题…', '检索官方文档中…', '查阅产品知识库…', '整理回答中…', '核对相关细节…',
  ]
  const THINKING_EN = [
    'Understanding your question…', 'Searching official docs…', 'Checking knowledge base…', 'Drafting answer…', 'Verifying details…',
  ]

  let aiRoot = null
  let aiFabWrap = null
  let aiBackdrop = null
  let aiPanel = null
  let aiBody = null
  let aiTextarea = null
  let aiSendBtn = null
  let aiResetBtn = null
  let aiSubEl = null
  let aiLeadChipWrap = null
  let leadModalOverlay = null

  let aiMessages = []
  let aiSessionLeadDraft = null
  let aiSessionLeadSubmitted = false
  let aiLeadFormState = {}
  let aiExpanded = false
  let aiDrawerWidth = 580
  let aiStreaming = false
  let aiAbort = null
  let aiThinkingTimer = null
  let aiThinkingPhrase = THINKING_ZH[0]
  let aiKbTotal = 577

  try {
    const sw = Number(localStorage.getItem('dootask-ai-drawer-width'))
    if (sw >= 420 && sw <= 960) aiDrawerWidth = sw
  }
  catch {}

  try {
    const saved = sessionStorage.getItem('dootask-ai-history') || sessionStorage.getItem('dootask-docs-ai-history')
    if (saved) {
      const parsed = JSON.parse(saved)
      if (Array.isArray(parsed)) aiMessages = parsed
    }
    const savedLead = sessionStorage.getItem('dootask-ai-lead') || sessionStorage.getItem('dootask-docs-ai-lead')
    if (savedLead) {
      const parsedLead = JSON.parse(savedLead)
      if (parsedLead?.draft?.summary) {
        aiSessionLeadDraft = parsedLead.draft
        aiSessionLeadSubmitted = Boolean(parsedLead.submitted)
      }
    }
    else {
      const lastLead = [...aiMessages].reverse().find(m => Boolean(m.leadDraft))
      if (lastLead?.leadDraft) {
        aiSessionLeadDraft = lastLead.leadDraft
        aiSessionLeadSubmitted = Boolean(lastLead.leadSubmitted)
      }
    }
  }
  catch {}

  function persistAiHistory() {
    try {
      const clean = aiMessages.filter(m => !m.streaming && m.content).slice(-16)
      if (clean.length > 0) {
        sessionStorage.setItem('dootask-ai-history', JSON.stringify(clean))
      }
      else {
        sessionStorage.removeItem('dootask-ai-history')
      }
      if (aiSessionLeadDraft) {
        sessionStorage.setItem('dootask-ai-lead', JSON.stringify({
          draft: aiSessionLeadDraft,
          submitted: aiSessionLeadSubmitted,
        }))
      }
      else {
        sessionStorage.removeItem('dootask-ai-lead')
      }
      // Clean up legacy docs-only keys
      sessionStorage.removeItem('dootask-docs-ai-history')
      sessionStorage.removeItem('dootask-docs-ai-lead')
    }
    catch {}
  }

  function markDocsLeadSubmitted() {
    aiSessionLeadSubmitted = true
    aiMessages.forEach((m) => {
      if (m.leadDraft) m.leadSubmitted = true
    })
    persistAiHistory()
    renderAiMessages()
    renderLeadChip()
  }

  function getLeadTitle(reason, en) {
    if (reason === 'buy') return en ? 'Request Quote & Licensing' : '获取报价与买断方案'
    if (reason === 'custom') return en ? 'Private Deployment & Custom Inquiry' : '私有化部署与定制咨询'
    if (reason === 'welfare') return en ? 'Education / Nonprofit Application' : '教育 / 公益 / 创作者申请'
    return en ? 'Leave a Message / Book Demo' : '快速留言 / 预约顾问'
  }

  function getLeadChipText(en) {
    if (aiSessionLeadSubmitted) return en ? 'Message sent · Follow up' : '已提交留言 · 补充留言'
    const r = aiSessionLeadDraft?.reason
    if (r === 'buy') return en ? 'Request Quote / Message' : '获取报价 / 在线留言'
    if (r === 'custom') return en ? 'Private Deployment Inquiry' : '私有化与定制留言'
    if (r === 'welfare') return en ? 'Education / Nonprofit' : '教育与公益申请'
    return en ? 'Leave a Message / Book Demo' : '在线留言 / 预约顾问'
  }

  function getModalTitle(reason, en) {
    if (reason === 'buy') return en ? 'Licensing & Deployment Inquiry' : '咨询购买与部署方案'
    if (reason === 'custom') return en ? 'Enterprise Custom Inquiry' : '定制开发与大客户咨询'
    if (reason === 'welfare') return en ? 'Education / Nonprofit / Creator Application' : '教育 / 公益 / 创作者申请'
    return en ? 'Book a Demo & Contact Advisors' : '预约演示与顾问咨询'
  }

  function ensureInlineLeadState(m) {
    if (!aiLeadFormState[m.id]) {
      aiLeadFormState[m.id] = {
        name: m.leadDraft?.name || '',
        contact: m.leadDraft?.contact || '',
        message: m.leadDraft?.summary || '',
        website: '',
        submitting: false,
        error: '',
      }
    }
    return aiLeadFormState[m.id]
  }

  async function postLeadRequest(payload) {
    const res = await fetch(`${API_BASE}/api/lead`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (!res.ok) {
      let msg = ''
      try {
        const j = await res.json()
        msg = j?.statusMessage || j?.message || ''
      }
      catch {}
      const err = new Error(msg || `HTTP ${res.status}`)
      err.statusCode = res.status
      throw err
    }
    return res.json().catch(() => ({ ok: true }))
  }

  function orbHtml(cls, interactive) {
    return `
      <span class="dt-ai-orb ${cls}">
        <span class="dt-ai-eyes"><i class="dt-ai-eye"></i><i class="dt-ai-eye"></i></span>
        ${interactive ? '<svg class="dt-ai-smile" viewBox="0 0 26 14"><path d="M3 10 Q7 3 11 10"/><path d="M15 10 Q19 3 23 10"/></svg>' : ''}
      </span>
    `
  }

  function renderInlineMarkdownText(raw) {
    const inlineCodes = []
    let t = String(raw || '').replace(/`([^`\n]+)`/g, (_, code) => {
      const idx = inlineCodes.length
      inlineCodes.push(`<code>${escHtml(code)}</code>`)
      return `@@ICODE_${idx}@@`
    })
    t = escHtml(t)
    t = t.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+|\/[^)\s]+)\)/g, (_, lbl, href) => {
      const ext = /^https?:\/\//.test(href) ? ' target="_blank" rel="noopener noreferrer"' : ''
      return `<a href="${href}"${ext}>${lbl}</a>`
    })
    t = t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    t = t.replace(/~~([^~]+)~~/g, '<del>$1</del>')
    t = t.replace(/(^|[\s(（])\*([^*\n]+)\*(?=[\s).,。，；：！？]|$)/g, '$1<em>$2</em>')
    inlineCodes.forEach((codeHtml, idx) => {
      t = t.replace(`@@ICODE_${idx}@@`, codeHtml)
    })
    return t
  }

  function splitTableRow(line) {
    let trimmed = line.trim()
    if (trimmed.startsWith('|')) trimmed = trimmed.slice(1)
    if (trimmed.endsWith('|')) trimmed = trimmed.slice(0, -1)
    const cells = []
    let cur = ''
    for (let i = 0; i < trimmed.length; i++) {
      if (trimmed[i] === '\\' && trimmed[i + 1] === '|') {
        cur += '|'
        i++
      }
      else if (trimmed[i] === '|') {
        cells.push(cur.trim())
        cur = ''
      }
      else {
        cur += trimmed[i]
      }
    }
    cells.push(cur.trim())
    return cells
  }

  function isTableDivider(line) {
    if (!line || !line.includes('|')) return false
    const cells = splitTableRow(line)
    return cells.length >= 2 && cells.every(c => /^:?-{3,}:?$/.test(c))
  }

  function parseTableAlign(line) {
    return splitTableRow(line).map((c) => {
      if (c.startsWith(':') && c.endsWith(':')) return 'center'
      if (c.endsWith(':')) return 'right'
      return 'left'
    })
  }

  function renderSimpleMarkdown(raw) {
    if (!raw) return ''
    const codeBlocks = []
    const normalized = String(raw).replace(/\r\n/g, '\n')
    const withTokens = normalized.replace(/```([a-zA-Z0-9_+-]*)\n([\s\S]*?)```/g, (_, lang, code) => {
      const idx = codeBlocks.length
      const copyLbl = isEn() ? 'Copy' : '复制'
      codeBlocks.push(`<div class="dt-ai-code-wrap"><div class="dt-ai-code-head"><span>${escHtml(lang || 'code')}</span><button type="button" class="dt-ai-code-copy" data-copy="${encodeURIComponent(code.trimEnd())}">${copyLbl}</button></div><pre><code>${escHtml(code.trimEnd())}</code></pre></div>`)
      return `\n@@CODEBLOCK_${idx}@@\n`
    })

    const lines = withTokens.split('\n')
    const out = []
    let i = 0

    while (i < lines.length) {
      const line = lines[i]
      const trimmed = line.trim()

      if (!trimmed) { i++; continue }

      if (/^@@CODEBLOCK_\d+@@$/.test(trimmed)) {
        out.push(trimmed)
        i++
        continue
      }

      // Horizontal rule
      if (/^(?:---+|\*\*\*+|___+)$/.test(trimmed)) {
        out.push('<hr />')
        i++
        continue
      }

      // Headings h1-h6
      const hm = trimmed.match(/^(#{1,6})\s+(.+)$/)
      if (hm) {
        const lvl = Math.min(6, Math.max(1, hm[1].length))
        out.push(`<h${lvl}>${renderInlineMarkdownText(hm[2])}</h${lvl}>`)
        i++
        continue
      }

      // GFM Table
      if (trimmed.includes('|') && i + 1 < lines.length && isTableDivider(lines[i + 1])) {
        const headers = splitTableRow(trimmed)
        const aligns = parseTableAlign(lines[i + 1])
        i += 2
        const rows = []
        while (i < lines.length && lines[i].trim() && lines[i].includes('|') && !/^@@CODEBLOCK_\d+@@$/.test(lines[i].trim())) {
          rows.push(splitTableRow(lines[i]))
          i++
        }
        const ths = headers.map((h, ci) => `<th style="text-align:${aligns[ci] || 'left'}">${renderInlineMarkdownText(h)}</th>`).join('')
        const trs = rows.map((row) => {
          const tds = headers.map((_, ci) => `<td style="text-align:${aligns[ci] || 'left'}">${renderInlineMarkdownText(row[ci] || '')}</td>`).join('')
          return `<tr>${tds}</tr>`
        }).join('')
        out.push(`<div class="dt-ai-table-wrap"><table><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`)
        continue
      }

      // Blockquote
      if (/^>\s?/.test(trimmed)) {
        const qLines = []
        while (i < lines.length && /^>\s?/.test(lines[i].trim())) {
          qLines.push(lines[i].trim().replace(/^>\s?/, ''))
          i++
        }
        out.push(`<blockquote>${qLines.map(l => `<p>${renderInlineMarkdownText(l)}</p>`).join('')}</blockquote>`)
        continue
      }

      // Unordered / task list
      if (/^\s*[-*+]\s+/.test(line)) {
        const items = []
        let hasTask = false
        while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
          const content = lines[i].replace(/^\s*[-*+]\s+/, '')
          const tm = content.match(/^\[([ xX])\]\s+(.*)$/)
          if (tm) {
            hasTask = true
            const checked = tm[1].toLowerCase() === 'x' ? ' checked' : ''
            items.push(`<li class="dt-ai-task-item"><input type="checkbox" disabled${checked} />${renderInlineMarkdownText(tm[2])}</li>`)
          }
          else {
            items.push(`<li>${renderInlineMarkdownText(content)}</li>`)
          }
          i++
        }
        out.push(`<ul${hasTask ? ' class="dt-ai-task-list"' : ''}>${items.join('')}</ul>`)
        continue
      }

      // Ordered list
      if (/^\s*\d+\.\s+/.test(line)) {
        const items = []
        while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
          const content = lines[i].replace(/^\s*\d+\.\s+/, '')
          items.push(`<li>${renderInlineMarkdownText(content)}</li>`)
          i++
        }
        out.push(`<ol>${items.join('')}</ol>`)
        continue
      }

      // Paragraph (join contiguous plain lines)
      const pLines = [trimmed]
      i++
      while (
        i < lines.length
        && lines[i].trim()
        && !/^@@CODEBLOCK_\d+@@$/.test(lines[i].trim())
        && !/^(#{1,6}\s+|>\s?|[-*+]\s+|\d+\.\s+|---+|\*\*\*+|___+)/.test(lines[i].trim())
        && !(lines[i].includes('|') && i + 1 < lines.length && isTableDivider(lines[i + 1]))
      ) {
        pLines.push(lines[i].trim())
        i++
      }
      out.push(`<p>${pLines.map(renderInlineMarkdownText).join('<br />')}</p>`)
    }

    let html = out.join('')
    codeBlocks.forEach((blk, idx) => {
      html = html.replace(`@@CODEBLOCK_${idx}@@`, blk)
    })
    return html
  }

  function hasVisibleMarkdown(raw) {
    if (!raw || !String(raw).trim()) return false
    const html = renderSimpleMarkdown(raw)
    if (!html) return false
    const plain = html
      .replace(/<[^>]+>/g, '')
      .replace(/&nbsp;/gi, ' ')
      .trim()
    if (plain.length > 0) return true
    return /<(?:img|hr)\b/i.test(html)
  }

  function getDocSuggestions() {
    const en = isEn()
    const h1 = (document.querySelector('h1')?.textContent || '').trim()
    const first = h1
      ? (en ? `Summarize "${h1.slice(0, 26)}"` : `总结当前文档「${h1.slice(0, 14)}」要点`)
      : (en ? 'How to self-host DooTask with Docker?' : '如何用 Docker 私有化部署 DooTask？')
    return en
      ? [
          first,
          'How to connect local Ollama or DeepSeek?',
          'How does REST API PAT auth work?',
          'Open Source vs. Pro licensing differences?',
        ]
      : [
          first,
          '怎么接入本地 Ollama 或 DeepSeek？',
          '如何用 Docker 一键部署与日常升级？',
          '开源版和商业专业版有什么区别？',
        ]
  }

  function updateAiLabels() {
    if (!aiRoot) return
    const en = isEn()
    const tip = aiRoot.querySelector('.dt-ai-fab-tip')
    if (tip) tip.textContent = en ? 'Ask DooTask AI' : '问 DooTask AI'
    if (aiSubEl) {
      aiSubEl.textContent = en
        ? `Connected to ${aiKbTotal} docs & KB entries`
        : `已接入 ${aiKbTotal} 篇官网、文档与产品知识`
    }
    if (aiTextarea) {
      aiTextarea.placeholder = en ? 'Ask anything about DooTask docs…' : '输入任何关于 DooTask 文档与部署的问题…'
    }
    const disc = aiRoot.querySelector('.dt-ai-disclaimer')
    if (disc) {
      disc.textContent = en
        ? 'Generated from official DooTask docs & KB.'
        : '内容基于 DooTask 官方文档与知识库生成，仅供参考。'
    }
    renderLeadChip()
  }

  function renderAiMessages() {
    if (!aiBody) return
    const en = isEn()
    if (aiResetBtn) aiResetBtn.style.display = aiMessages.length > 0 ? 'inline-flex' : 'none'

    if (aiMessages.length === 0) {
      aiBody.classList.remove('has-messages')
      const sugs = getDocSuggestions()
      aiBody.innerHTML = `
        <div>
          <p class="dt-ai-welcome-title">${en ? 'Hi, I’m DooTask AI' : '你好，我是 DooTask AI'}</p>
          <p class="dt-ai-welcome-desc">${en ? 'Ask about deployment, AI employees, micro-apps, APIs, or troubleshooting.' : '可以直接提问文档配置、私有化部署、AI 员工、微应用开发或故障排查。'}</p>
          <p class="dt-ai-sug-label">${en ? 'Try asking' : '试试这样问'}</p>
          <div class="dt-ai-sug-list">
            ${sugs.map(q => `<button type="button" class="dt-ai-sug-btn" data-q="${escHtml(q)}"><span>${escHtml(q)}</span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17 17 7M7 7h10v10"/></svg></button>`).join('')}
          </div>
        </div>
      `
      renderLeadChip()
      return
    }

    aiBody.classList.add('has-messages')
    const itemsHtml = aiMessages.map((m) => {
      if (m.role === 'user') {
        return `<div class="dt-ai-row user"><div class="dt-ai-user-bubble">${escHtml(m.content)}</div></div>`
      }
      let contentHtml = ''
      if (m.streaming && !hasVisibleMarkdown(m.content)) {
        const dots = Array.from({ length: 9 }, (_, i) => `<i style="animation-delay:${(i * 0.11).toFixed(2)}s"></i>`).join('')
        contentHtml = `<div class="dt-ai-thinking"><span class="dt-ai-matrix">${dots}</span><span class="dt-ai-think-txt">${escHtml(aiThinkingPhrase)}</span></div>`
      }
      else {
        contentHtml = `<div class="dt-ai-prose">${renderSimpleMarkdown(m.content)}</div>`
      }

      let sourcesHtml = ''
      if (!m.streaming && Array.isArray(m.sources) && m.sources.length > 0) {
        const isLocalDocs = window.location.port === '3001' || /^3001--/.test(window.location.hostname)
        sourcesHtml = `
          <div class="dt-ai-sources">
            <p class="dt-ai-sources-label">${en ? 'Sources' : '参考来源'}</p>
            <div class="dt-ai-sources-list">
              ${m.sources.map((s) => {
                let href = s.url || '#'
                if (isLocalDocs && href.startsWith('/docs/')) href = href.slice(5)
                else if (isLocalDocs && href.startsWith('/') && !href.startsWith('/en')) href = `${API_BASE}${href}`
                return `<a class="dt-ai-source-chip" href="${escHtml(href)}"><span>${escHtml(s.title)}</span><span>↗</span></a>`
              }).join('')}
            </div>
          </div>
        `
      }

      let leadCardHtml = ''
      if (!m.streaming && m.leadDraft) {
        const title = getLeadTitle(m.leadDraft.reason, en)
        const qrBtnLabel = en ? 'WeChat QR' : '微信扫码'
        if (m.leadSubmitted) {
          leadCardHtml = `
            <div class="dt-ai-lead-card" data-msg-id="${escHtml(m.id)}">
              <div class="dt-ai-lead-head">
                <span class="dt-ai-lead-title"><i class="dt-ai-dot"></i><span>${escHtml(title)}</span></span>
                <button type="button" class="dt-ai-lead-qr-btn" data-open-qr="${escHtml(m.leadDraft.reason || 'contact')}">${escHtml(qrBtnLabel)}</button>
              </div>
              <div class="dt-ai-lead-done">
                <span class="dt-ai-lead-done-icon">✓</span>
                <span>${en ? 'Delivered to the DooTask team — we\'ll follow up shortly.' : '已同步给 DooTask 顾问团队，我们将尽快联系您。'}</span>
              </div>
            </div>
          `
        }
        else {
          const st = ensureInlineLeadState(m)
          leadCardHtml = `
            <div class="dt-ai-lead-card" data-msg-id="${escHtml(m.id)}">
              <div class="dt-ai-lead-head">
                <span class="dt-ai-lead-title"><i class="dt-ai-dot"></i><span>${escHtml(title)}</span></span>
                <button type="button" class="dt-ai-lead-qr-btn" data-open-qr="${escHtml(m.leadDraft.reason || 'contact')}">${escHtml(qrBtnLabel)}</button>
              </div>
              <form class="dt-ai-lead-form" data-lead-form="${escHtml(m.id)}">
                <input type="text" name="website" tabindex="-1" autocomplete="off" class="dt-sr-only" aria-hidden="true" value="${escHtml(st.website)}" />
                <div class="dt-ai-lead-row">
                  <input type="text" name="name" maxlength="60" class="dt-ai-lead-input dt-lead-col-name" placeholder="${en ? 'Name (optional)' : '称呼（选填）'}" value="${escHtml(st.name)}" />
                  <input type="text" name="contact" maxlength="120" required class="dt-ai-lead-input dt-lead-col-contact" placeholder="${en ? 'Email, phone, or WeChat *' : '微信号 / 手机号 / 邮箱 *'}" value="${escHtml(st.contact)}" />
                </div>
                <textarea name="message" rows="2" maxlength="800" required class="dt-ai-lead-textarea" placeholder="${en ? 'Briefly describe your team size or requirements…' : '简要描述您的团队规模或需求…'}">${escHtml(st.message)}</textarea>
                ${st.error ? `<p class="dt-ai-lead-err">${escHtml(st.error)}</p>` : ''}
                <div class="dt-ai-lead-foot">
                  <span class="dt-ai-lead-hint">${en ? 'Pre-filled from your chat — review & send' : '已自动整理对话需求，确认后提交'}</span>
                  <button type="submit" class="dt-ai-lead-submit"${st.submitting ? ' disabled' : ''}>
                    ${st.submitting ? (en ? 'Sending…' : '发送中…') : (en ? 'Send to Team' : '提交给团队')}
                  </button>
                </div>
              </form>
            </div>
          `
        }
      }

      return `
        <div class="dt-ai-row assistant">
          <div class="dt-ai-asst-meta">${orbHtml('dt-ai-orb-msg', false)}<span>DooTask AI</span></div>
          ${contentHtml}
          ${sourcesHtml}
          ${leadCardHtml}
        </div>
      `
    }).join('')

    aiBody.innerHTML = `<div class="dt-ai-msg-stack">${itemsHtml}</div>`
    renderLeadChip()
  }

  function renderLeadChip() {
    if (!aiLeadChipWrap) return
    if (!aiSessionLeadDraft || aiMessages.length === 0) {
      aiLeadChipWrap.innerHTML = ''
      aiLeadChipWrap.style.display = 'none'
      return
    }
    const en = isEn()
    aiLeadChipWrap.style.display = 'flex'
    aiLeadChipWrap.innerHTML = `
      <button type="button" class="dt-ai-lead-chip${aiSessionLeadSubmitted ? ' is-done' : ''}">
        ${aiSessionLeadSubmitted ? '<span class="dt-chip-check">✓</span>' : '<i class="dt-ai-dot"></i>'}
        <span>${escHtml(getLeadChipText(en))}</span>
        <span class="dt-chip-arrow">↗</span>
      </button>
    `
  }

  function updateSendButton() {
    if (!aiSendBtn) return
    if (aiStreaming) {
      aiSendBtn.disabled = false
      aiSendBtn.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="5" width="14" height="14" rx="2"/></svg>'
    }
    else {
      aiSendBtn.disabled = !aiTextarea?.value.trim()
      aiSendBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>'
    }
  }

  function stopThinking() {
    if (aiThinkingTimer) { clearInterval(aiThinkingTimer); aiThinkingTimer = null }
  }

  let aiThinkingStep = 0

  function startThinking() {
    stopThinking()
    const list = isEn() ? THINKING_EN : THINKING_ZH
    aiThinkingStep = 0
    aiThinkingPhrase = list[0]
    aiThinkingTimer = setInterval(() => {
      const activeList = isEn() ? THINKING_EN : THINKING_ZH
      aiThinkingStep = (aiThinkingStep + 1) % activeList.length
      aiThinkingPhrase = activeList[aiThinkingStep]
      const el = aiBody?.querySelector('.dt-ai-think-txt')
      if (el) el.textContent = aiThinkingPhrase
    }, 2200)
  }

  function stopAiStream() {
    if (aiAbort) { aiAbort.abort(); aiAbort = null }
    stopThinking()
    aiStreaming = false
    const last = aiMessages[aiMessages.length - 1]
    if (last && last.streaming) last.streaming = false
    persistAiHistory()
    renderAiMessages()
    updateSendButton()
  }

  async function sendAiQuestion(question) {
    const q = (question || '').trim()
    if (!q || aiStreaming) return

    aiMessages.push({ id: `u-${Date.now()}`, role: 'user', content: q })
    const asst = { id: `a-${Date.now() + 1}`, role: 'assistant', content: '', sources: [], streaming: true }
    aiMessages.push(asst)
    aiStreaming = true
    startThinking()
    renderAiMessages()
    updateSendButton()
    if (aiBody) aiBody.scrollTop = 0

    aiAbort = new AbortController()
    try {
      const historyPayload = aiMessages
        .slice(0, -1)
        .filter(m => !m.error && m.content)
        .slice(-10)
        .map(m => ({ role: m.role, content: m.content }))

      const res = await fetch(`${API_BASE}/api/ai/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: aiAbort.signal,
        body: JSON.stringify({
          messages: historyPayload,
          locale: isEn() ? 'en' : 'zh',
          routePath: window.location.pathname,
        }),
      })

      if (!res.ok || !res.body) {
        asst.content = isEn() ? 'AI service is temporarily unavailable. Please try again shortly.' : 'AI 服务暂时不可用，请稍后重试。'
        asst.error = true
        asst.streaming = false
        return
      }

      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let buf = ''
      let curEvt = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        buf += decoder.decode(value, { stream: true })
        const lines = buf.split('\n')
        buf = lines.pop() || ''
        for (const rawLine of lines) {
          const line = rawLine.trim()
          if (!line) { curEvt = ''; continue }
          if (line.startsWith('event:')) { curEvt = line.slice(6).trim(); continue }
          if (line.startsWith('data:')) {
            try {
              const payload = JSON.parse(line.slice(5).trim())
              if (curEvt === 'sources' && Array.isArray(payload.sources)) {
                asst.sources = payload.sources
              }
              else if (curEvt === 'delta' && typeof payload.text === 'string') {
                asst.content += payload.text
                if (aiThinkingTimer && hasVisibleMarkdown(asst.content)) stopThinking()
                renderAiMessages()
              }
              else if (curEvt === 'done') {
                if (payload.leadDraft && typeof payload.leadDraft.summary === 'string') {
                  const incoming = payload.leadDraft
                  const prev = aiSessionLeadDraft
                  const merged = {
                    reason: incoming.reason || prev?.reason || 'contact',
                    summary: incoming.summary,
                    contact: incoming.contact || prev?.contact || '',
                    name: incoming.name || prev?.name || '',
                  }
                  const alreadyShown = aiMessages.some(m => Boolean(m.leadDraft))
                  aiSessionLeadDraft = merged
                  if (!alreadyShown) {
                    asst.leadDraft = merged
                    ensureInlineLeadState(asst)
                  }
                }
              }
              else if (curEvt === 'error' && payload.message) {
                asst.content += `\n\n${payload.message}`
                asst.error = true
              }
            }
            catch {}
          }
        }
      }
    }
    catch (err) {
      if (err && err.name !== 'AbortError') {
        asst.content = asst.content || (isEn() ? 'Unable to reach DooTask AI service.' : '无法连接到 DooTask AI 服务，请稍后重试。')
        asst.error = true
      }
    }
    finally {
      asst.streaming = false
      stopThinking()
      aiStreaming = false
      aiAbort = null
      persistAiHistory()
      renderAiMessages()
      updateSendButton()
    }
  }

  function applyDrawerWidth() {
    if (!aiPanel) return
    if (aiExpanded && window.innerWidth >= 640) {
      aiPanel.style.width = `min(${aiDrawerWidth}px, calc(100vw - 24px))`
    }
    else {
      aiPanel.style.width = ''
    }
  }

  function openAiPanel() {
    ensureAiWidget()
    updateAiLabels()
    renderAiMessages()
    aiPanel.classList.add('open')
    aiFabWrap.classList.add('hidden-fab')
    if (aiExpanded) aiBackdrop.classList.add('open')
    applyDrawerWidth()
    setTimeout(() => {
      if (aiBody) aiBody.scrollTop = 0
      aiTextarea?.focus()
    }, 60)
  }

  function closeAiPanel() {
    if (!aiPanel) return
    aiPanel.classList.remove('open')
    aiBackdrop.classList.remove('open')
    aiFabWrap.classList.remove('hidden-fab')
  }

  function ensureAiWidget() {
    if (aiRoot) return
    aiRoot = document.createElement('div')
    aiRoot.id = 'dt-ai-root'
    aiRoot.innerHTML = `
      <div class="dt-ai-backdrop"></div>
      <section class="dt-ai-panel" role="dialog" aria-label="DooTask AI">
        <div class="dt-ai-resize-handle" title="拖动调整宽度 · 双击还原"></div>
        <header class="dt-ai-head">
          <div class="dt-ai-head-left">
            ${orbHtml('dt-ai-orb-header', false)}
            <div>
              <div class="dt-ai-title-row"><span>DooTask AI</span><i class="dt-ai-dot"></i></div>
              <div class="dt-ai-sub"></div>
            </div>
          </div>
          <div class="dt-ai-head-btns">
            <button type="button" class="dt-ai-icon-btn dt-ai-reset-btn" title="New chat">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
            </button>
            <button type="button" class="dt-ai-icon-btn dt-ai-expand-btn" title="Expand">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M15 3v18"/><path d="m10 15-3-3 3-3"/></svg>
            </button>
            <button type="button" class="dt-ai-icon-btn dt-ai-close-btn" title="Close">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            </button>
          </div>
        </header>
        <div class="dt-ai-body"></div>
        <footer class="dt-ai-foot">
          <div class="dt-ai-lead-chip-wrap" style="display:none"></div>
          <form class="dt-ai-form">
            <textarea class="dt-ai-textarea" rows="1"></textarea>
            <button type="submit" class="dt-ai-send" disabled></button>
          </form>
          <p class="dt-ai-disclaimer"></p>
        </footer>
      </section>
      <div class="dt-ai-fab-wrap">
        <span class="dt-ai-fab-tip"></span>
        <button type="button" class="dt-ai-mascot-btn" aria-label="DooTask AI">
          <span class="dt-ai-mascot-float">${orbHtml('dt-ai-orb-fab', true)}</span>
        </button>
      </div>
    `
    document.body.appendChild(aiRoot)

    aiBackdrop = aiRoot.querySelector('.dt-ai-backdrop')
    aiPanel = aiRoot.querySelector('.dt-ai-panel')
    aiFabWrap = aiRoot.querySelector('.dt-ai-fab-wrap')
    aiBody = aiRoot.querySelector('.dt-ai-body')
    aiTextarea = aiRoot.querySelector('.dt-ai-textarea')
    aiSendBtn = aiRoot.querySelector('.dt-ai-send')
    aiResetBtn = aiRoot.querySelector('.dt-ai-reset-btn')
    aiSubEl = aiRoot.querySelector('.dt-ai-sub')
    aiLeadChipWrap = aiRoot.querySelector('.dt-ai-lead-chip-wrap')

    aiRoot.querySelector('.dt-ai-mascot-btn').addEventListener('click', openAiPanel)
    aiRoot.querySelector('.dt-ai-close-btn').addEventListener('click', closeAiPanel)
    aiBackdrop.addEventListener('click', closeAiPanel)
    aiResetBtn.addEventListener('click', () => {
      stopAiStream()
      aiMessages = []
      aiSessionLeadDraft = null
      aiSessionLeadSubmitted = false
      aiLeadFormState = {}
      persistAiHistory()
      renderAiMessages()
      renderLeadChip()
    })
    aiLeadChipWrap.addEventListener('click', (e) => {
      if (!e.target.closest('.dt-ai-lead-chip')) return
      const inlineMsg = aiMessages.find(m => Boolean(m.leadDraft))
      const inlineSt = inlineMsg ? aiLeadFormState[inlineMsg.id] : null
      openLeadModal({
        reason: aiSessionLeadDraft?.reason || 'contact',
        tab: 'form',
        name: inlineSt?.name?.trim() || aiSessionLeadDraft?.name || '',
        contact: inlineSt?.contact?.trim() || aiSessionLeadDraft?.contact || '',
        message: aiSessionLeadDraft?.summary || inlineSt?.message?.trim() || '',
      })
    })
    aiRoot.querySelector('.dt-ai-expand-btn').addEventListener('click', () => {
      aiExpanded = !aiExpanded
      aiPanel.classList.toggle('expanded', aiExpanded)
      aiBackdrop.classList.toggle('open', aiExpanded && aiPanel.classList.contains('open'))
      applyDrawerWidth()
    })

    // Left-edge drag resize for expanded drawer
    const handle = aiRoot.querySelector('.dt-ai-resize-handle')
    handle.addEventListener('pointerdown', (e) => {
      if (!aiExpanded) return
      e.preventDefault()
      aiPanel.classList.add('resizing')
      document.body.style.cursor = 'ew-resize'
      const onMove = (ev) => {
        const maxW = Math.min(960, window.innerWidth - 48)
        aiDrawerWidth = Math.max(420, Math.min(Math.round(window.innerWidth - ev.clientX - 12), maxW))
        applyDrawerWidth()
      }
      const onUp = () => {
        aiPanel.classList.remove('resizing')
        document.body.style.cursor = ''
        window.removeEventListener('pointermove', onMove)
        window.removeEventListener('pointerup', onUp)
        try { localStorage.setItem('dootask-ai-drawer-width', String(aiDrawerWidth)) } catch {}
      }
      window.addEventListener('pointermove', onMove)
      window.addEventListener('pointerup', onUp)
    })
    handle.addEventListener('dblclick', () => {
      aiDrawerWidth = 580
      applyDrawerWidth()
      try { localStorage.setItem('dootask-ai-drawer-width', '580') } catch {}
    })

    aiTextarea.addEventListener('input', () => {
      aiTextarea.style.height = 'auto'
      aiTextarea.style.height = `${Math.min(aiTextarea.scrollHeight, 110)}px`
      updateSendButton()
    })
    aiTextarea.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault()
        if (!aiStreaming && aiTextarea.value.trim()) {
          const q = aiTextarea.value.trim()
          aiTextarea.value = ''
          aiTextarea.style.height = 'auto'
          sendAiQuestion(q)
        }
      }
    })
    aiRoot.querySelector('.dt-ai-form').addEventListener('submit', (e) => {
      e.preventDefault()
      if (aiStreaming) { stopAiStream(); return }
      const q = aiTextarea.value.trim()
      if (!q) return
      aiTextarea.value = ''
      aiTextarea.style.height = 'auto'
      sendAiQuestion(q)
    })

    aiBody.addEventListener('click', (e) => {
      const sugBtn = e.target.closest('.dt-ai-sug-btn')
      if (sugBtn) { sendAiQuestion(sugBtn.dataset.q || ''); return }
      const qrBtn = e.target.closest('[data-open-qr]')
      if (qrBtn) {
        openLeadModal({ reason: qrBtn.dataset.openQr || 'contact', tab: 'qr' })
        return
      }
      const copyBtn = e.target.closest('.dt-ai-code-copy')
      if (copyBtn) {
        const code = decodeURIComponent(copyBtn.dataset.copy || '')
        navigator.clipboard?.writeText(code).then(() => {
          const prev = copyBtn.textContent
          copyBtn.textContent = isEn() ? 'Copied' : '已复制'
          setTimeout(() => { copyBtn.textContent = prev }, 1400)
        }).catch(() => {})
      }
    })

    aiBody.addEventListener('input', (e) => {
      const formEl = e.target.closest('.dt-ai-lead-form')
      if (!formEl) return
      const msgId = formEl.dataset.leadForm
      const m = aiMessages.find(x => x.id === msgId)
      if (!m) return
      const st = ensureInlineLeadState(m)
      if (e.target.name === 'name') st.name = e.target.value
      else if (e.target.name === 'contact') st.contact = e.target.value
      else if (e.target.name === 'message') st.message = e.target.value
      else if (e.target.name === 'website') st.website = e.target.value
    })

    aiBody.addEventListener('submit', async (e) => {
      const formEl = e.target.closest('.dt-ai-lead-form')
      if (!formEl) return
      e.preventDefault()
      const msgId = formEl.dataset.leadForm
      const m = aiMessages.find(x => x.id === msgId)
      if (!m) return
      const st = ensureInlineLeadState(m)
      const en = isEn()
      st.error = ''
      if (st.contact.trim().length < 3) {
        st.error = en ? 'Please enter a valid email, phone number, or WeChat ID.' : '请填写有效的微信号、手机号或邮箱。'
        renderAiMessages()
        return
      }
      if (st.message.trim().length < 2) {
        st.error = en ? 'Please briefly describe your needs or message.' : '请简要填写您的留言或需求内容。'
        renderAiMessages()
        return
      }
      st.submitting = true
      renderAiMessages()
      try {
        await postLeadRequest({
          name: st.name.trim(),
          contact: st.contact.trim(),
          message: st.message.trim(),
          reason: m.leadDraft?.reason || 'contact',
          source: 'ai',
          locale: en ? 'en' : 'zh',
          routePath: window.location.pathname,
          website: st.website,
        })
        st.submitting = false
        markDocsLeadSubmitted()
      }
      catch (err) {
        st.submitting = false
        if (err?.statusCode === 429) {
          st.error = en ? 'Too many submissions. Please retry shortly.' : '提交过于频繁，请稍后再试。'
        }
        else {
          st.error = err?.message || (en ? 'Delivery failed. Please retry.' : '发送失败，请稍后重试。')
        }
        renderAiMessages()
      }
    })

    updateAiLabels()
    renderAiMessages()
    renderLeadChip()
    updateSendButton()

    // Fetch live KB stats
    fetch(`${API_BASE}/api/ai/status`).then(r => r.json()).then((j) => {
      if (j?.stats?.total) {
        aiKbTotal = j.stats.total
        updateAiLabels()
      }
    }).catch(() => {})
  }

  /* ==================== 2B. DUAL-TAB CONSULT / LEAD MODAL (DOCS) ==================== */
  const leadModalState = {
    reason: 'contact',
    tab: 'form',
    name: '',
    contact: '',
    message: '',
    website: '',
    submitting: false,
    submitted: false,
    error: '',
  }

  function closeLeadModal() {
    if (leadModalOverlay) leadModalOverlay.classList.remove('open')
  }

  function renderLeadModal() {
    if (!leadModalOverlay) return
    const en = isEn()
    const qrSrc = `${API_BASE}/brand/wechat-qr.png`
    const tabQrActive = leadModalState.tab === 'qr'
    const bodyHtml = tabQrActive
      ? `
        <div class="dt-lm-qr-box">
          <img src="${escHtml(qrSrc)}" alt="${en ? 'WeChat QR' : '微信二维码'}" class="dt-lm-qr-img" />
          <p class="dt-lm-qr-title">${en ? 'Scan WeChat QR to connect' : '微信扫码添加专属顾问'}</p>
          <p class="dt-lm-qr-meta">${en ? 'Email: service@hitosea.com' : '商务邮箱：service@hitosea.com'}</p>
          ${en ? '' : '<p class="dt-lm-qr-meta">社区交流 QQ 群：546574618</p>'}
        </div>
        <button type="button" class="dt-lm-primary-btn" data-lm-close>${en ? 'Close' : '关闭'}</button>
      `
      : leadModalState.submitted
        ? `
          <div class="dt-lm-success">
            <div class="dt-lm-success-badge">✓</div>
            <h4>${en ? 'Message Sent' : '留言已发送'}</h4>
            <p>${en ? 'Your inquiry has been delivered to the DooTask team. We will reach out shortly.' : '我们已收到您的信息并同步至 DooTask 顾问团队，将尽快与您取得联系。'}</p>
            <div class="dt-lm-success-actions">
              <button type="button" class="dt-lm-sec-btn" data-lm-another>${en ? 'Send Another' : '继续留言'}</button>
              <button type="button" class="dt-lm-primary-btn" data-lm-close>${en ? 'Close' : '关闭'}</button>
            </div>
          </div>
        `
        : `
          <form class="dt-lm-form">
            <input type="text" name="website" tabindex="-1" autocomplete="off" class="dt-sr-only" aria-hidden="true" value="${escHtml(leadModalState.website)}" />
            <label class="dt-lm-label">${en ? 'Your Name (optional)' : '您的称呼（选填）'}</label>
            <input type="text" name="name" maxlength="60" class="dt-lm-input" placeholder="${en ? 'e.g., Alex Chen / Acme Corp' : '如：张先生 / 某某公司'}" value="${escHtml(leadModalState.name)}" />
            <label class="dt-lm-label">${en ? 'Contact Info' : '联系方式'} <span class="dt-lm-req">*</span></label>
            <input type="text" name="contact" maxlength="120" required class="dt-lm-input" placeholder="${en ? 'Work email, phone, or WeChat ID' : '微信号、手机号或工作邮箱'}" value="${escHtml(leadModalState.contact)}" />
            <div class="dt-lm-label-row">
              <label class="dt-lm-label">${en ? 'Message / Requirements' : '留言 / 需求说明'} <span class="dt-lm-req">*</span></label>
              <span class="dt-lm-count">${leadModalState.message.length}/800</span>
            </div>
            <textarea name="message" rows="4" maxlength="800" required class="dt-lm-textarea" placeholder="${en ? 'e.g., Team of ~80 looking for Pro one-time license and private deployment…' : '例如：团队约 80 人，想了解商业专业版买断授权及内网部署方案…'}">${escHtml(leadModalState.message)}</textarea>
            ${leadModalState.error ? `<p class="dt-lm-err">${escHtml(leadModalState.error)}</p>` : ''}
            <button type="submit" class="dt-lm-primary-btn"${leadModalState.submitting ? ' disabled' : ''}>
              ${leadModalState.submitting ? (en ? 'Sending…' : '发送中…') : (en ? 'Send Message' : '提交留言')}
            </button>
            <p class="dt-lm-privacy">${en ? 'Used solely by the DooTask team to follow up on your inquiry.' : '信息仅用于 DooTask 团队与您沟通产品与部署事宜。'}</p>
          </form>
        `

    leadModalOverlay.innerHTML = `
      <div class="dt-lm-dialog" role="dialog" aria-modal="true" aria-label="${escHtml(getModalTitle(leadModalState.reason, en))}">
        <button type="button" class="dt-lm-close" data-lm-close aria-label="${en ? 'Close' : '关闭'}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
        <div class="dt-lm-header">
          <h3>${escHtml(getModalTitle(leadModalState.reason, en))}</h3>
          <p>${tabQrActive ? (en ? 'Scan via WeChat or email us directly for a 1-on-1 demo or quote.' : '微信扫码添加专属顾问，获取一对一产品演示、报价单与私有化部署协助。') : (en ? 'Leave your contact details and requirements — our advisors will get back to you promptly.' : '留下您的联系方式与需求，DooTask 顾问团队将在工作时间尽快联系您。')}</p>
        </div>
        <div class="dt-lm-tabs">
          <button type="button" class="dt-lm-tab${tabQrActive ? ' active' : ''}" data-lm-tab="qr">${en ? 'Direct Contact' : '扫码直联'}</button>
          <button type="button" class="dt-lm-tab${!tabQrActive ? ' active' : ''}" data-lm-tab="form">${en ? 'Leave a Message' : '在线留言'}</button>
        </div>
        <div class="dt-lm-body">${bodyHtml}</div>
      </div>
    `
  }

  function ensureLeadModal() {
    if (leadModalOverlay) return
    leadModalOverlay = document.createElement('div')
    leadModalOverlay.id = 'dt-lead-modal-overlay'
    document.body.appendChild(leadModalOverlay)

    leadModalOverlay.addEventListener('click', (e) => {
      if (e.target === leadModalOverlay || e.target.closest('[data-lm-close]')) {
        closeLeadModal()
        return
      }
      const tabBtn = e.target.closest('[data-lm-tab]')
      if (tabBtn) {
        leadModalState.tab = tabBtn.dataset.lmTab === 'qr' ? 'qr' : 'form'
        renderLeadModal()
        return
      }
      if (e.target.closest('[data-lm-another]')) {
        leadModalState.submitted = false
        leadModalState.error = ''
        leadModalState.message = ''
        renderLeadModal()
      }
    })

    leadModalOverlay.addEventListener('input', (e) => {
      if (e.target.name === 'name') leadModalState.name = e.target.value
      else if (e.target.name === 'contact') leadModalState.contact = e.target.value
      else if (e.target.name === 'website') leadModalState.website = e.target.value
      else if (e.target.name === 'message') {
        leadModalState.message = e.target.value
        const c = leadModalOverlay.querySelector('.dt-lm-count')
        if (c) c.textContent = `${leadModalState.message.length}/800`
      }
    })

    leadModalOverlay.addEventListener('submit', async (e) => {
      if (!e.target.closest('.dt-lm-form')) return
      e.preventDefault()
      const en = isEn()
      leadModalState.error = ''
      if (leadModalState.contact.trim().length < 3) {
        leadModalState.error = en ? 'Please enter a valid email, phone number, or WeChat ID.' : '请填写有效的微信号、手机号或邮箱。'
        renderLeadModal()
        return
      }
      if (leadModalState.message.trim().length < 2) {
        leadModalState.error = en ? 'Please briefly describe your needs or message.' : '请简要填写您的留言或需求内容。'
        renderLeadModal()
        return
      }
      leadModalState.submitting = true
      renderLeadModal()
      try {
        await postLeadRequest({
          name: leadModalState.name.trim(),
          contact: leadModalState.contact.trim(),
          message: leadModalState.message.trim(),
          reason: leadModalState.reason,
          source: 'ai',
          locale: en ? 'en' : 'zh',
          routePath: window.location.pathname,
          website: leadModalState.website,
        })
        leadModalState.submitting = false
        leadModalState.submitted = true
        leadModalState.message = ''
        markDocsLeadSubmitted()
        renderLeadModal()
      }
      catch (err) {
        leadModalState.submitting = false
        if (err?.statusCode === 429) {
          leadModalState.error = en ? 'Too many submissions. Please retry shortly.' : '提交过于频繁，请稍后再试。'
        }
        else {
          leadModalState.error = err?.message || (en ? 'Delivery failed. Please retry.' : '发送失败，请稍后重试。')
        }
        renderLeadModal()
      }
    })
  }

  function openLeadModal(opts) {
    ensureLeadModal()
    const en = isEn()
    leadModalState.reason = opts?.reason || 'contact'
    leadModalState.tab = opts?.tab || (en ? 'form' : 'qr')
    if (typeof opts?.name === 'string') leadModalState.name = opts.name
    if (typeof opts?.contact === 'string') leadModalState.contact = opts.contact
    if (typeof opts?.message === 'string') leadModalState.message = opts.message
    leadModalState.submitted = false
    leadModalState.submitting = false
    leadModalState.error = ''
    renderLeadModal()
    leadModalOverlay.classList.add('open')
  }

  /* ==================== 3. LOCALIZE MINTLIFY NAVBAR LINKS (ZH <-> EN) ==================== */
  const NAVBAR_I18N = [
    {
      matchHref: /^https:\/\/www\.dootask\.com\/?(en\/?)?$/i,
      zhLabel: '官网',
      enLabel: 'Website',
      zhHref: 'https://www.dootask.com',
      enHref: 'https://www.dootask.com/en',
    },
    {
      matchHref: /^https:\/\/appstore\.dootask\.com\/?$/i,
      zhLabel: '应用商城',
      enLabel: 'App Store',
      zhHref: 'https://appstore.dootask.com',
      enHref: 'https://appstore.dootask.com',
    },
    {
      matchHref: /^https:\/\/www\.dootask\.com\/(en\/)?download\/?$/i,
      zhLabel: '下载',
      enLabel: 'Download',
      zhHref: 'https://www.dootask.com/download',
      enHref: 'https://www.dootask.com/en/download',
    },
    {
      matchHref: /^https:\/\/demo\.dootask\.com\/?$/i,
      zhLabel: '免费体验',
      enLabel: 'Live Demo',
      zhHref: 'https://demo.dootask.com',
      enHref: 'https://demo.dootask.com',
    },
  ]

  function syncNavbarLocale() {
    const en = isEn()
    const links = document.querySelectorAll('#navbar a, header a, nav a, [role="dialog"] a')
    for (const a of links) {
      if (a.closest('#dt-ai-root, #dt-search-overlay')) continue
      const href = a.getAttribute('href') || ''
      const rule = NAVBAR_I18N.find(r => r.matchHref.test(href))
      if (!rule) continue
      const targetHref = en ? rule.enHref : rule.zhHref
      if (href !== targetHref) a.setAttribute('href', targetHref)

      const targetLabel = en ? rule.enLabel : rule.zhLabel
      const walker = document.createTreeWalker(a, NodeFilter.SHOW_TEXT)
      let node
      while ((node = walker.nextNode())) {
        const cur = (node.nodeValue || '').trim()
        if (cur === rule.zhLabel || cur === rule.enLabel || cur === '应用商店') {
          if (cur !== targetLabel) node.nodeValue = targetLabel
        }
      }
    }
  }

  /* ==================== 4. LIVE CHANGELOG (SYNCED WITH /api/changelog) ==================== */
  let changelogCache = null
  let changelogFetching = null

  function isChangelogPage() {
    return /^\/(docs\/)?(en\/)?changelog\/?$/i.test(window.location.pathname)
  }

  function renderInlineMd(text) {
    let out = escHtml(text)
    out = out.replace(/`([^`]+)`/g, '<code>$1</code>')
    out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
    return out
  }

  function parseChangelogSections(md) {
    const clean = String(md || '').replace(/\r\n/g, '\n').trim()
    if (!clean) return []
    const chunks = clean.split(/\n(?=##\s+)/).map(s => s.trim()).filter(Boolean)
    const sections = []
    for (const chunk of chunks) {
      const lines = chunk.split('\n')
      const headMatch = lines[0].match(/^##\s+(.+)$/)
      if (!headMatch) continue
      const version = headMatch[1].trim()
      const groups = []
      let currentGroup = { heading: '', items: [] }

      for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim()
        if (!line) continue
        const h3 = line.match(/^###\s+(.+)$/)
        if (h3) {
          if (currentGroup.heading || currentGroup.items.length) groups.push(currentGroup)
          currentGroup = { heading: h3[1].trim(), items: [] }
          continue
        }
        const bullet = line.match(/^[-*]\s+(.+)$/)
        if (bullet) {
          currentGroup.items.push(bullet[1].trim())
        }
        else if (currentGroup.items.length > 0) {
          currentGroup.items[currentGroup.items.length - 1] += ` ${line}`
        }
        else {
          currentGroup.items.push(line)
        }
      }
      if (currentGroup.heading || currentGroup.items.length) groups.push(currentGroup)
      if (groups.length > 0) {
        sections.push({
          version,
          groups,
          searchText: `${version}\n${chunk}`.toLowerCase(),
        })
      }
    }
    return sections
  }

  function localizeCategoryLabel(raw, en) {
    const key = raw.trim().toLowerCase()
    const map = {
      features: en ? { label: 'Features', cls: 'feat' } : { label: '新特性', cls: 'feat' },
      'bug fixes': en ? { label: 'Bug Fixes', cls: 'fix' } : { label: '问题修复', cls: 'fix' },
      performance: en ? { label: 'Performance', cls: 'perf' } : { label: '性能优化', cls: 'perf' },
      security: en ? { label: 'Security', cls: 'sec' } : { label: '安全加固', cls: 'sec' },
      refactoring: en ? { label: 'Refactoring', cls: 'other' } : { label: '架构优化', cls: 'other' },
      improvements: en ? { label: 'Improvements', cls: 'perf' } : { label: '体验优化', cls: 'perf' },
    }
    return map[key] || { label: raw.trim(), cls: 'other' }
  }

  const GITHUB_RAW_CHANGELOG = 'https://raw.githubusercontent.com/kuaifan/dootask/pro/CHANGELOG.md'

  function normalizeChangelogMd(raw) {
    let out = String(raw || '').replace(/\r\n/g, '\n').trim()
    out = out.replace(/^#\s+Changelog\s*\n+(?:All notable changes[^\n]*\n+)?/i, '').trim()
    out = out.replace(/^##\s+\[?v?(\d+\.\d+\.\d+(?:[-.\w]*)?)\]?/gm, '## v$1')
    return out
  }

  function toVersionAnchorId(ver) {
    return `dt-cl-${String(ver || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`
  }

  function syncChangelogToc(sectionsSlice) {
    const tocList = document.querySelector('#table-of-contents ul')
    if (!tocList || !sectionsSlice.length) return
    tocList.innerHTML = sectionsSlice.slice(0, 24).map((sec, idx) => {
      const id = toVersionAnchorId(sec.version)
      const activeCls = idx === 0 ? ' is-active' : ''
      return `<li class="toc-item dt-cl-toc-item"><a href="#${escHtml(id)}" class="dt-cl-toc-link${activeCls}">${escHtml(sec.version)}</a></li>`
    }).join('')
  }

  function fetchWithTimeout(url, options, timeoutMs = 4500) {
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null
    const timer = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : null
    return fetch(url, ctrl ? { ...options, signal: ctrl.signal } : options).finally(() => {
      if (timer) clearTimeout(timer)
    })
  }

  function fetchLiveChangelog() {
    if (changelogCache) return Promise.resolve(changelogCache)
    if (changelogFetching) return changelogFetching

    const tryWebsiteApi = () => fetchWithTimeout(`${API_BASE}/api/changelog`, {
      headers: { Accept: 'application/json' },
    }, 4500)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then((json) => {
        const md = normalizeChangelogMd(json?.data?.updateLog || '')
        const source = json?.data?.source || 'snapshot'
        const sections = parseChangelogSections(md)
        if (!sections.length) throw new Error('Empty changelog')
        return { sections, source }
      })

    const tryGithubRaw = () => fetchWithTimeout(GITHUB_RAW_CHANGELOG, {
      headers: { Accept: 'text/plain, text/markdown' },
    }, 6000)
      .then((res) => {
        if (!res.ok) throw new Error(`GitHub HTTP ${res.status}`)
        return res.text()
      })
      .then((text) => {
        const md = normalizeChangelogMd(text)
        const sections = parseChangelogSections(md)
        if (!sections.length) throw new Error('Empty GitHub changelog')
        return { sections, source: 'github' }
      })

    changelogFetching = tryWebsiteApi()
      .catch(() => tryGithubRaw())
      .then((res) => {
        changelogCache = res
        return res
      })
      .finally(() => {
        changelogFetching = null
      })

    return changelogFetching
  }

  function mountLiveChangelog() {
    if (!isChangelogPage()) return
    const host = document.getElementById('dt-live-changelog')
    if (!host) return

    const en = isEn()
    const langKey = en ? 'en' : 'zh'
    if (host.dataset.dtClLang === langKey && host.dataset.dtClState === 'ready' && host.querySelector('.dt-cl-wrap')) return
    if (host.dataset.dtClState === 'loading') return

    host.dataset.dtClState = 'loading'
    host.dataset.dtClLang = langKey

    const fallbackHtml = host.dataset.dtFallback || host.innerHTML
    host.dataset.dtFallback = fallbackHtml

    fetchLiveChangelog()
      .then(({ sections }) => {
        if (!isChangelogPage() || !document.body.contains(host)) return

        let visibleCount = 12

        function renderList() {
          const slice = sections.slice(0, visibleCount)
          const remaining = Math.max(0, sections.length - slice.length)

          const timelineEl = host.querySelector('.dt-cl-timeline')
          const moreEl = host.querySelector('.dt-cl-more')
          if (!timelineEl || !moreEl) return

          timelineEl.innerHTML = slice.map((sec, idx) => {
            const isLatest = idx === 0
            const groupsHtml = sec.groups.map((g) => {
              const badge = g.heading ? localizeCategoryLabel(g.heading, en) : null
              const itemsHtml = g.items.map(item => `<li>${renderInlineMd(item)}</li>`).join('')
              return `
                <div class="dt-cl-group">
                  ${badge ? `<div class="dt-cl-cat dt-cl-cat-${badge.cls}">${escHtml(badge.label)}</div>` : ''}
                  <ul class="dt-cl-list">${itemsHtml}</ul>
                </div>
              `
            }).join('')
            return `
              <section id="${escHtml(toVersionAnchorId(sec.version))}" class="dt-cl-entry${isLatest ? ' is-latest' : ''}">
                <div class="dt-cl-rail">
                  <span class="dt-cl-version">${escHtml(sec.version)}</span>
                  ${isLatest ? `<span class="dt-cl-latest-tag">${en ? 'Latest' : '最新'}</span>` : ''}
                </div>
                <div class="dt-cl-body">${groupsHtml}</div>
              </section>
            `
          }).join('')
          syncChangelogToc(slice)

          if (remaining > 0) {
            moreEl.style.display = 'flex'
            moreEl.innerHTML = `
              <button type="button" class="dt-cl-btn dt-cl-btn-primary" data-action="more">
                ${en ? `Load more (${remaining} earlier releases)` : `加载更多历史版本（还有 ${remaining} 个版本）`}
              </button>
              <button type="button" class="dt-cl-btn" data-action="all">
                ${en ? 'Show all' : '展开全部'}
              </button>
            `
          }
          else {
            moreEl.style.display = 'none'
            moreEl.innerHTML = ''
          }
        }

        host.innerHTML = `
          <div class="dt-cl-wrap">
            <div class="dt-cl-timeline"></div>
            <div class="dt-cl-more"></div>
          </div>
        `

        const moreWrap = host.querySelector('.dt-cl-more')
        moreWrap.addEventListener('click', (e) => {
          const btn = e.target.closest('[data-action]')
          if (!btn) return
          if (btn.dataset.action === 'more') {
            visibleCount += 20
            renderList()
          }
          else if (btn.dataset.action === 'all') {
            visibleCount = sections.length
            renderList()
          }
        })

        renderList()
        host.dataset.dtClState = 'ready'
      })
      .catch(() => {
        host.dataset.dtClState = 'fallback'
      })
  }

  function init() {
    ensureAiWidget()
    syncNavbarLocale()
    mountLiveChangelog()

    const mo = new MutationObserver(() => {
      syncNavbarLocale()
      if (isChangelogPage()) mountLiveChangelog()
    })
    mo.observe(document.body, { childList: true, subtree: true })

    // Refresh labels & navbar when Mintlify client-side navigation changes locale/page
    let lastPath = window.location.pathname
    setInterval(() => {
      if (window.location.pathname !== lastPath) {
        lastPath = window.location.pathname
        syncNavbarLocale()
        updateAiLabels()
        if (aiMessages.length === 0) renderAiMessages()
        if (isChangelogPage()) mountLiveChangelog()
      }
    }, 300)
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init)
  else init()
})()
