interface Bucket {
  minuteWindow: number
  minuteCount: number
  dayWindow: number
  dayCount: number
}

const buckets = new Map<string, Bucket>()
let lastCleanup = Date.now()

export function checkAiRateLimit(
  key: string,
  perMin: number,
  perDay: number,
): { allowed: boolean, retryAfterSec?: number } {
  const now = Date.now()

  // Periodic cleanup of stale IP buckets
  if (now - lastCleanup > 10 * 60 * 1000) {
    lastCleanup = now
    const curDay = Math.floor(now / 86_400_000)
    for (const [k, b] of buckets.entries()) {
      if (b.dayWindow < curDay) buckets.delete(k)
    }
  }

  const minuteWindow = Math.floor(now / 60_000)
  const dayWindow = Math.floor(now / 86_400_000)
  const entry = buckets.get(key) || {
    minuteWindow,
    minuteCount: 0,
    dayWindow,
    dayCount: 0,
  }

  if (entry.minuteWindow !== minuteWindow) {
    entry.minuteWindow = minuteWindow
    entry.minuteCount = 0
  }
  if (entry.dayWindow !== dayWindow) {
    entry.dayWindow = dayWindow
    entry.dayCount = 0
  }

  if (entry.minuteCount >= perMin) {
    const retryAfterSec = Math.max(1, 60 - Math.floor((now % 60_000) / 1000))
    return { allowed: false, retryAfterSec }
  }
  if (entry.dayCount >= perDay) {
    return { allowed: false, retryAfterSec: 3600 }
  }

  entry.minuteCount += 1
  entry.dayCount += 1
  buckets.set(key, entry)
  return { allowed: true }
}
