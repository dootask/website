import { getLocalizedAppstoreHighlights } from '~/server/utils/appstoreCatalog'

export default defineEventHandler(async (event) => {
  setHeader(event, 'Cache-Control', 'public, max-age=300, stale-while-revalidate=600')
  const query = getQuery(event)
  const lang = typeof query.lang === 'string' ? query.lang : 'zh'
  return getLocalizedAppstoreHighlights(lang)
})
