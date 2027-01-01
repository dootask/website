<template>
  <div
    ref="frameRef"
    class="relative w-full overflow-hidden transition-all duration-300"
    :class="[
      framed
        ? ['rounded-[10px] sm:rounded-[14px] lg:rounded-[16px]', isDarkFrame ? 'dt-app-window-dark bg-[#0F0F11]' : 'dt-app-window-light bg-white']
        : 'rounded-[10px] sm:rounded-[14px] border border-line bg-bg-subtle',
      frameClass || aspectClass || 'aspect-[16/10]',
    ]"
  >
    <!-- Desktop (sm+): 1:1 Vector DOM Showcase (top-anchored crop when shorter than 16:10) -->
    <div
      :data-rendered-theme="isDarkFrame ? 'dark' : 'light'"
      class="hidden sm:block relative w-full h-full overflow-hidden pointer-events-none select-none"
      :class="!forceDark ? 'dt-theme-sync transition-opacity duration-150' : ''"
    >
      <HeroDashboardView
        v-if="view === 'dashboard'"
        :is-dark="isDarkFrame"
        :is-en="isEnStage"
        :embedded="true"
      />
      <HeroKanbanView
        v-else-if="view === 'kanban'"
        :is-dark="isDarkFrame"
        :is-en="isEnStage"
        :embedded="true"
      />
      <HeroGanttView
        v-else-if="view === 'gantt'"
        :is-dark="isDarkFrame"
        :is-en="isEnStage"
        :embedded="true"
      />
      <HeroImView
        v-else-if="view === 'im'"
        :is-dark="isDarkFrame"
        :is-en="isEnStage"
        :embedded="true"
      />
      <HeroAiCenterView
        v-else-if="view === 'ai'"
        :is-dark="isDarkFrame"
        :is-en="isEnStage"
        :embedded="true"
      />
      <HeroAiModelsView
        v-else-if="view === 'ai-models'"
        :is-dark="isDarkFrame"
        :is-en="isEnStage"
        :embedded="true"
      />
      <HeroFilesView
        v-else-if="view === 'files'"
        :is-dark="isDarkFrame"
        :is-en="isEnStage"
        :embedded="true"
      />
      <HeroCalendarView
        v-else-if="view === 'calendar'"
        :is-dark="isDarkFrame"
        :is-en="isEnStage"
        :embedded="true"
      />
      <HeroCrmView
        v-else-if="view === 'crm'"
        :is-dark="isDarkFrame"
        :is-en="isEnStage"
        :embedded="true"
      />
      <HeroApproveView
        v-else-if="view === 'approve'"
        :is-dark="isDarkFrame"
        :is-en="isEnStage"
        :embedded="true"
      />
      <HeroKpiView
        v-else-if="view === 'kpi'"
        :is-dark="isDarkFrame"
        :is-en="isEnStage"
        :embedded="true"
      />
      <HeroAppsView
        v-else-if="view === 'apps'"
        :is-dark="isDarkFrame"
        :is-en="isEnStage"
        :embedded="true"
      />
      <HeroPayslipView
        v-else-if="view === 'payslip'"
        :is-dark="isDarkFrame"
        :is-en="isEnStage"
        :embedded="true"
      />
      <HeroSearchView
        v-else-if="view === 'search'"
        :is-dark="isDarkFrame"
        :is-en="isEnStage"
        :embedded="true"
      />
      <HeroPptView
        v-else-if="view === 'ppt'"
        :is-dark="isDarkFrame"
        :is-en="isEnStage"
        :embedded="true"
        ppt-theme="emerald"
      />
      <template v-else-if="view === 'doc-ai'">
        <HeroDocView
          :is-dark="isDarkFrame"
          :is-en="isEnStage"
          :embedded="true"
          :diff-applied="false"
        />
        <div
          class="pointer-events-none absolute top-0 left-0 z-30 w-[1320px] h-[825px] origin-top-left"
          :style="{ transform: `scale(${overlayScale})` }"
        >
          <HeroAiPopover
            :is-dark="isDarkFrame"
            :is-en="isEnStage"
            scene="doc"
            :stage="1"
          />
        </div>
      </template>
      <template v-else-if="view === 'assistant'">
        <HeroKanbanView
          :is-dark="isDarkFrame"
          :is-en="isEnStage"
          :embedded="true"
        />
        <div
          class="pointer-events-none absolute top-0 left-0 z-30 w-[1320px] h-[825px] origin-top-left"
          :style="{ transform: `scale(${overlayScale})` }"
        >
          <HeroAiPopover
            :is-dark="isDarkFrame"
            :is-en="isEnStage"
            scene="kanban"
            :stage="3"
          />
        </div>
      </template>
    </div>

    <!-- Mobile (<sm): Crisp Retina Screenshot Fallback (tap to zoom fullscreen) -->
    <button
      type="button"
      class="sm:hidden relative block w-full h-full p-0 border-0 bg-transparent text-left cursor-zoom-in"
      :aria-label="alt"
      @click="openLightbox(activeImgSrc, alt, { mobileOnly: true })"
    >
      <img
        :src="activeImgSrc"
        :alt="alt"
        :loading="eager ? 'eager' : 'lazy'"
        class="w-full h-full object-cover object-top block select-none"
      >
      <span
        class="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-black/48 text-white/92 backdrop-blur-xs shadow-sm"
        aria-hidden="true"
      >
        <ZoomIn class="w-3.5 h-3.5" :stroke-width="2" />
      </span>
    </button>
  </div>
</template>

<script setup lang="ts">
import { ZoomIn } from 'lucide-vue-next'
import { isZhLocale } from '~/utils/locales'
import HeroAiCenterView from './HeroAiCenterView.vue'
import HeroAiModelsView from './HeroAiModelsView.vue'
import HeroAiPopover from './HeroAiPopover.vue'
import HeroApproveView from './HeroApproveView.vue'
import HeroAppsView from './HeroAppsView.vue'
import HeroCalendarView from './HeroCalendarView.vue'
import HeroCrmView from './HeroCrmView.vue'
import HeroDashboardView from './HeroDashboardView.vue'
import HeroDocView from './HeroDocView.vue'
import HeroFilesView from './HeroFilesView.vue'
import HeroGanttView from './HeroGanttView.vue'
import HeroImView from './HeroImView.vue'
import HeroKanbanView from './HeroKanbanView.vue'
import HeroKpiView from './HeroKpiView.vue'
import HeroPayslipView from './HeroPayslipView.vue'
import HeroPptView from './HeroPptView.vue'
import HeroSearchView from './HeroSearchView.vue'

export type HeroStageViewKey =
  | 'dashboard'
  | 'kanban'
  | 'gantt'
  | 'im'
  | 'ai'
  | 'ai-models'
  | 'files'
  | 'calendar'
  | 'crm'
  | 'approve'
  | 'kpi'
  | 'apps'
  | 'payslip'
  | 'search'
  | 'ppt'
  | 'doc-ai'
  | 'assistant'

const props = withDefaults(
  defineProps<{
    view: HeroStageViewKey
    lightSrc: string
    darkSrc?: string
    forceDark?: boolean
    alt?: string
    eager?: boolean
    framed?: boolean
    aspectClass?: string
    frameClass?: string
  }>(),
  {
    darkSrc: '',
    forceDark: false,
    alt: 'DooTask',
    eager: false,
    framed: true,
    aspectClass: 'aspect-[16/10]',
    frameClass: '',
  },
)

const { locale } = useI18n()
const { isDark } = useThemeMode()
const { resolveScreenshot } = useLocalizedScreenshot()
const { openLightbox } = useImageLightbox()

const isDarkFrame = computed(() => props.forceDark || isDark.value)
const isEnStage = computed(() => !isZhLocale(locale.value))
const activeImgSrc = computed(() => resolveScreenshot(props.lightSrc, props.darkSrc, props.forceDark))

const frameRef = ref<HTMLElement | null>(null)
const overlayScale = ref(1)
let resizeObserver: ResizeObserver | null = null

function updateOverlayScale() {
  if (!frameRef.value) return
  const w = frameRef.value.clientWidth
  if (w > 0) overlayScale.value = w / 1320
}

onMounted(() => {
  updateOverlayScale()
  if (typeof ResizeObserver !== 'undefined' && frameRef.value) {
    resizeObserver = new ResizeObserver(updateOverlayScale)
    resizeObserver.observe(frameRef.value)
  }
  window.addEventListener('resize', updateOverlayScale, { passive: true })
})

onUnmounted(() => {
  if (resizeObserver) resizeObserver.disconnect()
  window.removeEventListener('resize', updateOverlayScale)
})
</script>
