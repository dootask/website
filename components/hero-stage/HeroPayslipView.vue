<template>
  <HeroStageShell
    :is-dark="isDark"
    :is-en="isEn"
    :embedded="embedded"
    active-nav="apply"
    :show-ai-fab="false"
    @switch-tab="emit('switchTab', $event)"
  >
    <div
      class="flex h-full min-w-0 flex-1 flex-col overflow-hidden bg-(--ps-canvas) text-(--ps-text)"
      :style="psVars"
    >
      <!-- ============ Unified Payslip microapp top bar ============ -->
      <div class="flex shrink-0 items-center justify-between gap-[12px] pt-[34px] pr-[30px] pb-[11px] pl-[24px]">
        <div class="flex min-w-0 items-center gap-[11px]">
          <div class="flex shrink-0 items-center gap-[7.33px]">
            <span
              class="inline-flex h-[25.67px] w-[25.67px] shrink-0 items-center justify-center rounded-[7.33px] bg-[#16A34A] text-white shadow-[0_1px_2px_rgba(0,0,0,0.10)]"
            >
              <Wallet class="h-[14.67px] w-[14.67px]" :stroke-width="2" />
            </span>
            <span
              class="text-[13.75px] leading-none font-semibold tracking-[-0.02em] whitespace-nowrap text-(--ps-text)"
            >
              {{ isEn ? 'Payslip' : '电子工资条' }}
            </span>
          </div>

          <!-- Segmented capsule nav (Admin / Employee) -->
          <div
            class="inline-flex h-[29.33px] shrink-0 items-center gap-[0.46px] rounded-[11px] p-[1.83px]"
            :class="isDark ? 'bg-white/[0.08]' : 'bg-[rgba(8,20,56,0.06)]'"
          >
            <span
              class="inline-flex h-[25.67px] shrink-0 items-center justify-center gap-[5.5px] rounded-[9.17px] px-[11px] text-[11.92px] leading-none font-semibold whitespace-nowrap text-(--ps-text)"
              :class="isDark ? 'bg-[#3A3A3C]' : 'bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08)]'"
            >
              <span>{{ isEn ? 'Admin' : '管理' }}</span>
              <span
                class="inline-flex h-[16px] min-w-[16px] items-center justify-center rounded-full bg-(--ps-info-soft) px-[4px] text-[10px] font-semibold tabular-nums text-(--ps-info-text)"
              >
                2
              </span>
            </span>
            <span
              class="inline-flex h-[25.67px] shrink-0 items-center justify-center rounded-[9.17px] px-[11px] text-[11.92px] leading-none font-medium whitespace-nowrap text-(--ps-text-2)"
            >
              {{ isEn ? 'Employee' : '员工' }}
            </span>
          </div>
        </div>

        <div class="flex shrink-0 items-center gap-[10px]">
          <!-- Inline search box -->
          <div
            class="flex h-[29.33px] w-[184px] items-center gap-[6px] rounded-full px-[11px] text-[11.5px]"
            :class="isDark ? 'bg-white/[0.07] text-[#98989D]' : 'bg-[rgba(8,20,56,0.05)] text-[#8F959E]'"
          >
            <Search class="h-[12.5px] w-[12.5px] shrink-0 opacity-75" :stroke-width="1.9" />
            <span class="truncate">{{ isEn ? 'Search employee ID or name' : '搜索员工 ID 或姓名' }}</span>
          </div>

          <!-- Primary green issue button -->
          <button
            type="button"
            class="inline-flex h-[29.33px] shrink-0 cursor-default items-center justify-center gap-[5px] rounded-full bg-(--ps-brand) px-[12.83px] text-[11.92px] leading-none font-medium whitespace-nowrap text-white"
          >
            <Plus class="h-[12.83px] w-[12.83px] shrink-0" :stroke-width="2.2" />
            <span>{{ isEn ? 'Issue payslip' : '发放工资条' }}</span>
          </button>

          <!-- Host miniapp capsule (••• | ◉) -->
          <div
            class="inline-flex h-[28px] w-[77px] shrink-0 items-center rounded-full pl-[10px] pr-[11px]"
            :class="isDark ? 'bg-[#2A2A2A] text-[#F2F2F2]' : 'bg-[#EAEBEE] text-[#1F2329]'"
          >
            <svg class="h-[8px] w-[18px] shrink-0" viewBox="0 0 18 8" fill="currentColor" aria-hidden="true">
              <circle cx="2.35" cy="4" r="2.15" />
              <circle cx="9.3" cy="4" r="3.06" />
              <circle cx="16.35" cy="4" r="2.15" />
            </svg>
            <span
              class="mx-auto h-[13px] w-px shrink-0"
              :class="isDark ? 'bg-[#4A4A4C]' : 'bg-[#CFD2D6]'"
            />
            <svg class="h-[15.5px] w-[15.5px] shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <circle cx="8" cy="8" r="7.1" stroke="currentColor" stroke-width="1.7" />
              <circle cx="8" cy="8" r="3.15" fill="currentColor" />
            </svg>
          </div>
        </div>
      </div>

      <!-- ============ Main content ============ -->
      <main class="flex min-h-0 flex-1 flex-col gap-[12px] overflow-hidden px-[24px] pt-[12px] pb-[18px]">
        <!-- 3 KPI summary cards -->
        <div class="grid shrink-0 grid-cols-3 gap-[11px]">
          <div
            v-for="card in kpis"
            :key="card.key"
            class="flex h-[70px] flex-col justify-center rounded-[12px] bg-(--ps-block) px-[16px]"
          >
            <p
              class="text-[20px] leading-[24px] font-bold tracking-[-0.02em] tabular-nums"
              :class="card.valueClass"
            >
              {{ card.value }}
            </p>
            <p class="mt-[3px] text-[11.5px] leading-[15px] text-(--ps-text-3)">
              {{ isEn ? card.en : card.zh }}
            </p>
          </div>
        </div>

        <!-- Quick Action Pills Row -->
        <div class="flex shrink-0 flex-wrap items-center gap-[8px]">
          <span
            v-for="act in quickActions"
            :key="act.key"
            class="inline-flex h-[30px] items-center gap-[5.5px] rounded-full bg-(--ps-block) px-[12px] text-[11.5px] font-medium text-(--ps-text)"
            :class="isDark ? 'border border-white/[0.06]' : 'border border-[rgba(8,20,56,0.06)]'"
          >
            <component :is="act.icon" class="h-[13px] w-[13px] text-(--ps-text-2)" :stroke-width="1.85" />
            <span>{{ isEn ? act.en : act.zh }}</span>
          </span>
        </div>

        <!-- Status Filter Pills + All Months Selector -->
        <div class="flex shrink-0 items-center justify-between gap-3 pt-[2px]">
          <div class="flex items-center gap-[7px]">
            <span
              v-for="(tab, idx) in statusTabs"
              :key="tab.key"
              class="inline-flex h-[28px] items-center rounded-full px-[12px] text-[11.5px] leading-none font-medium"
              :class="idx === 0
                ? 'bg-(--ps-brand) text-white'
                : (isDark ? 'bg-white/[0.07] text-[#AEAEB2]' : 'bg-[rgba(8,20,56,0.055)] text-[#646A73]')"
            >
              {{ isEn ? tab.en : tab.zh }}
            </span>
          </div>

          <span
            class="inline-flex h-[28px] items-center gap-[6px] rounded-[8px] px-[11px] text-[11.5px] text-(--ps-text-2)"
            :class="isDark ? 'bg-white/[0.07]' : 'bg-[rgba(8,20,56,0.055)]'"
          >
            <Calendar class="h-[12.5px] w-[12.5px] opacity-75" :stroke-width="1.85" />
            <span>{{ isEn ? 'All months' : '全部月份' }}</span>
          </span>
        </div>

        <!-- Payslip Rows List -->
        <div class="flex min-h-0 flex-1 flex-col gap-[9px] overflow-hidden">
          <div
            v-for="row in rows"
            :key="row.id"
            class="flex h-[74px] shrink-0 items-center justify-between rounded-[12px] bg-(--ps-block) px-[16px]"
            :class="isDark ? 'border border-white/[0.05]' : 'border border-[rgba(8,20,56,0.05)]'"
          >
            <div class="flex min-w-0 items-start gap-[10px]">
              <ChevronRight class="mt-[3px] h-[13.5px] w-[13.5px] shrink-0 text-(--ps-text-3)" :stroke-width="2" />
              <div class="min-w-0">
                <div class="flex items-center gap-[7px]">
                  <span class="text-[13.5px] font-semibold text-(--ps-text)">
                    {{ isEn ? row.monthEn : row.monthZh }}
                  </span>
                  <span
                    class="inline-flex h-[19px] items-center rounded-[5px] bg-(--ps-info-soft) px-[6.5px] text-[11px] font-medium text-(--ps-info-text)"
                  >
                    {{ isEn ? row.empEn : row.empZh }}
                  </span>
                  <span class="text-[11px] text-(--ps-text-3)">
                    {{ isEn ? row.deptEn : row.deptZh }}
                  </span>
                </div>
                <div class="mt-[6px] flex items-center gap-[6px]">
                  <span
                    class="inline-flex h-[19px] items-center rounded-[5px] bg-(--ps-primary-soft) px-[6.5px] text-[10.5px] font-medium text-(--ps-primary-text)"
                  >
                    {{ isEn ? 'Issued' : '已发放' }}
                  </span>
                  <span
                    v-if="row.viewed"
                    class="inline-flex h-[19px] items-center gap-[3.5px] rounded-[5px] bg-(--ps-primary-soft) px-[6.5px] text-[10.5px] font-medium text-(--ps-primary-text)"
                  >
                    <Eye class="h-[10.5px] w-[10.5px]" :stroke-width="2" />
                    <span>{{ isEn ? 'Viewed' : '已查看' }}</span>
                  </span>
                  <span
                    v-else
                    class="inline-flex h-[19px] items-center gap-[3.5px] rounded-[5px] bg-(--ps-warning-soft) px-[6.5px] text-[10.5px] font-medium text-(--ps-warning-text)"
                  >
                    <EyeOff class="h-[10.5px] w-[10.5px]" :stroke-width="2" />
                    <span>{{ isEn ? 'Not viewed' : '未查看' }}</span>
                  </span>
                  <span
                    v-if="row.acked"
                    class="inline-flex h-[19px] items-center gap-[3.5px] rounded-[5px] bg-(--ps-primary-soft) px-[6.5px] text-[10.5px] font-medium text-(--ps-primary-text)"
                  >
                    <CheckCircle2 class="h-[10.5px] w-[10.5px]" :stroke-width="2" />
                    <span>{{ isEn ? 'Acknowledged' : '已签收' }}</span>
                  </span>
                </div>
              </div>
            </div>

            <div class="flex shrink-0 items-center gap-[12px]">
              <div class="text-right">
                <p class="text-[10.5px] leading-[13px] text-(--ps-text-3)">
                  {{ isEn ? 'Net pay' : '实发金额' }}
                </p>
                <p class="mt-[2px] text-[14.5px] leading-[18px] font-bold tabular-nums text-(--ps-money)">
                  {{ isEn ? row.amountEn : row.amountZh }}
                </p>
              </div>
              <MoreVertical class="h-[14px] w-[14px] text-(--ps-text-3)" :stroke-width="1.9" />
            </div>
          </div>
        </div>
      </main>
    </div>
  </HeroStageShell>
</template>

<script setup lang="ts">
import {
  BarChart3,
  Calendar,
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  Ellipsis,
  Eye,
  EyeOff,
  History,
  MoreVertical,
  Plus,
  Search,
  Upload,
  Wallet,
} from 'lucide-vue-next'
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

const psVars = computed<Record<string, string>>(() => props.isDark
  ? {
      '--ps-canvas': '#0F0F11',
      '--ps-block': '#1C1C1E',
      '--ps-text': '#F2F2F2',
      '--ps-text-2': '#AEAEB2',
      '--ps-text-3': '#98989D',
      '--ps-brand': '#5E9E48',
      '--ps-money': '#4ADE80',
      '--ps-info-text': '#6AA6F5',
      '--ps-info-soft': 'rgba(91, 156, 240, 0.16)',
      '--ps-primary-text': '#86EFAC',
      '--ps-primary-soft': 'rgba(34, 197, 94, 0.16)',
      '--ps-warning-text': '#FBBF24',
      '--ps-warning-soft': 'rgba(245, 158, 11, 0.16)',
      '--ps-danger-text': '#FF7A72',
    }
  : {
      '--ps-canvas': '#F2F3F5',
      '--ps-block': '#FFFFFF',
      '--ps-text': '#1F2329',
      '--ps-text-2': '#646A73',
      '--ps-text-3': '#8F959E',
      '--ps-brand': '#84C56A',
      '--ps-money': '#16A34A',
      '--ps-info-text': '#2563EB',
      '--ps-info-soft': 'rgba(37, 99, 235, 0.10)',
      '--ps-primary-text': '#15803D',
      '--ps-primary-soft': 'rgba(34, 197, 94, 0.12)',
      '--ps-warning-text': '#B45309',
      '--ps-warning-soft': 'rgba(245, 158, 11, 0.14)',
      '--ps-danger-text': '#DC2626',
    })

const kpis = [
  { key: 'unviewed', zh: '未查看', en: 'Unviewed', value: '2', valueClass: 'text-(--ps-info-text)' },
  { key: 'failed', zh: '通知失败', en: 'Notify failures', value: '0', valueClass: 'text-(--ps-text)' },
  { key: 'disputes', zh: '待处理异议', en: 'Disputes', value: '0', valueClass: 'text-(--ps-text)' },
]

const quickActions = [
  { key: 'batch', zh: '批量发放', en: 'Batch issue', icon: Upload },
  { key: 'dashboard', zh: '数据看板', en: 'Dashboard', icon: BarChart3 },
  { key: 'batches', zh: '发放批次', en: 'Issue batches', icon: History },
  { key: 'scheduled', zh: '定时发送', en: 'Scheduled sends', icon: CalendarClock },
  { key: 'more', zh: '更多', en: 'More', icon: Ellipsis },
]

const statusTabs = [
  { key: 'all', zh: '全部状态', en: 'All statuses' },
  { key: 'issued', zh: '已发放', en: 'Issued' },
  { key: 'scheduled', zh: '定时中', en: 'Scheduled' },
  { key: 'draft', zh: '草稿', en: 'Draft' },
  { key: 'revoked', zh: '已撤回', en: 'Revoked' },
]

const rows = [
  {
    id: 'p1',
    monthZh: '2026 年 12 月',
    monthEn: 'December 2026',
    empZh: '林舟',
    empEn: 'Alex Lin',
    deptZh: '产品研发部',
    deptEn: 'Engineering',
    viewed: true,
    acked: true,
    amountZh: '¥22,800.00',
    amountEn: '$7,850.00',
  },
  {
    id: 'p2',
    monthZh: '2026 年 12 月',
    monthEn: 'December 2026',
    empZh: '苏禾',
    empEn: 'Mia Su',
    deptZh: '设计中心',
    deptEn: 'Design Studio',
    viewed: true,
    acked: true,
    amountZh: '¥19,600.00',
    amountEn: '$6,900.00',
  },
  {
    id: 'p3',
    monthZh: '2026 年 12 月',
    monthEn: 'December 2026',
    empZh: '陆远',
    empEn: 'Eric Lu',
    deptZh: '平台架构部',
    deptEn: 'Platform',
    viewed: true,
    acked: false,
    amountZh: '¥21,450.00',
    amountEn: '$7,420.00',
  },
  {
    id: 'p4',
    monthZh: '2026 年 12 月',
    monthEn: 'December 2026',
    empZh: '许晴',
    empEn: 'Claire Xu',
    deptZh: 'AI 研发组',
    deptEn: 'AI R&D',
    viewed: false,
    acked: false,
    amountZh: '¥20,900.00',
    amountEn: '$7,180.00',
  },
  {
    id: 'p5',
    monthZh: '2026 年 12 月',
    monthEn: 'December 2026',
    empZh: '陈默',
    empEn: 'Owen Chen',
    deptZh: '质量保障部',
    deptEn: 'QA & Release',
    viewed: false,
    acked: false,
    amountZh: '¥18,200.00',
    amountEn: '$6,350.00',
  },
  {
    id: 'p6',
    monthZh: '2026 年 12 月',
    monthEn: 'December 2026',
    empZh: '温宁',
    empEn: 'Hannah Wen',
    deptZh: '客户成功部',
    deptEn: 'Customer Success',
    viewed: true,
    acked: true,
    amountZh: '¥17,500.00',
    amountEn: '$6,120.00',
  },
]
</script>
