<template>
  <HeroStageShell
    :is-dark="isDark"
    :is-en="isEn"
    :embedded="embedded"
    active-nav="project"
    surface-tone="project"
    :active-project="true"
    @switch-tab="emit('switchTab', $event)"
  >
    <HeroProjectHeader
      :is-dark="isDark"
      :is-en="isEn"
      mode="gantt"
      @switch-tab="emit('switchTab', $event)"
    />

    <!-- Gantt Chart Card (ProjectGantt.vue: inset-[15px] rounded-[3px] bg-surface) -->
    <div class="relative flex-1 min-h-0">
      <div
        class="absolute left-[14px] right-[12px] top-[0.9px] bottom-[12px] overflow-hidden rounded-[3px] flex flex-col"
        :class="isDark ? 'bg-[#1C1C1E]' : 'bg-white'"
      >
        <!-- Continuous left column border-r (spans header + rows) -->
        <div
          class="absolute left-[238.33px] top-0 bottom-0 w-px z-10 pointer-events-none"
          :class="isDark ? 'bg-[#252527]' : 'bg-[#F0F1F3]'"
        />

        <!-- Header: Task column + Month / Date rows (GanttChart.vue: header 76px ⇒ 70px) -->
        <div
          class="flex h-[70.4px] shrink-0 border-b"
          :class="isDark ? 'border-(--hs-separator)' : 'border-(--hs-separator)'"
        >
          <!-- Left header cell: sticky top-0 pl-3 pt-[26px], Funnel tool px-4 -->
          <div
            class="w-[238.33px] shrink-0 flex items-center justify-between pl-[11px] pr-[14.67px] pt-[23.8px] text-[12.83px] leading-none font-semibold"
            :class="isDark
              ? 'bg-[#2E2E30] text-(--hs-text)'
              : 'bg-[#F0F1F3] text-(--hs-text)'"
          >
            <span class="min-w-0 flex-1 translate-y-[0.55px] truncate">{{ isEn ? 'Task name' : '任务名称' }}</span>
            <Funnel
              class="translate-y-[0.55px] ml-[8px] w-[15.58px] h-[15.58px] shrink-0 text-(--hs-text-3)"
              :stroke-width="1.6"
            />
          </div>

          <div class="flex-1 min-w-0 flex flex-col">
            <!-- Month row (h-[26px] ⇒ 23.8px, px-1.5 pt-1.5 text-[14px] leading-none) -->
            <div
              class="relative h-[23.8px] shrink-0 overflow-hidden"
              :class="isDark ? 'bg-[#2E2E30]' : 'bg-[#F0F1F3]'"
            >
              <span
                class="absolute left-[6.9px] top-[6.6px] text-[12.5px] leading-none dt-tabular"
                :class="isDark ? 'text-(--hs-text)' : 'text-(--hs-text)'"
              >
                2026-12
              </span>
            </div>

            <!-- Date row (h-[50px] ⇒ 45.6px) -->
            <div
              class="relative h-[45.6px] shrink-0 overflow-hidden"
              :class="isDark ? 'bg-[#2E2E30]' : 'bg-[#F0F1F3]'"
            >
              <div
                v-for="day in days"
                :key="day.date"
                class="absolute inset-y-0 flex flex-col items-center justify-center overflow-hidden border-r"
                :class="[
                  'border-(--hs-separator)',
                  day.weekend
                    ? (isDark ? 'bg-white/[0.06]' : 'bg-[rgba(8,20,56,0.04)]')
                    : '',
                ]"
                :style="{ left: `${day.index * DAY_WIDTH}px`, width: `${DAY_WIDTH}px` }"
              >
                <div
                  class="translate-x-[0.75px] translate-y-[0.1px] text-[16.5px] leading-[25.67px] dt-tabular"
                  :class="isDark ? 'text-(--hs-text)' : 'text-(--hs-text)'"
                >
                  {{ day.date }}
                </div>
                <div
                  class="translate-x-[0.75px] translate-y-[0.55px] text-[12px] leading-[14.67px] font-light whitespace-nowrap"
                  :class="isDark ? 'text-(--hs-text)' : 'text-(--hs-text)'"
                >
                  {{ isEn ? day.en : day.zh }}
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Body: Day grid layer + task rows -->
        <div class="relative flex-1 min-h-0">
          <!-- Vertical day grid lines + weekend shading, extending through rows and empty area -->
          <div class="absolute inset-0 flex pointer-events-none">
            <div class="w-[238.33px] shrink-0" />
            <div class="relative flex-1 min-w-0 overflow-hidden">
              <div
                v-for="day in days"
                :key="`bg-${day.date}`"
                class="absolute top-0 bottom-0 border-r border-(--hs-separator)"
                :class="day.weekend ? (isDark ? 'bg-white/[0.06]' : 'bg-[rgba(8,20,56,0.04)]') : ''"
                :style="{ left: `${day.index * DAY_WIDTH}px`, width: `${DAY_WIDTH}px` }"
              />
            </div>
          </div>

          <!-- Task rows (GanttChart.vue: h-10 ⇒ 36.85px, border-b separator) -->
          <div class="relative flex flex-col">
            <div
              v-for="row in rows"
              :key="row.id"
              class="group flex h-[36.85px] shrink-0 border-b border-(--hs-separator) transition-colors"
              :class="hoveredRow === row.id ? (isDark ? 'bg-white/[0.02]' : 'bg-[rgba(8,20,56,0.02)]') : ''"
              @mouseenter="hoveredRow = row.id"
              @mouseleave="hoveredRow = null"
            >
              <!-- Left task label: pl-3 text-[14px] truncate, hover reveals LocateFixed -->
              <div
                class="relative w-[238.33px] shrink-0 flex items-center pl-[11px] text-[12.5px]"
                :class="isDark ? 'text-(--hs-text)' : 'text-(--hs-text)'"
              >
                <span class="relative top-[0.4px] min-w-0 flex-1 truncate pr-[13px] tracking-[-0.07px]">{{ isEn ? row.en : row.zh }}</span>
                <span
                  class="hidden group-hover:flex w-[29.33px] h-full shrink-0 items-center justify-center text-(--hs-text-3) cursor-pointer"
                  :title="isEn ? 'Locate' : '定位'"
                  @click.stop="locatedId = row.id"
                >
                  <LocateFixed class="w-[14.67px] h-[14.67px]" :stroke-width="1.75" />
                </span>
              </div>

              <!-- Timeline track with task bar -->
              <div class="relative flex-1 min-w-0">
                <div
                  :title="`${isEn ? row.en : row.zh} · 12/${row.startDate} - 12/${row.endDate}`"
                  :aria-label="isEn ? row.en : row.zh"
                  tabindex="0"
                  class="absolute top-[3.1px] h-[29.5px] rounded-full flex items-center text-white text-[12.83px] font-medium cursor-pointer select-none transition-[filter,box-shadow] duration-150 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                  :class="[
                    locatedId === row.id
                      ? 'brightness-105 shadow-[0_0_0_1.5px_rgba(255,255,255,0.55)]'
                      : '',
                  ]"
                  :style="{ left: `${row.left}px`, width: `${row.width}px`, background: row.color }"
                >
                  <span class="relative top-[0.3px] min-w-0 flex-1 truncate pl-[7.3px] pr-[12.8px]">{{ isEn ? row.en : row.zh }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Empty surface below the task rows -->
          <div class="flex-1" />

          <!-- Collapse button attached to header bottom-left (GanttChart.vue: top-full left-0 rounded-br-[9px] px-3.5 py-2 text-[20px]) -->
          <button
            type="button"
            class="absolute left-[238.33px] top-0 z-20 flex items-center justify-center rounded-br-[8.25px] px-[12.83px] py-[7.33px] cursor-pointer transition-colors"
            :class="isDark
              ? 'bg-[#1C1C1E]/50 text-(--hs-text-2) hover:bg-[#1C1C1E] hover:shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_1px_3px_rgba(0,0,0,0.4)]'
              : 'bg-white/50 text-(--hs-text-2) hover:bg-white hover:shadow-[0_1px_3px_rgba(0,0,0,0.08)]'"
            :title="isEn ? 'Collapse sidebar' : '收起侧栏'"
            @click="collapsed = !collapsed"
          >
            <IndentDecrease class="w-[18.33px] h-[18.33px]" :stroke-width="1.6" />
          </button>
        </div>
      </div>
    </div>
  </HeroStageShell>
</template>

<script setup lang="ts">
import { Funnel, IndentDecrease, LocateFixed } from 'lucide-vue-next'
import HeroProjectHeader from './HeroProjectHeader.vue'
import HeroStageShell from './HeroStageShell.vue'
import { HERO_V2_TASKS, type HeroViewTab } from './types'

withDefaults(
  defineProps<{
    isDark: boolean
    isEn: boolean
    embedded?: boolean
  }>(),
  {
    embedded: false,
  },
)

const emit = defineEmits<{
  switchTab: [tab: HeroViewTab]
}>()

const DAY_WIDTH = 73.636

const hoveredRow = ref<string | null>(null)
const locatedId = ref<string | null>(null)
const collapsed = ref(false)

const weekdayZh = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']
const weekdayEn = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

// 2026-12-02 (Wed) through 12-13 (Sun, clipped sliver at right edge)
const days = Array.from({ length: 12 }, (_, i) => {
  const date = 2 + i
  const weekday = (date + 1) % 7 // 2026-12-02 is Wednesday (3)
  return {
    date,
    index: i,
    zh: weekdayZh[weekday],
    en: weekdayEn[weekday],
    weekend: weekday === 0 || weekday === 6,
  }
})

const rows = [
  { id: 'g1', ...HERO_V2_TASKS.workspaceSwitcher, left: 177.16, width: 320.16, startDate: 4, endDate: 8, color: HERO_V2_TASKS.workspaceSwitcher.accent },
  { id: 'g2', ...HERO_V2_TASKS.webhookTriggers, left: 250.79, width: 393.67, startDate: 5, endDate: 10, color: HERO_V2_TASKS.webhookTriggers.accent },
  { id: 'g3', ...HERO_V2_TASKS.offlineDrafts, left: 324.37, width: 393.82, startDate: 6, endDate: 11, color: HERO_V2_TASKS.offlineDrafts.accent },
  { id: 'g4', ...HERO_V2_TASKS.darkTokens, left: 0, width: 203.01, startDate: 2, endDate: 4, color: HERO_V2_TASKS.darkTokens.accent },
  { id: 'g5', ...HERO_V2_TASKS.mobileGesture, left: 0, width: 276.53, startDate: 2, endDate: 5, color: HERO_V2_TASKS.mobileGesture.accent },
  { id: 'g6', ...HERO_V2_TASKS.ganttMilestone, left: 29.95, width: 393.79, startDate: 3, endDate: 8, color: HERO_V2_TASKS.ganttMilestone.accent },
  { id: 'g7', ...HERO_V2_TASKS.aiMemory, left: 0, width: 203.02, startDate: 2, endDate: 4, color: HERO_V2_TASKS.aiMemory.accent },
  { id: 'g8', ...HERO_V2_TASKS.microappProtocol, left: 0, width: 276.54, startDate: 2, endDate: 5, color: HERO_V2_TASKS.microappProtocol.accent },
  { id: 'g9', ...HERO_V2_TASKS.electronMultiTab, left: 0, width: 350.19, startDate: 2, endDate: 6, color: HERO_V2_TASKS.electronMultiTab.accent },
  { id: 'g10', ...HERO_V2_TASKS.vuePerfAudit, left: 0, width: 129.33, startDate: 2, endDate: 3, color: HERO_V2_TASKS.vuePerfAudit.accent },
  { id: 'g11', ...HERO_V2_TASKS.webdavAcl, left: 0, width: 129.32, startDate: 2, endDate: 3, color: HERO_V2_TASKS.webdavAcl.accent },
  { id: 'g12', ...HERO_V2_TASKS.pluginSdk32, left: 0, width: 129.33, startDate: 2, endDate: 3, color: HERO_V2_TASKS.pluginSdk32.accent },
]
</script>
