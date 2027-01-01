<template>
  <div>
    <!-- Automated macOS Desktop Stage · 1320×825 Native Canvas Auto-Scaled (16:10 Locked · Click to Pause/Resume) -->
    <div
      ref="stageOuterRef"
      class="relative w-full aspect-[16/10] rounded-[12px] sm:rounded-[16px] lg:rounded-[18px] overflow-hidden select-none transition-colors cursor-pointer bg-[#DFE4EC] dark:bg-[#111214]"
      @click="togglePause"
    >
      <div
        :data-rendered-theme="isDark ? 'dark' : 'light'"
        class="dt-theme-sync absolute top-0 left-0 w-[1320px] h-[825px] origin-top-left transition-opacity duration-150"
        :style="{ transform: `scale(${stageScale})` }"
      >
        <!-- Soft Architectural Studio Desktop Wallpaper -->
        <div
          class="pointer-events-none absolute inset-0"
          :style="isDark
            ? 'background: radial-gradient(ellipse 72% 58% at 18% 15%, rgba(82,173,54,0.14), transparent 58%), radial-gradient(ellipse 68% 58% at 86% 85%, rgba(99,102,241,0.12), transparent 58%), linear-gradient(145deg, #17181D 0%, #101114 48%, #0B0B0D 100%);'
            : 'background: radial-gradient(ellipse 75% 60% at 18% 12%, rgba(132,197,106,0.20), transparent 58%), radial-gradient(ellipse 70% 60% at 86% 84%, rgba(133,172,255,0.22), transparent 58%), linear-gradient(145deg, #D9E0E9 0%, #EAEEF3 52%, #DCE2EA 100%);'"
        />

        <!-- Authentic macOS Top Menu Bar -->
        <div
          class="relative z-20 h-7 px-5 flex items-center justify-between text-[11px] font-medium backdrop-blur-md border-b"
          :class="isDark
            ? 'bg-black/45 border-white/[0.08] text-white/85'
            : 'bg-white/65 border-black/[0.06] text-[#1F2329]/85'"
        >
          <div class="flex items-center gap-3.5">
            <span class="inline-flex items-center justify-center w-3.5 h-3.5 rounded-[4px] bg-[#84C56A] text-white text-[8.5px] font-bold leading-none shrink-0">
              D
            </span>
            <span class="font-semibold">DooTask</span>
            <span class="inline opacity-70">{{ isEnDemo ? 'File' : '文件' }}</span>
            <span class="inline opacity-70">{{ isEnDemo ? 'Edit' : '编辑' }}</span>
            <span class="inline opacity-70">{{ isEnDemo ? 'View' : '视图' }}</span>
            <span class="inline opacity-70">{{ isEnDemo ? 'Projects' : '项目' }}</span>
            <span class="inline opacity-70">{{ isEnDemo ? 'Window' : '窗口' }}</span>
            <span class="inline opacity-70">{{ isEnDemo ? 'Help' : '帮助' }}</span>
          </div>

          <div class="flex items-center gap-3">
            <span class="inline-flex items-center gap-1.5 opacity-85">
              <span class="w-1.5 h-1.5 rounded-full bg-[#84C56A]" />
              <span>{{ isEnDemo ? `AI Brief · ${taskDone ? 1 : 2} due today` : `AI 简报 · 今日 ${taskDone ? 1 : 2} 项到期` }}</span>
            </span>
            <span class="inline-flex items-center gap-2 opacity-70">
              <Wifi class="w-3.5 h-3.5" />
              <Search class="w-3 h-3" />
            </span>
            <span class="opacity-80 dt-tabular">{{ isEnDemo ? 'Thu 09:55' : '周四 09:55' }}</span>
          </div>
        </div>

        <!-- Desktop Canvas Area -->
        <div ref="stageCanvasRef" class="relative z-10 h-[797px] flex items-center justify-center">
          <!-- Centered 16:10 Pixel-Faithful DooTask Desktop Application Window (1200×750 = 1320×825 × 0.9091) -->
          <div
            class="relative w-[1200px] h-[750px] rounded-[14px] overflow-hidden transition-shadow duration-300"
            :class="isDark
              ? 'dt-app-window-dark bg-[#0F0F11] text-[#F2F2F2]'
              : 'dt-app-window-light bg-[#FFFFFF] text-[#1F2329]'"
          >
            <!-- 1:1 Embedded Views (reuse exact Hero views & dedicated live demo views) -->
            <div class="pointer-events-none w-full h-full">
              <HeroDashboardView
                v-if="activeView === 'dashboard'"
                :is-dark="isDark"
                :is-en="isEnDemo"
                :embedded="true"
                :demo-hover-target="cursorHoverTarget"
                :demo-task-done="taskDone"
              />
              <HeroKanbanView
                v-else-if="activeView === 'project'"
                :is-dark="isDark"
                :is-en="isEnDemo"
                :embedded="true"
                :demo-hover-target="cursorHoverTarget"
              />
              <HeroFilesView
                v-else-if="activeView === 'files'"
                :is-dark="isDark"
                :is-en="isEnDemo"
                :embedded="true"
                :demo-hover-target="cursorHoverTarget"
              />
              <HeroDocView
                v-else-if="activeView === 'doc'"
                :is-dark="isDark"
                :is-en="isEnDemo"
                :embedded="true"
                :diff-applied="docDiffApplied"
              />
              <HeroPptView
                v-else
                :is-dark="isDark"
                :is-en="isEnDemo"
                :embedded="true"
                :ppt-theme="pptTheme"
                :demo-hover-target="cursorHoverTarget"
              />
            </div>

            <!-- Subtle Focus Dim When Overlapping AI Assistant Opens -->
            <div
              class="pointer-events-none absolute inset-0 z-20 transition-opacity duration-500"
              :class="aiPopoverOpen
                ? (isDark ? 'bg-black/26 opacity-100' : 'bg-black/[0.06] opacity-100')
                : 'opacity-0'"
            />

            <!-- 1:1 Scaled AI Assistant Floating Popover Overlay (shares exact 1320×825 coordinate space) -->
            <div
              class="pointer-events-none absolute top-0 left-0 z-30 w-[1320px] h-[825px] origin-top-left"
              style="transform: scale(0.909091)"
            >
              <Transition
                enter-active-class="transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                enter-from-class="opacity-0 translate-y-6 scale-95"
                enter-to-class="opacity-100 translate-y-0 scale-100"
                leave-active-class="transition duration-300 ease-in"
                leave-from-class="opacity-100 translate-y-0 scale-100"
                leave-to-class="opacity-0 translate-y-4 scale-95"
              >
                <HeroAiPopover
                  v-if="aiPopoverOpen"
                  :is-dark="isDark"
                  :is-en="isEnDemo"
                  :scene="aiScene"
                  :stage="popoverStage"
                  :diff-applied="docDiffApplied"
                  :ppt-theme="pptTheme"
                  :demo-hover-target="cursorHoverTarget"
                />
              </Transition>
            </div>
          </div>

          <!-- Animated macOS Pointer Cursor (Sub-Pixel DOM Targeting via [data-demo-target]) -->
          <div
            class="pointer-events-none block absolute z-40"
            :style="{
              left: `${cursorPos.x}%`,
              top: `${cursorPos.y}%`,
              transition: 'left 0.72s cubic-bezier(0.22, 1, 0.36, 1), top 0.72s cubic-bezier(0.22, 1, 0.36, 1)',
            }"
          >
            <span
              v-if="cursorClicking"
              class="absolute -left-2.5 -top-2.5 w-6 h-6 rounded-full border-2 border-[#84C56A] animate-ping"
            />
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              class="drop-shadow-[0_4px_10px_rgba(0,0,0,0.42)] transition-transform duration-150"
              :class="cursorClicking ? 'scale-90' : 'scale-100'"
            >
              <path
                d="M4.5 3.2L4.5 19.6L8.9 15.6L12.1 21.8L14.7 20.5L11.5 14.3L17.4 14.3L4.5 3.2Z"
                fill="#111113"
                stroke="#FFFFFF"
                stroke-width="1.6"
                stroke-linejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>

    <!-- Centered External Playback & Scene Switcher Pill (Clean Below Hero Stage · 36px Fixed Slot) -->
    <div class="mt-4 h-9 flex items-center justify-center">
      <div
        class="inline-flex items-center gap-1.5 h-[34px] px-2 max-w-full rounded-full bg-bg-subtle border border-line text-[12px] font-medium leading-none"
      >
        <button
          type="button"
          class="inline-flex items-center justify-center w-6 h-6 rounded-full cursor-pointer text-ink-2 hover:text-ink transition-colors shrink-0"
          :aria-label="isPaused ? 'Resume walkthrough' : 'Pause walkthrough'"
          @click="togglePause"
        >
          <Play v-if="isPaused" class="w-3.5 h-3.5 fill-current block" />
          <Pause v-else class="w-3.5 h-3.5 fill-current block" />
        </button>

        <span class="w-px h-3.5 bg-line shrink-0" />

        <div class="inline-flex items-center gap-1 min-w-0">
          <button
            v-for="sc in scenePills"
            :key="sc.id"
            type="button"
            class="h-[24px] px-2 sm:px-2.5 rounded-full inline-flex items-center justify-center gap-1.5 text-[11.5px] leading-none whitespace-nowrap transition-all cursor-pointer shrink-0"
            :class="activeSceneIdx === sc.idx
              ? 'bg-surface dark:bg-[#27272B] text-ink dark:text-white font-semibold shadow-[0_1px_3px_rgba(0,0,0,0.08)] dark:shadow-none'
              : 'text-ink-2 hover:text-ink'"
            @click="jumpToScene(sc.startBeat)"
          >
            <span
              class="w-1.5 h-1.5 rounded-full shrink-0"
              :class="activeSceneIdx === sc.idx ? 'bg-[#7AC060]' : 'bg-current opacity-35'"
            />
            <span class="leading-none sm:hidden">{{ isEnDemo ? sc.shortEn : sc.shortZh }}</span>
            <span class="leading-none hidden sm:inline">{{ isEnDemo ? sc.en : sc.zh }}</span>
          </button>
        </div>

        <span v-if="isPaused" class="text-[11px] text-[#5E9E48] font-semibold leading-none whitespace-nowrap pr-1.5 shrink-0">
          {{ isEnDemo ? 'Paused' : '已暂停' }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Pause, Play, Search, Wifi } from 'lucide-vue-next'
import HeroAiPopover from './hero-stage/HeroAiPopover.vue'
import HeroDashboardView from './hero-stage/HeroDashboardView.vue'
import HeroDocView from './hero-stage/HeroDocView.vue'
import HeroFilesView from './hero-stage/HeroFilesView.vue'
import HeroKanbanView from './hero-stage/HeroKanbanView.vue'
import HeroPptView from './hero-stage/HeroPptView.vue'
import { isZhLocale } from '~/utils/locales'

const { locale } = useI18n()
const isEnDemo = computed(() => !isZhLocale(locale.value))
const { isDark } = useThemeMode()

const stageOuterRef = ref<HTMLElement | null>(null)
const stageCanvasRef = ref<HTMLElement | null>(null)
const STAGE_BASE_W = 1320
const stageScale = ref(1)
let resizeObserver: ResizeObserver | null = null

function updateStageScale() {
  const el = stageOuterRef.value
  if (!el) return
  const w = el.clientWidth
  if (w > 0) {
    stageScale.value = Math.min(1, w / STAGE_BASE_W)
  }
}

const isPaused = ref(false)
const activeView = ref<'dashboard' | 'project' | 'files' | 'doc' | 'ppt'>('dashboard')
const aiScene = ref<'kanban' | 'doc' | 'ppt'>('kanban')
const taskDone = ref(false)
const docDiffApplied = ref(false)
const pptTheme = ref<'emerald' | 'obsidian'>('emerald')
const aiPopoverOpen = ref(false)
const aiStage = ref<0 | 1 | 2 | 3>(0)
const cursorPos = ref({ x: 64, y: 42 })
const cursorClicking = ref(false)
const cursorHoverTarget = ref('')
const stepIndex = ref(0)

const popoverStage = computed<1 | 2 | 3>(() => (aiStage.value === 1 || aiStage.value === 2 ? aiStage.value : 3))

const activeSceneIdx = computed(() => {
  if (activeView.value === 'files' || activeView.value === 'doc') return 1
  if (activeView.value === 'ppt') return 2
  return 0
})

const scenePills = [
  { id: 'kanban', idx: 0, startBeat: 0, zh: '工作台与看板', shortZh: '工作台', en: 'Board & AI', shortEn: 'Board' },
  { id: 'doc', idx: 1, startBeat: 10, zh: '云盘与 AI 文档', shortZh: 'AI 文档', en: 'Drive & Docs', shortEn: 'Docs' },
  { id: 'ppt', idx: 2, startBeat: 18, zh: '演示文稿 PPT', shortZh: 'PPT', en: 'AI Slides', shortEn: 'Slides' },
]

function moveCursorToTarget(target: string, fallback: { x: number; y: number }) {
  const stage = stageCanvasRef.value
  if (!stage) {
    cursorPos.value = fallback
    return
  }
  const el = stage.querySelector<HTMLElement>(`[data-demo-target="${target}"]`)
  if (!el) {
    cursorPos.value = fallback
    return
  }
  const s = stage.getBoundingClientRect()
  const r = el.getBoundingClientRect()
  if (s.width <= 0 || s.height <= 0 || r.width <= 0) {
    cursorPos.value = fallback
    return
  }
  cursorPos.value = {
    x: ((r.left + r.width * 0.5 - s.left) / s.width) * 100,
    y: ((r.top + r.height * 0.5 - s.top) / s.height) * 100,
  }
}

interface Beat {
  ms: number
  run: () => void
}

const beats: Beat[] = [
  // ============ SCENE 1: Dashboard -> v2.0 Kanban -> AI Release Triage (~14.8s) ============
  {
    ms: 1500,
    run: () => {
      activeView.value = 'dashboard'
      aiScene.value = 'kanban'
      taskDone.value = false
      docDiffApplied.value = false
      pptTheme.value = 'emerald'
      aiPopoverOpen.value = false
      aiStage.value = 0
      cursorHoverTarget.value = ''
      cursorPos.value = { x: 64, y: 42 }
    },
  },
  {
    ms: 850,
    run: () => {
      cursorHoverTarget.value = 'task-0'
      nextTick(() => moveCursorToTarget('task-0', { x: 24, y: 58 }))
    },
  },
  {
    ms: 1500,
    run: () => {
      triggerClick()
      taskDone.value = true
    },
  },
  {
    ms: 850,
    run: () => {
      cursorHoverTarget.value = 'proj-v2'
      nextTick(() => moveCursorToTarget('proj-v2', { x: 11, y: 46 }))
    },
  },
  {
    ms: 1600,
    run: () => {
      triggerClick()
      activeView.value = 'project'
      cursorHoverTarget.value = ''
    },
  },
  {
    ms: 850,
    run: () => {
      cursorHoverTarget.value = 'ai-fab'
      nextTick(() => moveCursorToTarget('ai-fab', { x: 93, y: 80 }))
    },
  },
  {
    ms: 1500,
    run: () => {
      triggerClick()
      aiPopoverOpen.value = true
      aiStage.value = 1
      cursorHoverTarget.value = ''
    },
  },
  {
    ms: 850,
    run: () => {
      cursorHoverTarget.value = 'ai-send'
      nextTick(() => moveCursorToTarget('ai-send', { x: 91, y: 88 }))
    },
  },
  {
    ms: 1450,
    run: () => {
      triggerClick()
      cursorHoverTarget.value = ''
      aiStage.value = 2
    },
  },
  {
    ms: 3800,
    run: () => {
      aiStage.value = 3
      cursorPos.value = { x: 82, y: 72 }
    },
  },

  // ============ SCENE 2: Cloud Drive -> Online Doc AI Diff + Auto v2.0 Tasks (~12.4s) ============
  {
    ms: 850,
    run: () => {
      aiPopoverOpen.value = false
      activeView.value = 'project'
      cursorHoverTarget.value = 'nav-files'
      nextTick(() => moveCursorToTarget('nav-files', { x: 11, y: 31 }))
    },
  },
  {
    ms: 1200,
    run: () => {
      triggerClick()
      activeView.value = 'files'
      cursorHoverTarget.value = ''
    },
  },
  {
    ms: 900,
    run: () => {
      cursorHoverTarget.value = 'file-plan-doc'
      nextTick(() => moveCursorToTarget('file-plan-doc', { x: 75, y: 27 }))
    },
  },
  {
    ms: 1400,
    run: () => {
      triggerClick()
      activeView.value = 'doc'
      aiScene.value = 'doc'
      docDiffApplied.value = false
      cursorHoverTarget.value = ''
    },
  },
  {
    ms: 1500,
    run: () => {
      aiPopoverOpen.value = true
      aiStage.value = 1
      cursorHoverTarget.value = 'ai-send'
      nextTick(() => moveCursorToTarget('ai-send', { x: 91, y: 88 }))
    },
  },
  {
    ms: 1350,
    run: () => {
      triggerClick()
      cursorHoverTarget.value = ''
      aiStage.value = 2
    },
  },
  {
    ms: 1500,
    run: () => {
      aiStage.value = 3
      cursorHoverTarget.value = 'ai-apply-diff'
      nextTick(() => moveCursorToTarget('ai-apply-diff', { x: 88, y: 58 }))
    },
  },
  {
    ms: 3800,
    run: () => {
      triggerClick()
      cursorHoverTarget.value = ''
      docDiffApplied.value = true
    },
  },

  // ============ SCENE 3: Live-Data v2.0 Executive PPT Generation + Theme Switch (~8.7s) ============
  {
    ms: 1450,
    run: () => {
      activeView.value = 'doc'
      docDiffApplied.value = true
      aiScene.value = 'ppt'
      aiPopoverOpen.value = true
      aiStage.value = 1
      pptTheme.value = 'emerald'
      cursorHoverTarget.value = 'ai-send'
      nextTick(() => moveCursorToTarget('ai-send', { x: 91, y: 88 }))
    },
  },
  {
    ms: 1450,
    run: () => {
      triggerClick()
      cursorHoverTarget.value = ''
      aiStage.value = 2
    },
  },
  {
    ms: 1800,
    run: () => {
      activeView.value = 'ppt'
      aiStage.value = 3
      cursorHoverTarget.value = 'ppt-theme-obsidian'
      nextTick(() => moveCursorToTarget('ppt-theme-obsidian', { x: 91, y: 10 }))
    },
  },
  {
    ms: 4000,
    run: () => {
      triggerClick()
      cursorHoverTarget.value = ''
      pptTheme.value = 'obsidian'
    },
  },
]

let beatTimer: ReturnType<typeof setTimeout> | null = null
let clickTimer: ReturnType<typeof setTimeout> | null = null
let intersectionObserver: IntersectionObserver | null = null

const isInViewport = ref(false)
const isTabVisible = ref(true)
const hasStartedPlayback = ref(false)

function canAutoPlay() {
  return !isPaused.value && isInViewport.value && isTabVisible.value
}

function stopBeatTimer() {
  if (beatTimer) {
    clearTimeout(beatTimer)
    beatTimer = null
  }
}

function triggerClick() {
  cursorClicking.value = true
  if (clickTimer) clearTimeout(clickTimer)
  clickTimer = setTimeout(() => {
    cursorClicking.value = false
  }, 240)
}

function waitAndAdvance(delayMs: number) {
  stopBeatTimer()
  if (!canAutoPlay()) return
  beatTimer = setTimeout(() => {
    beatTimer = null
    if (!canAutoPlay()) return
    stepIndex.value = (stepIndex.value + 1) % beats.length
    scheduleNextBeat()
  }, delayMs)
}

function scheduleNextBeat() {
  const current = beats[stepIndex.value]
  current.run()
  waitAndAdvance(current.ms)
}

function syncPlayback(resumeDelayMs = 500) {
  if (!canAutoPlay()) {
    stopBeatTimer()
    return
  }
  if (beatTimer) return
  if (!hasStartedPlayback.value) {
    hasStartedPlayback.value = true
    waitAndAdvance(900)
    return
  }
  waitAndAdvance(resumeDelayMs)
}

function handleVisibilityChange() {
  isTabVisible.value = !document.hidden
  syncPlayback(500)
}

function togglePause() {
  isPaused.value = !isPaused.value
  if (isPaused.value) {
    stopBeatTimer()
  } else {
    syncPlayback(500)
  }
}

function jumpToScene(startBeat: number) {
  isPaused.value = false
  stopBeatTimer()
  stepIndex.value = startBeat
  hasStartedPlayback.value = true
  scheduleNextBeat()
}

onMounted(() => {
  updateStageScale()
  if (typeof ResizeObserver !== 'undefined' && stageOuterRef.value) {
    resizeObserver = new ResizeObserver(updateStageScale)
    resizeObserver.observe(stageOuterRef.value)
  }
  window.addEventListener('resize', updateStageScale, { passive: true })

  // Render initial frame statically; only begin auto-advancing once >= 20% visible in viewport
  beats[stepIndex.value].run()
  isTabVisible.value = !document.hidden
  document.addEventListener('visibilitychange', handleVisibilityChange)

  if (typeof IntersectionObserver !== 'undefined' && stageOuterRef.value) {
    intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1]
        if (!entry) return
        if (entry.isIntersecting && entry.intersectionRatio >= 0.2) {
          if (!isInViewport.value) {
            isInViewport.value = true
            syncPlayback(500)
          }
        } else if (!entry.isIntersecting || entry.intersectionRatio < 0.1) {
          if (isInViewport.value) {
            isInViewport.value = false
            stopBeatTimer()
          }
        }
      },
      { threshold: [0, 0.1, 0.2] },
    )
    intersectionObserver.observe(stageOuterRef.value)
  } else {
    isInViewport.value = true
    syncPlayback(900)
  }
})

onUnmounted(() => {
  if (resizeObserver) resizeObserver.disconnect()
  if (intersectionObserver) intersectionObserver.disconnect()
  window.removeEventListener('resize', updateStageScale)
  document.removeEventListener('visibilitychange', handleVisibilityChange)
  stopBeatTimer()
  if (clickTimer) clearTimeout(clickTimer)
})
</script>
