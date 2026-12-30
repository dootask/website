import crypto from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import type { KbChunk } from '~/server/utils/aiKb'

interface CachedVecRecord {
  hash: string
  vec: number[]
}

interface DiskCachePayload {
  model: string
  items: Record<string, CachedVecRecord>
}

interface QueryCacheItem {
  vec: number[]
  expiresAt: number
}

const BATCH_SIZE = 24
const REQUEST_TIMEOUT_MS = 15_000
const QUERY_CACHE_MAX = 1024
const QUERY_CACHE_TTL_MS = 60 * 60 * 1000
const MAX_CHUNK_CHARS = 1200

const memVectors = new Map<string, { hash: string, vec: Float32Array }>()
const queryCache = new Map<string, QueryCacheItem>()

let activeModel = ''
let diskLoadedForModel = ''
let syncing = false

export interface VectorConfig {
  enabled: boolean
  baseUrl: string
  apiKey: string
  model: string
}

export function getVectorConfig(): VectorConfig {
  const cfg = useRuntimeConfig()
  const model = (process.env.AI_EMBEDDING_MODEL || String(cfg.aiEmbeddingModel || '')).trim()
  const baseUrl = (process.env.AI_EMBEDDING_BASE_URL || process.env.AI_BASE_URL || String(cfg.aiBaseUrl || '')).trim().replace(/\/+$/, '')
  const apiKey = (process.env.AI_EMBEDDING_API_KEY || process.env.AI_API_KEY || String(cfg.aiApiKey || '')).trim()
  return {
    enabled: Boolean(model && baseUrl && apiKey),
    baseUrl,
    apiKey,
    model,
  }
}

function getCacheFilePath(): string {
  const custom = (process.env.AI_VECTOR_CACHE_FILE || '').trim()
  if (custom) return custom
  return path.join(os.tmpdir(), 'dootask-website-kb-vectors.json')
}

function normalizeVec(arr: number[]): Float32Array {
  let sum = 0
  for (let i = 0; i < arr.length; i++) sum += arr[i] * arr[i]
  const out = new Float32Array(arr.length)
  if (sum <= 0) return out
  const inv = 1 / Math.sqrt(sum)
  for (let i = 0; i < arr.length; i++) out[i] = arr[i] * inv
  return out
}

export function cosineDot(a: Float32Array, b: Float32Array): number {
  if (!a.length || a.length !== b.length) return 0
  let s = 0
  for (let i = 0; i < a.length; i++) s += a[i] * b[i]
  return s
}

function buildChunkEmbeddingText(chunk: KbChunk): string {
  const parts = [
    chunk.title,
    chunk.aliases.length ? chunk.aliases.join(' ') : '',
    chunk.content.slice(0, MAX_CHUNK_CHARS),
  ].filter(Boolean)
  return parts.join('\n')
}

function computeChunkHash(model: string, text: string): string {
  return crypto.createHash('sha256').update(`${model}\n${text}`).digest('hex')
}

function ensureDiskCacheLoaded(model: string) {
  if (diskLoadedForModel === model) return
  diskLoadedForModel = model
  if (activeModel !== model) {
    memVectors.clear()
    queryCache.clear()
    activeModel = model
  }
  try {
    const file = getCacheFilePath()
    if (!fs.existsSync(file)) return
    const raw = JSON.parse(fs.readFileSync(file, 'utf8')) as DiskCachePayload
    if (!raw || raw.model !== model || !raw.items) return
    for (const [id, rec] of Object.entries(raw.items)) {
      if (rec?.hash && Array.isArray(rec.vec) && rec.vec.length > 0) {
        memVectors.set(id, { hash: rec.hash, vec: new Float32Array(rec.vec) })
      }
    }
  }
  catch {
    // ignore corrupt/unreadable cache file
  }
}

function persistDiskCache(model: string) {
  try {
    const file = getCacheFilePath()
    const items: Record<string, CachedVecRecord> = {}
    for (const [id, rec] of memVectors.entries()) {
      items[id] = { hash: rec.hash, vec: Array.from(rec.vec) }
    }
    const payload: DiskCachePayload = { model, items }
    const tmp = `${file}.${process.pid}.tmp`
    fs.writeFileSync(tmp, JSON.stringify(payload), 'utf8')
    fs.renameSync(tmp, file)
  }
  catch {
    // read-only filesystem or container tmp limits: keep memory cache working silently
  }
}

async function fetchEmbeddings(cfg: VectorConfig, inputs: string[], timeoutMs = REQUEST_TIMEOUT_MS): Promise<number[][]> {
  if (!inputs.length) return []
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const endpoint = /\/v\d+$/i.test(cfg.baseUrl)
      ? `${cfg.baseUrl}/embeddings`
      : `${cfg.baseUrl}/v1/embeddings`
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${cfg.apiKey}`,
      },
      body: JSON.stringify({
        model: cfg.model,
        input: inputs,
      }),
      signal: controller.signal,
    })
    if (!res.ok) return []
    const json = await res.json() as { data?: Array<{ index?: number, embedding?: number[] }> }
    const rows = Array.isArray(json?.data) ? json.data : []
    const out: number[][] = Array.from({ length: inputs.length }, () => [])
    rows.forEach((row, i) => {
      const idx = typeof row.index === 'number' && row.index >= 0 && row.index < inputs.length ? row.index : i
      if (Array.isArray(row.embedding) && row.embedding.length > 0) {
        out[idx] = row.embedding
      }
    })
    return out
  }
  catch {
    return []
  }
  finally {
    clearTimeout(timer)
  }
}

/**
 * 后台非阻塞增量同步知识库向量（不拖慢首条请求；按 SHA-256 指纹仅对新增/变更条目调用上游）
 */
export function ensureKbVectorsWarm(chunks: KbChunk[]) {
  const cfg = getVectorConfig()
  if (!cfg.enabled || !chunks.length) return
  ensureDiskCacheLoaded(cfg.model)

  const pending: Array<{ id: string, hash: string, text: string }> = []
  const liveIds = new Set<string>()
  for (const ch of chunks) {
    liveIds.add(ch.id)
    const text = buildChunkEmbeddingText(ch)
    const hash = computeChunkHash(cfg.model, text)
    const cached = memVectors.get(ch.id)
    if (cached && cached.hash === hash) continue
    pending.push({ id: ch.id, hash, text })
  }

  let pruned = false
  for (const id of Array.from(memVectors.keys())) {
    if (!liveIds.has(id)) {
      memVectors.delete(id)
      pruned = true
    }
  }

  if (!pending.length) {
    if (pruned) persistDiskCache(cfg.model)
    return
  }
  if (syncing) return

  syncing = true
  void (async () => {
    let updated = 0
    try {
      for (let i = 0; i < pending.length; i += BATCH_SIZE) {
        const batch = pending.slice(i, i + BATCH_SIZE)
        const vecs = await fetchEmbeddings(cfg, batch.map(b => b.text), 25_000)
        if (!vecs.length) break
        for (let j = 0; j < batch.length; j++) {
          const raw = vecs[j]
          if (!raw || !raw.length) continue
          memVectors.set(batch[j].id, {
            hash: batch[j].hash,
            vec: normalizeVec(raw),
          })
          updated += 1
        }
      }
      if (updated > 0 || pruned) {
        persistDiskCache(cfg.model)
      }
    }
    finally {
      syncing = false
    }
  })()
}

export function getChunkVector(chunkId: string): Float32Array | null {
  return memVectors.get(chunkId)?.vec || null
}

export function getVectorStats(totalChunks: number) {
  const cfg = getVectorConfig()
  if (cfg.enabled) ensureDiskCacheLoaded(cfg.model)
  return {
    enabled: cfg.enabled,
    model: cfg.enabled ? cfg.model : undefined,
    indexed: cfg.enabled ? memVectors.size : 0,
    total: totalChunks,
    syncing,
  }
}

export async function embedQuery(query: string): Promise<Float32Array | null> {
  const cfg = getVectorConfig()
  if (!cfg.enabled || memVectors.size === 0) return null
  ensureDiskCacheLoaded(cfg.model)

  const normalized = query.trim().toLowerCase()
  if (!normalized) return null
  const cacheKey = `${cfg.model}\n${normalized}`
  const now = Date.now()
  const hit = queryCache.get(cacheKey)
  if (hit && hit.expiresAt > now) {
    return new Float32Array(hit.vec)
  }

  const vecs = await fetchEmbeddings(cfg, [query.trim()], 6000)
  if (!vecs.length || !vecs[0]?.length) return null
  const norm = normalizeVec(vecs[0])

  if (queryCache.size >= QUERY_CACHE_MAX) {
    for (const [k, v] of queryCache.entries()) {
      if (v.expiresAt <= now) queryCache.delete(k)
    }
    if (queryCache.size >= QUERY_CACHE_MAX) {
      queryCache.clear()
    }
  }
  queryCache.set(cacheKey, { vec: Array.from(norm), expiresAt: now + QUERY_CACHE_TTL_MS })
  return norm
}
