import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'

const rootDir = fileURLToPath(new URL('.', import.meta.url))
const docsDir = path.join(rootDir, 'docs')

function loadDocSitemapUrls(): string[] {
  try {
    const cfg = JSON.parse(fs.readFileSync(path.join(docsDir, 'docs.json'), 'utf8'))
    const urls: string[] = []
    for (const langObj of cfg.navigation?.languages || []) {
      for (const tab of langObj.tabs || []) {
        for (const grp of tab.groups || []) {
          for (const slug of grp.pages || []) {
            if (slug === 'index') urls.push('/docs/')
            else if (slug === 'en/index') urls.push('/docs/en/')
            else urls.push(`/docs/${slug}`)
          }
        }
      }
    }
    return urls
  }
  catch {
    return ['/docs/', '/docs/en/']
  }
}

function docsHotReloadPlugin() {
  let rebuilding = false
  let pending = false
  return {
    name: 'dootask-docs-hot-reload',
    apply: 'serve' as const,
    configureServer(server: { watcher: { add: (p: string) => void, on: (ev: string, fn: (file: string) => void) => void }, ws: { send: (msg: { type: string }) => void } }) {
      server.watcher.add(docsDir)
      const rebuild = async () => {
        if (rebuilding) {
          pending = true
          return
        }
        rebuilding = true
        try {
          const { buildDocsData } = await import('./scripts/build-docs-data.mjs')
          await buildDocsData()
          server.ws.send({ type: 'full-reload' })
        }
        catch (err) {
          console.error('[docs-hmr] rebuild failed:', err)
        }
        finally {
          rebuilding = false
          if (pending) {
            pending = false
            void rebuild()
          }
        }
      }
      const onFile = (file: string) => {
        if (file.startsWith(docsDir) && (file.endsWith('.mdx') || file.endsWith('docs.json'))) {
          void rebuild()
        }
      }
      server.watcher.on('change', onFile)
      server.watcher.on('add', onFile)
      server.watcher.on('unlink', onFile)
    },
  }
}

export default defineNuxtConfig({
  ssr: true,
  compatibilityDate: '2025-05-01',
  devtools: { enabled: false },

  nitro: {
    publicAssets: [
      {
        baseURL: '/docs/images',
        dir: path.join(docsDir, 'images'),
        maxAge: 60 * 60 * 24 * 30,
      },
    ],
  },

  devServer: {
    host: '0.0.0.0',
  },

  vite: {
    plugins: [tailwindcss(), docsHotReloadPlugin()],
  },

  css: ['~/assets/css/main.css', '~/assets/css/docs.css'],

  components: [
    {
      path: '~/components',
      pathPrefix: false,
    },
  ],

  modules: [
    '@nuxtjs/i18n',
    '@nuxtjs/seo',
    'nuxt-gtag',
    '@nuxt/eslint',
  ],

  site: {
    url: process.env.SITE_URL || 'https://www.dootask.com',
    name: 'DooTask',
    defaultLocale: 'zh',
  },

  seo: {
    fallbackTitle: false,
  },

  robots: {
    disallow: ['/cookie', '/privacy', '/ad'],
  },

  sitemap: {
    cacheMaxAgeSeconds: 3600,
    urls: loadDocSitemapUrls,
    exclude: [
      '/cookie',
      '/privacy',
      ...['zh', 'zh-CHT', 'en', 'ja', 'ko', 'de', 'fr', 'ru', 'id'].flatMap(code => [`/${code}/cookie`, `/${code}/privacy`]),
    ],
  },

  ogImage: {
    enabled: false,
  },

  i18n: {
    locales: [
      { code: 'en', language: 'en-US', name: 'English', file: 'en.json' },
      { code: 'de', language: 'de-DE', name: 'Deutsch', file: 'de.json' },
      { code: 'fr', language: 'fr-FR', name: 'Français', file: 'fr.json' },
      { code: 'id', language: 'id-ID', name: 'Indonesia', file: 'id.json' },
      { code: 'ru', language: 'ru-RU', name: 'Русский', file: 'ru.json' },
      { code: 'zh', language: 'zh-CN', name: '简体中文', file: 'zh.json' },
      { code: 'zh-CHT', language: 'zh-TW', name: '繁體中文', file: 'zh-CHT.json' },
      { code: 'ja', language: 'ja-JP', name: '日本語', file: 'ja.json' },
      { code: 'ko', language: 'ko-KR', name: '한국어', file: 'ko.json' },
    ],
    defaultLocale: 'zh',
    strategy: 'prefix_and_default',
    lazy: false,
    langDir: 'locales',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'dootask_lang',
      redirectOn: 'root',
      fallbackLocale: 'zh',
    },
  },

  runtimeConfig: {
    privacyRedirectUrl: process.env.PRIVACY_REDIRECT_URL || '',
    aiApiKey: process.env.AI_API_KEY || '',
    aiBaseUrl: process.env.AI_BASE_URL || 'https://api.openai.com/v1',
    aiModel: process.env.AI_MODEL || 'gpt-4o-mini',
    aiEmbeddingModel: process.env.AI_EMBEDDING_MODEL || '',
    aiRateLimitPerMin: Number(process.env.AI_RATE_LIMIT_PER_MIN || 12),
    aiRateLimitPerDay: Number(process.env.AI_RATE_LIMIT_PER_DAY || 80),
    leadNotifyUrl: process.env.LEAD_NOTIFY_URL || 'https://t.hitosea.com/api/dialog/msg/sendtext',
    leadNotifyToken: process.env.LEAD_NOTIFY_TOKEN || '',
    leadNotifyDialogId: Number(process.env.LEAD_NOTIFY_DIALOG_ID || 10466),
    leadNotifyVersion: process.env.LEAD_NOTIFY_VERSION || '0.22.0',
    leadRateLimitPerMin: Number(process.env.LEAD_RATE_LIMIT_PER_MIN || 3),
    leadRateLimitPerDay: Number(process.env.LEAD_RATE_LIMIT_PER_DAY || 15),
    public: {
      siteUrl: process.env.SITE_URL || 'https://www.dootask.com',
      demoUrl: process.env.DEMO_URL || 'https://demo.dootask.com',
      saasUrl: process.env.SAAS_URL || '',
      docsUrl: process.env.DOCS_URL || '/docs',
      r2PublicUrl: process.env.R2_PUBLIC_URL || '',
    },
  },

  routeRules: {
    '/solutions': { redirect: { to: '/product', statusCode: 301 } },
    '/appstore': { redirect: { to: '/product#apps', statusCode: 301 } },
    ...Object.fromEntries(
      ['zh', 'zh-CHT', 'en', 'ja', 'ko', 'de', 'fr', 'ru', 'id'].flatMap((code) => {
        const docsPrefix = code === 'zh' || code === 'zh-CHT' ? '/docs' : '/docs/en'
        return [
          [`/${code}/solutions`, { redirect: { to: `/${code}/product`, statusCode: 301 } }],
          [`/${code}/appstore`, { redirect: { to: `/${code}/product#apps`, statusCode: 301 } }],
          [`/${code}/docs`, { redirect: { to: `${docsPrefix}/`, statusCode: 301 } }],
          [`/${code}/docs/**`, { redirect: { to: `${docsPrefix}/**`, statusCode: 301 } }],
        ]
      }),
    ),
  },

  app: {
    head: {
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'format-detection', content: 'telephone=no' },
        { name: 'theme-color', content: '#ffffff' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      ],
      script: [
        {
          // Prevent FOUC when dark mode is stored in localStorage/cookie or OS preference, and sync cookie for SSR
          innerHTML: `(function(){try{var m=document.cookie.match(/(?:^|;\\s*)dootask-theme=(dark|light)/);var t=localStorage.getItem('dootask-theme')||(m&&m[1]);var d=t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d){document.documentElement.classList.add('dark');document.documentElement.setAttribute('data-theme','dark');}var v=d?'dark':'light';if(!m||m[1]!==v){document.cookie='dootask-theme='+v+';path=/;max-age=31536000;SameSite=Lax';}}catch(e){}})();`,
        },
      ],
    },
  },

  gtag: {
    enabled: process.env.NODE_ENV === 'production',
    tags: [
      {
        id: 'G-PE77P6491J',
        config: { anonymize_ip: true },
      },
      {
        id: 'AW-16660800396',
      },
    ],
  },
})
