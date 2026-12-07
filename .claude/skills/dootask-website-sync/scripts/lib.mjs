import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'

export function parseArgs(argv) {
  const args = {}
  for (const token of argv) {
    if (token === '--help' || token === '-h') args.help = true
    else if (token.startsWith('--')) {
      const idx = token.indexOf('=')
      if (idx > 0) args[token.slice(2, idx)] = token.slice(idx + 1)
      else args[token.slice(2)] = true
    }
  }
  return args
}

export function resolveMainRepo(websiteRoot, cliMainRepo) {
  let candidate
  if (cliMainRepo) {
    candidate = path.resolve(process.cwd(), cliMainRepo)
  }
  else if (process.env.DOOTASK_MAIN_REPO) {
    candidate = path.resolve(process.env.DOOTASK_MAIN_REPO)
  }
  else if (process.env.DOOTASK_AI_KB_DIR) {
    candidate = path.resolve(websiteRoot, process.env.DOOTASK_AI_KB_DIR, '../..')
  }
  else {
    candidate = path.resolve(websiteRoot, '../dootask')
  }

  const pkgPath = path.join(candidate, 'package.json')
  const changelogPath = path.join(candidate, 'CHANGELOG.md')
  if (!fs.existsSync(candidate) || !fs.existsSync(pkgPath) || !fs.existsSync(changelogPath)) {
    throw new Error(
      `DooTask main repository not found or incomplete at "${candidate}".\n`
      + `Expected package.json and CHANGELOG.md inside it.\n`
      + `Pass --main-repo=<path> or set environment variable DOOTASK_MAIN_REPO.`,
    )
  }

  return candidate
}

export function parseEnvFile(filePath) {
  const env = {}
  if (!fs.existsSync(filePath)) return env
  for (const line of fs.readFileSync(filePath, 'utf8').split('\n')) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const m = trimmed.match(/^([A-Z0-9_]+)=(.*)$/)
    if (m) env[m[1]] = m[2].replace(/^['"]|['"]$/g, '').trim()
  }
  return env
}

export function resolveCaptureOrigin(cliOrigin, envData = {}) {
  const raw = cliOrigin || process.env.DOOTASK_CAPTURE_ORIGIN || envData.DOOTASK_CAPTURE_ORIGIN || envData.E2E_BASE_URL || ''
  const origin = raw.trim().replace(/\/+$/, '')
  if (!origin) {
    throw new Error(
      `Capture origin URL is not configured.\n`
      + `Provide one of:\n`
      + `  1. --origin=https://<your-dootask-host>\n`
      + `  2. env DOOTASK_CAPTURE_ORIGIN=https://<your-dootask-host>\n`
      + `  3. DOOTASK_CAPTURE_ORIGIN or E2E_BASE_URL in <main-repo>/tests/e2e/.env\n`
      + `Tip: Prefer an HTTPS origin so micro-app SVG icons and AI avatars load natively.`,
    )
  }
  return origin
}

export function loadPlaywright(websiteRoot, mainRepo) {
  const roots = [websiteRoot, mainRepo].filter(Boolean)
  const pkgs = ['playwright', '@playwright/test']

  for (const root of roots) {
    const pkgJson = path.join(root, 'package.json')
    if (!fs.existsSync(pkgJson)) continue
    const req = createRequire(pkgJson)
    for (const pkg of pkgs) {
      try {
        const mod = req(pkg)
        if (mod?.chromium) return mod
      }
      catch {
        // try next candidate
      }
    }
  }

  throw new Error(
    `Playwright ("playwright" or "@playwright/test") could not be resolved from:\n`
    + roots.map(r => `  - ${path.join(r, 'node_modules')}`).join('\n')
    + `\nInstall Playwright in either repository (e.g. npm install in the main repo) or pass --main-repo=<path>.`,
  )
}
