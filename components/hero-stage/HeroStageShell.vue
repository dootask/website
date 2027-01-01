<template>
  <div
    ref="outerRef"
    class="relative w-full overflow-hidden select-none"
    :class="embedded
      ? 'h-full'
      : ['aspect-[16/10] rounded-[10px] sm:rounded-[14px] lg:rounded-[16px] transition-shadow', isDark ? 'dt-app-window-dark bg-[#0F0F11]' : 'dt-app-window-light bg-white']"
    :style="stageVars"
  >
    <div
      :data-rendered-theme="isDark ? 'dark' : 'light'"
      class="absolute top-0 left-0 w-[1320px] h-[825px] origin-top-left flex transition-opacity duration-150"
      :class="[!embedded ? 'dt-theme-sync' : '', canvasClass]"
      :style="{ transform: `scale(${stageScale})` }"
    >
      <!-- Left App Sidebar (1:1 scaled tokens & structure from Sidebar.vue / UserMenu.vue / SideNav.vue / ProjectList.vue) -->
      <aside
        v-if="showSidebar"
        class="w-[232px] shrink-0 flex flex-col items-center"
        :class="isDark ? 'bg-[#151518]' : 'bg-[#F2F3F5]'"
      >
        <!-- macOS Traffic Lights -->
        <div class="w-full flex items-center gap-[8.75px] pl-[15px] pt-[13px]">
          <span
            class="w-[13.5px] h-[13.5px] rounded-full shrink-0"
            :class="isDark ? 'shadow-[inset_0_0_0_0.5px_rgba(255,255,255,0.22)]' : 'shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.12)]'"
            style="background: radial-gradient(circle at 38% 32%, #FF7B73 0%, #FF5F57 65%, #E0443E 100%)"
          />
          <span
            class="w-[13.5px] h-[13.5px] rounded-full shrink-0"
            :class="isDark ? 'shadow-[inset_0_0_0_0.5px_rgba(255,255,255,0.22)]' : 'shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.12)]'"
            style="background: radial-gradient(circle at 38% 32%, #FFD35A 0%, #FEBC2E 65%, #DDA01E 100%)"
          />
          <span
            class="w-[13.5px] h-[13.5px] rounded-full shrink-0"
            :class="isDark ? 'shadow-[inset_0_0_0_0.5px_rgba(255,255,255,0.22)]' : 'shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.12)]'"
            style="background: radial-gradient(circle at 38% 32%, #4BE064 0%, #28C840 65%, #1CA832 100%)"
          />
        </div>

        <!-- UserMenu.vue: w-[86%], mt-[27px] scaled, rounded-[8px], bg-surface-overlay, px-2.5 py-1.5, avatar=36px scaled -->
        <div class="w-[200px] mt-[20.5px] -translate-x-[2px] shrink-0">
          <div
            class="flex h-[43px] items-center rounded-[7px] px-[9px]"
            :class="isDark ? 'bg-[#2C2C2E]' : 'bg-white'"
          >
            <HeroMemberAvatar
              member="lin"
              :size="33"
              :is-dark="isDark"
              status="online"
              :dot-ring="isDark ? '#2C2C2E' : '#FFFFFF'"
            />
            <span
              class="min-w-0 flex-1 truncate pl-[11px] text-[14.67px] leading-normal font-medium"
              :class="isDark ? 'text-[#F2F2F2]' : 'text-[#1F2329]'"
            >
              {{ isEn ? 'Alex Lin' : '林舟' }}
            </span>
            <div
              class="flex flex-col items-center justify-center pr-[2px] pl-[14.7px]"
              :class="isDark ? 'text-[#AEAEB2]' : 'text-[#646A73]'"
            >
              <ChevronUp class="w-[11px] h-[11px] -m-px" :stroke-width="2" />
              <ChevronDown class="w-[11px] h-[11px] -m-px" :stroke-width="2" />
            </div>
          </div>
        </div>

        <!-- SideNav.vue: w-[80%], mt-4 (scaled), 33px rows with 9px gap, 20px→18.3px opacity-30 icons -->
        <nav class="w-[187px] mt-[26.5px] -translate-x-[1px] flex flex-col gap-[9px] text-[12.83px]">
          <button
            v-for="item in primaryNav"
            :key="item.key"
            type="button"
            :data-demo-target="item.key === 'file' ? 'nav-files' : undefined"
            class="relative flex h-[33px] w-full shrink-0 items-center rounded-[4px] px-[7.5px] transition-colors text-left"
            :class="[
              activeNav === item.key
                ? (isDark ? 'bg-[#1C1C1E] text-[#AEAEB2]' : 'bg-white text-[#646A73]')
                : (isDark ? 'text-[#AEAEB2] hover:bg-white/[0.04]' : 'text-[#646A73] hover:bg-[rgba(8,20,56,0.04)]'),
              item.key === 'file' && demoHoverTarget === 'nav-files' ? 'ring-1 ring-inset ring-(--hs-primary) bg-(--hs-primary-soft)' : '',
              item.tabTarget ? 'cursor-pointer' : 'cursor-default',
            ]"
            @click="item.tabTarget && emit('switchTab', item.tabTarget)"
          >
            <component :is="item.icon" class="mr-[9px] w-[18.3px] h-[18.3px] shrink-0 opacity-30" :stroke-width="1.75" />
            <span class="min-w-0 flex-1 truncate">{{ isEn ? item.en : item.zh }}</span>
            <span
              v-if="item.badge"
              class="ml-[11px] rounded-full text-[11px] font-medium leading-none shrink-0 inline-flex items-center justify-center h-[17px] tabular-nums"
              :class="item.badgeTone === 'red'
                ? (isDark ? 'bg-[#D9473F] text-white px-[6px]' : 'bg-[#F04A4A] text-white px-[6px]')
                : (isDark ? 'bg-[#3478DB] text-white min-w-[17px] px-[4.6px]' : 'bg-[#2F7AE5] text-white min-w-[17px] px-[4.6px]')"
            >
              {{ isEn ? item.badgeEn : item.badge }}
            </span>
          </button>

          <!-- AI Center Pinned App Row (shown when viewing AI Center) -->
          <div v-if="activeNav === 'ai'" class="mt-[6.5px]">
            <div
              class="flex h-[33px] w-full items-center rounded-[4px] px-[7.5px]"
              :class="isDark ? 'bg-[#1C1C1E] text-[#F2F2F2]' : 'bg-white text-[#1F2329]'"
            >
              <span class="mr-[9px] w-[18.3px] h-[18.3px] rounded-[5px] bg-[#3688A9] text-white inline-flex items-center justify-center shrink-0">
                <Bot class="w-[12.8px] h-[12.8px]" :stroke-width="2" />
              </span>
              <span class="min-w-0 flex-1 truncate">{{ isEn ? 'AI Center' : 'AI 中心' }}</span>
            </div>
          </div>
        </nav>

        <!-- ProjectList.vue: w-[80%] pt-3, emoji prefixed names, 38px→35px rows, triangle aligned with nav icons -->
        <div class="w-[187px] flex-1 pt-[21px] flex flex-col gap-[5.75px] overflow-hidden text-[12.83px]">
          <div
            v-for="(proj, idx) in projects"
            :key="proj.id"
            :data-demo-target="proj.id === 'v2' ? 'proj-v2' : undefined"
            class="relative flex h-[35px] items-center justify-between rounded-[4px] pr-[9.5px] pl-[26px] cursor-pointer transition-colors"
            :class="[
              activeProject && idx === 0
                ? (isDark ? 'bg-[#1C1C1E]' : 'bg-white')
                : (isDark ? 'hover:bg-white/[0.04]' : 'hover:bg-[rgba(8,20,56,0.04)]'),
              proj.id === 'v2' && demoHoverTarget === 'proj-v2' ? 'ring-1 ring-inset ring-(--hs-primary) bg-(--hs-primary-soft)' : '',
            ]"
            @click="emit('switchTab', 'kanban')"
          >
            <span class="absolute top-1/2 left-[3px] flex size-[22px] -translate-y-1/2 items-center justify-center">
              <svg
                class="size-[11px]"
                :class="isDark ? 'fill-[#98989D]' : 'fill-[#8F959E]'"
                viewBox="0 0 1024 1024"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path d="M366.1824 108.2368L812.032 428.032a102.4 102.4 0 0 1 0 166.5024L366.1824 914.3296a102.4 102.4 0 0 1-162.0992-83.2512V191.488a102.4 102.4 0 0 1 162.0992-83.2512z" />
              </svg>
            </span>
            <span class="flex min-w-0 flex-1 items-center gap-[5px]">
              <img
                :src="HERO_EMOJI[proj.emoji]"
                class="w-[15px] h-[15px] shrink-0 block"
                alt=""
                draggable="false"
              >
              <span class="min-w-0 flex-1 truncate" :class="isDark ? 'text-[#F2F2F2]' : 'text-[#1F2329]'">
                {{ isEn ? proj.en : proj.zh }}
              </span>
            </span>
            <span class="flex items-center shrink-0">
              <svg
                v-if="proj.pinned && activeNav !== 'ai'"
                class="ml-[7.3px] w-[12.8px] h-[12.8px] shrink-0"
                :class="isDark ? 'fill-[#5E9E48]' : 'fill-[#84C56A]'"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path d="M20.7,8.1c-1.5-1.5-4.4-4.4-4.4-4.4c-1.2-1.2-2.5-1.4-3.4-0.7c-0.5,0.4-0.7,0.9-0.8,1.4c-0.1,0.5-0.4,1-0.8,1.3l-0.1,0.1c-2,1.5-4.3,2.8-6.8,3.2C3.9,9.2,3.3,9.5,3,10c-0.6,0.9-0.4,2.1,0.3,2.9l3.4,3.4l-3.1,3.1c-0.3,0.3-0.3,0.8,0,1.1c0.1,0.1,0.3,0.2,0.5,0.2c0.2,0,0.4-0.1,0.5-0.2l3.1-3.1l2.9,2.9c1.3,1.3,2.5,1.5,3.4,0.9c0.4-0.3,0.7-0.7,0.9-1.2c0.6-2.3,1.4-4.6,2.8-6.5l0.5-0.7c0.3-0.4,0.8-0.8,1.3-0.8c0.5-0.1,1.1-0.3,1.4-0.8C21.7,10.2,21.5,8.9,20.7,8.1z" />
              </svg>
              <Star
                v-else-if="proj.pinned && activeNav === 'ai'"
                class="ml-[7.3px] w-[9.5px] h-[9.5px] text-(--hs-primary) fill-(--hs-primary)"
              />
              <span v-if="proj.count" class="pl-[7.3px] text-[11px] tabular-nums" :class="isDark ? 'text-[#AEAEB2]' : 'text-[#646A73]'">{{ proj.count }}</span>
            </span>
          </div>
        </div>

        <!-- Sidebar.vue: w-[80%] mt-4 mb-5 primary button group (40px→37px) -->
        <div class="w-[187px] mt-3 mb-[16px] -translate-x-[0.5px] shrink-0">
          <div
            class="w-full h-[37px] rounded-[9px] flex items-stretch overflow-hidden text-[12.83px] font-normal text-white"
            :class="isDark ? 'bg-[#5E9E48]' : 'bg-[#84C56A]'"
          >
            <button
              type="button"
              class="flex-1 h-full inline-flex items-center justify-center gap-[5.5px] hover:bg-black/10 transition-colors cursor-pointer"
              @click="emit('createTask')"
            >
              <Plus class="w-[14.8px] h-[14.8px]" :stroke-width="2" />
              <span>{{ isEn ? 'Create new task' : '新建任务' }}</span>
            </button>
            <span class="w-px self-stretch" :class="isDark ? 'bg-[#151518]/35' : 'bg-white/30'" />
            <button
              type="button"
              class="w-[32px] h-full inline-flex items-center justify-center hover:bg-black/10 transition-colors cursor-pointer"
              @click="emit('createTask')"
            >
              <ChevronDown class="w-[13px] h-[13px]" :stroke-width="2" />
            </button>
          </div>
        </div>
      </aside>

      <!-- Main Stage Content -->
      <div class="flex-1 min-w-0 h-full relative flex flex-col overflow-hidden">
        <slot />

        <!-- Floating AI Sparkle Button (opens site-wide AI Assistant) -->
        <button
          v-if="showAiFab"
          type="button"
          data-demo-target="ai-fab"
          class="absolute right-[20px] w-[40px] h-[40px] rounded-full inline-flex items-center justify-center text-white hover:scale-105 active:scale-95 transition-transform cursor-pointer z-20"
          :class="[
            isDark ? 'bg-[#5E9E48] shadow-[0_4px_12px_rgba(0,0,0,0.35)]' : 'bg-[#84C56A] shadow-[0_4px_12px_rgba(0,0,0,0.16)]',
            demoHoverTarget === 'ai-fab' ? 'scale-110 ring-4 ring-[#84C56A]/35' : '',
          ]"
          :style="{ bottom: isDark ? '153px' : '90.5px' }"
          :title="isEn ? 'Ask DooTask AI' : '打开 DooTask AI 助手'"
          @click="!embedded && openAssistant()"
        >
          <Sparkles class="w-[18px] h-[18px]" :stroke-width="1.9" />
        </button>

        <slot name="overlay" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  Bot,
  CalendarDays,
  ChevronDown,
  ChevronUp,
  File,
  Gauge,
  LayoutGrid,
  MessagesSquare,
  Plus,
  Sparkles,
  Star,
} from 'lucide-vue-next'
import HeroMemberAvatar from './HeroMemberAvatar.vue'
import { HERO_EMOJI, HERO_PROJECTS, type HeroViewTab } from './types'

const props = withDefaults(
  defineProps<{
    isDark: boolean
    isEn: boolean
    activeNav: 'dashboard' | 'im' | 'ai' | 'project' | 'file' | 'calendar' | 'apply'
    activeProject?: boolean
    showAiFab?: boolean
    showSidebar?: boolean
    embedded?: boolean
    demoHoverTarget?: string
    surfaceTone?: 'canvas' | 'project'
    applyBadge?: number
  }>(),
  {
    activeProject: false,
    showAiFab: true,
    showSidebar: true,
    embedded: false,
    demoHoverTarget: '',
    surfaceTone: 'canvas',
    applyBadge: 0,
  },
)

const canvasClass = computed(() => {
  if (props.isDark) return 'bg-[#0F0F11] text-[#F2F2F2]'
  return props.surfaceTone === 'project' ? 'bg-[#F7F8FA] text-[#1F2329]' : 'bg-white text-[#1F2329]'
})

/** Theme tokens scoped to the hero stage (scaled 1320×825 values matching DooTask desktop tokens.css) */
const stageVars = computed<Record<string, string>>(() => props.isDark
  ? {
      '--hs-bg': '#0F0F11',
      '--hs-surface': '#1C1C1E',
      '--hs-surface-2': '#242426',
      '--hs-surface-raised': '#28282B',
      '--hs-surface-overlay': '#2C2C2E',
      '--hs-border': 'rgba(255, 255, 255, 0.14)',
      '--hs-separator': 'rgba(255, 255, 255, 0.04)',
      '--hs-ctrl-fill': 'rgba(255, 255, 255, 0.08)',
      '--hs-ctrl-fill-hover': 'rgba(255, 255, 255, 0.12)',
      '--hs-capsule': '#3C3C3C',
      '--hs-bubble-self': '#346019',
      '--hs-text': '#F2F2F2',
      '--hs-text-2': '#AEAEB2',
      '--hs-text-3': '#98989D',
      '--hs-text-4': '#5C5C60',
      '--hs-primary': '#5E9E48',
      '--hs-primary-text': '#9AD682',
      '--hs-primary-soft': 'rgba(132, 197, 106, 0.16)',
      '--hs-fill': 'rgba(255, 255, 255, 0.03)',
      '--hs-fill-pressed': 'rgba(255, 255, 255, 0.06)',
      '--hs-seg-active': 'rgba(255, 255, 255, 0.09)',
      '--hs-info': '#3478DB',
      '--hs-info-text': '#6AA6F5',
      '--hs-danger': '#D9473F',
      '--hs-danger-text': '#FF7A72',
      '--hs-warning': '#C98419',
      '--hs-warning-text': '#FFB340',
      '--hs-blue': '#5A7FCC',
      '--hs-blue-text': '#85ACFF',
      '--hs-purple': '#9B7AE0',
      '--hs-purple-text': '#B3A1D9',
      '--hs-card-red': '#9A4A45',
      '--hs-card-blue': '#3F63AB',
      '--hs-card-green': '#346019',
      '--hs-card-grey': '#474D66',
      '--hs-chevron-today': '#D8BB90',
      '--hs-chevron-upcoming': '#B3A1D9',
      '--hs-chevron-todo': '#98989D',
    }
  : {
      '--hs-bg': '#F2F3F5',
      '--hs-surface': '#FFFFFF',
      '--hs-surface-2': '#F7F8FA',
      '--hs-surface-raised': '#FFFFFF',
      '--hs-surface-overlay': '#FFFFFF',
      '--hs-border': 'rgba(8, 20, 56, 0.15)',
      '--hs-separator': 'rgba(8, 20, 56, 0.06)',
      '--hs-ctrl-fill': 'rgba(8, 20, 56, 0.06)',
      '--hs-ctrl-fill-hover': 'rgba(8, 20, 56, 0.09)',
      '--hs-capsule': '#E4E6EA',
      '--hs-bubble-self': '#84C56A',
      '--hs-text': '#1F2329',
      '--hs-text-2': '#646A73',
      '--hs-text-3': '#8F959E',
      '--hs-text-4': '#BBBFC4',
      '--hs-primary': '#84C56A',
      '--hs-primary-text': '#347D1A',
      '--hs-primary-soft': 'rgba(132, 197, 106, 0.14)',
      '--hs-fill': 'rgba(8, 20, 56, 0.04)',
      '--hs-fill-pressed': 'rgba(8, 20, 56, 0.06)',
      '--hs-seg-active': '#FFFFFF',
      '--hs-info': '#2F7AE5',
      '--hs-info-text': '#1C6BD5',
      '--hs-danger': '#F04A4A',
      '--hs-danger-text': '#D12C32',
      '--hs-warning': '#F5A524',
      '--hs-warning-text': '#A05E00',
      '--hs-blue': '#85ACFF',
      '--hs-blue-text': '#85ACFF',
      '--hs-purple': '#8A63D2',
      '--hs-purple-text': '#6B4FA8',
      '--hs-card-red': '#FFA19C',
      '--hs-card-blue': '#85ACFF',
      '--hs-card-green': '#8BCF70',
      '--hs-card-grey': '#BBC2DB',
      '--hs-chevron-today': '#D8BB90',
      '--hs-chevron-upcoming': '#B3A1D9',
      '--hs-chevron-todo': '#8F959E',
    })

const { openAssistant } = useAiAssistant()

const emit = defineEmits<{
  switchTab: [tab: HeroViewTab]
  createTask: []
}>()

const outerRef = ref<HTMLElement | null>(null)
const stageScale = ref(1)
let resizeObserver: ResizeObserver | null = null

function updateScale() {
  if (!outerRef.value) return
  const w = outerRef.value.clientWidth
  if (w > 0) stageScale.value = w / 1320
}

onMounted(() => {
  updateScale()
  if (typeof ResizeObserver !== 'undefined' && outerRef.value) {
    resizeObserver = new ResizeObserver(updateScale)
    resizeObserver.observe(outerRef.value)
  }
  window.addEventListener('resize', updateScale, { passive: true })
})

onUnmounted(() => {
  if (resizeObserver) resizeObserver.disconnect()
  window.removeEventListener('resize', updateScale)
})

const primaryNav = computed<Array<{
  key: string
  zh: string
  en: string
  icon: Component
  badge?: string
  badgeEn?: string
  badgeTone?: 'blue' | 'red'
  tabTarget?: HeroViewTab
}>>(() => [
  { key: 'dashboard', zh: '仪表盘', en: 'Dashboard', icon: Gauge, badge: '2', badgeEn: '2', badgeTone: 'blue', tabTarget: 'dashboard' },
  { key: 'calendar', zh: '日历', en: 'Calendar', icon: CalendarDays },
  { key: 'im', zh: '消息', en: 'Message', icon: MessagesSquare, badge: '@1·待办', badgeEn: '@1·To-Do', badgeTone: 'red', tabTarget: 'im' },
  { key: 'file', zh: '文件', en: 'File', icon: File },
  {
    key: 'apply',
    zh: '应用',
    en: 'Apply',
    icon: LayoutGrid,
    badge: props.applyBadge > 0 ? String(props.applyBadge) : undefined,
    badgeEn: props.applyBadge > 0 ? String(props.applyBadge) : undefined,
    badgeTone: props.applyBadge > 0 ? 'red' : undefined,
    tabTarget: 'ai',
  },
])

const projects = HERO_PROJECTS
</script>
