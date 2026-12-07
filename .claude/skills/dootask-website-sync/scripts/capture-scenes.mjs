#!/usr/bin/env node
/**
 * capture-scenes.mjs
 *
 * Parameterized incremental 4-variant (zh/en x light/dark) DooTask screenshot
 * capturer. Captures raw Playwright screenshots over HTTPS (ensuring real
 * micro-app SVG icons and 512px AI avatars load natively) and invokes
 * composite-scenes.py to output 2232x1392 native macOS-framed PNGs into
 * public/screenshots/ and docs/images/.
 *
 * Usage:
 *   node capture-scenes.mjs --list
 *   node capture-scenes.mjs --scenes=kanban,ai-assistant --origin=https://<your-dootask-host>
 *   DOOTASK_CAPTURE_ORIGIN=https://<your-dootask-host> node capture-scenes.mjs --scenes=website
 */

import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { loadPlaywright, parseArgs, parseEnvFile, resolveCaptureOrigin, resolveMainRepo } from './lib.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const skillRoot = path.resolve(__dirname, '..')
const websiteRoot = path.resolve(__dirname, '../../../..')

const SCENE_CATALOG = [
  // Website + Docs shared scenes (16)
  { id: 'dashboard', group: 'website', desc: '仪表盘 / Dashboard' },
  { id: 'kanban', group: 'website', desc: '项目看板 / Kanban Board' },
  { id: 'gantt', group: 'website', desc: '甘特图 / Gantt Timeline' },
  { id: 'calendar', group: 'website', desc: '团队日历 / Calendar' },
  { id: 'im', group: 'website', desc: '即时通讯 / Team Chat' },
  { id: 'files', group: 'website', desc: '云盘文件 / Cloud Files' },
  { id: 'ai-assistant', group: 'website', desc: 'AI 助手浮窗 / AI Assistant' },
  { id: 'hero-ai', group: 'website', desc: 'AI 员工列表 / AI Center Staff' },
  { id: 'story-models', group: 'website', desc: 'AI 模型配置 / AI Center Models' },
  { id: 'story-crm', group: 'website', desc: 'CRM 看板 / CRM Home' },
  { id: 'app-okr', group: 'website', desc: 'OKR 管理 / OKR List' },
  { id: 'app-approve', group: 'website', desc: '审批中心 / Approval Center' },
  { id: 'app-asset', group: 'website', desc: '固定资产 / Asset Hub' },
  { id: 'app-kpi', group: 'website', desc: '绩效考核 / KPI Reviews' },
  { id: 'app-search', group: 'website', desc: '全局语义搜索 / Global Search Modal' },
  { id: 'flow-doc', group: 'website', desc: '在线富文本文档 + AI / Rich Doc + AI' },
  // Docs-only scenes (9)
  { id: 'apps', group: 'docs', desc: '应用中心 / Application Center' },
  { id: 'task-detail', group: 'docs', desc: '任务详情抽屉 / Task Detail Drawer' },
  { id: 'app-crm-detail', group: 'docs', desc: 'CRM 客户详情 / CRM Detail' },
  { id: 'app-payslip', group: 'docs', desc: '工资条 / Payslips' },
  { id: 'ai-ppt', group: 'docs', desc: 'OnlyOffice PPT + AI (isolated browser)' },
  { id: 'ai-excel', group: 'docs', desc: 'OnlyOffice Excel + AI (isolated browser)' },
  { id: 'app-word-ai', group: 'docs', desc: 'OnlyOffice Word + AI (isolated browser)' },
  { id: 'app-drawio', group: 'docs', desc: 'Draw.io 流程图 / Draw.io Diagram' },
  { id: 'app-mindmap', group: 'docs', desc: '思维导图 / Mindmap' },
]

const ISOLATED_EDITOR_SCENES = new Set(['ai-ppt', 'ai-excel', 'app-word-ai', 'app-drawio', 'app-mindmap'])

const args = parseArgs(process.argv.slice(2))

if (args.help) {
  console.log(`Usage: node capture-scenes.mjs [options]

Options:
  --list                     List all 25 supported scene IDs and exit
  --scenes=<ids|group>       Comma-separated scene IDs, or "website", "docs", "all"
  --locales=<list>           Comma-separated locales: zh,en (default: zh,en)
  --themes=<list>            Comma-separated themes: light,dark (default: light,dark)
  --origin=<url>             HTTPS DooTask origin (default: $DOOTASK_CAPTURE_ORIGIN or .env E2E_BASE_URL)
  --main-repo=<path>         Path to dootask repo (default: $DOOTASK_MAIN_REPO or ../dootask)
  --env-file=<path>          Credentials .env file (default: <main-repo>/tests/e2e/.env)
  --project-id=<id>          Project ID for kanban/gantt/task-detail (default: 8)
  --raw-dir=<dir>            Temp directory for raw PNGs (default: /tmp/dootask-sync-raw)
  --no-composite             Skip running composite-scenes.py after capture
  -h, --help                 Show this help`)
  process.exit(0)
}

if (args.list) {
  console.log('Supported screenshot scenes (25 total):\n')
  for (const s of SCENE_CATALOG) {
    console.log(`  ${s.id.padEnd(18)} [${s.group.padEnd(7)}]  ${s.desc}`)
  }
  process.exit(0)
}

if (!args.scenes) {
  console.error('Error: --scenes is required (use --list to inspect available scene IDs).')
  process.exit(1)
}

const allIds = new Set(SCENE_CATALOG.map(s => s.id))
let targetScenes = []
if (args.scenes === 'all') targetScenes = SCENE_CATALOG.map(s => s.id)
else if (args.scenes === 'website') targetScenes = SCENE_CATALOG.filter(s => s.group === 'website').map(s => s.id)
else if (args.scenes === 'docs') targetScenes = SCENE_CATALOG.filter(s => s.group === 'docs').map(s => s.id)
else {
  targetScenes = args.scenes.split(',').map(s => s.trim()).filter(Boolean)
  const unknown = targetScenes.filter(s => !allIds.has(s))
  if (unknown.length) {
    console.error(`Unknown scene IDs: ${unknown.join(', ')}\nRun with --list to see valid IDs.`)
    process.exit(1)
  }
}

const locales = (args.locales || 'zh,en').split(',').map(s => s.trim()).filter(Boolean)
const themes = (args.themes || 'light,dark').split(',').map(s => s.trim()).filter(Boolean)
const projectId = String(args['project-id'] || '8')
const rawDir = path.resolve(args['raw-dir'] || path.join(os.tmpdir(), 'dootask-sync-raw'))
fs.mkdirSync(rawDir, { recursive: true })

let mainRepo
let env
let BASE
let chromium
try {
  mainRepo = resolveMainRepo(websiteRoot, args['main-repo'])
  const envFile = path.resolve(args['env-file'] || path.join(mainRepo, 'tests/e2e/.env'))
  if (!fs.existsSync(envFile)) {
    throw new Error(`E2E credentials file not found: ${envFile}\nPass --env-file=<path> or create tests/e2e/.env in the main repo.`)
  }
  env = parseEnvFile(envFile)
  if (!env.E2E_EMAIL || !env.E2E_PASSWORD) {
    throw new Error(`E2E_EMAIL and E2E_PASSWORD must be defined in ${envFile}`)
  }
  BASE = resolveCaptureOrigin(args.origin, env)
  ;({ chromium } = loadPlaywright(websiteRoot, mainRepo))
}
catch (err) {
  console.error(err.message)
  process.exit(1)
}

const AVATAR_LIGHT_URI = 'data:image/png;base64,' + fs.readFileSync(path.join(skillRoot, 'assets/linzhou-avatar-light.png')).toString('base64')
const AVATAR_DARK_URI = 'data:image/png;base64,' + fs.readFileSync(path.join(skillRoot, 'assets/linzhou-avatar-dark.png')).toString('base64')

const ZH_PROJECTS = [
  { icon: '🚀', name: 'DooTask v2.0 ...', count: '3', pinned: true },
  { icon: '✨', name: 'AI 员工与记忆引擎', count: '1', pinned: false },
  { icon: '🎨', name: '品牌设计与官网改版', count: '1', pinned: false },
  { icon: '🧩', name: '企业微应用生态', count: '', pinned: false },
  { icon: '📈', name: 'Q4 客户成功与增长', count: '1', pinned: false },
]

const EN_PROJECTS = [
  { icon: '🚀', name: 'DooTask v2.0 ...', count: '3', pinned: true },
  { icon: '✨', name: 'AI Agents & Memory', count: '1', pinned: false },
  { icon: '🎨', name: 'Brand & Website', count: '1', pinned: false },
  { icon: '🧩', name: 'Enterprise Micro-Apps', count: '', pinned: false },
  { icon: '📈', name: 'Q4 Customer Growth', count: '1', pinned: false },
]

const PHRASE_MAP = [
  ['林舟', 'Alex Lin'], ['周明远', 'David Zhou'], ['王经理', 'Manager Wang'], ['李总', 'VP Li'],
  ['上海明远贸易', 'Mingyuan Trading Co.'], ['杭州海潮科技', 'Haichao Tech Ltd.'],
  ['海潮科技 100 席年度采购', 'Haichao Tech · 100-Seat Annual Deal'],
  ['产品研发部', 'Product Engineering'], ['研发中心', 'Engineering'],
  ['仪表盘', 'Dashboard'], ['仪表板', 'Dashboard'], ['工作台', 'Dashboard'], ['应用中心', 'App Center'],
  ['审批中心', 'Approval Center'], ['固定资产', 'Asset Hub'], ['绩效考核', 'KPI Reviews'],
  ['工资条', 'Payslips'], ['我的工资条', 'My Payslips'], ['发放管理', 'Manage Payroll'],
  ['考核规则', 'Review Rules'], ['核心功能', 'Core'], ['管理功能', 'Management'], ['其他功能', 'Other'],
  ['发起审批', 'New Request'], ['审批记录', 'Records'], ['审批模板', 'Templates'],
  ['审批管理', 'Manage Approvals'], ['流程设计', 'Workflows'], ['数据统计', 'Analytics'],
  ['客户详情', 'Customer Detail'], ['客户列表', 'Customers'], ['跟进记录', 'Follow-ups'],
  ['任务详情', 'Task Details'], ['子任务', 'Subtasks'], ['负责人', 'Assignee'],
  ['进行中', 'In Progress'], ['待处理', 'Pending'], ['已完成', 'Completed'], ['未完成', 'Open'],
  ['重要且紧急', 'Urgent'], ['重要不紧急', 'High'], ['今天', 'Today'], ['全部', 'All'],
  ['模板', 'Templates'], ['规则', 'Rules'], ['数据', 'Analytics'], ['明细', 'Details'],
  ['¥', '$'], ['￥', '$'],
].sort((a, b) => b[0].length - a[0].length)

const FALLBACK_EN_LABELS = [
  'General', 'Operations', 'Standard', 'Review', 'Policy', 'Summary', 'Overview', 'Schedule',
]

const FALLBACK_EN_TASKS = [
  'Finalize Vue 3 + Tailwind v4 performance audit',
  'Upgrade official Micro-App SDK to v3.2',
  'Launch AI Employee long-term memory & proactive briefings',
  'Refine AI Assistant timeline & tool confirmation flow',
  'Publish Docker one-click deployment guide',
  'Complete LDAP & WebDAV enterprise security regression',
]

async function cleanPage(page, { locale, theme, hasSidebar = true }) {
  const avatarUri = theme === 'dark' ? AVATAR_DARK_URI : AVATAR_LIGHT_URI
  const projList = locale === 'en' ? EN_PROJECTS : ZH_PROJECTS
  const displayName = locale === 'en' ? 'Alex Lin' : '林舟'

  await page.evaluate(({ projList, phrases, fallbackLabels, fallbackTasks, themeMode, hasAside, avatarSrc, userName, isEn }) => {
    // Hide floating AI FAB button so it never overlaps content
    for (const el of document.querySelectorAll('button, div')) {
      const cs = getComputedStyle(el)
      if (cs.position !== 'fixed') continue
      const r = el.getBoundingClientRect()
      if (r.width >= 36 && r.width <= 72 && r.height >= 36 && r.height <= 72 && r.right >= window.innerWidth - 90 && r.top > 120) {
        el.style.setProperty('display', 'none', 'important')
      }
    }
    const aside = document.querySelector('aside')
    if (hasAside && aside) {
      const avatarImg = aside.querySelector('img')
      if (avatarImg) {
        avatarImg.src = avatarSrc
        avatarImg.style.borderRadius = '999px'
        avatarImg.style.objectFit = 'cover'
      }
      for (const el of aside.querySelectorAll('span, div, p')) {
        if (el.children.length === 0 && el.textContent && ['DooTask', '林舟', 'Alex Lin'].includes(el.textContent.trim())) {
          el.textContent = userName
          break
        }
      }
      for (const el of aside.querySelectorAll('span, div')) {
        if (el.children.length !== 0 || !el.textContent) continue
        const t = el.textContent.trim()
        if (/^\d{2,4}$/.test(t) && Number(t) > 20) {
          el.textContent = '2'
          el.style.backgroundColor = '#3B82F6'
          el.style.color = '#FFFFFF'
        }
        else if (isEn && /^@1\s*[·・]\s*To-?Do\s*\d+$/i.test(t)) {
          el.textContent = '@1·To-Do'
        }
      }
      for (const inp of aside.querySelectorAll('input')) {
        let box = inp.closest('div')
        while (box && box.parentElement && box.parentElement !== aside && !box.parentElement.querySelector('button') && box.parentElement.getBoundingClientRect().height < 72) {
          box = box.parentElement
        }
        if (box) box.style.setProperty('display', 'none', 'important')
      }
      for (const box of aside.querySelectorAll('ul, div')) {
        if (box.dataset.syncProj === '1') continue
        const txt = box.innerText || ''
        if ((txt.includes('个人项目') || txt.includes('TTPOS') || txt.includes('CossLan')) && box.children.length >= 6) {
          const textColor = themeMode === 'dark' ? '#E4E4E7' : '#27272A'
          const mutedColor = themeMode === 'dark' ? '#71717A' : '#A1A1AA'
          box.innerHTML = projList.map(p => `<div style="display:flex;align-items:center;justify-content:space-between;padding:7px 10px;border-radius:8px;font-size:13px;color:${textColor};"><div style="display:flex;align-items:center;gap:7px;min-width:0;"><span style="font-size:10px;color:${mutedColor};">▸</span><span style="font-size:13px;">${p.icon}</span><span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${p.name}</span></div><div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">${p.pinned ? '<span style="color:#52AD36;font-size:11px;">★</span>' : ''}${p.count ? `<span style="font-size:11.5px;color:${mutedColor};">${p.count}</span>` : ''}</div></div>`).join('')
          box.dataset.syncProj = '1'
          break
        }
      }
      const pageItems = [...aside.querySelectorAll('li.group\\/page')]
      if (pageItems.length > 1) {
        for (const li of pageItems) if (!li.className.includes('bg-surface')) li.style.display = 'none'
      }
    }

    if (isEn) {
      let fb = 0
      let lb = 0
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
      const nodes = []
      let n
      while ((n = w.nextNode())) if (n.nodeValue && n.nodeValue.trim()) nodes.push(n)
      for (const node of nodes) {
        let val = node.nodeValue
        if (val.includes('¥') || val.includes('￥')) val = val.replace(/[¥￥]/g, '$')
        if (/[\u4e00-\u9fff]/.test(val)) {
          for (const [z, e] of phrases) if (val.includes(z)) val = val.split(z).join(e)
          if (/[\u4e00-\u9fff]/.test(val)) val = val.trim().length <= 4 ? fallbackLabels[lb++ % fallbackLabels.length] : fallbackTasks[fb++ % fallbackTasks.length]
        }
        node.nodeValue = val
      }
    }
  }, {
    projList,
    phrases: PHRASE_MAP,
    fallbackLabels: FALLBACK_EN_LABELS,
    fallbackTasks: FALLBACK_EN_TASKS,
    themeMode: theme,
    hasAside: hasSidebar,
    avatarSrc: avatarUri,
    userName: displayName,
    isEn: locale === 'en',
  })

  if (locale === 'en') {
    for (const frame of page.frames()) {
      if (frame === page.mainFrame()) continue
      await frame.evaluate(({ phrases, fallbackLabels, fallbackTasks }) => {
        let fb = 0
        let lb = 0
        const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
        const nodes = []
        let n
        while ((n = w.nextNode())) if (n.nodeValue && n.nodeValue.trim()) nodes.push(n)
        for (const node of nodes) {
          let val = node.nodeValue
          if (val.includes('¥') || val.includes('￥')) val = val.replace(/[¥￥]/g, '$')
          if (/[\u4e00-\u9fff]/.test(val)) {
            for (const [z, e] of phrases) if (val.includes(z)) val = val.split(z).join(e)
            if (/[\u4e00-\u9fff]/.test(val)) val = val.trim().length <= 4 ? fallbackLabels[lb++ % fallbackLabels.length] : fallbackTasks[fb++ % fallbackTasks.length]
          }
          node.nodeValue = val
        }
      }, { phrases: PHRASE_MAP, fallbackLabels: FALLBACK_EN_LABELS, fallbackTasks: FALLBACK_EN_TASKS }).catch(() => {})
    }
  }
}

async function loginContext(browser, locale, theme, dpr = 1.5) {
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: dpr,
    locale: locale === 'en' ? 'en-US' : 'zh-CN',
    colorScheme: theme,
  })
  const page = await ctx.newPage()
  await page.addInitScript(({ l, t }) => {
    localStorage.setItem('__system:languageName__', l)
    localStorage.setItem('__system:themeConf__', t)
  }, { l: locale, t: theme })
  await page.goto(`${BASE}/login`, { waitUntil: 'domcontentloaded', timeout: 25000 })
  await page.waitForSelector('input[type="password"]', { timeout: 15000 })
  await page.fill('input[type="text"], input[type="email"]', env.E2E_EMAIL)
  await page.fill('input[type="password"]', env.E2E_PASSWORD)
  await page.click('button:has-text("登录"), button:has-text("Login")')
  await page.waitForSelector('aside', { timeout: 20000 })
  await page.waitForTimeout(1500)
  // Hydrate micro-app menu icons once on login
  const applyBtn = page.locator('aside').getByText(locale === 'en' ? 'Apply' : '应用', { exact: true }).first()
  if (await applyBtn.count().catch(() => 0)) {
    await applyBtn.click().catch(() => {})
    await page.waitForTimeout(1200)
  }
  return { ctx, page }
}

async function navigateTo(page, routePath, waitMs = 1500, requireIframe = false) {
  await page.goto(`${BASE}${routePath}`, { waitUntil: 'domcontentloaded', timeout: 25000 })
  await page.waitForSelector('aside', { timeout: 15000 })
  if (requireIframe) {
    await page.waitForSelector('iframe', { timeout: 15000 })
  }
  await page.waitForTimeout(waitMs)
}

async function captureMainScene(page, sid, locale, theme, outPath) {
  const isEn = locale === 'en'
  let hasSidebar = true

  switch (sid) {
    case 'dashboard':
      await navigateTo(page, '/manage/dashboard', 1400)
      break
    case 'kanban':
      await navigateTo(page, `/manage/project/${projectId}`, 1800)
      break
    case 'gantt':
      await navigateTo(page, `/manage/project/${projectId}`, 1600)
      await page.evaluate(() => {
        const allBtn = [...document.querySelectorAll('button, div, span')].find(e => e.textContent && /^(All|全部)\s*\(\d+\)$/.test(e.textContent.trim()))
        const parent = allBtn?.parentElement
        if (parent) {
          const iconBtns = [...parent.querySelectorAll('button')].filter(b => b.querySelector('svg'))
          if (iconBtns.length >= 3) iconBtns[iconBtns.length - 1].click()
        }
      })
      await page.waitForTimeout(1600)
      break
    case 'calendar':
      await navigateTo(page, '/manage/calendar', 1500)
      break
    case 'im':
      await navigateTo(page, '/manage/messenger', 1500)
      break
    case 'files':
      await navigateTo(page, '/manage/file', 1500)
      break
    case 'ai-assistant':
      await navigateTo(page, '/manage/dashboard', 1000)
      await page.keyboard.press('Control+i')
      await page.waitForTimeout(1400)
      break
    case 'hero-ai': {
      await navigateTo(page, '/manage/apps/ai/home', 2600, true)
      const f = page.frameLocator('iframe[src*="/ai"]')
      await f.getByText(isEn ? 'Staff' : '员工', { exact: true }).first().click({ timeout: 5000 }).catch(() => {})
      await page.waitForTimeout(1600)
      break
    }
    case 'story-models': {
      await navigateTo(page, '/manage/apps/ai/home', 2600, true)
      const f = page.frameLocator('iframe[src*="/ai"]')
      await f.getByText(isEn ? 'Models' : '模型', { exact: true }).first().click({ timeout: 5000 }).catch(() => {})
      await page.waitForTimeout(1600)
      break
    }
    case 'story-crm':
      await navigateTo(page, '/manage/apps/community_kuaifan_crm/home', 2400, true)
      break
    case 'app-okr':
      await navigateTo(page, '/manage/apps/okr/list', 2400, true)
      break
    case 'app-approve':
      await navigateTo(page, '/manage/apps/approve/home', 2400, true)
      break
    case 'app-asset':
      await navigateTo(page, '/manage/apps/community_kuaifan_asset-hub/home', 2400, true)
      break
    case 'app-kpi':
      await navigateTo(page, '/manage/apps/community_kuaifan_kpi/home', 2400, true)
      break
    case 'app-search': {
      hasSidebar = false
      await navigateTo(page, '/manage/dashboard', 1000)
      const trigger = page.getByText(isEn ? 'Search (Ctrl+F)' : '搜索 (Ctrl+F)').first()
      if (await trigger.count().catch(() => 0)) {
        await trigger.click().catch(() => {})
        await page.waitForTimeout(700)
        await page.keyboard.type(isEn ? 'AI' : '项目', { delay: 50 })
        await page.waitForTimeout(1300)
      }
      break
    }
    case 'apps':
      await page.locator('aside').getByText(isEn ? 'Apply' : '应用', { exact: true }).first().click().catch(() => {})
      await page.waitForTimeout(2000)
      break
    case 'task-detail': {
      await navigateTo(page, `/manage/project/${projectId}`, 2000)
      const card = page.locator('[class*="task"], [data-task-id]').filter({ hasText: /\S{3,}/ }).first()
      if (await card.count().catch(() => 0)) await card.click().catch(() => {})
      else await page.mouse.click(460, 260)
      await page.waitForTimeout(1800)
      break
    }
    case 'app-crm-detail': {
      await navigateTo(page, '/manage/apps/community_kuaifan_crm/home', 2400, true)
      const f = page.frameLocator('iframe[src*="crm"]')
      await f.getByText(/海潮|明远|Mingyuan|Haichao/i).first().click({ timeout: 5000 }).catch(() => {})
      await page.waitForTimeout(1800)
      break
    }
    case 'app-payslip':
      await navigateTo(page, '/manage/apps/community_kuaifan_payslip/home', 2400, true)
      break
    case 'flow-doc': {
      hasSidebar = false
      await navigateTo(page, '/manage/file', 1500)
      const docItem = page.locator('text=/\\.text$/i').first()
      if (await docItem.count().catch(() => 0)) {
        await docItem.dblclick().catch(() => {})
        await page.waitForTimeout(2400)
      }
      await page.keyboard.press('Control+i')
      await page.waitForTimeout(1400)
      break
    }
  }

  await cleanPage(page, { locale, theme, hasSidebar })
  await page.waitForTimeout(250)
  await page.screenshot({ path: outPath })
  console.log(`  RAW -> ${path.basename(outPath)}`)

  if (sid === 'ai-assistant' || sid === 'app-search' || sid === 'task-detail' || sid === 'flow-doc') {
    await page.keyboard.press('Escape').catch(() => {})
    await page.waitForTimeout(300)
  }
}

async function captureIsolatedEditor(sid, locale, theme, outPath) {
  const isOnlyOffice = ['ai-ppt', 'ai-excel', 'app-word-ai'].includes(sid)
  const extRegex = {
    'ai-ppt': /\.pptx?$/i,
    'ai-excel': /\.xlsx?$/i,
    'app-word-ai': /\.docx?$/i,
    'app-drawio': /\.drawio$/i,
    'app-mindmap': /\.mind$/i,
  }[sid]

  const browser = await chromium.launch({ args: ['--disable-dev-shm-usage', '--no-sandbox', '--disable-gpu'] })
  try {
    const { ctx, page } = await loginContext(browser, locale, theme, isOnlyOffice ? 1 : 1.5)
    await navigateTo(page, '/manage/file', 1800)

    const target = page.locator(`text=${extRegex}`).first()
    if (await target.count().catch(() => 0)) {
      const [popup] = await Promise.all([
        ctx.waitForEvent('page', { timeout: 6000 }).catch(() => null),
        target.dblclick().catch(() => {}),
      ])
      const editorPage = popup || page
      await editorPage.waitForTimeout(isOnlyOffice ? 11000 : 4000)
      await cleanPage(editorPage, { locale, theme, hasSidebar: false })
      await editorPage.screenshot({ path: outPath })
      console.log(`  RAW (isolated) -> ${path.basename(outPath)}`)
    }
    else {
      console.warn(`  WARN: No matching file (${extRegex}) found in Files for scene "${sid}" — skipped.`)
    }
    await ctx.close()
  }
  finally {
    await browser.close()
  }
}

async function run() {
  const normalScenes = targetScenes.filter(s => !ISOLATED_EDITOR_SCENES.has(s))
  const isolatedScenes = targetScenes.filter(s => ISOLATED_EDITOR_SCENES.has(s))

  console.log(`Origin:  ${BASE}`)
  console.log(`Scenes:  ${targetScenes.join(', ')}`)
  console.log(`Locales: ${locales.join(', ')} | Themes: ${themes.join(', ')}`)
  console.log(`Raw dir: ${rawDir}\n`)

  if (normalScenes.length) {
    const browser = await chromium.launch({ args: ['--disable-dev-shm-usage', '--no-sandbox', '--disable-gpu'] })
    try {
      for (const locale of locales) {
        for (const theme of themes) {
          const sfx = theme === 'dark' ? '-dark.png' : '.png'
          console.log(`--- Capturing [${locale} / ${theme}] (${normalScenes.length} scenes) ---`)
          const { ctx, page } = await loginContext(browser, locale, theme, 1.5)
          for (const sid of normalScenes) {
            await captureMainScene(page, sid, locale, theme, path.join(rawDir, `${locale}-${sid}${sfx}`))
          }
          await ctx.close()
        }
      }
    }
    finally {
      await browser.close()
    }
  }

  for (const sid of isolatedScenes) {
    for (const locale of locales) {
      for (const theme of themes) {
        const sfx = theme === 'dark' ? '-dark.png' : '.png'
        console.log(`--- Capturing isolated editor [${locale} / ${theme}] ${sid} ---`)
        await captureIsolatedEditor(sid, locale, theme, path.join(rawDir, `${locale}-${sid}${sfx}`))
      }
    }
  }

  if (!args['no-composite']) {
    console.log('\n--- Compositing into 2232x1392 native macOS screenshots ---')
    execFileSync(
      'python3',
      [
        path.join(__dirname, 'composite-scenes.py'),
        `--raw-dir=${rawDir}`,
        `--scenes=${targetScenes.join(',')}`,
        `--locales=${locales.join(',')}`,
        `--themes=${themes.join(',')}`,
      ],
      { stdio: 'inherit' },
    )
  }

  console.log('\nDONE!')
}

run().catch(err => {
  console.error(err)
  process.exit(1)
})
