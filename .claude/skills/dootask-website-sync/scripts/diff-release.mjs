#!/usr/bin/env node
/**
 * diff-release.mjs
 *
 * Compare DooTask main repo version / CHANGELOG / ai-kb changes against
 * dootask-website snapshot & docs changelog, outputting a structured JSON
 * report of what needs syncing.
 *
 * Usage:
 *   node diff-release.mjs [--main-repo=/path/to/dootask] [--from=1.10.38] [--to=1.11.0]
 */

import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { parseArgs, resolveMainRepo } from './lib.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const websiteRoot = path.resolve(__dirname, '../../../..')

const args = parseArgs(process.argv.slice(2))
if (args.help) {
  console.log(`Usage: node diff-release.mjs [options]

Options:
  --main-repo=<path>   Path to dootask main repo (default: $DOOTASK_MAIN_REPO or ../dootask)
  --from=<version>     Override baseline version (default: parsed from docs/changelog.mdx)
  --to=<version>       Override target version (default: main repo package.json version)
  -h, --help           Show this help`)
  process.exit(0)
}

let mainRepo
try {
  mainRepo = resolveMainRepo(websiteRoot, args['main-repo'])
}
catch (err) {
  console.error(err.message)
  process.exit(1)
}

function readText(filePath) {
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, 'utf8') : ''
}

function extractMainPackageVersion(repoDir) {
  const pkgPath = path.join(repoDir, 'package.json')
  if (!fs.existsSync(pkgPath)) return null
  try {
    return JSON.parse(fs.readFileSync(pkgPath, 'utf8')).version || null
  }
  catch {
    return null
  }
}

function extractChangelogVersions(md) {
  const sections = []
  const re = /^##\s+\[?v?([0-9]+\.[0-9]+\.[0-9]+[^\]]*)\]?.*$/gm
  const matches = [...md.matchAll(re)]
  for (let i = 0; i < matches.length; i++) {
    const ver = matches[i][1].trim()
    const start = matches[i].index
    const end = i + 1 < matches.length ? matches[i + 1].index : md.length
    sections.push({ version: ver, body: md.slice(start, end).trim() })
  }
  return sections
}

function extractDocsTopVersion(mdx) {
  const m = mdx.match(/<Update\s+[^>]*label="v?([0-9]+\.[0-9]+\.[0-9]+)/)
  return m ? m[1] : null
}

function gitSafe(cwd, gitArgs) {
  try {
    return execFileSync('git', gitArgs, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()
  }
  catch {
    return ''
  }
}

function findReleaseCommit(repoDir, ver) {
  if (!ver) return ''
  const out = gitSafe(repoDir, ['log', '--all', '--grep', `^release: v${ver}$`, '--format=%H', '-n', '1'])
  return out.split('\n')[0]?.trim() || ''
}

const AI_KB_TO_TARGETS = [
  { match: /dashboard/i, docs: ['docs/guide/dashboard.mdx'], scenes: ['dashboard'] },
  { match: /project|kanban|gantt|view/i, docs: ['docs/guide/projects.mdx'], scenes: ['kanban', 'gantt'] },
  { match: /task/i, docs: ['docs/guide/tasks.mdx'], scenes: ['task-detail'] },
  { match: /calendar/i, docs: ['docs/guide/calendar.mdx'], scenes: ['calendar'] },
  { match: /messenger|dialog|chat|bot|meeting/i, docs: ['docs/guide/messenger.mdx'], scenes: ['im'] },
  { match: /file|webdav|editor|onlyoffice|drawio|mind/i, docs: ['docs/guide/files.mdx', 'docs/ai/docs.mdx'], scenes: ['files', 'flow-doc', 'ai-ppt', 'ai-excel', 'app-word-ai', 'app-drawio', 'app-mindmap'] },
  { match: /ai|employee|assistant|proactive|memory|model/i, docs: ['docs/ai/overview.mdx', 'docs/ai/employees.mdx', 'docs/ai/assistant.mdx'], scenes: ['ai-assistant', 'hero-ai', 'story-models'] },
  { match: /appstore|application|micro-?app/i, docs: ['docs/apps/appstore.mdx', 'docs/developers/microapps.mdx'], scenes: ['apps'] },
  { match: /crm/i, docs: ['docs/apps/crm.mdx'], scenes: ['story-crm', 'app-crm-detail'] },
  { match: /okr/i, docs: ['docs/apps/okr.mdx'], scenes: ['app-okr'] },
  { match: /approve|approval/i, docs: ['docs/apps/approve.mdx'], scenes: ['app-approve'] },
  { match: /asset/i, docs: ['docs/apps/assets.mdx'], scenes: ['app-asset'] },
  { match: /kpi/i, docs: ['docs/apps/kpi.mdx'], scenes: ['app-kpi'] },
  { match: /payslip|salary/i, docs: ['docs/apps/payslip.mdx'], scenes: ['app-payslip'] },
  { match: /search|manticore/i, docs: ['docs/apps/search.mdx'], scenes: ['app-search'] },
  { match: /team|department|role|permission|checkin|report/i, docs: ['docs/guide/team.mdx'], scenes: [] },
  { match: /system-setting|branding|token|account|license|update|upgrade|ldap/i, docs: ['docs/guide/account.mdx', 'docs/guide/system-settings.mdx', 'docs/deploy/upgrade.mdx'], scenes: [] },
]

const mainPkgVersion = extractMainPackageVersion(mainRepo)
const mainChangelog = readText(path.join(mainRepo, 'CHANGELOG.md'))
const snapshotChangelog = readText(path.join(websiteRoot, 'server/assets/changelog-snapshot.md'))
const docsChangelog = readText(path.join(websiteRoot, 'docs/changelog.mdx'))

const mainSections = extractChangelogVersions(mainChangelog)
const snapshotSections = extractChangelogVersions(snapshotChangelog)

const targetVersion = args.to || mainPkgVersion || mainSections[0]?.version || null
const snapshotVersion = snapshotSections[0]?.version || null
const docsVersion = extractDocsTopVersion(docsChangelog)
const fromVersion = args.from || snapshotVersion || docsVersion || null

const pendingChangelogSections = []
for (const sec of mainSections) {
  if (fromVersion && sec.version === fromVersion) break
  pendingChangelogSections.push(sec)
}

const fromCommit = findReleaseCommit(mainRepo, fromVersion)
const range = fromCommit ? `${fromCommit}..HEAD` : 'HEAD~20..HEAD'
const recentCommitsRaw = gitSafe(mainRepo, ['log', '--oneline', '--no-merges', range, '-n', '60'])
const recentCommits = recentCommitsRaw ? recentCommitsRaw.split('\n').filter(Boolean) : []

const changedAiKbRaw = fromCommit
  ? gitSafe(mainRepo, ['diff', '--name-only', fromCommit, 'HEAD', '--', 'resources/ai-kb'])
  : ''
const changedAiKbFiles = changedAiKbRaw ? changedAiKbRaw.split('\n').filter(Boolean) : []

const changedWebRaw = fromCommit
  ? gitSafe(mainRepo, ['diff', '--name-only', fromCommit, 'HEAD', '--', 'resources/web/src'])
  : ''
const changedWebFiles = changedWebRaw ? changedWebRaw.split('\n').filter(Boolean) : []

const suggestedDocs = new Set()
const suggestedScenes = new Set()
const signalText = [
  ...pendingChangelogSections.map(s => s.body),
  ...changedAiKbFiles,
  ...changedWebFiles,
  ...recentCommits,
].join('\n')

for (const rule of AI_KB_TO_TARGETS) {
  if (rule.match.test(signalText)) {
    for (const d of rule.docs) suggestedDocs.add(d)
    for (const s of rule.scenes) suggestedScenes.add(s)
  }
}

const changelogSnapshotOutdated = mainChangelog.trim() !== snapshotChangelog.trim()
const isUpToDate =
  Boolean(targetVersion && docsVersion === targetVersion && snapshotVersion === targetVersion && !changelogSnapshotOutdated && pendingChangelogSections.length === 0)

const result = {
  mainRepo,
  websiteRoot,
  versions: {
    mainPackage: mainPkgVersion,
    mainChangelogTop: mainSections[0]?.version || null,
    websiteSnapshotTop: snapshotVersion,
    docsChangelogTop: docsVersion,
    baselineFrom: fromVersion,
    targetTo: targetVersion,
  },
  isUpToDate,
  changelogSnapshotOutdated,
  gitRange: range,
  pendingChangelogVersions: pendingChangelogSections.map(s => s.version),
  pendingChangelogPreview: pendingChangelogSections.slice(0, 5),
  changedAiKbFiles,
  recentCommitsCount: recentCommits.length,
  recentCommits: recentCommits.slice(0, 25),
  suggestedDocsPages: [...suggestedDocs].sort(),
  suggestedScreenshotScenes: [...suggestedScenes].sort(),
}

console.log(JSON.stringify(result, null, 2))
