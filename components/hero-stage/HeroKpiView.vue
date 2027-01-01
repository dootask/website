<template>
  <HeroStageShell
    :is-dark="isDark"
    :is-en="isEn"
    :embedded="embedded"
    active-nav="apply"
    :show-ai-fab="false"
    @switch-tab="emit('switchTab', $event)"
  >
    <div class="relative flex h-full min-w-0 flex-1 flex-col overflow-hidden bg-(--hs-bg) px-[24px] pt-[34px] pb-[22px] text-(--hs-text)">
      <!-- ============ Unified micro-app top bar ============ -->
      <div class="flex h-[30px] shrink-0 items-center justify-between gap-[12px]">
        <div class="flex min-w-0 flex-1 items-center gap-[11px]">
          <div class="flex min-w-0 shrink-0 items-center gap-[8px]">
            <span class="inline-flex h-[27px] w-[27px] shrink-0 items-center justify-center rounded-[8px] bg-[#10B981] text-white shadow-[0_1px_2px_rgba(0,0,0,0.08)]">
              <TrendingUp class="h-[15.5px] w-[15.5px]" :stroke-width="2.2" />
            </span>
            <h1 class="truncate text-[14px] leading-none font-semibold tracking-[-0.2px] text-(--hs-text)">
              {{ isEn ? 'KPI Review' : '绩效考核' }}
            </h1>
          </div>

          <nav
            class="inline-flex shrink-0 items-center gap-[2px] rounded-[11px] bg-(--hs-ctrl-fill) p-[2px]"
            :aria-label="isEn ? 'Primary navigation' : '主导航'"
          >
            <button
              v-for="item in navItems"
              :key="item.key"
              type="button"
              class="inline-flex h-[25px] shrink-0 cursor-pointer items-center justify-center rounded-[9px] px-[11px] text-[12.2px] leading-none whitespace-nowrap transition-colors duration-150"
              :class="item.key === 'dashboard'
                ? (isDark
                  ? 'bg-[#3A3A3C] font-semibold text-(--hs-text)'
                  : 'bg-white font-semibold text-(--hs-text) shadow-[0_1px_3px_rgba(0,0,0,0.08)]')
                : 'font-medium text-(--hs-text-2) hover:text-(--hs-text)'"
            >
              <span>{{ isEn ? item.en : item.zh }}</span>
              <ChevronDown
                v-if="item.key === 'more'"
                class="ml-[3px] h-[11.5px] w-[11.5px] shrink-0 opacity-70"
                :stroke-width="2"
              />
            </button>
          </nav>
        </div>

        <div class="flex shrink-0 items-center gap-[12px]">
          <button
            type="button"
            class="inline-flex h-[29px] cursor-pointer items-center justify-center gap-[5px] rounded-full bg-(--hs-primary) px-[12.5px] text-[12.2px] leading-none font-medium whitespace-nowrap text-white transition-opacity hover:opacity-90"
          >
            <Plus class="h-[13px] w-[13px] shrink-0" :stroke-width="2.4" />
            <span>{{ isEn ? 'New Cycle' : '发起考核' }}</span>
          </button>

          <!-- Miniapp capsule (••• | ⊙) -->
          <div
            class="inline-flex h-[28px] w-[78px] shrink-0 items-center rounded-full"
            :class="isDark ? 'bg-[#2A2A2A] text-[#F2F2F2]' : 'bg-[#EAEBEE] text-[#1F2329]'"
          >
            <svg class="ml-[9.5px] h-[8px] w-[18px] shrink-0" viewBox="0 0 18 8" fill="currentColor" aria-hidden="true">
              <circle cx="2.35" cy="4" r="2.15" />
              <circle cx="9.3" cy="4" r="3.06" />
              <circle cx="16.35" cy="4" r="2.15" />
            </svg>
            <span
              class="mx-auto h-[14px] w-px shrink-0"
              :class="isDark ? 'bg-[#414143]' : 'bg-[#D6D8DB]'"
            />
            <svg class="mr-[10px] h-[16px] w-[16px] shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <circle cx="8" cy="8" r="7.1" stroke="currentColor" stroke-width="1.7" />
              <circle cx="8" cy="8" r="3.15" fill="currentColor" />
            </svg>
          </div>
        </div>
      </div>

      <!-- ============ KPI summary cards ============ -->
      <div class="mt-[25px] grid shrink-0 grid-cols-4 gap-[12px]">
        <article
          v-for="card in summaryCards"
          :key="card.key"
          class="h-[77px] min-w-0 rounded-[16px] bg-(--hs-surface) px-[15px] pt-[14px]"
        >
          <p class="truncate text-[11.2px] leading-[15px] font-medium text-(--hs-text-3)">
            {{ isEn ? card.en : card.zh }}
          </p>
          <p
            class="mt-[4px] truncate text-[22.5px] leading-[27px] font-semibold tracking-[-0.3px] tabular-nums"
            :class="card.tone === 'warning'
              ? 'text-(--hs-warning-text)'
              : card.tone === 'primary'
                ? 'text-(--hs-primary-text)'
                : 'text-(--hs-text)'"
          >
            {{ card.value }}
          </p>
        </article>
      </div>

      <!-- ============ Completion progress bar ============ -->
      <div class="mt-[12px] flex h-[40px] shrink-0 items-center gap-[12px] rounded-[16px] bg-(--hs-surface) px-[16px] text-[11.2px] leading-[15px] text-(--hs-text-2)">
        <span class="shrink-0 whitespace-nowrap">
          {{ isEn ? 'Completed' : '已完成' }}
          <b class="font-semibold text-(--hs-text) tabular-nums">58</b>
          / 64
        </span>
        <div class="h-[7.5px] min-w-0 flex-1 overflow-hidden rounded-full bg-(--hs-fill)">
          <div class="h-full w-[91%] rounded-full bg-(--hs-primary)" />
        </div>
        <b class="shrink-0 text-[11.2px] leading-[15px] font-semibold text-(--hs-primary-text) tabular-nums">91%</b>
      </div>

      <!-- ============ Two-column detail cards ============ -->
      <div class="mt-[12px] grid min-h-0 flex-1 grid-cols-3 gap-[14px]">
        <!-- Recent evaluations -->
        <section class="col-span-2 flex min-h-0 flex-col overflow-hidden rounded-[16px] bg-(--hs-surface)">
          <div class="flex shrink-0 items-center justify-between px-[18px] pt-[18px] pb-[10px]">
            <h2 class="text-[14px] leading-[22px] font-semibold text-(--hs-text)">
              {{ isEn ? 'Recent Reviews' : '最近评估' }}
            </h2>
            <button
              type="button"
              class="inline-flex shrink-0 cursor-pointer items-center gap-[2px] rounded-full px-[9px] py-[3.5px] text-[11.2px] leading-[15px] font-medium text-(--hs-text-2) transition-colors hover:bg-(--hs-fill) hover:text-(--hs-text)"
            >
              <span>{{ isEn ? 'View all' : '查看全部' }}</span>
              <ChevronRight class="h-[13px] w-[13px] shrink-0" :stroke-width="2" />
            </button>
          </div>

          <div class="flex min-h-0 flex-1 flex-col">
            <div
              v-for="(row, idx) in recentRows"
              :key="row.member"
              class="flex min-h-0 flex-1 items-center gap-[12px] px-[18px]"
              :class="idx > 0 ? 'border-t border-(--hs-separator)' : ''"
            >
              <HeroMemberAvatar :member="row.member" :size="36" :is-dark="isDark" />

              <div class="min-w-0 flex-1">
                <div class="flex min-w-0 items-center gap-[8px]">
                  <span class="truncate text-[13.2px] leading-[19px] font-medium text-(--hs-text)">
                    {{ isEn ? row.nameEn : row.nameZh }}
                  </span>
                  <span
                    class="inline-flex h-[19px] shrink-0 items-center gap-[4px] rounded-full px-[8px] text-[11px] leading-none font-medium whitespace-nowrap"
                    :class="badgeClassMap[row.status]"
                  >
                    <component :is="statusMeta[row.status].icon" class="h-[11px] w-[11px] shrink-0" :stroke-width="2.1" />
                    <span>{{ isEn ? statusMeta[row.status].en : statusMeta[row.status].zh }}</span>
                  </span>
                </div>
                <div class="mt-[2px] truncate text-[11.2px] leading-[15px] text-(--hs-text-3)">
                  {{ isEn ? `${row.deptEn} · ${row.roleEn}` : `${row.deptZh} · ${row.roleZh}` }}
                </div>
              </div>

              <div class="flex w-[62px] shrink-0 items-baseline justify-end gap-[2px]">
                <template v-if="row.score">
                  <span class="text-[15px] leading-none font-semibold text-(--hs-text) tabular-nums">{{ row.score }}</span>
                  <span class="text-[11px] leading-none text-(--hs-text-3)">{{ isEn ? 'pts' : '分' }}</span>
                </template>
                <span
                  v-else
                  class="text-[11.5px] leading-[15px] font-medium whitespace-nowrap"
                  :class="row.hintTone === 'info' ? 'text-(--hs-info-text)' : 'text-(--hs-warning-text)'"
                >
                  {{ isEn ? row.hintEn : row.hintZh }}
                </span>
              </div>
            </div>
          </div>
        </section>

        <!-- Review progress distribution -->
        <section class="flex min-h-0 flex-col overflow-hidden rounded-[16px] bg-(--hs-surface) px-[18px] pt-[18px] pb-[16px]">
          <h2 class="shrink-0 text-[14px] leading-[22px] font-semibold text-(--hs-text)">
            {{ isEn ? 'Review Progress' : '考核进度分布' }}
          </h2>

          <div class="mt-[8px] flex min-h-0 flex-1 flex-col">
            <div
              v-for="stage in distribution"
              :key="stage.key"
              class="flex min-h-0 flex-1 flex-col justify-center"
            >
              <div class="mb-[6px] flex items-center justify-between gap-[8px] text-[11.2px] leading-[15px]">
                <span class="truncate font-medium text-(--hs-text-2)">{{ isEn ? stage.en : stage.zh }}</span>
                <span class="shrink-0 font-semibold whitespace-nowrap text-(--hs-text) tabular-nums">
                  {{ stage.count }}
                  <span class="font-normal text-(--hs-text-3)">({{ stage.pct }}%)</span>
                </span>
              </div>
              <div class="h-[7.5px] overflow-hidden rounded-full bg-(--hs-fill)">
                <div
                  class="h-full rounded-full transition-all duration-300"
                  :class="stage.barClass"
                  :style="{ width: `${stage.width}%` }"
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  </HeroStageShell>
</template>

<script setup lang="ts">
import {
  CheckCircle,
  ChevronDown,
  ChevronRight,
  Clock,
  FileText,
  Plus,
  TrendingUp,
} from 'lucide-vue-next'
import HeroMemberAvatar from './HeroMemberAvatar.vue'
import HeroStageShell from './HeroStageShell.vue'
import type { HeroViewTab } from './types'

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

const navItems = [
  { key: 'dashboard', zh: '仪表盘', en: 'Dashboard' },
  { key: 'evaluations', zh: '考核管理', en: 'Evaluations' },
  { key: 'invitations', zh: '邀请评分', en: 'Invitations' },
  { key: 'statistics', zh: '统计分析', en: 'Analytics' },
  { key: 'templates', zh: 'KPI模板', en: 'Templates' },
  { key: 'more', zh: '更多', en: 'More' },
]

const summaryCards = computed(() => [
  { key: 'employees', zh: '参与员工', en: 'Employees', value: '64', tone: 'default' },
  { key: 'departments', zh: '覆盖部门', en: 'Departments', value: '8', tone: 'default' },
  { key: 'pending', zh: '待处理考核', en: 'Pending Reviews', value: '3', tone: 'warning' },
  { key: 'average', zh: '平均得分', en: 'Average Score', value: '89.6', tone: 'primary' },
])

type StatusKey = 'done' | 'manager' | 'self'

const statusMeta: Record<StatusKey, {
  zh: string
  en: string
  icon: typeof CheckCircle
}> = {
  done: {
    zh: '已完成',
    en: 'Completed',
    icon: CheckCircle,
  },
  manager: {
    zh: '待主管评估',
    en: 'Pending Manager Review',
    icon: FileText,
  },
  self: {
    zh: '待自评',
    en: 'Pending Self-Review',
    icon: Clock,
  },
}

const badgeClassMap = computed<Record<StatusKey, string>>(() => ({
  done: 'bg-(--hs-primary-soft) text-(--hs-primary-text)',
  manager: props.isDark
    ? 'bg-[rgba(91,156,240,0.16)] text-(--hs-info-text)'
    : 'bg-[rgba(47,122,229,0.10)] text-(--hs-info-text)',
  self: props.isDark
    ? 'bg-[rgba(255,179,64,0.14)] text-(--hs-warning-text)'
    : 'bg-[rgba(245,165,36,0.14)] text-(--hs-warning-text)',
}))

const recentRows = computed(() => [
  {
    member: 'lin' as const,
    nameZh: '林舟',
    nameEn: 'Alex Lin',
    deptZh: '产品研发部',
    roleZh: '研发负责人',
    deptEn: 'Product R&D',
    roleEn: 'R&D Lead',
    status: 'done' as const,
    score: '94',
    hintZh: '',
    hintEn: '',
    hintTone: 'info' as const,
  },
  {
    member: 'su' as const,
    nameZh: '苏禾',
    nameEn: 'Maya Su',
    deptZh: '设计中心',
    roleZh: '体验设计负责人',
    deptEn: 'Design Center',
    roleEn: 'Experience Design Lead',
    status: 'done' as const,
    score: '92',
    hintZh: '',
    hintEn: '',
    hintTone: 'info' as const,
  },
  {
    member: 'xu' as const,
    nameZh: '许晴',
    nameEn: 'Chloe Xu',
    deptZh: 'AI 研发组',
    roleZh: '高级产品经理',
    deptEn: 'AI R&D',
    roleEn: 'Senior Product Manager',
    status: 'manager' as const,
    score: '',
    hintZh: '评估中',
    hintEn: 'In Review',
    hintTone: 'info' as const,
  },
  {
    member: 'lu' as const,
    nameZh: '陆远',
    nameEn: 'Noah Lu',
    deptZh: '平台架构部',
    roleZh: '后端负责人',
    deptEn: 'Platform Architecture',
    roleEn: 'Backend Lead',
    status: 'done' as const,
    score: '90',
    hintZh: '',
    hintEn: '',
    hintTone: 'info' as const,
  },
  {
    member: 'chen' as const,
    nameZh: '陈默',
    nameEn: 'Ethan Chen',
    deptZh: '质量保障部',
    roleZh: '测试负责人',
    deptEn: 'Quality Assurance',
    roleEn: 'QA Lead',
    status: 'self' as const,
    score: '',
    hintZh: '待提交',
    hintEn: 'To Submit',
    hintTone: 'warning' as const,
  },
  {
    member: 'wen' as const,
    nameZh: '温宁',
    nameEn: 'Hannah Wen',
    deptZh: '客户成功部',
    roleZh: '增长经理',
    deptEn: 'Customer Success',
    roleEn: 'Growth Manager',
    status: 'done' as const,
    score: '88',
    hintZh: '',
    hintEn: '',
    hintTone: 'info' as const,
  },
])

const distribution = computed(() => [
  {
    key: 'pending',
    zh: '待自评',
    en: 'Pending Self-Review',
    count: 2,
    pct: 3,
    width: (2 / 64) * 100,
    barClass: 'bg-(--hs-warning)',
  },
  {
    key: 'manager',
    zh: '待主管评估',
    en: 'Pending Manager Review',
    count: 3,
    pct: 5,
    width: (3 / 64) * 100,
    barClass: 'bg-(--hs-info)',
  },
  {
    key: 'hr',
    zh: '待HR审核',
    en: 'Pending HR Review',
    count: 1,
    pct: 1,
    width: (1 / 64) * 100,
    barClass: 'bg-(--hs-purple)',
  },
  {
    key: 'confirm',
    zh: '待确认',
    en: 'Pending Confirmation',
    count: 0,
    pct: 0,
    width: 0,
    barClass: props.isDark ? 'bg-[#4F9E93]' : 'bg-[#3FA89A]',
  },
  {
    key: 'completed',
    zh: '已完成',
    en: 'Completed',
    count: 58,
    pct: 91,
    width: (58 / 64) * 100,
    barClass: 'bg-(--hs-primary)',
  },
])
</script>
