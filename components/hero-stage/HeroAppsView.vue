<template>
  <HeroStageShell
    :is-dark="isDark"
    :is-en="isEn"
    :embedded="embedded"
    active-nav="apply"
    :apply-badge="totalAppBadge"
    @switch-tab="emit('switchTab', $event)"
  >
    <div class="flex h-full min-w-0 flex-1 flex-col overflow-hidden px-[30px] pt-[26px] pb-[14px]">
      <!-- Top Title + Search + More -->
      <div class="flex items-center justify-between gap-4 shrink-0">
        <h3 class="text-[25.67px] leading-[1.2] font-semibold tracking-[-0.015em] text-(--hs-text)">
          {{ isEn ? 'Apply' : '应用' }}
        </h3>
        <div class="flex items-center gap-[10px]">
          <div
            class="flex h-[32px] w-[196px] items-center justify-between rounded-[8px] px-[12px] text-[12px]"
            :class="isDark ? 'bg-white/[0.06] text-[#98989D]' : 'bg-[rgba(8,20,56,0.05)] text-[#8F959E]'"
          >
            <span>{{ isEn ? 'Search apps' : '搜索应用' }}</span>
            <Search class="h-[14px] w-[14px] opacity-70" :stroke-width="1.8" />
          </div>
          <span
            class="inline-flex h-[32px] w-[32px] items-center justify-center rounded-full text-(--hs-text-2)"
            :class="isDark ? 'bg-white/[0.06]' : 'bg-[rgba(8,20,56,0.05)]'"
          >
            <Ellipsis class="h-[16px] w-[16px]" :stroke-width="1.9" />
          </span>
        </div>
      </div>

      <!-- Single-Row Category Filter Pills (never wraps; subtle right fade when overflowing) -->
      <div class="mt-[15px] shrink-0">
        <div class="text-[12.5px] font-medium text-(--hs-text-2) mb-[9px]">
          {{ isEn ? 'All Apps' : '全部应用' }}
        </div>
        <div
          class="flex flex-nowrap items-center gap-[5.5px] overflow-hidden"
          :style="isEn
            ? { maskImage: 'linear-gradient(to right, #000 94%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to right, #000 94%, transparent 100%)' }
            : undefined"
        >
          <span
            v-for="(cat, idx) in categories"
            :key="cat.key"
            class="inline-flex h-[25.5px] shrink-0 items-center gap-[4px] rounded-full px-[9.5px] text-[11px] leading-none whitespace-nowrap"
            :class="idx === 0
              ? 'bg-(--hs-primary) text-white font-medium'
              : (isDark ? 'bg-white/[0.06] text-[#AEAEB2]' : 'bg-[rgba(8,20,56,0.05)] text-[#646A73]')"
          >
            <span>{{ isEn ? cat.en : cat.zh }}</span>
            <span class="text-[10px] tabular-nums" :class="idx === 0 ? 'text-white/85' : 'opacity-65'">{{ cat.count }}</span>
          </span>
        </div>
      </div>

      <!-- Dense 4-Column App Cards Grid (36 visible cards, naturally extending to bottom edge) -->
      <div class="mt-[8px] pt-[7px] grid grid-cols-4 gap-[11px] overflow-hidden">
        <div
          v-for="app in apps"
          :key="app.key"
          class="relative flex h-[52px] items-center gap-[10.5px] rounded-[10px] px-[13px]"
          :class="isDark ? 'bg-[#1C1C1E]' : 'bg-[#F7F8FA]'"
        >
          <span
            v-if="app.badge"
            class="absolute -top-[5px] right-[12px] inline-flex h-[16px] min-w-[16px] items-center justify-center rounded-full px-[4.5px] text-[10px] font-medium text-white tabular-nums"
            :class="isDark ? 'bg-[#D9473F]' : 'bg-[#F04A4A]'"
          >
            {{ app.badge }}
          </span>
          <span
            class="flex h-[31px] w-[31px] shrink-0 items-center justify-center rounded-[8px] text-white"
            :style="{ backgroundColor: app.color }"
          >
            <component :is="app.icon" class="h-[16px] w-[16px]" :stroke-width="1.9" />
          </span>
          <span class="min-w-0 truncate text-[12.8px] font-medium text-(--hs-text)">
            {{ isEn ? app.en : app.zh }}
          </span>
        </div>
      </div>
    </div>
  </HeroStageShell>
</template>

<script setup lang="ts">
import {
  Activity,
  Award,
  BarChart3,
  BookOpen,
  Bot,
  Briefcase,
  Building2,
  CalendarClock,
  CalendarDays,
  Car,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Cpu,
  Ellipsis,
  FileCheck2,
  FileSpreadsheet,
  FileText,
  FolderKanban,
  GraduationCap,
  Headphones,
  KeyRound,
  Landmark,
  Layers,
  Megaphone,
  Package,
  PenTool,
  QrCode,
  Receipt,
  Search,
  ShieldCheck,
  ShoppingCart,
  Stamp,
  Store,
  Target,
  TrendingUp,
  UserPlus,
  Users,
  Wallet,
  Webhook,
  Wrench,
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

/** Exact category counts synced with DooTask App Store catalog (108 apps). */
const categories = [
  { key: 'all', zh: '全部应用', en: 'All Apps', count: 108 },
  { key: 'collab', zh: '协作办公', en: 'Collaboration', count: 29 },
  { key: 'rd', zh: '项目研发', en: 'Projects & R&D', count: 20 },
  { key: 'hr', zh: '人事培训', en: 'HR & Training', count: 15 },
  { key: 'fin', zh: '财务商法', en: 'Finance & Legal', count: 17 },
  { key: 'admin', zh: '行政资产', en: 'Admin & Assets', count: 26 },
  { key: 'cs', zh: '客户服务', en: 'Customer Service', count: 17 },
  { key: 'kb', zh: '知识文档', en: 'Knowledge & Docs', count: 18 },
  { key: 'ai', zh: 'AI 智能', en: 'AI Intelligence', count: 7 },
  { key: 'ops', zh: '运维安全', en: 'Ops & Security', count: 9 },
  { key: 'bi', zh: '数据报表', en: 'Data & Reports', count: 12 },
  { key: 'other', zh: '其他', en: 'Others', count: 10 },
]

/** 36 official & community microapps (9 full rows of 4) showcasing breadth of the 108-app ecosystem. */
const apps = [
  { key: 'ai', zh: 'AI 中心', en: 'AI Center', icon: Bot, color: '#3688A9' },
  { key: 'approve', zh: '审批中心', en: 'Approval', icon: CheckCircle2, color: '#F05252', badge: 3 },
  { key: 'crm', zh: '客户关系管理', en: 'CRM', icon: Users, color: '#5B6EF5', badge: 2 },
  { key: 'okr', zh: 'OKR 目标管理', en: 'OKR', icon: Target, color: '#F59E0B' },

  { key: 'kpi', zh: '绩效考核', en: 'KPI Review', icon: TrendingUp, color: '#10B981' },
  { key: 'asset', zh: '固定资产管理', en: 'Asset Hub', icon: Package, color: '#0EA5E9', badge: 1 },
  { key: 'contracts', zh: '合同台账', en: 'Contracts', icon: FileText, color: '#6366F1', badge: 2 },
  { key: 'expenses', zh: '费用报销', en: 'Expenses', icon: Receipt, color: '#F97316', badge: 2 },

  { key: 'tables', zh: '多维表格', en: 'Tables', icon: FileSpreadsheet, color: '#14B8A6' },
  { key: 'forms', zh: '表单与问卷', en: 'Forms', icon: ClipboardCheck, color: '#8B5CF6' },
  { key: 'bi', zh: '跨项目效能 BI', en: 'BI Insights', icon: BarChart3, color: '#2563EB' },
  { key: 'timesheet', zh: '工时与负荷', en: 'Timesheet', icon: Clock, color: '#06B6D4' },

  { key: 'payslip', zh: '电子工资条', en: 'Payslip', icon: Wallet, color: '#16A34A' },
  { key: 'onboarding', zh: '入离职中心', en: 'Onboarding', icon: UserPlus, color: '#EC4899' },
  { key: 'recruiting', zh: '招聘看板', en: 'Recruiting', icon: Briefcase, color: '#7C3AED' },
  { key: 'academy', zh: '企业培训考试', en: 'Academy', icon: GraduationCap, color: '#0284C7', badge: 4 },

  { key: 'announcements', zh: '企业公告', en: 'Announcements', icon: Megaphone, color: '#E11D48', badge: 1 },
  { key: 'wiki', zh: '团队知识库', en: 'Team Wiki', icon: BookOpen, color: '#4F46E5' },
  { key: 'helpdesk', zh: '工单中心', en: 'Helpdesk', icon: Headphones, color: '#0D9488' },
  { key: 'seals', zh: '印章管理', en: 'Seal Registry', icon: Stamp, color: '#DC2626' },

  { key: 'meetings', zh: '会议室预订', en: 'Meeting Rooms', icon: Building2, color: '#2563EB' },
  { key: 'mcp', zh: 'MCP 服务', en: 'MCP Server', icon: Cpu, color: '#475569' },
  { key: 'gantt', zh: '项目甘特排期', en: 'Resource Gantt', icon: FolderKanban, color: '#10B981' },
  { key: 'bookings', zh: '预约排期', en: 'Bookings', icon: CalendarClock, color: '#9333EA' },

  { key: 'esign', zh: '电子签约', en: 'E-Sign', icon: FileCheck2, color: '#0891B2' },
  { key: 'whiteboard', zh: '无限白板', en: 'Whiteboard', icon: PenTool, color: '#D97706' },
  { key: 'procurement', zh: '采购管理', en: 'Procurement', icon: ShoppingCart, color: '#EA580C' },
  { key: 'reconcile', zh: '银行对账', en: 'Reconciliation', icon: Landmark, color: '#059669' },

  { key: 'fleet', zh: '企业用车', en: 'Fleet', icon: Car, color: '#2563EB' },
  { key: 'inspect', zh: '二维码巡检', en: 'QR Inspect', icon: QrCode, color: '#7C3AED' },
  { key: 'uptime', zh: '服务巡检状态', en: 'Service Uptime', icon: Activity, color: '#16A34A' },
  { key: 'vault', zh: '密钥保险箱', en: 'Secret Vault', icon: KeyRound, color: '#334155' },

  { key: 'webhook', zh: '集成自动化', en: 'Webhook Hub', icon: Webhook, color: '#4F46E5' },
  { key: 'inventory', zh: '进销存仓库', en: 'Inventory', icon: Layers, color: '#0D9488' },
  { key: 'leave', zh: '假期账户', en: 'Leave Balance', icon: CalendarDays, color: '#0284C7' },
  { key: 'kudos', zh: '赞赏积分', en: 'Kudos', icon: Award, color: '#E11D48' },

  { key: 'security', zh: '权限复核', en: 'Access Review', icon: ShieldCheck, color: '#059669' },
  { key: 'toolbox', zh: '实用工具箱', en: 'Toolbox', icon: Wrench, color: '#64748B' },
  { key: 'testhub', zh: '测试质检', en: 'Test Hub QA', icon: CheckCircle2, color: '#8B5CF6' },
  { key: 'appstore', zh: '应用商店', en: 'App Store', icon: Store, color: '#5E9E48' },
]

/** Sum of all unread badges displayed on microapp cards, mirrored on the left sidebar Apply entry. */
const totalAppBadge = computed(() => apps.reduce((sum, app) => sum + (app.badge ?? 0), 0))
</script>
