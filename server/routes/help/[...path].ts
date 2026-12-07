// Legacy /help/* → /docs/* permanent 301 redirect
const legacyPathMap: Record<string, string> = {
  'basic/quick-start': 'quickstart',
  'basic/dashboard': 'guide/dashboard',
  'basic/clander': 'guide/calendar',
  'basic/Aiass-dootask': 'ai/assistant',
  'deploy': 'deploy/quickstart',
  'deploy/offline': 'deploy/offline',
  'deploy/faq': 'deploy/faq',
  'changelog': 'changelog',
  'functions/ai': 'ai/overview',
  'functions/file/type': 'guide/files',
  'functions/file/share': 'guide/files',
  'functions/file/show': 'guide/files',
  'functions/account/system-setting': 'guide/system-settings',
  'functions/account/personal-setting': 'guide/account',
  'functions/account/account-login': 'guide/account',
  'functions/account/account-register': 'guide/account',
  'functions/team/member-management': 'guide/team',
  'functions/approval/submit': 'apps/approve',
  'functions/approval/approve': 'apps/approve',
  'functions/approval/process': 'apps/approve',
  'functions/okr/okr-basic': 'apps/okr',
  'functions/okr/okr-analysis': 'apps/okr',
}

export default defineEventHandler((event) => {
  const docsBase = (useRuntimeConfig(event).public.docsUrl || '/docs').replace(/\/+$/, '')
  const raw = (event.context.params?.path || '').replace(/^\/+|\/+$/g, '').replace(/\.html$/, '')

  if (!raw) {
    return sendRedirect(event, `${docsBase}/`, 301)
  }

  const isEn = raw === 'en' || raw.startsWith('en/')
  const stripped = isEn ? raw.replace(/^en\/?/, '') : raw
  const mapped = legacyPathMap[stripped] || ''
  const localePrefix = isEn ? '/en' : ''
  const target = mapped ? `${docsBase}${localePrefix}/${mapped}` : `${docsBase}${localePrefix}/`

  return sendRedirect(event, target, 301)
})
