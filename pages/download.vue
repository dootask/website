<template>
  <div>
    <!-- Hero -->
    <section class="pt-20 pb-14 sm:pt-28 sm:pb-16 text-center">
      <div class="max-w-[720px] mx-auto px-5 sm:px-8">
        <h1 class="text-[36px] sm:text-[52px] font-bold tracking-[-0.04em] leading-[1.1] text-ink mb-4">
          {{ $t('download.heroTitle') }}
        </h1>
        <p class="text-[16.5px] sm:text-[18px] text-ink-2 mb-9">
          {{ $t('download.heroSub') }}
        </p>

        <div v-if="detected" class="inline-flex flex-wrap items-center justify-center gap-3 rounded-2xl sm:rounded-full bg-surface border border-line px-5 py-3 sm:py-2 sm:pl-5 sm:pr-2 dt-card-shadow">
          <span class="text-[13.5px] text-ink-2">
            {{ $t('download.detectedPrefix') }} <strong class="text-ink">{{ detected.label }}</strong>
          </span>
          <a
            :href="detected.href"
            target="_blank"
            rel="noopener noreferrer"
            class="dt-btn-primary inline-flex items-center gap-1.5 h-9 px-4 text-[13px] font-medium"
          >
            <Download class="w-3.5 h-3.5" />
            <span>{{ $t('download.recommendedBtn') }}</span>
          </a>
        </div>
      </div>
    </section>

    <!-- 5 Platforms + Server Grid -->
    <section class="pb-20 sm:pb-28">
      <div class="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <!-- macOS -->
          <div
            class="rounded-[24px] bg-surface border p-8 flex flex-col justify-between gap-7 dt-card-shadow transition-colors"
            :class="detected?.os === 'mac' ? 'border-line-strong' : 'border-line'"
          >
            <div>
              <div class="w-10 h-10 rounded-full bg-bg-subtle border border-line flex items-center justify-center text-ink mb-5">
                <Laptop class="w-[18px] h-[18px]" :stroke-width="1.65" />
              </div>
              <h2 class="text-[19px] font-semibold text-ink mb-2">{{ $t('download.platforms.mac.name') }}</h2>
              <p class="text-[14px] text-ink-2 leading-relaxed">{{ $t('download.platforms.mac.desc') }}</p>
            </div>
            <div class="flex flex-col gap-2.5">
              <a
                href="/api/download/latest?platform=mac&arch=arm64"
                class="h-10 text-[13.5px] font-medium inline-flex items-center justify-between transition-colors"
                :class="isPrimaryDesktop('mac')
                  ? 'dt-btn-primary px-4'
                  : 'px-4.5 rounded-full border border-line-strong hover:bg-bg-subtle text-ink'"
              >
                <span>{{ $t('download.macArm') }}</span>
                <Download class="w-4 h-4" :class="isPrimaryDesktop('mac') ? 'opacity-80' : 'text-ink-3'" />
              </a>
              <a
                href="/api/download/latest?platform=mac&arch=x64"
                class="h-10 px-4.5 rounded-full border border-line-strong hover:bg-bg-subtle text-ink text-[13.5px] font-medium inline-flex items-center justify-between transition-colors"
              >
                <span>{{ $t('download.macIntel') }}</span>
                <Download class="w-4 h-4 text-ink-3" />
              </a>
            </div>
          </div>

          <!-- Windows -->
          <div
            class="rounded-[24px] bg-surface border p-8 flex flex-col justify-between gap-7 dt-card-shadow transition-colors"
            :class="detected?.os === 'win' ? 'border-line-strong' : 'border-line'"
          >
            <div>
              <div class="w-10 h-10 rounded-full bg-bg-subtle border border-line flex items-center justify-center text-ink mb-5">
                <Monitor class="w-[18px] h-[18px]" :stroke-width="1.65" />
              </div>
              <h2 class="text-[19px] font-semibold text-ink mb-2">{{ $t('download.platforms.win.name') }}</h2>
              <p class="text-[14px] text-ink-2 leading-relaxed">{{ $t('download.platforms.win.desc') }}</p>
            </div>
            <div class="flex flex-col gap-2.5">
              <a
                href="/api/download/latest?platform=win&arch=x64"
                class="h-10 text-[13.5px] font-medium inline-flex items-center justify-between transition-colors"
                :class="isPrimaryDesktop('win')
                  ? 'dt-btn-primary px-4'
                  : 'px-4.5 rounded-full border border-line-strong hover:bg-bg-subtle text-ink'"
              >
                <span>{{ $t('download.winX64') }}</span>
                <Download class="w-4 h-4" :class="isPrimaryDesktop('win') ? 'opacity-80' : 'text-ink-3'" />
              </a>
              <a
                href="/api/download/latest?platform=win&arch=arm64"
                class="h-10 px-4.5 rounded-full border border-line-strong hover:bg-bg-subtle text-ink text-[13.5px] font-medium inline-flex items-center justify-between transition-colors"
              >
                <span>{{ $t('download.winArm') }}</span>
                <Download class="w-4 h-4 text-ink-3" />
              </a>
            </div>
          </div>

          <!-- Linux -->
          <div
            class="rounded-[24px] bg-surface border p-8 flex flex-col justify-between gap-7 dt-card-shadow transition-colors"
            :class="detected?.os === 'linux' ? 'border-line-strong' : 'border-line'"
          >
            <div>
              <div class="w-10 h-10 rounded-full bg-bg-subtle border border-line flex items-center justify-center text-ink mb-5">
                <Terminal class="w-[18px] h-[18px]" :stroke-width="1.65" />
              </div>
              <h2 class="text-[19px] font-semibold text-ink mb-2">{{ $t('download.platforms.linux.name') }}</h2>
              <p class="text-[14px] text-ink-2 leading-relaxed">{{ $t('download.platforms.linux.desc') }}</p>
            </div>
            <div class="flex flex-col gap-2.5">
              <a
                href="/api/download/latest?platform=linux&arch=x64"
                class="h-10 text-[13.5px] font-medium inline-flex items-center justify-between transition-colors"
                :class="isPrimaryDesktop('linux')
                  ? 'dt-btn-primary px-4'
                  : 'px-4.5 rounded-full border border-line-strong hover:bg-bg-subtle text-ink'"
              >
                <span>{{ $t('download.linuxX64') }}</span>
                <Download class="w-4 h-4" :class="isPrimaryDesktop('linux') ? 'opacity-80' : 'text-ink-3'" />
              </a>
              <a
                href="/api/download/latest?platform=linux&arch=arm64"
                class="h-10 px-4.5 rounded-full border border-line-strong hover:bg-bg-subtle text-ink text-[13.5px] font-medium inline-flex items-center justify-between transition-colors"
              >
                <span>{{ $t('download.linuxArm') }}</span>
                <Download class="w-4 h-4 text-ink-3" />
              </a>
            </div>
          </div>

          <!-- iOS -->
          <div class="rounded-[24px] bg-surface border border-line p-8 flex flex-col justify-between gap-7 dt-card-shadow">
            <div>
              <div class="w-10 h-10 rounded-full bg-bg-subtle border border-line flex items-center justify-center text-ink mb-5">
                <Smartphone class="w-[18px] h-[18px]" :stroke-width="1.65" />
              </div>
              <h2 class="text-[19px] font-semibold text-ink mb-2">{{ $t('download.platforms.ios.name') }}</h2>
              <p class="text-[14px] text-ink-2 leading-relaxed">{{ $t('download.platforms.ios.desc') }}</p>
            </div>
            <div class="flex items-center justify-between gap-4">
              <a
                href="https://apps.apple.com/cn/app/dootask/id1624855111"
                target="_blank"
                rel="noopener noreferrer"
                class="dt-btn-primary flex-1 h-10 px-4 text-[13.5px] font-medium inline-flex items-center justify-center"
              >
                {{ $t('download.iosStore') }}
              </a>
              <img
                src="/brand/ios-qr.png"
                :alt="$t('download.iosScan')"
                class="w-16 h-16 rounded-xl bg-white p-1 border border-line shrink-0"
              />
            </div>
          </div>

          <!-- Android -->
          <div class="rounded-[24px] bg-surface border border-line p-8 flex flex-col justify-between gap-7 dt-card-shadow">
            <div>
              <div class="w-10 h-10 rounded-full bg-bg-subtle border border-line flex items-center justify-center text-ink mb-5">
                <Smartphone class="w-[18px] h-[18px]" :stroke-width="1.65" />
              </div>
              <h2 class="text-[19px] font-semibold text-ink mb-2">{{ $t('download.platforms.android.name') }}</h2>
              <p class="text-[14px] text-ink-2 leading-relaxed">{{ $t('download.platforms.android.desc') }}</p>
            </div>
            <div class="flex items-center justify-between gap-4">
              <a
                href="/api/download/latest?platform=android"
                class="dt-btn-primary flex-1 h-10 px-4 text-[13.5px] font-medium inline-flex items-center justify-center gap-2"
              >
                <Download class="w-4 h-4 opacity-80" />
                <span>{{ $t('download.androidApk') }}</span>
              </a>
              <img
                src="/brand/android-qr.png"
                alt="Android QR"
                class="w-16 h-16 rounded-xl bg-white p-1 border border-line shrink-0"
              />
            </div>
          </div>

          <!-- Self-hosted Server -->
          <div class="rounded-[24px] bg-bg-subtle border border-line p-8 flex flex-col justify-between gap-7">
            <div>
              <div class="w-10 h-10 rounded-full bg-surface border border-line flex items-center justify-center text-ink mb-5">
                <Server class="w-[18px] h-[18px]" :stroke-width="1.65" />
              </div>
              <h2 class="text-[19px] font-semibold text-ink mb-2">{{ $t('download.serverCardTitle') }}</h2>
              <p class="text-[14px] text-ink-2 leading-relaxed">{{ $t('download.serverCardDesc') }}</p>
            </div>
            <a
              :href="docsPath('deploy/quickstart')"
              class="h-10 px-4.5 rounded-full border border-line-strong bg-surface hover:bg-bg-card text-ink text-[13.5px] font-medium inline-flex items-center justify-between transition-colors"
            >
              <span>{{ $t('download.serverCardBtn') }}</span>
              <ArrowRight class="w-4 h-4 text-ink-3" />
            </a>
          </div>
        </div>

        <div class="mt-10 text-center">
          <a
            href="https://github.com/kuaifan/dootask/releases"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 text-[14px] font-medium text-ink-2 hover:text-ink transition-colors"
          >
            <span>{{ $t('download.allReleases') }}</span>
            <ArrowRight class="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>

    <!-- Changelog Preview -->
    <section v-reveal class="py-20 bg-bg-subtle border-t border-line">
      <div class="max-w-[820px] mx-auto px-5 sm:px-8">
        <div class="flex items-center justify-between gap-4 mb-6">
          <h2 class="text-[22px] sm:text-[26px] font-bold tracking-tight text-ink">
            {{ $t('download.changelogTitle') }}
          </h2>
          <NuxtLink :to="localePath('/log')" class="inline-flex items-center gap-1 text-[14px] font-semibold text-ink hover:text-brand-deep transition-colors">
            <span>{{ $t('download.changelogMore') }}</span>
            <ArrowRight class="w-4 h-4" />
          </NuxtLink>
        </div>

        <div class="rounded-2xl bg-surface border border-line p-7 sm:p-9 dt-prose dt-card-shadow" v-html="previewHtml" />
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ArrowRight, Download, Laptop, Monitor, Server, Smartphone, Terminal } from 'lucide-vue-next'
import { marked } from 'marked'
import { isZhLocale, toBilingualLocale } from '~/utils/locales'

const { t, locale } = useI18n()
const localePath = useLocalePath()
const { docsPath } = useDooSite()

const detected = ref<{ os: 'mac' | 'win' | 'linux' | 'ios' | 'android'; label: string; href: string } | null>(null)

function isPrimaryDesktop(platform: 'mac' | 'win' | 'linux') {
  const os = detected.value?.os
  if (os === 'mac' || os === 'win' || os === 'linux') {
    return os === platform
  }
  return platform === 'mac' || platform === 'win'
}

onMounted(() => {
  const ua = navigator.userAgent.toLowerCase()
  if (/iphone|ipad|ipod/.test(ua)) {
    detected.value = { os: 'ios', label: 'iOS', href: 'https://apps.apple.com/cn/app/dootask/id1624855111' }
  } else if (/android/.test(ua)) {
    detected.value = { os: 'android', label: 'Android', href: '/api/download/latest?platform=android' }
  } else if (/mac/.test(ua)) {
    detected.value = { os: 'mac', label: 'macOS (Apple Silicon)', href: '/api/download/latest?platform=mac&arch=arm64' }
  } else if (/win/.test(ua)) {
    detected.value = { os: 'win', label: 'Windows (x64)', href: '/api/download/latest?platform=win&arch=x64' }
  } else if (/linux/.test(ua)) {
    detected.value = { os: 'linux', label: 'Linux (x64)', href: '/api/download/latest?platform=linux&arch=x64' }
  }
})

const fallbackZh = `## v1.13.0
- **APP 推送内容模式与 FCM 通道**：支持「完整内容 / 隐私模式 / 自定义格式」灵活配置并接入 FCM 推送通道，海内外多端触达更稳健。
- **插件 MCP 调用与语音转文字**：支持通过 MCP 安全调用已安装应用能力，并向插件开放主程序语音转写模型。
- **内置应用商店升级**：优化大列表加载与安装管理体验，支撑 100+ 官方与社区双端应用一键装配。

## v1.12.0
- **任务自定义字段**：支持全局与项目级自定义字段（9 种类型）、模板预设、看板与表格行内编辑汇总，以及 AI / MCP / 全局搜索联动。
- **AI 文件深度协同**：支持富文本原地红绿 Diff 审阅、OnlyOffice 10.0 原地协同、选区 AI 快捷栏与右键 AI 菜单。
- **全量传输加密与自由浮窗**：覆盖全站 HTTP/WebSocket 且兼容 HTTP/HTTPS；会话升级为无遮罩自由浮窗。

## v1.11.0
- **全新视觉与工作台焕新**：仪表盘、项目看板、甘特图、任务详情、即时通讯、云盘、日历与深色模式全面升级。
- **推出「AI 员工」**：按角色配置记忆、关注点与三档权限模式，支持项目任务委派、每日晨报与逾期主动跟进。`

const fallbackEn = `## v1.13.0
- **Mobile Push Privacy Modes & FCM**: Configure full, privacy-masked, or custom push templates with FCM delivery support across global devices.
- **Plugin MCP Calls & Speech-to-Text**: Invoke installed apps safely via MCP and share built-in speech transcription with plugins.
- **Upgraded App Store**: Streamlined catalog management powering 100+ official and community desktop/mobile apps.

## v1.12.0
- **Task Custom Fields**: Global and project-level fields (9 types) with template presets, Kanban badges, inline table editing/subtotals, and AI / MCP / search integration.
- **AI Deep File Editing**: Inline red/green Diff for rich text, live OnlyOffice 10.0 collaboration, floating selection AI bars, and top-positioned AI context menus.
- **Full Transport Encryption & Floating Chat**: Full HTTP/WebSocket encryption over HTTP and HTTPS plus modeless floating chat windows.

## v1.11.0
- **Redesigned Workspace**: Refreshed dashboard, Kanban, Gantt, task details, team chat, cloud drive, calendar, and dark mode.
- **Dedicated AI Employees**: Role-based memory, focus areas, 3-tier permissions, task delegation, and proactive morning briefings.`

const { data: logRes } = await useFetch<{ data?: { updateLog?: string } }>('/api/changelog', {
  query: computed(() => ({ lang: toBilingualLocale(locale.value) })),
  default: () => ({ data: { updateLog: '' } }),
})

function extractRecentVersions(md: string, count = 3): string {
  const sections = md.split(/\n(?=##\s+)/)
  const versionSections = sections.filter(s => s.trim().startsWith('## '))
  if (versionSections.length > 0) {
    return versionSections.slice(0, count).join('\n\n')
  }
  return md.split('\n').slice(0, 42).join('\n')
}

const previewHtml = computed(() => {
  const raw = logRes.value?.data?.updateLog?.trim()
  const md = raw
    ? extractRecentVersions(raw, 3)
    : (isZhLocale(locale.value) ? fallbackZh : fallbackEn)
  return marked.parse(md) as string
})

useSeoMeta({
  title: () => t('seo.downloadTitle'),
  description: () => t('seo.downloadDesc'),
  ogTitle: () => t('seo.downloadTitle'),
  ogDescription: () => t('seo.downloadDesc'),
})
</script>
