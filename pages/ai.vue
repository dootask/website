<template>
  <div>
    <!-- Hero AI Showcase (Transparent Canvas + Large H2 AI Mascot Centerpiece) -->
    <section class="pt-20 sm:pt-28 lg:pt-32 pb-16 sm:pb-24 px-5 sm:px-8">
      <div class="max-w-[1260px] mx-auto">
        <div class="max-w-[780px] mx-auto text-center mb-16 sm:mb-20">
          <!-- Signature H2 AI Mascot Emblem (click to chat) -->
          <div class="flex justify-center mb-10 sm:mb-12">
            <button
              type="button"
              class="group relative inline-flex items-center justify-center rounded-full border-0 bg-transparent p-0 outline-none cursor-pointer"
              :title="$t('aiWidget.launcherTooltip')"
              :aria-label="$t('aiWidget.launcherTooltip')"
              @click="openAssistant"
            >
              <AiMascotAvatar size="hero" interactive idle-float />
            </button>
          </div>
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-brand/25 bg-brand/10 text-[12px] font-semibold text-brand mb-6">
            <Sparkles class="w-3.5 h-3.5" />
            <span>{{ $t('nav.ai') }}</span>
          </span>
          <h1 class="text-[38px] sm:text-[56px] lg:text-[64px] font-bold tracking-[-0.04em] leading-[1.08] text-ink">
            {{ $t('ai.heroTitle') }}
          </h1>
          <p class="mt-6 sm:mt-7 text-[17px] sm:text-[18.5px] text-ink-2 max-w-[680px] mx-auto leading-[1.72]">
            {{ $t('ai.heroSub') }}
          </p>
        </div>

        <AppWindowFrame
          light-src="/screenshots/hero-ai.png"
          dark-src="/screenshots/hero-ai-dark.png"
          window-title="DooTask — AI 中心 · 员工团队"
          alt="DooTask AI Center"
          eager
        />
      </div>
    </section>

    <!-- 4 Real AI Capability Pillars (100% Real Light/Dark DooTask App Windows) -->
    <section class="py-20 sm:py-28 px-5 sm:px-8">
      <div class="max-w-[1320px] mx-auto space-y-24 sm:space-y-32">
        <div
          v-for="(pillar, idx) in pillars"
          :id="pillarMeta[pillar.imgKey]?.id"
          :key="idx"
          v-reveal
          class="scroll-mt-24"
        >
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div class="lg:col-span-5" :class="idx % 2 === 1 ? 'lg:order-2' : ''">
              <span class="dt-eyebrow-pill mb-5">{{ String(idx + 1).padStart(2, '0') }} · {{ pillar.eyebrow }}</span>
              <h2 class="text-[28px] sm:text-[36px] font-bold tracking-[-0.03em] leading-[1.16] text-ink mb-4">
                {{ pillar.title }}
              </h2>
              <p class="text-[15.5px] text-ink-2 leading-[1.76] mb-6">
                {{ pillar.desc }}
              </p>
              <ul class="space-y-3">
                <li
                  v-for="(pt, pIdx) in pillar.points"
                  :key="pIdx"
                  class="flex items-start gap-2.5 text-[14.5px] text-ink leading-relaxed"
                >
                  <Check class="w-4 h-4 text-brand mt-1 shrink-0" :stroke-width="2.2" />
                  <span>{{ pt }}</span>
                </li>
              </ul>
            </div>

            <div class="lg:col-span-7" :class="idx % 2 === 1 ? 'lg:order-1' : ''">
              <AppWindowFrame
                :light-src="pillarMeta[pillar.imgKey]?.light || '/screenshots/hero-ai.png'"
                :dark-src="pillarMeta[pillar.imgKey]?.dark || '/screenshots/hero-ai-dark.png'"
                :window-title="pillarMeta[pillar.imgKey]?.title || 'DooTask AI'"
                :alt="pillar.title"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Model Freedom -->
    <section id="models" v-reveal class="scroll-mt-24 py-24 px-5 sm:px-8 border-t border-line bg-bg-subtle/60">
      <div class="max-w-[960px] mx-auto text-center">
        <span class="dt-eyebrow-pill mb-5">{{ $t('navMenu.aiModelsTitle') }}</span>
        <h2 class="text-[30px] sm:text-[40px] font-bold tracking-[-0.035em] text-ink mb-4">
          {{ $t('ai.modelsTitle') }}
        </h2>
        <p class="text-[16px] text-ink-2 max-w-[620px] mx-auto leading-[1.7] mb-10">
          {{ $t('ai.modelsSub') }}
        </p>

        <div class="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          <span
            v-for="model in modelList"
            :key="model"
            class="px-4 py-2 rounded-xl bg-surface border border-line text-[13.5px] font-medium text-ink shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
          >
            {{ model }}
          </span>
        </div>

        <div class="flex flex-wrap items-center justify-center gap-3">
          <a
            :href="demoUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="dt-btn-primary inline-flex items-center justify-center gap-2 h-12 px-7 text-[15px] font-medium"
          >
            <span>{{ $t('home.ctaBtnPrimary') }}</span>
            <ArrowRight class="w-4 h-4" />
          </a>
          <a
            :href="docsPath('ai/overview')"
            class="dt-btn-secondary inline-flex items-center justify-center h-12 px-7 text-[15px] font-medium"
          >
            {{ $t('home.aiBtnSecondary') }}
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ArrowRight, Check, Sparkles } from 'lucide-vue-next'

const { t, tm, rt, locale } = useI18n()
const { demoUrl, docsPath } = useDooSite()
const { openAssistant } = useAiAssistant()
useSeoMeta({
  title: () => t('seo.aiTitle'),
  description: () => t('seo.aiDesc'),
})

interface AiPillar {
  eyebrow: string
  title: string
  desc: string
  points: string[]
  imgKey: string
}

const pillars = computed<AiPillar[]>(() =>
  (tm('ai.pillars') as AiPillar[]).map(p => ({
    eyebrow: rt(p.eyebrow),
    title: rt(p.title),
    desc: rt(p.desc),
    points: p.points.map(pt => rt(pt)),
    imgKey: rt(p.imgKey),
  })),
)

const pillarMeta: Record<string, { id: string; light: string; dark: string; title: string }> = {
  employee: {
    id: 'employees',
    light: '/screenshots/hero-ai.png',
    dark: '/screenshots/hero-ai-dark.png',
    title: 'DooTask — AI 中心 · 员工团队',
  },
  ppt: {
    id: 'ppt',
    light: '/screenshots/ai-ppt.png',
    dark: '/screenshots/ai-ppt.png',
    title: 'DooTask — AI 一键生成商务 PPT（OnlyOffice 10.0）',
  },
  excel: {
    id: 'models-panel',
    light: '/screenshots/story-models.png',
    dark: '/screenshots/story-models-dark.png',
    title: 'DooTask — AI 中心 · 模型来源',
  },
  assistant: {
    id: 'assistant',
    light: '/screenshots/ai-assistant.png',
    dark: '/screenshots/hero-assistant-dark.png',
    title: 'DooTask — AI 助手与晨间简报',
  },
}

const modelList = computed(() => locale.value === 'en'
  ? [
      'Doo AI (Ready Out of the Box)',
      'DeepSeek',
      'OpenAI / GPT',
      'Claude',
      'Gemini',
      'Alibaba Qwen',
      'Zhipu GLM',
      'Ollama (Local Private LLMs)',
      'vLLM / OpenAI-Compatible API',
    ]
  : [
      'Doo AI（开箱即用）',
      'DeepSeek',
      'OpenAI / GPT',
      'Claude',
      'Gemini',
      '通义千问 Qwen',
      '智谱 GLM',
      'Ollama 本地私有模型',
      'vLLM / OpenAI 兼容接口',
    ])
</script>
