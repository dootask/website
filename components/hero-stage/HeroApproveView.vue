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
      class="flex h-full min-w-0 flex-1 flex-col overflow-hidden pl-[24px] pr-[24px]"
      :class="isDark ? 'bg-[#0F0F11]' : 'bg-[#F2F3F5]'"
    >
      <!-- Unified Microapp Top Bar: App Logo + Segmented Nav + Host Capsule -->
      <div class="mt-[53.4px] flex h-[29.33px] shrink-0 items-center justify-between gap-[12px]">
        <div class="flex min-w-0 flex-1 items-center gap-[11px]">
          <div class="flex min-w-0 shrink-0 items-center gap-[7.33px]">
            <span
              class="inline-flex size-[25.67px] shrink-0 items-center justify-center rounded-[7.33px] text-white select-none"
              style="background-color: #F57775"
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" class="size-[14.67px]" fill="currentColor">
                <path d="M19.8 14.96h-2.4c-1.22 0-2.21-.99-2.21-2.21 0-.56.21-1.1.58-1.52 2.5-2.63 2.43-6.78-.16-9.33-2.59-2.54-6.74-2.54-9.33.01-2.58 2.55-2.64 6.7-.13 9.33.36.42.56.95.55 1.5.01 1.16-.88 2.12-2.03 2.22H2.45C1.13 14.96.05 16.03.05 17.35v2.16c0 .51.41.92.92.92h20.3c.51 0 .92-.41.92-.92v-2.16c0-1.32-1.08-2.39-2.39-2.39Z" />
                <path d="M21.28 24H.97c-.51 0-.92-.41-.92-.92s.41-.92.92-.92h20.3c.51 0 .92.41.92.92s-.41.92-.91.92Z" />
              </svg>
            </span>
            <span class="truncate text-[13.75px] leading-none font-semibold tracking-[-0.015em] text-(--hs-text)">
              {{ isEn ? 'Approval' : '审批中心' }}
            </span>
          </div>

          <nav
            class="inline-flex h-[29.33px] shrink-0 items-center gap-[1.83px] rounded-[11px] p-[1.83px]"
            :class="isDark ? 'bg-white/[0.08]' : 'bg-[rgba(8,20,56,0.06)]'"
            :aria-label="isEn ? 'Approval' : '审批中心'"
          >
            <button
              v-for="tab in navTabs"
              :key="tab.key"
              type="button"
              class="inline-flex h-[25.67px] shrink-0 cursor-pointer items-center justify-center gap-[5.5px] rounded-[9.17px] px-[11px] text-[11.92px] leading-none whitespace-nowrap transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-[#84C56A]/50"
              :class="activeTab === tab.key
                ? [
                    'font-semibold text-(--hs-text)',
                    isDark ? 'bg-[#3A3A3C]' : 'bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08)]',
                  ]
                : 'font-medium text-(--hs-text-2) hover:text-(--hs-text)'"
              @click="activeTab = tab.key"
            >
              <span>{{ isEn ? tab.en : tab.zh }}</span>
              <span
                v-if="tab.badge"
                class="inline-flex h-[16.5px] min-w-[16.5px] shrink-0 items-center justify-center rounded-full px-[3.67px] text-[10.08px] leading-none font-semibold tabular-nums"
                :class="isDark
                  ? 'bg-[rgba(255,105,97,0.16)] text-[#FF7A72]'
                  : 'bg-[rgba(240,74,74,0.10)] text-[#D12C32]'"
              >
                {{ tab.badge }}
              </span>
            </button>
          </nav>
        </div>

        <!-- Miniapp Capsule (••• | ◉) -->
        <div
          class="mr-[6px] inline-flex h-[26.7px] w-[77.5px] shrink-0 items-center rounded-full pl-[10px] pr-[11.2px]"
          :class="isDark ? 'bg-[#29292B] text-[#F2F2F2]' : 'bg-[#EFF0F3] text-[#1F2329]'"
        >
          <svg class="h-[8px] w-[18px] shrink-0" viewBox="0 0 18 8" fill="currentColor" aria-hidden="true">
            <circle cx="2.35" cy="4" r="2.15" />
            <circle cx="9.3" cy="4" r="3.06" />
            <circle cx="16.35" cy="4" r="2.15" />
          </svg>
          <span
            class="mx-auto h-[14.8px] w-px shrink-0"
            :class="isDark ? 'bg-[#47474A]' : 'bg-[#CCCFD3]'"
          />
          <svg class="h-[15.5px] w-[15.5px] shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <circle cx="8" cy="8" r="7.1" stroke="currentColor" stroke-width="1.7" />
            <circle cx="8" cy="8" r="3.15" fill="currentColor" />
          </svg>
        </div>
      </div>

      <!-- Category Filter Bar + Search -->
      <div class="mt-[25.67px] flex shrink-0 items-center justify-between gap-[14px]">
        <div
          class="inline-flex h-[29.33px] shrink-0 items-center gap-[1.83px] overflow-hidden rounded-[11px] p-[1.83px]"
          :class="isDark ? 'bg-white/[0.08]' : 'bg-[rgba(8,20,56,0.06)]'"
        >
          <button
            v-for="cat in categoryTabs"
            :key="cat.code"
            type="button"
            class="inline-flex h-[25.67px] shrink-0 cursor-pointer items-center justify-center rounded-[9.17px] px-[11px] text-[11.92px] leading-none whitespace-nowrap transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-[#84C56A]/50"
            :class="activeCategory === cat.code
              ? [
                  'font-semibold text-(--hs-text)',
                  isDark ? 'bg-[#3A3A3C]' : 'bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08)]',
                ]
              : 'font-medium text-(--hs-text-2) hover:text-(--hs-text)'"
            @click="activeCategory = cat.code"
          >
            {{ isEn ? cat.en : cat.zh }}
          </button>
        </div>

        <div class="relative w-[234.2px] shrink-0">
          <Search
            class="pointer-events-none absolute top-1/2 left-[9.17px] size-[14.67px] -translate-y-1/2 text-(--hs-text-3)"
            :stroke-width="1.75"
          />
          <input
            v-model="keyword"
            type="text"
            :placeholder="isEn ? 'Search templates' : '搜索模板名称'"
            class="h-[29.33px] w-full rounded-[9.17px] border-[1.38px] border-transparent pl-[29.33px] pr-[9.17px] text-[12.83px] outline-none transition-colors duration-200 placeholder:text-(--hs-text-4)"
            :class="isDark
              ? 'bg-white/[0.06] text-(--hs-text) hover:bg-white/[0.08] focus:border-[#84C56A] focus:bg-[#1C1C1E]'
              : 'bg-[rgba(8,20,56,0.06)] text-(--hs-text) hover:bg-[rgba(8,20,56,0.085)] focus:border-[#84C56A] focus:bg-white'"
          >
        </div>
      </div>

      <!-- Grouped Template Grid -->
      <div class="mt-[18.33px] flex min-h-0 flex-1 flex-col gap-[22px] overflow-hidden">
        <section v-for="group in visibleGroups" :key="group.code">
          <h2 class="mb-[11px] text-[11px] leading-[14.67px] font-semibold tracking-[0.025em] text-(--hs-text-3)">
            {{ isEn ? group.en : group.zh }}
          </h2>
          <div class="grid grid-cols-4 gap-[11.33px]">
            <button
              v-for="tpl in group.items"
              :key="tpl.id"
              type="button"
              class="flex h-[55px] min-w-0 cursor-pointer items-center gap-[11px] rounded-[14.67px] px-[14.67px] text-left transition-shadow duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#84C56A]/45"
              :class="isDark
                ? 'bg-[#1C1C1E] hover:shadow-[0_4px_16px_rgba(0,0,0,0.28),0_0_0_1px_rgba(94,158,72,0.45)]'
                : 'bg-white hover:shadow-[0_4px_14px_rgba(15,23,42,0.06),0_0_0_1px_rgba(132,197,106,0.35)]'"
            >
              <span
                class="inline-flex size-[33px] shrink-0 items-center justify-center rounded-[11px] text-white select-none"
                :style="{ backgroundColor: tpl.bg }"
                aria-hidden="true"
              >
                <component :is="tpl.icon" class="size-[16.5px]" :stroke-width="2" />
              </span>
              <span class="min-w-0 flex-1 truncate text-[12.83px] leading-[18.33px] font-medium text-(--hs-text)">
                {{ isEn ? tpl.en : tpl.zh }}
              </span>
            </button>
          </div>
        </section>

        <div
          v-if="visibleGroups.length === 0"
          class="flex flex-1 flex-col items-center justify-center gap-[6px] text-center"
        >
          <span class="text-[12.83px] font-medium text-(--hs-text-2)">
            {{ isEn ? 'No matching templates' : '未找到匹配的模板' }}
          </span>
          <span class="text-[11px] text-(--hs-text-3)">
            {{ isEn ? 'Try another keyword or category' : '换个关键词或分类试试' }}
          </span>
        </div>
      </div>
    </div>
  </HeroStageShell>
</template>

<script setup lang="ts">
import {
  ArrowLeftRight,
  Banknote,
  Briefcase,
  CalendarDays,
  Car,
  ClipboardList,
  FileSignature,
  FolderOpen,
  Gift,
  LogOut,
  Moon,
  Package,
  Plane,
  ScrollText,
  Search,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Stamp,
  TrendingUp,
  UserPlus,
  Users,
  Wallet,
  type LucideIcon,
} from 'lucide-vue-next'
import HeroStageShell from './HeroStageShell.vue'
import type { HeroViewTab } from './types'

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

interface ApproveTemplate {
  id: string
  zh: string
  en: string
  icon: LucideIcon
  bg: string
}

interface ApproveGroup {
  code: string
  zh: string
  en: string
  items: ApproveTemplate[]
}

const activeTab = ref('start')
const activeCategory = ref('all')
const keyword = ref('')

const navTabs = [
  { key: 'start', zh: '发起申请', en: 'New Request' },
  { key: 'approvals', zh: '我审批的', en: 'My Approvals', badge: 3 },
  { key: 'mine', zh: '已提交', en: 'Submitted' },
  { key: 'manage', zh: '管理', en: 'Manage' },
]

const categoryTabs = [
  { code: 'all', zh: '全部', en: 'All' },
  { code: 'attendance', zh: '假勤', en: 'Attendance' },
  { code: 'admin', zh: '行政', en: 'Admin' },
  { code: 'finance', zh: '财务', en: 'Finance' },
  { code: 'hr', zh: '人事', en: 'HR' },
  { code: 'other', zh: '其他', en: 'Other' },
]

const groups: ApproveGroup[] = [
  {
    code: 'attendance',
    zh: '假勤',
    en: 'Attendance',
    items: [
      { id: 'travel', zh: '差旅申请', en: 'Travel Request', icon: Plane, bg: '#0EA5E9' },
      { id: 'leave', zh: '请假', en: 'Leave', icon: CalendarDays, bg: '#3B82F6' },
      { id: 'overtime', zh: '加班', en: 'Overtime', icon: Moon, bg: '#6366F1' },
      { id: 'outing', zh: '外出公干', en: 'Business Outing', icon: LogOut, bg: '#14B8A6' },
    ],
  },
  {
    code: 'admin',
    zh: '行政',
    en: 'Admin',
    items: [
      { id: 'room', zh: '会议室预定', en: 'Room Booking', icon: CalendarDays, bg: '#3B82F6' },
      { id: 'supplies', zh: '物品领用', en: 'Supplies', icon: Package, bg: '#F59E0B' },
      { id: 'asset', zh: '固定资产申购', en: 'Asset Purchase', icon: Package, bg: '#F97316' },
      { id: 'seal', zh: '用章申请', en: 'Seal Request', icon: Stamp, bg: '#EF4444' },
      { id: 'vehicle', zh: '用车申请', en: 'Vehicle', icon: Car, bg: '#06B6D4' },
      { id: 'document', zh: '公文流转', en: 'Document Routing', icon: ScrollText, bg: '#8B5CF6' },
      { id: 'general', zh: '通用审批', en: 'General Approval', icon: ClipboardList, bg: '#84C56A' },
    ],
  },
  {
    code: 'finance',
    zh: '财务',
    en: 'Finance',
    items: [
      { id: 'expense', zh: '费用报销', en: 'Expense Claim', icon: Wallet, bg: '#10B981' },
      { id: 'payment', zh: '对公付款', en: 'Payment', icon: Banknote, bg: '#059669' },
      { id: 'contract', zh: '合同审批', en: 'Contract Review', icon: FileSignature, bg: '#2563EB' },
      { id: 'procurement', zh: '采购申请', en: 'Procurement', icon: ShoppingCart, bg: '#EA580C' },
      { id: 'event', zh: '活动经费', en: 'Event Budget', icon: Gift, bg: '#EC4899' },
    ],
  },
  {
    code: 'hr',
    zh: '人事',
    en: 'HR',
    items: [
      { id: 'onboarding', zh: '入职审批', en: 'Onboarding', icon: UserPlus, bg: '#8B5CF6' },
      { id: 'probation', zh: '转正申请', en: 'Probation Review', icon: TrendingUp, bg: '#10B981' },
      { id: 'transfer', zh: '调动申请', en: 'Transfer', icon: ArrowLeftRight, bg: '#0284C7' },
      { id: 'headcount', zh: '招聘需求', en: 'Headcount', icon: Briefcase, bg: '#4F46E5' },
    ],
  },
  {
    code: 'other',
    zh: '其他',
    en: 'Other',
    items: [
      { id: 'archive', zh: '档案借阅', en: 'Archive Access', icon: FolderOpen, bg: '#EAB308' },
      { id: 'visitor', zh: '访客接待', en: 'Visitor Reception', icon: Users, bg: '#7C3AED' },
      { id: 'it-support', zh: 'IT 支持申请', en: 'IT Support', icon: Settings, bg: '#64748B' },
      { id: 'certificate', zh: '证照借用', en: 'Certificate Borrowing', icon: ShieldCheck, bg: '#0D9488' },
    ],
  },
]

const visibleGroups = computed(() => {
  const kw = keyword.value.trim().toLowerCase()
  const matchKeyword = (tpl: ApproveTemplate) =>
    !kw || tpl.zh.toLowerCase().includes(kw) || tpl.en.toLowerCase().includes(kw)

  return groups
    .filter((group) => activeCategory.value === 'all' || group.code === activeCategory.value)
    .map((group) => ({
      ...group,
      items: group.items.filter(matchKeyword),
    }))
    .filter((group) => group.items.length > 0)
})
</script>
