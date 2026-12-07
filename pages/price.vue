<template>
  <div>
    <!-- Hero -->
    <section class="pt-20 pb-14 sm:pt-28 sm:pb-18 text-center">
      <div class="max-w-[700px] mx-auto px-5 sm:px-8">
        <h1 class="text-[36px] sm:text-[52px] font-bold tracking-[-0.04em] leading-[1.1] text-ink mb-4">
          {{ $t('price.heroTitle') }}
        </h1>
        <p class="text-[16.5px] sm:text-[18px] text-ink-2">
          {{ $t('price.heroSub') }}
        </p>
      </div>
    </section>

    <!-- 3+1 Gallery Pricing (Signature Obsidian Pro Card) -->
    <section class="pb-24 sm:pb-28">
      <div class="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          <!-- Open Source -->
          <div class="rounded-[26px] bg-surface border border-line p-9 flex flex-col justify-between dt-card-shadow">
            <div>
              <h2 class="text-[18px] font-semibold text-ink mb-2">{{ $t('price.plans.open.name') }}</h2>
              <p class="text-[14px] text-ink-2 min-h-[44px] leading-relaxed">{{ $t('price.plans.open.desc') }}</p>
              <div class="text-[44px] font-bold tracking-[-0.03em] tabular-nums text-ink mt-7 mb-1">{{ $t('price.plans.open.price') }}</div>
              <div class="text-[13px] text-ink-3 mb-8">{{ $t('price.plans.open.unit') }}</div>
              <ul class="space-y-3.5 mb-9">
                <li v-for="feat in planFeatures('open')" :key="feat" class="flex items-start gap-2.5 text-[14px] text-ink-2">
                  <Check class="w-4 h-4 text-ink-3 shrink-0 mt-0.5" :stroke-width="2" />
                  <span>{{ feat }}</span>
                </li>
              </ul>
            </div>
            <a
              :href="docsPath('deploy/quickstart')"
              class="w-full h-11 rounded-full border border-line-strong bg-surface hover:bg-bg-subtle text-ink text-[14px] font-medium inline-flex items-center justify-center transition-colors"
            >
              {{ $t('price.plans.open.cta') }}
            </a>
          </div>

          <!-- Basic -->
          <div class="rounded-[26px] bg-surface border border-line p-9 flex flex-col justify-between dt-card-shadow">
            <div>
              <h2 class="text-[18px] font-semibold text-ink mb-2">{{ $t('price.plans.basic.name') }}</h2>
              <p class="text-[14px] text-ink-2 min-h-[44px] leading-relaxed">{{ $t('price.plans.basic.desc') }}</p>
              <div class="text-[44px] font-bold tracking-[-0.03em] tabular-nums text-ink mt-7 mb-1">{{ $t('price.plans.basic.price') }}</div>
              <div class="text-[13px] text-ink-3 mb-8">{{ $t('price.plans.basic.unit') }}</div>
              <ul class="space-y-3.5 mb-9">
                <li v-for="feat in planFeatures('basic')" :key="feat" class="flex items-start gap-2.5 text-[14px] text-ink-2">
                  <Check class="w-4 h-4 text-ink-3 shrink-0 mt-0.5" :stroke-width="2" />
                  <span>{{ feat }}</span>
                </li>
              </ul>
            </div>
            <button
              type="button"
              class="w-full h-11 rounded-full border border-line-strong bg-surface hover:bg-bg-subtle text-ink text-[14px] font-medium inline-flex items-center justify-center transition-colors cursor-pointer"
              @click="openConsult('buy')"
            >
              {{ $t('price.plans.basic.cta') }}
            </button>
          </div>

          <!-- Pro (Signature Obsidian Centerpiece) -->
          <div class="rounded-[26px] bg-[#101317] text-white border border-white/[0.12] p-9 flex flex-col justify-between relative shadow-[0_18px_40px_-20px_rgba(0,0,0,0.35)] dark:shadow-[0_24px_56px_-18px_rgba(0,0,0,0.75)] overflow-hidden">
            <div class="pointer-events-none absolute inset-x-0 top-0 h-28 bg-[radial-gradient(ellipse_at_top,rgba(123,201,94,0.22),transparent_70%)]" />
            <div class="relative">
              <div class="flex items-center justify-between gap-2 mb-2">
                <h2 class="text-[18px] font-semibold text-white">{{ $t('price.plans.pro.name') }}</h2>
                <span class="px-2.5 py-0.5 rounded-full bg-[#7BC95E]/20 text-[#9DE284] border border-[#7BC95E]/30 text-[11.5px] font-semibold">
                  {{ $t('price.recommended') }}
                </span>
              </div>
              <p class="text-[14px] text-[#9BA3B0] min-h-[44px] leading-relaxed">{{ $t('price.plans.pro.desc') }}</p>
              <div class="text-[44px] font-bold tracking-[-0.03em] tabular-nums text-white mt-7 mb-1">{{ $t('price.plans.pro.price') }}</div>
              <div class="text-[13px] text-[#9DE284] font-medium mb-8">{{ $t('price.plans.pro.unit') }}</div>
              <ul class="space-y-3.5 mb-9">
                <li v-for="feat in planFeatures('pro')" :key="feat" class="flex items-start gap-2.5 text-[14px] text-[#D1D6DF]">
                  <Check class="w-4 h-4 text-[#8ED673] shrink-0 mt-0.5" :stroke-width="2.2" />
                  <span>{{ feat }}</span>
                </li>
              </ul>
            </div>
            <button
              type="button"
              class="relative w-full h-11 rounded-full bg-white hover:bg-[#ECEEF1] text-[#0D0F12] text-[14px] font-semibold inline-flex items-center justify-center transition-colors cursor-pointer"
              @click="openConsult('buy')"
            >
              {{ $t('price.plans.pro.cta') }}
            </button>
          </div>
        </div>

        <!-- Enterprise Custom + Trial Strip -->
        <div class="mt-6 rounded-[22px] bg-surface border border-line p-7 sm:p-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 dt-card-shadow">
          <div>
            <h3 class="text-[17px] font-semibold text-ink mb-1">{{ $t('price.customTitle') }}</h3>
            <p class="text-[14px] text-ink-2">{{ $t('price.customSub') }}</p>
          </div>
          <div class="flex flex-wrap gap-3 shrink-0">
            <a
              :href="demoUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="h-10 px-5 rounded-full border border-line-strong bg-surface hover:bg-bg-subtle text-ink text-[13.5px] font-medium inline-flex items-center justify-center"
            >
              {{ $t('price.customTrial') }}
            </a>
            <button
              type="button"
              class="dt-btn-primary h-10 px-6 text-[13.5px] font-medium inline-flex items-center justify-center cursor-pointer"
              @click="openConsult('custom')"
            >
              {{ $t('price.customConsult') }}
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Comparison Table -->
    <section v-reveal class="py-20 sm:py-24 bg-bg-subtle border-y border-line">
      <div class="max-w-[1320px] mx-auto px-4 sm:px-8">
        <h2 class="text-[26px] sm:text-[36px] font-bold tracking-[-0.03em] text-ink text-center mb-3 sm:mb-12">
          {{ $t('price.compareTitle') }}
        </h2>
        <p class="sm:hidden text-center text-[12px] text-ink-3 mb-6">
          {{ locale === 'en' ? 'Swipe horizontally to compare all plans →' : '左右滑动对比全部版本 →' }}
        </p>

        <div class="rounded-2xl bg-surface border border-line overflow-x-auto dt-card-shadow">
          <table class="w-full min-w-[640px] sm:min-w-[760px] text-left border-collapse">
            <thead>
              <tr class="border-b border-line bg-bg-subtle/60">
                <th
                  v-for="(col, idx) in compareCols"
                  :key="col"
                  class="py-3.5 px-3.5 sm:py-4 sm:px-6 text-[12.5px] sm:text-[13.5px] font-semibold whitespace-nowrap"
                  :class="[
                    idx === 0
                      ? 'sticky left-0 z-20 bg-surface text-ink min-w-[132px] sm:min-w-[200px] shadow-[1px_0_0_var(--dt-line)] sm:shadow-none'
                      : 'text-center min-w-[84px] sm:min-w-[120px]',
                    idx === 3 ? 'text-brand bg-brand/[0.05] dark:bg-brand/[0.10]' : 'text-ink',
                  ]"
                >
                  {{ col }}
                </th>
              </tr>
            </thead>
            <tbody>
              <template v-for="group in compareGroups" :key="group.title">
                <tr class="bg-bg-subtle/50 border-b border-line">
                  <td colspan="5" class="py-2.5 px-3.5 sm:py-3 sm:px-6 text-[11.5px] sm:text-[12px] font-semibold uppercase tracking-wider text-ink-3">
                    <span class="sticky left-3.5 sm:left-6 inline-block whitespace-nowrap">
                      {{ group.title }}
                    </span>
                  </td>
                </tr>
                <tr v-for="row in group.rows" :key="row[0]" class="border-b border-line last:border-b-0 hover:bg-bg-subtle/25 transition-colors">
                  <td class="sticky left-0 z-10 bg-surface py-3 px-3.5 sm:py-3.5 sm:px-6 text-[13px] sm:text-[14px] font-medium text-ink shadow-[1px_0_0_var(--dt-line)] sm:shadow-none">
                    {{ row[0] }}
                  </td>
                  <td
                    v-for="(cell, cIdx) in row.slice(1)"
                    :key="cIdx"
                    class="py-3 px-3.5 sm:py-3.5 sm:px-6 text-[12.5px] sm:text-[13.5px] text-center whitespace-nowrap"
                    :class="cIdx === 2 ? 'font-semibold text-brand bg-brand/[0.04] dark:bg-brand/[0.08]' : 'text-ink-2'"
                  >
                    {{ cell }}
                  </td>
                </tr>
              </template>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- Education / Nonprofit / Creator Welfare -->
    <section v-reveal class="py-24 sm:py-32">
      <div class="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div class="text-center max-w-[620px] mx-auto mb-14">
          <h2 class="text-[28px] sm:text-[36px] font-bold tracking-[-0.03em] text-ink mb-3">
            {{ $t('price.welfareTitle') }}
          </h2>
          <p class="text-[15.5px] text-ink-2">{{ $t('price.welfareSub') }}</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            v-for="item in welfareItems"
            :key="item.title"
            class="rounded-[22px] bg-surface border border-line p-8 flex flex-col justify-between gap-7 dt-card-shadow"
          >
            <div>
              <h3 class="text-[18px] font-semibold text-ink mb-2.5">{{ item.title }}</h3>
              <p class="text-[14.5px] text-ink-2 leading-[1.75]">{{ item.desc }}</p>
            </div>
            <button
              type="button"
              class="self-start text-[14px] font-semibold text-ink hover:text-brand-deep transition-colors cursor-pointer"
              @click="openConsult('welfare')"
            >
              {{ item.cta }} →
            </button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { Check } from 'lucide-vue-next'

const { t, tm, rt, locale } = useI18n()
const { demoUrl, docsPath } = useDooSite()
const { openConsult } = useConsultModal()

function planFeatures(key: 'open' | 'basic' | 'pro') {
  const raw = tm(`price.plans.${key}.features`) as string[]
  return Array.isArray(raw) ? raw.map((f) => rt(f)) : []
}

const compareCols = computed(() => {
  const raw = tm('price.compareCols') as string[]
  return Array.isArray(raw) ? raw.map((c) => rt(c)) : []
})

const compareGroups = computed(() => {
  const raw = tm('price.compareGroups') as Array<{ title: string; rows: string[][] }>
  if (!Array.isArray(raw)) return []
  return raw.map((g) => ({
    title: rt(g.title),
    rows: Array.isArray(g.rows) ? g.rows.map((r) => r.map((c) => rt(c))) : [],
  }))
})

const welfareItems = computed(() => {
  const raw = tm('price.welfareItems') as Array<{ title: string; desc: string; cta: string }>
  return Array.isArray(raw)
    ? raw.map((w) => ({ title: rt(w.title), desc: rt(w.desc), cta: rt(w.cta) }))
    : []
})

useSeoMeta({
  title: () => t('seo.priceTitle'),
  description: () => t('seo.priceDesc'),
  ogTitle: () => t('seo.priceTitle'),
  ogDescription: () => t('seo.priceDesc'),
})
</script>
