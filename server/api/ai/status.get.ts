import { getKbIndex } from '~/server/utils/aiKb'

export default defineEventHandler(async () => {
  const config = useRuntimeConfig()
  const idx = await getKbIndex()
  const apiKey = process.env.AI_API_KEY || config.aiApiKey || ''
  const model = process.env.AI_MODEL || config.aiModel || 'gpt-4o-mini'
  return {
    mode: apiKey ? 'llm' : 'retrieval',
    model: apiKey ? model : undefined,
    stats: idx.stats,
    builtAt: idx.builtAt,
  }
})
