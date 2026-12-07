export default defineEventHandler((event) => {
  const docsBase = (useRuntimeConfig(event).public.docsUrl || '/docs').replace(/\/+$/, '')
  return sendRedirect(event, `${docsBase}/`, 301)
})
