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
      class="flex h-full min-w-0 flex-1 flex-col overflow-hidden bg-(--crm-canvas) text-(--crm-text)"
      :style="crmVars"
    >
      <!-- ============ Unified CRM microapp top bar ============ -->
      <div class="flex shrink-0 items-center justify-between gap-[12px] pt-[34px] pr-[30px] pb-[11px] pl-[24px]">
        <div class="flex min-w-0 items-center gap-[11px]">
          <div class="flex shrink-0 items-center gap-[7.33px]">
            <span
              class="inline-flex h-[25.67px] w-[25.67px] shrink-0 items-center justify-center rounded-[7.33px] bg-[#5B6EF5] text-white shadow-[0_1px_2px_rgba(0,0,0,0.10)]"
            >
              <ContactRound class="h-[14.67px] w-[14.67px]" :stroke-width="2" />
            </span>
            <span
              class="text-[13.75px] leading-none font-semibold tracking-[-0.02em] whitespace-nowrap text-(--crm-text)"
            >
              {{ isEn ? 'CRM' : '客户关系管理' }}
            </span>
          </div>

          <!-- Segmented capsule nav -->
          <div
            class="inline-flex h-[29.33px] shrink-0 items-center gap-[0.46px] rounded-[11px] p-[1.83px]"
            :class="isDark ? 'bg-white/[0.08]' : 'bg-[rgba(8,20,56,0.06)]'"
          >
            <button
              v-for="item in navItems"
              :key="item.key"
              type="button"
              class="inline-flex h-[25.67px] shrink-0 cursor-default items-center justify-center gap-[5.5px] rounded-[9.17px] px-[11px] text-[11.92px] leading-none whitespace-nowrap transition-colors"
              :class="item.key === activeNavKey
                ? [
                    isDark ? 'bg-[#3A3A3C]' : 'bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08)]',
                    'font-semibold text-(--crm-text)',
                  ]
                : 'font-medium text-(--crm-text-2)'"
            >
              <span>{{ isEn ? item.en : item.zh }}</span>
              <span
                v-if="item.badge"
                class="inline-flex h-[16.5px] min-w-[16.5px] shrink-0 items-center justify-center rounded-full bg-(--crm-danger-soft) px-[3.67px] text-[10.08px] leading-none font-semibold tabular-nums text-(--crm-danger-text)"
              >
                {{ item.badge }}
              </span>
            </button>
          </div>
        </div>

        <div class="flex shrink-0 items-center gap-[12px]">
          <button
            type="button"
            class="inline-flex h-[29.33px] shrink-0 cursor-default items-center justify-center gap-[5.5px] rounded-full bg-(--crm-brand) px-[12.83px] text-[11.92px] leading-none font-medium whitespace-nowrap text-white transition-colors hover:bg-(--crm-brand-hover)"
          >
            <Plus class="h-[12.83px] w-[12.83px] shrink-0" :stroke-width="2.2" />
            <span>{{ isEn ? 'New Client' : '新建客户' }}</span>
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
      <main class="flex min-h-0 flex-1 flex-col gap-[14.67px] overflow-hidden px-[24px] pt-[14.67px]">
        <!-- KPI cards -->
        <div class="grid shrink-0 grid-cols-5 gap-[11px]">
          <article
            v-for="card in kpis"
            :key="card.key"
            class="flex h-[74.67px] min-w-0 items-start justify-between gap-[9px] rounded-[14.67px] bg-(--crm-block) p-[14.67px]"
          >
            <div class="min-w-0">
              <p class="truncate text-[11px] leading-[14px] font-medium text-(--crm-text-3)">
                {{ isEn ? card.en : card.zh }}
              </p>
              <p
                class="mt-[5.5px] truncate text-[20.17px] leading-[25.2px] font-bold tracking-[-0.02em] tabular-nums"
                :class="card.danger ? 'text-(--crm-danger-text)' : 'text-(--crm-text)'"
              >
                {{ card.value }}
              </p>
            </div>
            <span
              class="inline-flex h-[33px] w-[33px] shrink-0 items-center justify-center rounded-[11px]"
              :class="card.iconClass"
            >
              <component :is="card.icon" class="h-[14.67px] w-[14.67px]" :stroke-width="1.9" />
            </span>
          </article>
        </div>

        <!-- Follow-ups card -->
        <section class="flex min-h-0 flex-col overflow-hidden rounded-[14.67px] bg-(--crm-block)">
          <div class="flex flex-wrap items-center justify-between gap-x-[11px] gap-y-[2px] px-[18.33px] py-[14px]">
            <div class="flex items-center gap-[7.33px]">
              <h2 class="text-[13.75px] leading-[18.5px] font-semibold whitespace-nowrap text-(--crm-text)">
                {{ isEn ? 'Follow-ups' : '待跟进' }}
              </h2>
              <span
                class="inline-flex h-[16.5px] min-w-[16.5px] shrink-0 items-center justify-center rounded-full bg-(--crm-fill) px-[4.5px] text-[10.08px] leading-none font-semibold tabular-nums text-(--crm-text-2)"
              >
                6
              </span>
              <span
                class="inline-flex h-[18.33px] shrink-0 items-center gap-[3.67px] rounded-full bg-(--crm-danger-soft) px-[7.33px] text-[10.08px] leading-none font-semibold whitespace-nowrap text-(--crm-danger-text)"
              >
                <span>{{ isEn ? 'Due Today' : '今日到期' }}</span>
                <span class="tabular-nums">2</span>
              </span>
            </div>
            <span class="text-[11px] leading-none whitespace-nowrap text-(--crm-text-3)">
              {{ isEn ? 'Hi, Alex Lin' : '你好，林舟' }}
            </span>
          </div>

          <ul class="min-h-0 flex-1 divide-y divide-[var(--crm-separator)] border-t border-[var(--crm-separator)]">
            <li
              v-for="item in followUps"
              :key="item.id"
              class="flex h-[66px] items-center gap-[11px] px-[18.33px]"
            >
              <span
                class="inline-flex h-[29.33px] w-[29.33px] shrink-0 items-center justify-center rounded-[11px]"
                :class="item.kind === 'customer'
                  ? 'bg-(--crm-info-soft) text-(--crm-info-text)'
                  : 'bg-(--crm-violet-soft) text-(--crm-violet-text)'"
              >
                <component
                  :is="item.kind === 'customer' ? Users : Target"
                  class="h-[14.67px] w-[14.67px]"
                  :stroke-width="1.9"
                />
              </span>

              <div class="min-w-0 flex-1">
                <div class="flex min-w-0 items-center gap-[5.5px]">
                  <p class="truncate text-[12.83px] leading-[18.33px] font-medium text-(--crm-text)">
                    {{ isEn ? item.titleEn : item.titleZh }}
                  </p>
                  <span
                    class="inline-flex shrink-0 items-center rounded-full bg-(--crm-fill) px-[7.33px] py-[1.83px] text-[10.08px] leading-[12.83px] whitespace-nowrap text-(--crm-text-3)"
                  >
                    {{ isEn
                      ? (item.kind === 'customer' ? 'Client' : 'Deal')
                      : (item.kind === 'customer' ? '客户' : '商机') }}
                  </span>
                </div>
                <div
                  class="mt-[1.5px] flex min-w-0 items-center gap-x-[9.17px] gap-y-[1px] text-[11px] leading-[14.67px] text-(--crm-text-3)"
                >
                  <span class="min-w-0 truncate">{{ isEn ? item.subEn : item.subZh }}</span>
                  <span class="inline-flex shrink-0 items-center gap-[5.5px] text-(--crm-text-2)">
                    <HeroMemberAvatar :member="item.owner" :size="18.33" :is-dark="isDark" />
                    <span class="leading-snug whitespace-nowrap">{{ isEn ? item.ownerEn : item.ownerZh }}</span>
                  </span>
                </div>
              </div>

              <div class="flex shrink-0 items-center gap-[5.5px]">
                <span
                  class="text-[11px] leading-none tabular-nums whitespace-nowrap"
                  :class="item.tone === 'danger'
                    ? 'font-medium text-(--crm-danger-text)'
                    : 'text-(--crm-text-3)'"
                >
                  {{ item.date }}
                </span>
                <span
                  class="inline-flex h-[18.33px] items-center rounded-full px-[7.33px] text-[10.08px] leading-none font-medium whitespace-nowrap"
                  :class="statusClass(item.tone)"
                >
                  {{ isEn ? item.statusEn : item.statusZh }}
                </span>
                <ChevronRight class="h-[14.67px] w-[14.67px] shrink-0 text-(--crm-text-4)" :stroke-width="2" />
              </div>
            </li>
          </ul>
        </section>
      </main>
    </div>
  </HeroStageShell>
</template>

<script setup lang="ts">
import {
  AlarmClock,
  Briefcase,
  ChevronRight,
  ContactRound,
  Plus,
  Target,
  Trophy,
  Users,
  Wallet,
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

const activeNavKey = 'follow-ups'

const navItems = [
  { key: 'follow-ups', zh: '我的跟进', en: 'My Follow-ups', badge: 6 },
  { key: 'customers', zh: '客户', en: 'Customers', badge: 0 },
  { key: 'deals', zh: '商机', en: 'Deals', badge: 0 },
  { key: 'admin', zh: '管理', en: 'Admin', badge: 0 },
]

/** CRM plugin design tokens (styles.css) mapped into the hero stage coordinate system. */
const crmVars = computed<Record<string, string>>(() => props.isDark
  ? {
      '--crm-canvas': '#0F0F11',
      '--crm-block': '#1C1C1E',
      '--crm-fill': 'rgba(255, 255, 255, 0.08)',
      '--crm-separator': 'rgba(255, 255, 255, 0.08)',
      '--crm-text': '#F2F2F2',
      '--crm-text-2': '#AEAEB2',
      '--crm-text-3': '#98989D',
      '--crm-text-4': '#5C5C60',
      '--crm-brand': '#5E9E48',
      '--crm-brand-hover': '#6BAA54',
      '--crm-info-text': '#6AA6F5',
      '--crm-info-soft': 'rgba(91, 156, 240, 0.16)',
      '--crm-violet-text': '#C2B0EB',
      '--crm-violet-soft': 'rgba(155, 122, 224, 0.18)',
      '--crm-warning-text': '#FFB340',
      '--crm-warning-soft': 'rgba(255, 179, 64, 0.14)',
      '--crm-primary-text': '#9AD682',
      '--crm-primary-soft': 'rgba(132, 197, 106, 0.16)',
      '--crm-danger-text': '#FF7A72',
      '--crm-danger-soft': 'rgba(255, 105, 97, 0.16)',
    }
  : {
      '--crm-canvas': '#F2F3F5',
      '--crm-block': '#FFFFFF',
      '--crm-fill': 'rgba(8, 20, 56, 0.06)',
      '--crm-separator': 'rgba(8, 20, 56, 0.06)',
      '--crm-text': '#1F2329',
      '--crm-text-2': '#646A73',
      '--crm-text-3': '#8F959E',
      '--crm-text-4': '#BBBFC4',
      '--crm-brand': '#84C56A',
      '--crm-brand-hover': '#96CE80',
      '--crm-info-text': '#1C6BD5',
      '--crm-info-soft': 'rgba(47, 122, 229, 0.10)',
      '--crm-violet-text': '#6B4FA8',
      '--crm-violet-soft': 'rgba(138, 99, 210, 0.12)',
      '--crm-warning-text': '#A05E00',
      '--crm-warning-soft': 'rgba(245, 165, 36, 0.14)',
      '--crm-primary-text': '#347D1A',
      '--crm-primary-soft': 'rgba(132, 197, 106, 0.14)',
      '--crm-danger-text': '#D12C32',
      '--crm-danger-soft': 'rgba(240, 74, 74, 0.10)',
    })

const kpis = computed(() => {
  const currency = props.isEn ? '$' : '¥'
  const amount = props.isEn ? '385,000' : '2,680,000'
  return [
    {
      key: 'customers',
      zh: '客户数',
      en: 'Customers',
      value: '128',
      icon: Users,
      iconClass: 'bg-(--crm-info-soft) text-(--crm-info-text)',
      danger: false,
    },
    {
      key: 'open',
      zh: '进行中商机',
      en: 'Open Deals',
      value: '18',
      icon: Briefcase,
      iconClass: 'bg-(--crm-violet-soft) text-(--crm-violet-text)',
      danger: false,
    },
    {
      key: 'amount',
      zh: '进行中金额',
      en: 'Pipeline Value',
      value: `${currency}${amount}`,
      icon: Wallet,
      iconClass: 'bg-(--crm-warning-soft) text-(--crm-warning-text)',
      danger: false,
    },
    {
      key: 'won',
      zh: '本季赢单',
      en: 'Won This Quarter',
      value: '12',
      icon: Trophy,
      iconClass: 'bg-(--crm-primary-soft) text-(--crm-primary-text)',
      danger: false,
    },
    {
      key: 'due-today',
      zh: '今日待跟进',
      en: 'Due Today',
      value: '4',
      icon: AlarmClock,
      iconClass: 'bg-(--crm-danger-soft) text-(--crm-danger-text)',
      danger: true,
    },
  ]
})

type FollowUpTone = 'danger' | 'warning'

function statusClass(tone: FollowUpTone) {
  return tone === 'danger'
    ? 'bg-(--crm-danger-soft) text-(--crm-danger-text)'
    : 'bg-(--crm-warning-soft) text-(--crm-warning-text)'
}

const followUps = [
  {
    id: 'eastchina',
    kind: 'opportunity' as const,
    titleZh: '华东智造集团 · 500 席私有化采购',
    titleEn: 'Apex Manufacturing · 500-Seat On-Prem License',
    subZh: '上海 · 私有化部署 · ¥680,000',
    subEn: 'Shanghai · On-prem deployment · $98,000',
    owner: 'lin' as const,
    ownerZh: '林舟',
    ownerEn: 'Alex Lin',
    date: '12-07',
    statusZh: '今日到期',
    statusEn: 'Due Today',
    tone: 'danger' as const,
  },
  {
    id: 'nova',
    kind: 'opportunity' as const,
    titleZh: '星辰新能源 · 年度续约与 AI 扩容',
    titleEn: 'Nova Energy · Annual Renewal & AI Expansion',
    subZh: '续约 120 席 · AI 增购 · ¥460,000',
    subEn: '120 seats renewed · AI add-on · $66,000',
    owner: 'xu' as const,
    ownerZh: '许晴',
    ownerEn: 'Chloe Xu',
    date: '12-07',
    statusZh: '今日到期',
    statusEn: 'Due Today',
    tone: 'danger' as const,
  },
  {
    id: 'lumina',
    kind: 'customer' as const,
    titleZh: '远景生物医药 · 私有化安全架构评审',
    titleEn: 'Lumina BioTech · Security Architecture Review',
    subZh: '苏州 · 生命科学 · 安全架构评审',
    subEn: 'Suzhou · Life sciences · Security review',
    owner: 'chen' as const,
    ownerZh: '陈默',
    ownerEn: 'Ethan Chen',
    date: '12-08',
    statusZh: '明日跟进',
    statusEn: 'Tomorrow',
    tone: 'warning' as const,
  },
  {
    id: 'tideway',
    kind: 'opportunity' as const,
    titleZh: '海潮科技 · 100 席年框签约回款',
    titleEn: 'Tideway Tech · 100-Seat Enterprise Sign-off',
    subZh: '杭州 · 年框合同 · ¥380,000',
    subEn: 'Hangzhou · Annual framework · $55,000',
    owner: 'lu' as const,
    ownerZh: '陆远',
    ownerEn: 'Noah Lu',
    date: '12-06',
    statusZh: '已过期',
    statusEn: 'Overdue',
    tone: 'danger' as const,
  },
  {
    id: 'cloudsail',
    kind: 'customer' as const,
    titleZh: '云帆物流 · 多工作区试点推进',
    titleEn: 'CloudSail Logistics · Multi-Workspace Pilot',
    subZh: '深圳 · 物流网络 · 3 个工作区试点',
    subEn: 'Shenzhen · Logistics network · 3-workspace pilot',
    owner: 'su' as const,
    ownerZh: '苏禾',
    ownerEn: 'Maya Su',
    date: '12-08',
    statusZh: '明日跟进',
    statusEn: 'Tomorrow',
    tone: 'warning' as const,
  },
  {
    id: 'greenfield',
    kind: 'customer' as const,
    titleZh: '青禾零售 · 门店导购移动端试点',
    titleEn: 'GreenField Retail · Mobile Store Associate Pilot',
    subZh: '成都 · 连锁零售 · 200 家门店',
    subEn: 'Chengdu · Retail chain · 200 stores',
    owner: 'lin' as const,
    ownerZh: '林舟',
    ownerEn: 'Alex Lin',
    date: '12-04',
    statusZh: '已过期',
    statusEn: 'Overdue',
    tone: 'danger' as const,
  },
]
</script>
