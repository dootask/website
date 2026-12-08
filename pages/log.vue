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

const fallbackZh = `## v1.11.0
- 全新工作台视觉焕新：仪表盘、项目看板、甘特图、任务详情、即时通讯、云盘、日历与深色模式整体升级。
- 全新推出「AI 员工」：支持按角色配置记忆与关注点、三档权限控制、项目任务委派，以及晨报、逾期跟进等主动触达能力。
- 全格式 AI 文档深度协同：支持富文本红绿 Diff 审阅、OnlyOffice 10.0 原地改稿与 7 套+自定义配色整套 PPT 生成、Draw.io 32.8 与思维导图选区快捷 AI。`

const fallbackEn = `## v1.11.0
- Redesigned workspace across Dashboard, Kanban, Gantt, Task Details, Team Chat, Cloud Drive, Calendar, and Dark Mode.
- Launched Dedicated AI Employees with role-based memory, 3-tier permissions, task delegation, and proactive morning briefings.
- Full-format AI document collaboration across Rich Text (inline Diff), Markdown, Code, Mind Maps, Draw.io 32.8, and OnlyOffice 10.0 with themed PPT deck generation.`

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
