import { loadDocsDataset, resolveDocSlug } from '../utils/docs-store'

export default defineEventHandler(async (event) => {
  const path = getRequestURL(event).pathname
  if (!path.startsWith('/docs/') || !path.endsWith('.md')) return

  const rawSlug = path.slice('/docs/'.length)
  const slug = resolveDocSlug(rawSlug)
  const dataset = await loadDocsDataset()
  const page = dataset.pages[slug] || dataset.pages[`${slug}/index`]

  if (!page) {
    throw createError({
      statusCode: 404,
      statusMessage: `Markdown page not found: ${path}`,
    })
  }

  let body = page.markdown
  if (page.isChangelog) {
    try {
      const live = await $fetch<{ data?: { updateLog?: string } }>('/api/changelog', {
        query: { lang: page.lang },
      })
      const liveMd = live?.data?.updateLog?.trim()
      if (liveMd) {
        body = `# ${page.title}\n\n> ${page.description}\n\nSource: https://www.dootask.com${page.url}\n\n${liveMd}\n`
      }
    }
    catch {
      // fall back to static markdown
    }
  }

  setHeader(event, 'Content-Type', 'text/markdown; charset=utf-8')
  setHeader(event, 'Cache-Control', 'public, max-age=300')
  return body
})
