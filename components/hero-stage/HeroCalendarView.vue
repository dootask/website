<template>
  <HeroStageShell
    :is-dark="isDark"
    :is-en="isEn"
    :embedded="embedded"
    active-nav="calendar"
    @switch-tab="emit('switchTab', $event)"
  >
    <div class="relative flex-1 min-h-0 overflow-hidden text-(--hs-text)">
      <!-- Toolbar (CalendarPage.vue titlebar-area: mt-8 mb-4 mx-8, gap-0.5) -->
      <div
        class="absolute flex items-center gap-[1.833px]"
        :style="{ left: `${GRID_LEFT}px`, right: `${RIGHT_PAD}px`, top: `${TOOLBAR_TOP}px`, height: `${TOOLBAR_H}px` }"
      >
        <h1 class="mr-[22px] shrink-0 whitespace-nowrap text-[25.667px] leading-[33.8px] font-semibold tracking-[-0.43px]">
          2026.12
        </h1>

        <!-- Prev / Next small button group -->
        <div class="ml-[11px] inline-flex shrink-0 items-center gap-[0.917px] align-middle">
          <button
            type="button"
            class="inline-flex h-[25.667px] w-[25.667px] shrink-0 cursor-pointer items-center justify-center rounded-[5.5px] rounded-r-none border-0 p-0 transition-colors"
            :class="defaultBtnClass"
            :aria-label="isEn ? 'Previous' : '上一个'"
          >
            <ChevronLeft class="h-[13.7px] w-[13.7px]" :stroke-width="2" />
          </button>
          <button
            type="button"
            class="inline-flex h-[25.667px] w-[25.667px] shrink-0 cursor-pointer items-center justify-center rounded-[5.5px] rounded-l-none border-0 p-0 transition-colors"
            :class="defaultBtnClass"
            :aria-label="isEn ? 'Next' : '下一个'"
          >
            <ChevronRight class="h-[13.7px] w-[13.7px]" :stroke-width="2" />
          </button>
        </div>

        <!-- Today button -->
        <button
          type="button"
          class="ml-[11px] inline-flex h-[25.667px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-[5.5px] border-0 px-[9.167px] text-[11.917px] leading-none transition-colors"
          :class="defaultBtnClass"
          @click="activeView = 'month'"
        >
          {{ isEn ? 'Today' : '今天' }}
        </button>

        <!-- View switch: Day / Week / Month -->
        <div class="ml-[22px] flex min-w-0 flex-1 justify-end">
          <div class="inline-flex shrink-0 items-center gap-[0.917px] align-middle" role="group">
            <button
              v-for="(v, vi) in viewOptions"
              :key="v.key"
              type="button"
              class="inline-flex h-[29.333px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap border-0 px-[12.833px] text-[12.833px] leading-none transition-colors"
              :class="[
                v.key === viewOptions[0].key ? 'rounded-l-[7.333px] rounded-r-none' : '',
                v.key === viewOptions[1].key ? 'rounded-none' : '',
                v.key === viewOptions[2].key ? 'rounded-l-none rounded-r-[7.333px]' : '',
                isEn ? 'tracking-[-0.5px]' : '',
                activeView === v.key
                  ? 'bg-(--hs-primary) text-white hover:brightness-105'
                  : defaultBtnClass,
              ]"
              :style="isEn ? { width: `${viewBtnWidths[vi]}px`, minWidth: `${viewBtnWidths[vi]}px`, paddingLeft: '0px', paddingRight: '0px' } : undefined"
              :aria-pressed="activeView === v.key"
              @click="activeView = v.key"
            >
              {{ isEn ? v.en : v.zh }}
            </button>
          </div>
        </div>
      </div>

      <!-- Weekday names row (month day names: height 31px ⇒ 28.417px, padding 0 10px ×2) -->
      <div
        class="absolute"
        :style="{ left: `${GRID_LEFT}px`, top: `${DAY_NAMES_TOP}px`, width: `${DAY_NAMES_WIDTH}px`, height: `${DAY_NAMES_H}px` }"
      >
        <div
          v-for="(name, idx) in weekdayLabels"
          :key="name"
          class="absolute top-0 bottom-0 flex items-center"
          :style="{ left: `${idx * (DAY_NAMES_WIDTH / 7)}px`, width: `${DAY_NAMES_WIDTH / 7}px`, paddingLeft: '18.333px' }"
        >
          <span
            class="day-name-label text-[11px] leading-none whitespace-nowrap"
            :class="idx === 0 ? 'text-(--hs-danger)' : idx === 6 ? 'text-(--hs-primary)' : 'text-(--hs-text-2)'"
          >
            {{ name }}
          </span>
        </div>
      </div>

      <!-- Month grid (6 weeks, 7 columns, Calendar month view) -->
      <div
        class="absolute"
        :style="{ left: `${GRID_LEFT}px`, top: `${GRID_TOP}px`, width: `${GRID_WIDTH}px`, height: `${GRID_H}px` }"
      >
        <!-- Vertical column separators -->
        <div
          v-for="c in 6"
          :key="`v-${c}`"
          class="pointer-events-none absolute top-0 bottom-0 bg-(--hs-separator)"
          :style="{ left: `${c * COL_W - LINE / 2}px`, width: `${LINE}px` }"
        />

        <!-- Horizontal week separators (top line + 5 inner lines; no bottom line) -->
        <div
          v-for="r in 6"
          :key="`h-${r}`"
          class="pointer-events-none absolute right-0 left-0 bg-(--hs-separator)"
          :style="{ top: `${(r - 1) * ROW_H - LINE / 2}px`, height: `${LINE}px` }"
        />

        <!-- Day cell headers (date number + optional "1 more") -->
        <template v-for="(week, r) in weeks" :key="`week-${r}`">
          <div
            v-for="(cell, c) in week"
            :key="`cell-${r}-${c}`"
            class="absolute"
            :style="{ left: `${c * COL_W}px`, top: `${r * ROW_H}px`, width: `${COL_W}px`, height: `${ROW_H}px` }"
          >
            <div
              class="flex items-start justify-between"
              :style="{
                paddingTop: `${CELL_PAD_TOP + 1}px`,
                paddingLeft: `${HEADER_PAD_X}px`,
                paddingRight: `${HEADER_PAD_X}px`,
                height: `${CELL_PAD_TOP + HEADER_H}px`,
              }"
            >
              <span
                class="grid-cell-date shrink-0"
                :class="dateColorClass(cell)"
                :style="dateColorStyle(cell)"
              >
                <span v-if="cell.today" class="today-decorator">{{ cell.day }}</span>
                <template v-else>{{ cell.day }}</template>
              </span>
              <span v-if="cell.more" class="more-label">1 more</span>
            </div>
          </div>
        </template>

        <!-- Event bars (cross-day tasks) -->
        <div
          v-for="seg in eventSegments"
          :key="seg.key"
          class="cal-event"
          :style="eventStyle(seg)"
          :title="isEn ? seg.en : seg.zh"
          @click.stop
        >
          <span class="cal-event-title" :class="isEn ? 'tracking-[-0.16px]' : ''">{{ isEn ? seg.en : seg.zh }}</span>
          <span v-if="!seg.exceedRight" class="cal-grip" aria-hidden="true" />
        </div>
      </div>
    </div>
  </HeroStageShell>
</template>

<script setup lang="ts">
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'
import HeroStageShell from './HeroStageShell.vue'
import { HERO_V2_TASKS, type HeroViewTab } from './types'

const props = withDefaults(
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

/** Scaled 1440×900 desktop app → 1320×825 hero stage (factor 11/12) */
const SCALE = 11 / 12

const GRID_LEFT = 29.8
const RIGHT_PAD = 26.8
const GRID_WIDTH = 1031.4
const COL_W = GRID_WIDTH / 7
const DAY_NAMES_WIDTH = 1012.5
const LINE = 1 * SCALE
const ROW_H = 118.79
const GRID_H = ROW_H * 6

const TOOLBAR_TOP = 29.333
const TOOLBAR_H = 33.8
const DAY_NAMES_TOP = 80.4
const DAY_NAMES_H = 28.417
const GRID_TOP = DAY_NAMES_TOP + DAY_NAMES_H + 0.67
const CELL_PAD_TOP = 3 * SCALE
const HEADER_H = 27 * SCALE
const HEADER_PAD_X = 5 * SCALE

const EVENT_TOP = 28.5
const EVENT_H = 24 * SCALE
const EVENT_STEP = 26 * SCALE
const EVENT_MARGIN_X = 8 * SCALE
const EVENT_BORDER = 3 * SCALE
const EVENT_RADIUS = 2 * SCALE

const activeView = ref<'day' | 'week' | 'month'>('month')

const viewOptions = [
  { key: 'day' as const, zh: '日', en: 'Day' },
  { key: 'week' as const, zh: '周', en: 'Week' },
  { key: 'month' as const, zh: '月', en: 'Month' },
]

const viewBtnWidths = [49, 57, 63]

const defaultBtnClass = computed(() => props.isDark
  ? 'bg-white/[0.12] text-(--hs-text) hover:bg-white/[0.16]'
  : 'bg-[rgba(8,20,56,0.09)] text-(--hs-text) hover:bg-[rgba(8,20,56,0.13)]')

const weekdayLabels = computed(() => props.isEn
  ? ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  : ['日', '一', '二', '三', '四', '五', '六'])

interface DayCell {
  day: number
  wd: number
  out?: boolean
  today?: boolean
  more?: boolean
}

const weeks = computed<DayCell[][]>(() => [
  [
    { day: 29, wd: 0, out: true },
    { day: 30, wd: 1, out: true },
    { day: 1, wd: 2, more: true },
    { day: 2, wd: 3, more: true },
    { day: 3, wd: 4, today: true, more: true },
    { day: 4, wd: 5, more: true },
    { day: 5, wd: 6, more: true },
  ],
  [
    { day: 6, wd: 0 },
    { day: 7, wd: 1 },
    { day: 8, wd: 2 },
    { day: 9, wd: 3 },
    { day: 10, wd: 4 },
    { day: 11, wd: 5 },
    { day: 12, wd: 6 },
  ],
  [
    { day: 13, wd: 0 },
    { day: 14, wd: 1 },
    { day: 15, wd: 2 },
    { day: 16, wd: 3 },
    { day: 17, wd: 4 },
    { day: 18, wd: 5 },
    { day: 19, wd: 6 },
  ],
  [
    { day: 20, wd: 0 },
    { day: 21, wd: 1 },
    { day: 22, wd: 2 },
    { day: 23, wd: 3 },
    { day: 24, wd: 4 },
    { day: 25, wd: 5 },
    { day: 26, wd: 6 },
  ],
  [
    { day: 27, wd: 0 },
    { day: 28, wd: 1 },
    { day: 29, wd: 2 },
    { day: 30, wd: 3 },
    { day: 31, wd: 4 },
    { day: 1, wd: 5, out: true },
    { day: 2, wd: 6, out: true },
  ],
  [
    { day: 3, wd: 0, out: true },
    { day: 4, wd: 1, out: true },
    { day: 5, wd: 2, out: true },
    { day: 6, wd: 3, out: true },
    { day: 7, wd: 4, out: true },
    { day: 8, wd: 5, out: true },
    { day: 9, wd: 6, out: true },
  ],
])

function dateColorClass(cell: DayCell): string {
  if (cell.today) return 'text-white'
  if (cell.wd === 0) return cell.out ? '' : 'text-(--hs-danger)'
  if (cell.wd === 6) return cell.out ? 'text-(--hs-text-4)' : 'text-(--hs-primary)'
  if (cell.out) return 'text-(--hs-text-4)'
  return 'text-(--hs-text-2)'
}

function dateColorStyle(cell: DayCell): Record<string, string> {
  if (cell.wd === 0 && cell.out && !cell.today) {
    return { color: 'color-mix(in srgb, var(--hs-danger) 45%, transparent)' }
  }
  return {}
}

/** Canonical tasks from types.ts + bilingual tasks matching the Calendar reference */
const taskDefs = computed(() => {
  const t = HERO_V2_TASKS
  return {
    vuePerf: { zh: t.vuePerfAudit.zh, en: t.vuePerfAudit.en, accent: t.vuePerfAudit.accent },
    aiMemory: { zh: `[+1] ${t.aiMemory.zh}`, en: `[+1] ${t.aiMemory.en}`, accent: t.aiMemory.accent },
    pluginSdk: { zh: t.pluginSdk32.zh, en: t.pluginSdk32.en, accent: t.pluginSdk32.accent },
    workspace: { zh: t.workspaceSwitcher.zh, en: t.workspaceSwitcher.en, accent: t.workspaceSwitcher.accent },
    aiBlock: {
      zh: 'AI 助手块时间线与工具确认',
      en: 'AI Block Timeline & Tool Approval',
      accent: t.mobileGesture.accent,
    },
    approvalOkr: {
      zh: '企业审批与 OKR 插件联合发布准备',
      en: 'Approval & OKR Plugin Launch Prep',
      accent: t.darkTokens.accent,
    },
    multimodal: {
      zh: 'AI 员工多模态文档理解内测',
      en: 'AI Employee Multimodal Doc Beta',
      accent: t.ganttMilestone.accent,
    },
    selfHosted: {
      zh: '大客户私有化部署最佳实践工作坊',
      en: 'Enterprise Self-Hosted Workshop',
      accent: t.webhookTriggers.accent,
    },
    roadmap: {
      zh: '2027 Q1 产品路线图全员评审会',
      en: '2027 Q1 Product Roadmap Review',
      accent: t.aiMemory.accent,
    },
    microappDocs: {
      zh: '微应用开放平台开发者文档 3.0 发布',
      en: 'Microapp Developer Docs 3.0 Release',
      accent: t.webdavAcl.accent,
    },
  }
})

interface EventSegment {
  key: string
  zh: string
  en: string
  accent: string
  row: number
  line: number
  start: number
  end: number
  exceedLeft?: boolean
  exceedRight?: boolean
}

const eventSegments = computed<EventSegment[]>(() => {
  const d = taskDefs.value
  const segments: Array<EventSegment & { id: string }> = []

  function add(
    id: keyof typeof d,
    row: number,
    line: number,
    start: number,
    end: number,
    exceedLeft = false,
    exceedRight = false,
  ) {
    const def = d[id]
    segments.push({
      key: `${id}-${row}-${line}-${start}-${end}`,
      id,
      zh: def.zh,
      en: def.en,
      accent: def.accent,
      row,
      line,
      start,
      end,
      exceedLeft,
      exceedRight,
    })
  }

  // Week 1: 11/29 - 12/5
  add('vuePerf', 0, 0, 0, 5, true, false)
  add('workspace', 0, 0, 5, 7, false, true)
  add('aiMemory', 0, 1, 0, 6)
  add('pluginSdk', 0, 2, 0, 5, true, false)

  // Week 2: 12/6 - 12/12
  add('aiBlock', 1, 0, 0, 1, true, false)
  add('approvalOkr', 1, 0, 3, 7, false, true)
  add('workspace', 1, 1, 0, 3, true, false)

  // Week 3: 12/13 - 12/19
  add('approvalOkr', 2, 0, 0, 1, true, false)
  add('multimodal', 2, 0, 1, 6)
  add('selfHosted', 2, 1, 4, 7, false, true)

  // Week 4: 12/20 - 12/26
  add('selfHosted', 3, 0, 0, 2, true, false)
  add('roadmap', 3, 0, 2, 6)

  // Week 5: 12/27 - 1/2
  add('microappDocs', 4, 0, 0, 4)

  return segments
})

function eventStyle(seg: EventSegment): Record<string, string> {
  const spanWidth = (seg.end - seg.start) * COL_W
  const left = seg.start * COL_W + (seg.exceedLeft ? 0 : EVENT_MARGIN_X)
  const rightTrim = seg.exceedRight ? 0 : EVENT_MARGIN_X
  const width = spanWidth - (seg.exceedLeft ? 0 : EVENT_MARGIN_X) - rightTrim
  const top = EVENT_TOP + seg.row * ROW_H + seg.line * EVENT_STEP

  return {
    left: `${left}px`,
    width: `${width}px`,
    top: `${top}px`,
    height: `${EVENT_H}px`,
    lineHeight: `${EVENT_H}px`,
    marginLeft: '0px',
    borderLeft: seg.exceedLeft ? 'none' : `${EVENT_BORDER}px solid ${seg.accent}`,
    borderTopLeftRadius: seg.exceedLeft ? '0px' : `${EVENT_RADIUS}px`,
    borderBottomLeftRadius: seg.exceedLeft ? '0px' : `${EVENT_RADIUS}px`,
    borderTopRightRadius: seg.exceedRight ? '0px' : `${EVENT_RADIUS}px`,
    borderBottomRightRadius: seg.exceedRight ? '0px' : `${EVENT_RADIUS}px`,
  }
}
</script>

<style scoped>
.day-name-label {
  font-family: "Noto Sans CJK SC", sans-serif;
}

.grid-cell-date {
  display: inline-block;
  width: 24.75px;
  height: 24.75px;
  line-height: 1.7;
  text-align: center;
  font-size: 12.833px;
  flex-shrink: 0;
}

.today-decorator {
  position: relative;
  left: 1px;
  display: inline-block;
  width: 23.833px;
  height: 23.833px;
  line-height: 23.833px;
  margin-left: 1.833px;
  border-radius: 9999px;
  background-color: var(--hs-primary);
  color: #fff;
  font-weight: 700;
  text-align: center;
}

.more-label {
  display: block;
  height: 24.75px;
  line-height: 24.75px;
  padding-left: 4.583px;
  padding-right: 0;
  margin-right: -1px;
  overflow: hidden;
  font-size: 10.083px;
  font-weight: 700;
  color: var(--hs-text-3);
  white-space: nowrap;
  text-overflow: ellipsis;
}

.cal-event {
  position: absolute;
  box-sizing: border-box;
  overflow: hidden;
  cursor: pointer;
  background-color: color-mix(in srgb, var(--hs-info) 12%, var(--hs-surface));
  color: var(--hs-text-2);
  font-size: 11px;
  font-weight: 700;
  transition: filter 120ms ease;
}

.cal-event:hover {
  filter: brightness(1.04);
}

.cal-event-title {
  display: block;
  padding-left: 2.75px;
  overflow: hidden;
  white-space: nowrap;
}

.cal-grip {
  position: absolute;
  top: 50%;
  right: 1.8px;
  width: 3.667px;
  height: 7.333px;
  transform: translateY(-50%);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='8' shape-rendering='crispEdges'%3E%3Crect width='4' height='8' fill='%23fff' fill-opacity='.17'/%3E%3Cpath d='M0 0h4v1H0zM0 2h4v1H0zM0 4h4v1H0zM0 6h4v1H0z' fill='%23fff' fill-opacity='.1'/%3E%3Cpath d='M0 0h1v8H0zM2 0h1v8H2z' fill='%23fff' fill-opacity='.1'/%3E%3Cpath d='M0 0h1v1H0zM2 0h1v1H2zM0 2h1v1H0zM2 2h1v1H2zM0 4h1v1H0zM2 4h1v1H2zM0 6h1v1H0zM2 6h1v1H2z' fill='%23fff' fill-opacity='.425'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  pointer-events: none;
}
</style>
