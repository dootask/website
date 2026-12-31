import { checkAiRateLimit } from '~/server/utils/aiRateLimit'
import { isZhLocale, normalizeSiteLocale } from '~/utils/locales'

interface LeadPayload {
  name?: string
  contact?: string
  message?: string
  reason?: 'contact' | 'buy' | 'custom' | 'welfare' | 'ai'
  source?: 'modal' | 'ai'
  locale?: string
  routePath?: string
  /** Hidden honeypot field to silently absorb bots */
  website?: string
}

function getClientIp(event: Parameters<typeof getRequestHeader>[0]): string {
  const cf = getRequestHeader(event, 'cf-connecting-ip')
  if (cf) return cf.trim()
  const xff = getRequestHeader(event, 'x-forwarded-for')
  if (xff) return xff.split(',')[0].trim()
  return event.node.req.socket?.remoteAddress || 'unknown'
}

const REASON_LABEL_MAP: Record<string, string> = {
  buy: '咨询购买与部署',
  custom: '定制开发与大客户',
  welfare: '教育 / 公益 / 创作者申请',
  contact: '预约演示与顾问咨询',
  ai: 'AI 识别意向线索',
}

export default defineEventHandler(async (event) => {
  const body = await readBody<LeadPayload>(event)

  // Honeypot check: pretend success without forwarding
  if (typeof body?.website === 'string' && body.website.trim().length > 0) {
    return { ok: true }
  }

  const config = useRuntimeConfig()
  const perMin = Number(process.env.LEAD_RATE_LIMIT_PER_MIN || config.leadRateLimitPerMin) || 3
  const perDay = Number(process.env.LEAD_RATE_LIMIT_PER_DAY || config.leadRateLimitPerDay) || 15

  const ip = getClientIp(event)
  const limitRes = checkAiRateLimit(`lead:${ip}`, perMin, perDay)
  if (!limitRes.allowed) {
    throw createError({
      statusCode: 429,
      statusMessage: `Too many submissions. Please retry in ${limitRes.retryAfterSec || 60}s.`,
    })
  }

  const siteLocale = normalizeSiteLocale(body?.locale)
  const isEn = !isZhLocale(siteLocale)
  const name = typeof body?.name === 'string' ? body.name.trim().slice(0, 60) : ''
  const contact = typeof body?.contact === 'string' ? body.contact.trim().slice(0, 120) : ''
  const message = typeof body?.message === 'string' ? body.message.trim().slice(0, 800) : ''
  const reason = typeof body?.reason === 'string' && REASON_LABEL_MAP[body.reason] ? body.reason : 'contact'
  const source: 'modal' | 'ai' = body?.source === 'ai' ? 'ai' : 'modal'
  const routePath = typeof body?.routePath === 'string' ? body.routePath.trim().slice(0, 120) : '/'

  if (contact.length < 3) {
    throw createError({
      statusCode: 400,
      statusMessage: isEn
        ? 'Please enter a valid email, phone number, or WeChat ID.'
        : '请填写有效的微信号、手机号或邮箱。',
    })
  }

  if (message.length < 2) {
    throw createError({
      statusCode: 400,
      statusMessage: isEn
        ? 'Please briefly describe your needs or message.'
        : '请填写您的留言或需求内容。',
    })
  }

  const notifyUrl = process.env.LEAD_NOTIFY_URL || String(config.leadNotifyUrl || 'https://t.hitosea.com/api/dialog/msg/sendtext')
  const notifyToken = process.env.LEAD_NOTIFY_TOKEN || String(config.leadNotifyToken || '')
  const dialogId = Number(process.env.LEAD_NOTIFY_DIALOG_ID || config.leadNotifyDialogId || 10466)
  const version = process.env.LEAD_NOTIFY_VERSION || String(config.leadNotifyVersion || '0.22.0')

  if (!notifyToken) {
    console.error('[api/lead] Missing LEAD_NOTIFY_TOKEN in environment variables.')
    throw createError({
      statusCode: 503,
      statusMessage: isEn
        ? 'Message service is temporarily unavailable. Please email service@hitosea.com.'
        : '留言服务暂未配置完成，请直接添加微信或发送邮件至 service@hitosea.com。',
    })
  }

  const sourceLabel = source === 'ai'
    ? `官网 AI 助手 · ${REASON_LABEL_MAP[reason]}`
    : `官网弹窗 · ${REASON_LABEL_MAP[reason]}`

  const lines = [
    `[来源]: ${sourceLabel}`,
    `[称呼]: ${name || (isEn ? 'Visitor' : '未填写')}`,
    `[联系方式]: ${contact}`,
    `[留言]: ${message}`,
    `[页面]: ${routePath || '/'} (${siteLocale})`,
  ]

  try {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 10_000)
    const upstream = await fetch(notifyUrl, {
      method: 'POST',
      signal: controller.signal,
      headers: {
        version,
        token: notifyToken,
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        dialog_id: dialogId,
        text: lines.join('\n'),
        silence: 'no',
      }),
    }).finally(() => clearTimeout(timer))

    const rawText = await upstream.text().catch(() => '')
    if (!upstream.ok) {
      console.error('[api/lead] upstream HTTP error:', upstream.status, rawText.slice(0, 300))
      throw createError({
        statusCode: 502,
        statusMessage: isEn
          ? 'Failed to deliver message. Please try again later.'
          : '留言发送失败，请稍后重试。',
      })
    }

    try {
      const parsed = JSON.parse(rawText) as { ret?: number, msg?: string }
      if (typeof parsed.ret === 'number' && parsed.ret !== 1) {
        console.error('[api/lead] upstream API error:', parsed)
        throw createError({
          statusCode: 502,
          statusMessage: isEn
            ? 'Failed to deliver message. Please try again later.'
            : '留言发送失败，请稍后重试。',
        })
      }
    }
    catch (parseErr) {
      if ((parseErr as { statusCode?: number })?.statusCode) {
        throw parseErr
      }
      // Non-JSON 2xx response is accepted
    }

    return { ok: true }
  }
  catch (err) {
    if ((err as { statusCode?: number })?.statusCode) {
      throw err
    }
    console.error('[api/lead] unexpected error:', err)
    throw createError({
      statusCode: 502,
      statusMessage: isEn
        ? 'Network error while sending message. Please try again.'
        : '网络异常，请稍后重试。',
    })
  }
})
