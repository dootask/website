export function useDooSite() {
  const config = useRuntimeConfig()
  const { locale } = useI18n()

  const siteUrl = computed(() => (config.public.siteUrl || 'https://www.dootask.com').replace(/\/+$/, ''))
  const demoUrl = computed(() => (config.public.demoUrl || 'https://demo.dootask.com').replace(/\/+$/, ''))
  const saasUrl = computed(() => (config.public.saasUrl || '').replace(/\/+$/, ''))
  const docsBase = computed(() => (config.public.docsUrl || '/docs').replace(/\/+$/, ''))

  const docsUrl = computed(() => {
    return locale.value === 'en' ? `${docsBase.value}/en/` : `${docsBase.value}/`
  })

  function docsPath(slug: string) {
    const clean = slug.replace(/^\/+/, '')
    return locale.value === 'en' ? `${docsBase.value}/en/${clean}` : `${docsBase.value}/${clean}`
  }

  return {
    siteUrl,
    demoUrl,
    saasUrl,
    docsBase,
    docsUrl,
    docsPath,
    appstoreUrl: 'https://appstore.dootask.com',
    githubUrl: 'https://github.com/kuaifan/dootask',
    giteeUrl: 'https://gitee.com/aipaw/dootask',
  }
}
