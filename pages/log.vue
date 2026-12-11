<template>
  <section class="py-16 sm:py-24">
    <div class="max-w-[820px] mx-auto px-5 sm:px-7">
      <div class="mb-12">
        <h1 class="text-[34px] sm:text-[46px] font-extrabold tracking-[-0.035em] text-ink mb-3">
          {{ $t('log.title') }}
        </h1>
        <p class="text-[16px] text-ink-2">{{ $t('log.sub') }}</p>
      </div>

      <div v-if="pending" class="text-ink-3 text-sm py-8">{{ $t('log.loading') }}</div>
      <div v-else>
        <p v-if="isFallback" class="text-[13px] text-ink-3 mb-6 pb-4 border-b border-line">
          {{ $t('log.fallbackNote') }}
        </p>
        <article class="dt-prose" v-html="renderedHtml" />

        <div v-if="remainingCount > 0" class="mt-12 pt-8 border-t border-line flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            class="dt-btn-secondary h-10 px-5 text-[13.5px] font-medium cursor-pointer"
            @click="visibleCount += 20"
          >
            {{ locale === 'en' ? `Load more (${remainingCount} earlier releases)` : `加载更多历史版本（还有 ${remainingCount} 个版本）` }}
          </button>
          <button
            type="button"
            class="h-10 px-4 rounded-xl text-[13.5px] font-medium text-ink-2 hover:text-ink hover:bg-bg-subtle transition-colors cursor-pointer"
            @click="visibleCount = allSections.length"
          >
            {{ locale === 'en' ? 'Show all' : '展开全部' }}
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { marked } from 'marked'

const { t, locale } = useI18n()
const visibleCount = ref(15)

const fallbackZh = `## v1.12.0
- 新增任务自定义字段：支持全局与项目级自定义字段（9 种类型）、模板预设、看板与表格行内编辑汇总，以及 AI / MCP / 全局搜索联动。
- AI 文件深度编辑与全编辑器 AI 体验升级：支持富文本原地红绿 Diff 审阅、OnlyOffice 10.0 原地协同、选区 AI 快捷栏与右键 AI 菜单。
- 全新全量传输加密与组织管理优化：覆盖全站 HTTP/WebSocket 且兼容 HTTP/HTTPS；会话升级为无遮罩自由浮窗；取消每人 10 个部门上限并内置应用商店 0.8.1。`

const fallbackEn = `## v1.12.0
- Added Task Custom Fields: global and project-level fields (9 types) with template presets, Kanban badges, inline table editing/subtotals, and AI / MCP / search integration.
- Upgraded AI Deep File Editing: inline red/green Diff for rich text, live OnlyOffice 10.0 collaboration, floating selection AI bars, and top-positioned AI context menus.
- Upgraded Transport Encryption & Department Management: full HTTP/WebSocket encryption over HTTP and HTTPS, modeless floating chat windows, unlimited department memberships, and bundled App Store 0.8.1.`

const { data, pending } = await useFetch<{ data?: { updateLog?: string, source?: string, lang?: string } }>('/api/changelog', {
  query: computed(() => ({ lang: locale.value === 'en' ? 'en' : 'zh' })),
  default: () => ({ data: { updateLog: '' } }),
})

const isFallback = computed(() => !data.value?.data?.updateLog?.trim())

const allSections = computed<string[]>(() => {
  const raw = data.value?.data?.updateLog?.trim()
  const md = raw || (locale.value === 'en' ? fallbackEn : fallbackZh)
  const parts = md.split(/\n(?=##\s+)/).map(s => s.trim()).filter(Boolean)
  return parts.length > 0 ? parts : [md]
})

const remainingCount = computed(() => Math.max(0, allSections.value.length - visibleCount.value))

const renderedHtml = computed(() => {
  const slice = allSections.value.slice(0, visibleCount.value).join('\n\n')
  return marked.parse(slice) as string
})

useSeoMeta({
  title: () => t('seo.logTitle'),
  description: () => t('seo.logDesc'),
})
</script>
