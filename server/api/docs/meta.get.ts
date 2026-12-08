import { loadDocsDataset } from '../../utils/docs-store'

export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const lang = String(query.lang || 'zh') === 'en' ? 'en' : 'zh'
  const dataset = await loadDocsDataset()
  return {
    lang,
    navigation: dataset.navigation[lang] || [],
    searchIndex: dataset.searchIndex[lang] || [],
  }
})
