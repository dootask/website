#!/usr/bin/env node
/**
 * build-hero.mjs
 *
 * Generate 2400x1440 (1200x720 @2x) Hero showcase images for zh/en x light/dark
 * using deterministic mocked demo data (assets/demo-data.mjs) and a frozen clock
 * so all dates, counts, and timestamps stay 100% consistent across themes.
 *
 * Outputs:
 *   docs/images/hero-zh.png
 *   docs/images/hero-zh-dark.png
 *   docs/images/hero-en.png
 *   docs/images/hero-en-dark.png
 *
 * With --sync-main-repo, also copies to:
 *   <main-repo>/resources/screenshots/hero-cn.png
 *   <main-repo>/resources/screenshots/hero-cn-dark.png
 *   <main-repo>/resources/screenshots/hero-en.png
 *   <main-repo>/resources/screenshots/hero-en-dark.png
 *
 * Usage:
 *   node build-hero.mjs [--locales=zh,en] [--themes=light,dark] [--sync-main-repo]
 */

import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { buildDemoData } from '../assets/demo-data.mjs'
import { loadPlaywright, parseArgs, resolveMainRepo } from './lib.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const websiteRoot = path.resolve(__dirname, '../../../..')

const args = parseArgs(process.argv.slice(2))

if (args.help) {
  console.log(`Usage: node build-hero.mjs [options]

Options:
  --locales=<list>     Comma-separated locales: zh,en (default: zh,en)
  --themes=<list>      Comma-separated themes: light,dark (default: light,dark)
  --base-url=<url>     Local DooTask URL for mocked capture (default: $DOOTASK_HERO_BASE_URL or http://127.0.0.1:2222)
  --date=<iso>         Frozen clock ISO timestamp (default: 2026-12-03T10:15:00+08:00)
  --dark-peek=<mode>   Back-right peek in dark hero: gantt (default) or light
  --main-repo=<path>   Path to dootask repo (default: $DOOTASK_MAIN_REPO or ../dootask)
  --sync-main-repo     Also copy generated hero PNGs to <main-repo>/resources/screenshots/
  -h, --help           Show this help`)
  process.exit(0)
}

const locales = (args.locales || 'zh,en').split(',').map(s => s.trim()).filter(Boolean)
const themes = (args.themes || 'light,dark').split(',').map(s => s.trim()).filter(Boolean)
const BASE_URL = (args['base-url'] || process.env.DOOTASK_HERO_BASE_URL || 'http://127.0.0.1:2222').replace(/\/+$/, '')
const FROZEN_ISO = args.date || '2026-12-03T10:15:00+08:00'
const DARK_PEEK_MODE = args['dark-peek'] || 'gantt'
const rawDir = path.join(os.tmpdir(), 'dootask-hero-raw')
const docsImagesDir = path.join(websiteRoot, 'docs/images')
fs.mkdirSync(rawDir, { recursive: true })
fs.mkdirSync(docsImagesDir, { recursive: true })

let mainRepo = null
let chromium
try {
  if (args['sync-main-repo'] || args['main-repo'] || process.env.DOOTASK_MAIN_REPO) {
    mainRepo = resolveMainRepo(websiteRoot, args['main-repo'])
  }
  else {
    try {
      mainRepo = resolveMainRepo(websiteRoot)
    }
    catch {
      mainRepo = null
    }
  }
  ;({ chromium } = loadPlaywright(websiteRoot, mainRepo))
}
catch (err) {
  console.error(err.message)
  process.exit(1)
}

function retOk(data, msg = 'success') {
  return { ret: 1, msg, data }
}

function buildFrozenDemoData(locale) {
  const RealDate = globalThis.Date
  const FIXED = new RealDate(FROZEN_ISO).getTime()
  class FrozenDate extends RealDate {
    constructor(...dateArgs) {
      if (dateArgs.length === 0) super(FIXED)
      else super(...dateArgs)
    }

    static now() { return FIXED }
  }
  globalThis.Date = FrozenDate
  try {
    return buildDemoData(locale)
  }
  finally {
    globalThis.Date = RealDate
  }
}

function toDataUrl(filePath) {
  return `data:image/png;base64,${fs.readFileSync(filePath).toString('base64')}`
}

function sampleTopBgHex(pngPath, fallback) {
  try {
    const out = execFileSync(
      'python3',
      ['-c', `from PIL import Image; im=Image.open(${JSON.stringify(pngPath)}); print("#{:02x}{:02x}{:02x}".format(*im.getpixel((10,10))[:3]))`],
      { encoding: 'utf8' },
    ).trim()
    return /^#[0-9a-f]{6}$/i.test(out) ? out : fallback
  }
  catch {
    return fallback
  }
}

async function setupMockRoutes(context, demo, locale, isDesktop = true) {
  await context.route(url => /^\/(ws|socket\.io)/.test(url.pathname), route => route.abort())

  await context.route(url => url.pathname.startsWith('/demo-icons/'), route => {
    const id = path.basename(new URL(route.request().url()).pathname, '.svg')
    const svg = demo.appIconSvgs?.[id]
    if (svg) return route.fulfill({ status: 200, contentType: 'image/svg+xml', body: svg })
    return route.fulfill({ status: 404 })
  })

  await context.route(url => url.pathname.startsWith('/appstore/api/v1/internal/installed'), route => {
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ code: 200, data: demo.installedApps }),
    })
  })

  await context.route(url => url.pathname.startsWith('/api/'), async route => {
    const req = route.request()
    const url = new URL(req.url())
    const p = url.pathname.replace(/^\/api\//, '')
    const ok = data => route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(retOk(data)),
    })

    if (p === 'users/login' || p === 'users/info') return ok(demo.me)
    if (p === 'users/login/needcode' || p === 'users/reg/needinvite') return ok({ code: 0, invite: 0 })
    if (p === 'users/basic') {
      const ids = url.searchParams.getAll('userid[]').map(Number)
      return ok(ids.length ? demo.users.filter(u => ids.includes(u.userid)) : demo.users)
    }
    if (p === 'users/extra') {
      const uid = Number(url.searchParams.get('userid')) || 101
      return ok(demo.users.find(x => x.userid === uid) || demo.me)
    }
    if (p === 'users/appsort') return ok({ sorts: { base: [], admin: [] } })
    if (p === 'users/bot/list') return ok({ list: [] })
    if (p === 'users/department/list') return ok([{ id: 1, name: locale === 'zh' ? '产品研发中心' : 'Product & Engineering', parent_id: 0, owner_userid: 101 }])

    if (p === 'system/setting') {
      return ok({
        reg: 'close',
        server_version: '1.11.0',
        version: '1.11.0',
        system_alias: 'DooTask',
        logo: '',
        login_logo: '',
        ai_enabled: true,
        ai_assistant: true,
        department_owner_project_view: 'open',
      })
    }
    if (p === 'system/version') return ok({ version: '1.11.0', codeVerson: 248 })
    if (p === 'system/demo') return ok({ account: '', password: '' })
    if (p === 'system/license') return ok({ error: '' })
    if (p === 'system/update/check') return ok({ has_update: false })
    if (p === 'system/prefetch') return ok([])
    if (p === 'system/priority') return ok(demo.priorities)
    if (p === 'system/microapp_menu') return ok({ menus: [], hidden: [] })

    if (p === 'apps/functions') return ok({ installed: true, functions: { report: true, calendar: true, favorite: true, recent: true, checkin: true } })
    if (p === 'apps/badge/list' || p === 'apps/min_versions') return ok({})
    if (p === 'employee/dialog') {
      return ok({
        readonly: '',
        model: { type: 'deepseek', name: 'deepseek-flash', label: 'DeepSeek Flash', source: 'DeepSeek' },
        models: [{ type: 'deepseek', name: 'deepseek-flash', label: 'DeepSeek Flash', source: 'DeepSeek' }],
        mode: 'auto',
        modes: ['ro', 'auto', 'full'],
      })
    }
    if (p === 'employee/available') return ok(demo.employees)
    if (p === 'employee/task') return ok({ assigned: null, candidates: demo.employees })
    if (p === 'proactive/today') {
      if (!isDesktop) {
        return ok({
          ...demo.proactiveToday,
          headline: locale === 'zh'
            ? '🚀 DooTask v2.0 进度 82%，今日优先收口 2 项任务。'
            : '🚀 v2.0 is at 82% — 2 key items to wrap up today.',
        })
      }
      return ok(demo.proactiveToday)
    }
    if (p === 'report/unread') return ok({ total: 0, unread: 0 })

    if (p === 'project/lists') {
      return ok({ current_page: 1, last_page: 1, per_page: 50, total: demo.projects.length, total_all: demo.projects.length, deleted_ids: [], data: demo.projects })
    }
    if (p === 'project/one') {
      const pid = Number(url.searchParams.get('project_id')) || 1001
      return ok(demo.projects.find(x => x.id === pid) || demo.projects[0])
    }
    if (p === 'project/column/lists') {
      const pid = Number(url.searchParams.get('project_id')) || 1001
      return ok({ data: demo.columns.filter(c => c.project_id === pid) })
    }
    if (p === 'project/flow/list' || p === 'project/tag/lists') return ok([])
    if (p === 'project/user/lists') {
      const pid = Number(url.searchParams.get('project_id')) || 1001
      const proj = demo.projects.find(x => x.id === pid) || demo.projects[0]
      return ok({ data: proj.project_user })
    }
    if (p === 'project/task/lists') {
      const pid = Number(url.searchParams.get('project_id')) || 0
      const list = pid ? demo.tasks.filter(t => t.project_id === pid) : demo.tasks
      return ok({ current_page: 1, last_page: 1, per_page: 100, total: list.length, total_all: list.length, deleted_ids: [], data: list })
    }
    if (p === 'project/task/one') {
      const tid = Number(url.searchParams.get('task_id')) || 3007
      return ok(demo.tasks.find(x => x.id === tid) || demo.tasks[0])
    }
    if (p === 'project/task/content') return ok({ task_id: 3007, content: demo.taskDetailContent })
    if (p === 'project/task/files') return ok([])
    if (p === 'project/task/related' || p === 'project/task/handoff/list') return ok({ list: [] })
    if (p === 'project/log/lists') return ok({ data: [], current_page: 1, last_page: 1, total: 0 })

    if (p === 'dialog/lists') return ok({ current_page: 1, last_page: 1, per_page: 50, total: demo.dialogs.length, deleted_ids: [], data: demo.dialogs })
    if (p === 'dialog/one') return ok(demo.dialogs[0])
    if (p === 'dialog/user') return ok(demo.users.slice(0, 6).map((u, i) => ({ id: i + 1, dialog_id: 5001, userid: u.userid, role: u.userid === 101 ? 1 : 0, bot: u.bot })))
    if (p === 'dialog/todo') return ok({ data: [] })
    if (p === 'dialog/beyond') return ok({ unread: [], todo: [] })
    if (p === 'dialog/msg/latest') return ok({ data: demo.groupMessages })
    if (p === 'dialog/msg/list') return ok({ list: demo.groupMessages, time: Math.floor(Date.now() / 1000), dialog: demo.dialogs[0], todo: [], top: null })

    if (p === 'assistant/chat/open' || p === 'assistant/chat/messages') return ok(demo.aiChatOpen)
    if (p === 'assistant/chat/sessions') {
      return ok({
        sessions: [
          { id: 601, title: demo.aiChatOpen.session.title, last_at: demo.me.line_at, unread: 0, created_at: demo.me.line_at },
        ],
      })
    }
    if (p === 'assistant/chat/read' || p === 'assistant/chat/models' || p === 'assistant/models') {
      return ok({ models: [{ type: 'deepseek', name: 'deepseek-flash', label: 'DeepSeek Flash' }], default: { type: 'deepseek', name: 'deepseek-flash' } })
    }
    if (p === 'assistant/quota') return ok({ limit: 0, left: 0 })
    if (p === 'file/lists') return ok(demo.files)
    return ok({})
  })
}

async function createLoggedInPage(browser, { locale, theme, viewport = { width: 1440, height: 900 } }) {
  const demo = buildFrozenDemoData(locale)
  const isDesktop = viewport.width >= 1000
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: 2,
    locale: locale === 'zh' ? 'zh-CN' : 'en-US',
    timezoneId: 'Asia/Shanghai',
    colorScheme: theme,
    ...(isDesktop ? { userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36' } : {}),
  })

  await context.addInitScript(({ l, t, desktop }) => {
    localStorage.setItem('__system:languageName__', l)
    localStorage.setItem('__system:themeConf__', t)
    const style = document.createElement('style')
    style.textContent = desktop ? 'aside { padding-top: 20px !important; }' : ':root { --safe-bottom: 24px !important; }'
    document.addEventListener('DOMContentLoaded', () => document.head.appendChild(style))
  }, { l: locale, t: theme, desktop: isDesktop })

  await setupMockRoutes(context, demo, locale, isDesktop)
  const page = await context.newPage()
  await page.clock.install({ time: new Date(FROZEN_ISO) })
  await page.clock.resume()

  await page.goto(`${BASE_URL}/login`, { waitUntil: 'domcontentloaded' })
  await page.waitForSelector('input[type="password"]', { timeout: 20000 })
  await page.locator('input[type="text"], input[type="email"]').first().fill('alex@dootask.com')
  await page.locator('input[type="password"]').first().fill('showcase2026')
  await page.locator('button[type="submit"], button:has-text("登录"), button:has-text("Login")').first().click()
  await page.waitForURL('**/manage/**', { timeout: 15000 })
  if (isDesktop) await page.addStyleTag({ content: 'aside { padding-top: 26px !important; }' })
  await page.waitForTimeout(1400)
  return { context, page }
}

function buildHeroHtml({ locale, theme, mainUrl, peekUrl, aiFullUrl, mobileUrl, phoneTopBg, peekIsLight }) {
  const zh = locale === 'zh'
  const dark = theme === 'dark'
  const headline = zh ? '新一代开源项目协作与 AI 员工工作台' : 'Open-Source Project Workspace & AI Employees'
  const pills = zh
    ? ['项目看板 & 甘特图', '团队即时通讯', 'AI 员工 & 记忆', '微应用生态', '全端原生覆盖']
    : ['Kanban & Gantt', 'Team Chat', 'AI Employees', 'Microapps', 'Web · Desktop · Mobile']

  const bodyBg = dark
    ? `radial-gradient(650px 420px at 14% 12%, rgba(132, 197, 106, 0.22), transparent 68%),
       radial-gradient(620px 460px at 88% 18%, rgba(99, 102, 241, 0.20), transparent 65%),
       radial-gradient(520px 380px at 72% 88%, rgba(16, 185, 129, 0.16), transparent 65%),
       linear-gradient(155deg, #0b1116 0%, #0e1615 48%, #0d111a 100%)`
    : `radial-gradient(650px 420px at 14% 12%, rgba(132, 197, 106, 0.26), transparent 68%),
       radial-gradient(620px 460px at 88% 18%, rgba(99, 102, 241, 0.16), transparent 65%),
       radial-gradient(520px 380px at 72% 88%, rgba(16, 185, 129, 0.18), transparent 65%),
       linear-gradient(155deg, #f7faf8 0%, #eef5f0 48%, #f2f5fa 100%)`

  const statusInk = dark ? '#f1f5f9' : '#0f172a'

  return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  width: 1200px; height: 720px; position: relative; overflow: hidden;
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Noto Sans SC", "Inter", sans-serif;
  background: ${bodyBg};
}
.grid-bg {
  position: absolute; inset: 0;
  background-image: radial-gradient(${dark ? 'rgba(255,255,255,0.085)' : 'rgba(15,23,42,0.065)'} 1px, transparent 1px);
  background-size: 22px 22px;
  mask-image: linear-gradient(to bottom, rgba(0,0,0,0.65), rgba(0,0,0,0.08));
}
.header { position: relative; z-index: 10; padding: 26px 42px 0; display: flex; align-items: center; justify-content: space-between; }
.brand { display: flex; align-items: center; gap: 12px; }
.logo {
  width: 34px; height: 34px; border-radius: 9px;
  background: linear-gradient(135deg, #84c56a 0%, #52b768 100%);
  display: flex; align-items: center; justify-content: center;
  box-shadow: 0 6px 18px -4px rgba(82, 183, 104, 0.5);
}
.brand-text { display: flex; flex-direction: column; gap: 1px; }
.brand-name { font-size: 18px; font-weight: 700; color: ${dark ? '#f8fafc' : '#0f172a'}; letter-spacing: -0.3px; }
.brand-sub { font-size: 12.5px; color: ${dark ? '#94a3b8' : '#475569'}; font-weight: 500; }
.pills { display: flex; gap: 8px; }
.pill {
  font-size: 11.5px; font-weight: 500; padding: 5px 11px; border-radius: 999px; backdrop-filter: blur(8px);
  color: ${dark ? '#e2e8f0' : '#334155'};
  background: ${dark ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.82)'};
  border: 1px solid ${dark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.08)'};
  box-shadow: ${dark ? '0 2px 10px rgba(0,0,0,0.28)' : '0 2px 8px rgba(15,23,42,0.04)'};
}
.stage { position: relative; width: 1200px; height: 620px; margin-top: 18px; }
.peek-win {
  position: absolute; right: 26px; top: 8px; width: 560px; height: 350px; border-radius: 13px; overflow: hidden;
  background: ${peekIsLight ? '#ffffff' : '#14171a'};
  border: 1px solid ${peekIsLight ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.14)'};
  box-shadow: ${dark ? '0 26px 56px -14px rgba(0,0,0,0.72)' : '0 26px 56px -14px rgba(15,23,42,0.34)'};
  z-index: 1;
}
.peek-win .dots { position: absolute; left: 9px; top: 6px; display: flex; gap: 5px; z-index: 5; }
.peek-win .dot { width: 7px; height: 7px; border-radius: 50%; }
.peek-win img { width: 560px; height: 350px; object-fit: cover; object-position: top left; display: block; }
.main-win {
  position: absolute; left: 110px; top: 40px; width: 850px; height: 531px; border-radius: 14px; overflow: hidden;
  background: ${dark ? '#14171a' : '#ffffff'};
  border: 1px solid ${dark ? 'rgba(255,255,255,0.13)' : 'rgba(15,23,42,0.1)'};
  box-shadow: ${dark ? '0 34px 72px -18px rgba(0,0,0,0.78), 0 12px 26px -10px rgba(0,0,0,0.5)' : '0 34px 72px -18px rgba(15,23,42,0.22), 0 12px 26px -10px rgba(15,23,42,0.1)'};
  z-index: 2;
}
.main-win .dots { position: absolute; left: 12px; top: 10px; display: flex; gap: 6px; z-index: 5; }
.main-win .dot { width: 9px; height: 9px; border-radius: 50%; }
.main-win img { width: 850px; height: 531px; object-fit: cover; object-position: top left; display: block; }
.r { background: #ff5f56; } .y { background: #ffbd2e; } .g { background: #27c93f; }
.ai-float-card {
  position: absolute; right: 28px; bottom: 24px; width: 318px; height: 416px; border-radius: 15px; overflow: hidden;
  background: ${dark ? '#191c20' : '#ffffff'};
  border: 1px solid ${dark ? 'rgba(129,140,248,0.30)' : 'rgba(99,102,241,0.22)'};
  box-shadow: ${dark ? '0 28px 60px -12px rgba(0,0,0,0.75), 0 0 0 4px rgba(255,255,255,0.07)' : '0 28px 60px -12px rgba(15,23,42,0.28), 0 0 0 4px rgba(255,255,255,0.55)'};
  z-index: 4;
}
.ai-crop-wrap { width: 318px; height: 416px; overflow: hidden; position: relative; }
.ai-crop-wrap img { position: absolute; width: 995.5px; height: 622.2px; right: -16.6px; bottom: -16.6px; max-width: none; }
.phone {
  position: absolute; left: 26px; bottom: 20px; width: 196px; height: 406px; border-radius: 30px;
  background: ${dark ? '#0a0d12' : '#111827'}; padding: 8px;
  box-shadow: ${dark ? '0 28px 54px -12px rgba(0,0,0,0.78), 0 0 0 1px rgba(255,255,255,0.18) inset' : '0 28px 54px -12px rgba(15,23,42,0.34), 0 0 0 1px rgba(255,255,255,0.22) inset'};
  z-index: 3;
}
.phone-inner { width: 100%; height: 100%; border-radius: 23px; overflow: hidden; background: ${phoneTopBg}; position: relative; display: flex; flex-direction: column; }
.phone-statusbar {
  height: 24px; padding: 0 14px; display: flex; align-items: center; justify-content: space-between;
  font-size: 9px; font-weight: 700; color: ${statusInk}; background: ${phoneTopBg}; flex-shrink: 0; position: relative;
}
.phone-notch { position: absolute; top: 5px; left: 50%; transform: translateX(-50%); width: 52px; height: 13px; border-radius: 999px; background: ${dark ? '#050709' : '#111827'}; }
.phone-home-bar { position: absolute; bottom: 5px; left: 50%; transform: translateX(-50%); width: 64px; height: 3.5px; border-radius: 999px; background: ${dark ? 'rgba(255,255,255,0.30)' : 'rgba(15,23,42,0.28)'}; z-index: 6; }
.phone-inner img { width: 100%; flex: 1; min-height: 0; object-fit: cover; object-position: top center; display: block; }
</style>
</head>
<body>
  <div class="grid-bg"></div>
  <div class="header">
    <div class="brand">
      <div class="logo">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M5 6.5C5 5.67 5.67 5 6.5 5H12.5C16.64 5 20 8.13 20 12C20 15.87 16.64 19 12.5 19H6.5C5.67 19 5 18.33 5 17.5V6.5Z" stroke="#fff" stroke-width="2.4"/>
          <path d="M9.2 12.2L11.2 14.2L15.3 9.8" stroke="#fef08a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      <div class="brand-text">
        <div class="brand-name">DooTask</div>
        <div class="brand-sub">${headline}</div>
      </div>
    </div>
    <div class="pills">${pills.map(p => `<span class="pill">${p}</span>`).join('')}</div>
  </div>
  <div class="stage">
    <div class="peek-win"><div class="dots"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span></div><img src="${peekUrl}" /></div>
    <div class="main-win"><div class="dots"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span></div><img src="${mainUrl}" /></div>
    <div class="phone">
      <div class="phone-inner">
        <div class="phone-statusbar">
          <span>9:41</span>
          <div class="phone-notch"></div>
          <svg width="26" height="9" viewBox="0 0 26 9" fill="${statusInk}">
            <rect x="0" y="5" width="2" height="4" rx="0.6"/>
            <rect x="3" y="3.5" width="2" height="5.5" rx="0.6"/>
            <rect x="6" y="2" width="2" height="7" rx="0.6"/>
            <rect x="9" y="0.5" width="2" height="8.5" rx="0.6"/>
            <rect x="14" y="1" width="10" height="7" rx="2" fill="none" stroke="${statusInk}" stroke-width="1.1"/>
            <rect x="15.4" y="2.4" width="7.2" height="4.2" rx="0.8"/>
            <rect x="24.6" y="3" width="1.2" height="3" rx="0.5"/>
          </svg>
        </div>
        <img src="${mobileUrl}" />
        <div class="phone-home-bar"></div>
      </div>
    </div>
    <div class="ai-float-card"><div class="ai-crop-wrap"><img src="${aiFullUrl}" /></div></div>
  </div>
</body>
</html>`
}

async function captureRawForLocaleTheme(browser, locale, theme, needGantt) {
  const sfx = theme === 'dark' ? '-dark' : ''
  {
    const { context, page } = await createLoggedInPage(browser, { locale, theme })
    await page.goto(`${BASE_URL}/manage/project/1001`, { waitUntil: 'networkidle' })
    await page.addStyleTag({ content: 'aside { padding-top: 26px !important; }' })
    await page.waitForTimeout(1400)
    await page.screenshot({ path: path.join(rawDir, `raw-${locale}-kanban${sfx}.png`) })

    await page.keyboard.press('Control+i')
    await page.waitForTimeout(1500)
    await page.evaluate(() => {
      for (const el of document.querySelectorAll('div')) {
        const r = el.getBoundingClientRect()
        if (r.left > 850 && el.scrollHeight > el.clientHeight + 5) el.scrollTop = 0
      }
    })
    await page.waitForTimeout(300)
    await page.screenshot({ path: path.join(rawDir, `raw-${locale}-ai${sfx}.png`) })
    await page.keyboard.press('Escape')
    await page.waitForTimeout(300)

    if (needGantt) {
      await page.evaluate(() => {
        const switchGroup = [...document.querySelectorAll('div')].find(d => d.querySelectorAll(':scope > button').length === 3 && d.className.includes('rounded-md'))
        if (switchGroup) switchGroup.querySelectorAll(':scope > button')[2].click()
      })
      await page.waitForTimeout(1400)
      await page.screenshot({ path: path.join(rawDir, `raw-${locale}-gantt${sfx}.png`) })
    }
    await context.close()
  }
  {
    const { context, page } = await createLoggedInPage(browser, { locale, theme, viewport: { width: 390, height: 793 } })
    await page.goto(`${BASE_URL}/manage/dashboard`, { waitUntil: 'networkidle' })
    await page.waitForTimeout(1400)
    await page.screenshot({ path: path.join(rawDir, `raw-${locale}-mobile${sfx}.png`) })
    await context.close()
  }
}

async function run() {
  const browser = await chromium.launch()
  try {
    const needLightKanban = themes.includes('light') || (themes.includes('dark') && DARK_PEEK_MODE === 'light')
    const needDarkKanban = themes.includes('dark') || themes.includes('light')

    for (const locale of locales) {
      if (needLightKanban) {
        console.log(`--- Capturing [${locale} / light] raw hero layers ---`)
        await captureRawForLocaleTheme(browser, locale, 'light', false)
      }
      if (needDarkKanban) {
        console.log(`--- Capturing [${locale} / dark] raw hero layers ---`)
        await captureRawForLocaleTheme(browser, locale, 'dark', DARK_PEEK_MODE === 'gantt')
      }
    }

    const ctx = await browser.newContext({ viewport: { width: 1200, height: 720 }, deviceScaleFactor: 2 })
    const page = await ctx.newPage()

    for (const locale of locales) {
      for (const theme of themes) {
        const isDark = theme === 'dark'
        const sfx = isDark ? '-dark' : ''
        const mainPath = path.join(rawDir, `raw-${locale}-kanban${sfx}.png`)
        const aiPath = path.join(rawDir, `raw-${locale}-ai${sfx}.png`)
        const mobilePath = path.join(rawDir, `raw-${locale}-mobile${sfx}.png`)
        const peekPath = isDark
          ? path.join(rawDir, DARK_PEEK_MODE === 'light' ? `raw-${locale}-kanban.png` : `raw-${locale}-gantt-dark.png`)
          : path.join(rawDir, `raw-${locale}-kanban-dark.png`)

        const phoneTopBg = sampleTopBgHex(mobilePath, isDark ? '#0d0d0d' : '#ffffff')
        const html = buildHeroHtml({
          locale,
          theme,
          mainUrl: toDataUrl(mainPath),
          peekUrl: toDataUrl(peekPath),
          aiFullUrl: toDataUrl(aiPath),
          mobileUrl: toDataUrl(mobilePath),
          phoneTopBg,
          peekIsLight: isDark && DARK_PEEK_MODE === 'light',
        })
        const outName = `hero-${locale}${sfx}.png`
        const outPath = path.join(docsImagesDir, outName)
        await page.setContent(html, { waitUntil: 'load' })
        await page.screenshot({ path: outPath })
        console.log(`Composed -> docs/images/${outName}`)

        if (args['sync-main-repo']) {
          const mainName = `hero-${locale === 'zh' ? 'cn' : 'en'}${sfx}.png`
          const mainDst = path.join(mainRepo, 'resources/screenshots', mainName)
          fs.copyFileSync(outPath, mainDst)
          console.log(`Synced   -> ${mainDst}`)
        }
      }
    }

    await ctx.close()
  }
  finally {
    await browser.close()
  }
  console.log('\nHERO BUILD COMPLETE!')
}

run().catch(err => {
  console.error(err)
  process.exit(1)
})
