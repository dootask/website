import { loadDocsDataset, resolveDocSlug } from '../../utils/docs-store'

export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const rawSlug = String(query.slug || '')
  const slug = resolveDocSlug(rawSlug)
  const dataset = await loadDocsDataset()

  const page = dataset.pages[slug] || dataset.pages[`${slug}/index`]
  if (!page) {
    throw createError({
      statusCode: 404,
      statusMessage: `Documentation page not found: /docs/${rawSlug}`,
    })
  }

  return {
    page,
    navigation: dataset.navigation[page.lang] || [],
    searchIndex: dataset.searchIndex[page.lang] || [],
  }
})
