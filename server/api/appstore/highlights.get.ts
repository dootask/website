import { getAppstoreCatalog } from '~/server/utils/appstoreCatalog'

export default defineEventHandler(async (event) => {
  setHeader(event, 'Cache-Control', 'public, max-age=300, stale-while-revalidate=600')
  const catalog = await getAppstoreCatalog()
  return {
    total: catalog.total,
    fetchedAt: catalog.fetchedAt,
    apps: catalog.highlights,
  }
})
