export default defineEventHandler((event) => {
  const path = event.path || ''
  if (!path.startsWith('/api/ai/') && path !== '/api/changelog' && path !== '/api/lead') return

  const origin = getHeader(event, 'origin') || ''
  const allowed = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin)
    || /^https:\/\/([a-z0-9-]+\.)*dootask\.com$/i.test(origin)

  if (allowed) {
    setHeader(event, 'Access-Control-Allow-Origin', origin)
    setHeader(event, 'Vary', 'Origin')
    setHeader(event, 'Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
    setHeader(event, 'Access-Control-Allow-Headers', 'Content-Type')
  }

  if (event.method === 'OPTIONS') {
    setResponseStatus(event, 204)
    return ''
  }
})
