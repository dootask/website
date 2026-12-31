import { isZhLocale } from '~/utils/locales'

export function useDooSite() {
  const config = useRuntimeConfig()
  const { locale } = useI18n()

  const siteUrl = computed(() => (config.public.siteUrl || 'https://www.dootask.com').replace(/\/+$/, ''))
  const demoUrl = computed(() => (config.public.demoUrl || 'https://demo.dootask.com').replace(/\/+$/, ''))
  const saasUrl = computed(() => (config.public.saasUrl || '').replace(/\/+$/, ''))
  const docsBase = computed(() => (config.public.docsUrl || '/docs').replace(/\/+$/, ''))

  const docsUrl = computed(() => {
    return isZhLocale(locale.value) ? `${docsBase.value}/` : `${docsBase.value}/en/`
  })

  function docsPath(slug: string) {
    const clean = slug.replace(/^\/+/, '')
    return isZhLocale(locale.value) ? `${docsBase.value}/${clean}` : `${docsBase.value}/en/${clean}`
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
