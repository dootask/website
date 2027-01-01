<template>
  <div>
    <!-- Hero -->
    <section class="pt-16 sm:pt-24 pb-16 px-5 sm:px-8">
      <div class="max-w-[1320px] mx-auto">
        <div class="max-w-[780px]">
          <span class="dt-eyebrow-pill mb-5">{{ $t('nav.product') }}</span>
          <h1 class="text-[36px] sm:text-[56px] font-bold tracking-[-0.04em] leading-[1.08] text-ink">
            {{ $t('product.heroTitle') }}
          </h1>
          <p class="mt-5 text-[17px] sm:text-[18.5px] text-ink-2 leading-[1.7] max-w-[660px]">
            {{ $t('product.heroSub') }}
          </p>
        </div>

        <div class="mt-8 flex flex-wrap items-center gap-2">
          <a
            v-for="mod in moduleList"
            :key="mod.id"
            :href="`#${mod.id}`"
            class="px-3.5 py-1.5 rounded-xl bg-bg-subtle border border-line text-[13px] font-medium text-ink-2 hover:text-ink hover:border-line-strong transition-colors"
          >
            {{ $t(`product.modules.${mod.key}.eyebrow`) }}
          </a>
          <a href="#apps" class="px-3.5 py-1.5 rounded-xl bg-bg-subtle border border-line text-[13px] font-medium text-ink-2 hover:text-ink hover:border-line-strong transition-colors">
            {{ $t('navMenu.appsTitle') }}
          </a>
          <a href="#security" class="px-3.5 py-1.5 rounded-xl bg-bg-subtle border border-line text-[13px] font-medium text-ink-2 hover:text-ink hover:border-line-strong transition-colors">
            {{ $t('navMenu.securityTitle') }}
          </a>
        </div>
      </div>
    </section>

    <!-- 5 Core Modules (100% Real Light/Dark AppWindowFrames) -->
    <section class="pb-20 px-5 sm:px-8">
      <div class="max-w-[1320px] mx-auto space-y-24 sm:space-y-32">
        <div
          v-for="(mod, idx) in moduleList"
          :id="mod.id"
          :key="mod.key"
          v-reveal
          class="scroll-mt-24"
        >
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-8">
            <div class="lg:col-span-6">
              <div class="flex items-center gap-2.5 mb-4">
                <span class="dt-eyebrow-pill">{{ String(idx + 1).padStart(2, '0') }} · {{ $t(`product.modules.${mod.key}.eyebrow`) }}</span>
              </div>
              <h2 class="text-[28px] sm:text-[38px] font-bold tracking-[-0.03em] leading-[1.15] text-ink">
                {{ $t(`product.modules.${mod.key}.title`) }}
              </h2>
            </div>
            <div class="lg:col-span-6">
              <p class="text-[15.5px] sm:text-[16.5px] text-ink-2 leading-[1.75]">
                {{ $t(`product.modules.${mod.key}.desc`) }}
              </p>
            </div>
          </div>

          <HeroStageFrame
            :view="mod.view"
            :light-src="mod.lightImg"
            :dark-src="mod.darkImg"
            :alt="$t(`product.modules.${mod.key}.title`)"
            :eager="idx === 0"
          />
        </div>
      </div>
    </section>

    <!-- App Ecosystem Showcase (100% Real Light + Dark App Screenshots) -->
    <section id="apps" v-reveal class="scroll-mt-24 py-24 sm:py-28 px-5 sm:px-8 border-t border-line bg-bg-subtle/60">
      <div class="max-w-[1320px] mx-auto">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div class="max-w-[600px]">
            <span class="dt-eyebrow-pill mb-4">{{ $t('navMenu.appsTitle') }}</span>
            <h2 class="text-[30px] sm:text-[40px] font-bold tracking-[-0.035em] leading-[1.12] text-ink">
              {{ $t('product.appsTitle') }}
            </h2>
          </div>
          <div class="max-w-[420px]">
            <p class="text-[15.5px] text-ink-2 leading-[1.7] mb-4">
              {{ $t('product.appsSub') }}
            </p>
            <a
              :href="appstoreUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="dt-btn-primary inline-flex items-center gap-1.5 h-10 px-5 text-[14px] font-medium"
            >
              <span>{{ $t('nav.visitAppstore') }}</span>
              <ArrowRight class="w-4 h-4" />
            </a>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          <div v-for="shot in appShowcases" :key="shot.lightImg" class="dt-bento-card overflow-hidden flex flex-col">
            <div
              class="relative bg-bg-subtle border-b border-line overflow-hidden aspect-[16/10] max-sm:cursor-zoom-in"
              @click="openLightbox(resolveScreenshot(shot.lightImg, shot.darkImg), shot.title, { mobileOnly: true })"
            >
              <img
                :src="resolveScreenshot(shot.lightImg, shot.darkImg)"
                :alt="shot.title"
                loading="lazy"
                class="w-full h-full object-cover object-left-top block"
              />
              <span
                class="sm:hidden pointer-events-none absolute right-2.5 bottom-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-black/48 text-white/92 backdrop-blur-xs shadow-sm"
                aria-hidden="true"
              >
                <ZoomIn class="w-3.5 h-3.5" :stroke-width="2" />
              </span>
            </div>
            <div class="px-5 py-4 flex-1">
              <h3 class="text-[16px] font-semibold text-ink mb-1">{{ shot.title }}</h3>
              <p class="text-[13.5px] text-ink-2 leading-relaxed">{{ shot.desc }}</p>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line rounded-2xl overflow-hidden border border-line">
          <div
            v-for="(app, idx) in appsList"
            :key="idx"
            class="p-6 bg-surface"
          >
            <div class="w-9 h-9 rounded-xl bg-bg-subtle border border-line flex items-center justify-center mb-4 text-ink">
              <component :is="appIcons[idx % appIcons.length]" class="w-[18px] h-[18px]" :stroke-width="1.7" />
            </div>
            <h3 class="text-[15px] font-semibold text-ink mb-1.5">{{ app.name }}</h3>
            <p class="text-[13.5px] text-ink-2 leading-[1.65]">{{ app.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Security & Self-Hosting Obsidian Band -->
    <section id="security" class="scroll-mt-24 px-5 sm:px-8 py-16">
      <div class="dt-theater-section max-w-[1320px] mx-auto rounded-[28px] sm:rounded-[32px] py-14 sm:py-16 lg:py-20 px-6 sm:px-10 lg:px-12 border border-white/[0.08]">
        <div class="max-w-[1260px] mx-auto">
          <h2 class="text-[30px] sm:text-[42px] font-bold tracking-[-0.035em] text-white mb-12 max-w-[540px]">
            {{ $t('product.securityTitle') }}
          </h2>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div
              v-for="(item, idx) in securityItems"
              :key="idx"
              class="p-7 rounded-2xl bg-white/[0.04] border border-white/[0.08]"
            >
              <div class="w-10 h-10 rounded-xl bg-white/[0.08] flex items-center justify-center mb-5 text-[#86EFAC]">
                <component :is="secIcons[idx]" class="w-5 h-5" :stroke-width="1.65" />
              </div>
              <h3 class="text-[17px] font-semibold text-white mb-2.5">{{ item.title }}</h3>
              <p class="text-[14px] text-[#A1A1AA] leading-[1.72]">{{ item.desc }}</p>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-3">
            <a
              :href="demoUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-white text-[#111111] text-[14.5px] font-semibold hover:bg-[#E4E4E7] transition-colors"
            >
              <span>{{ $t('home.ctaBtnPrimary') }}</span>
              <ArrowRight class="w-4 h-4" />
            </a>
            <button
              type="button"
              class="inline-flex items-center justify-center h-11 px-6 rounded-xl border border-white/15 bg-white/[0.05] text-white text-[14.5px] font-medium hover:bg-white/[0.1] transition-colors cursor-pointer"
              @click="openConsult('contact')"
            >
              {{ $t('home.ctaBtnSecondary') }}
            </button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  CheckSquare,
  GitBranch,
  KeyRound,
  Package,
  RefreshCw,
  Search,
  Server,
  Sparkles,
  Target,
  ZoomIn,
} from 'lucide-vue-next'
import HeroStageFrame, { type HeroStageViewKey } from '~/components/hero-stage/HeroStageFrame.vue'

const { t, tm, rt } = useI18n()
const { demoUrl, appstoreUrl } = useDooSite()
const { openConsult } = useConsultModal()
const { resolveScreenshot } = useLocalizedScreenshot()
const { openLightbox } = useImageLightbox()

useSeoMeta({
  title: () => t('seo.productTitle'),
  description: () => t('seo.productDesc'),
})

const moduleList: Array<{ id: string; key: string; view: HeroStageViewKey; lightImg: string; darkImg: string }> = [
  { id: 'workspace', key: 'dashboard', view: 'dashboard', lightImg: '/screenshots/dashboard.png', darkImg: '/screenshots/hero-dashboard-dark.png' },
  { id: 'projects', key: 'projects', view: 'gantt', lightImg: '/screenshots/gantt.png', darkImg: '/screenshots/hero-gantt-dark.png' },
  { id: 'im', key: 'im', view: 'im', lightImg: '/screenshots/im.png', darkImg: '/screenshots/hero-im-dark.png' },
  { id: 'files', key: 'files', view: 'files', lightImg: '/screenshots/files.png', darkImg: '/screenshots/hero-files-dark.png' },
  { id: 'themes', key: 'dark', view: 'calendar', lightImg: '/screenshots/calendar.png', darkImg: '/screenshots/calendar-dark.png' },
]

const appShowcaseImages = [
  { lightImg: '/screenshots/app-okr.png', darkImg: '/screenshots/app-okr-dark.png' },
  { lightImg: '/screenshots/app-approve.png', darkImg: '/screenshots/app-approve-dark.png' },
  { lightImg: '/screenshots/app-crm.png', darkImg: '/screenshots/app-crm-dark.png' },
  { lightImg: '/screenshots/app-asset.png', darkImg: '/screenshots/app-asset-dark.png' },
  { lightImg: '/screenshots/app-kpi.png', darkImg: '/screenshots/app-kpi-dark.png' },
  { lightImg: '/screenshots/app-search.png', darkImg: '/screenshots/app-search-dark.png' },
]

const appShowcases = computed(() =>
  (tm('product.appShowcases') as Array<{ title: string; desc: string }>).map((item, idx) => ({
    ...appShowcaseImages[idx],
    title: rt(item.title),
    desc: rt(item.desc),
  })),
)

const appIcons = [Sparkles, CheckSquare, Target, Search, Briefcase, Package, BarChart3, GitBranch]
const secIcons = [Server, RefreshCw, KeyRound]

const appsList = computed(() =>
  (tm('product.apps') as Array<{ name: string; desc: string }>).map(item => ({
    name: rt(item.name),
    desc: rt(item.desc),
  })),
)

const securityItems = computed(() =>
  (tm('product.securityItems') as Array<{ title: string; desc: string }>).map(item => ({
    title: rt(item.title),
    desc: rt(item.desc),
  })),
)
</script>
