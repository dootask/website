<template>
  <div class="relative w-full h-full overflow-hidden">
    <!-- Dimmed Dashboard Backdrop (matches real DooTask SearchModal backdrop) -->
    <HeroDashboardView
      :is-dark="isDark"
      :is-en="isEn"
      :embedded="embedded"
    />

    <!-- Backdrop Scrim -->
    <div
      class="absolute inset-0 z-10 flex items-center justify-center"
      :class="isDark ? 'bg-black/55' : 'bg-black/32'"
    >
      <!-- Centered SearchModal (1:1 SearchPanel.vue) -->
      <div
        class="flex w-[710px] max-h-[710px] flex-col overflow-hidden rounded-[14px] shadow-[0_24px_70px_rgba(0,0,0,0.28)]"
        :class="isDark
          ? 'bg-[#1C1C1E] text-[#F2F2F2] border border-white/[0.10]'
          : 'bg-white text-[#1F2329] border border-black/[0.06]'"
      >
        <!-- Top Search Input Bar -->
        <div class="flex items-center px-[14px] py-[10px]">
          <div class="flex flex-1 items-center gap-[9px] px-[4px]">
            <Search
              class="h-[17px] w-[17px] shrink-0"
              :class="isDark ? 'text-[#98989D]' : 'text-[#8F959E]'"
              :stroke-width="1.9"
            />
            <span class="text-[14.5px] font-normal">
              {{ isEn ? 'Customer' : '客户' }}
            </span>
          </div>
          <X
            class="h-[18px] w-[18px] shrink-0"
            :class="isDark ? 'text-[#98989D]' : 'text-[#646A73]'"
            :stroke-width="1.8"
          />
        </div>

        <!-- Category Filter Pills (with Apps right after All!) -->
        <div
          class="flex items-center gap-[8px] border-t px-[18px] pt-[12px] pb-[10px]"
          :class="isDark ? 'border-white/[0.08]' : 'border-[#EFF0F2]'"
        >
          <span
            v-for="(tab, idx) in filterTabs"
            :key="tab.key"
            class="inline-flex h-[29px] items-center rounded-[15px] px-[13px] text-[12.5px] leading-none"
            :class="idx === 0
              ? (isDark ? 'bg-[#5E9E48] text-white font-medium' : 'bg-[#84C56A] text-white font-medium')
              : (isDark ? 'border border-white/[0.14] text-[#E5E5EA]' : 'border border-[#DEE0E3] text-[#1F2329]')"
          >
            {{ isEn ? tab.en : tab.zh }}
          </span>
        </div>

        <!-- Scrollable Results Area -->
        <div class="flex flex-col px-[14px] pt-[4px] pb-[14px]">
          <!-- AI Search Banner -->
          <div
            class="mx-[4px] mb-[6px] flex items-center justify-between rounded-[10px] px-[12px] py-[9px]"
            :class="isDark ? 'bg-[#5E9E48]/[0.12]' : 'bg-[#84C56A]/[0.10]'"
          >
            <div class="flex items-center gap-[10px] min-w-0">
              <Sparkles
                class="h-[16px] w-[16px] shrink-0"
                :class="isDark ? 'text-[#84C56A]' : 'text-[#5E9E48]'"
                :stroke-width="1.9"
              />
              <div class="min-w-0">
                <p
                  class="text-[12.8px] font-medium leading-[1.3]"
                  :class="isDark ? 'text-[#A7E290]' : 'text-[#2D6E18]'"
                >
                  {{ isEn ? 'AI search "Customer"' : 'AI 搜索「客户」' }}
                </p>
                <p
                  class="mt-[1px] truncate text-[11.5px]"
                  :class="isDark ? 'text-[#98989D]' : 'text-[#646A73]'"
                >
                  {{ isEn
                    ? 'Describe it in plain language; AI will search across tasks, messages, files and apps'
                    : '用自然语言描述，AI 会跨任务、消息、文件与应用帮你找并整理' }}
                </p>
              </div>
            </div>
            <span
              class="shrink-0 rounded-[5px] border px-[7px] py-[2px] text-[11px] font-medium"
              :class="isDark ? 'border-white/[0.15] text-[#AEAEB2]' : 'border-[#D0D3D9] text-[#646A73]'"
            >
              Tab
            </span>
          </div>

          <!-- Group 1: Instant Installed Apps Result + "Search in app" drill-in -->
          <div class="px-[4px] pt-[4px]">
            <div
              class="flex items-center justify-between px-[8px] py-[5px] text-[12px] font-medium"
              :class="isDark ? 'text-[#AEAEB2]' : 'text-[#646A73]'"
            >
              <span>{{ isEn ? 'Apps' : '应用' }}</span>
              <span class="text-[11.5px]" :class="isDark ? 'text-[#84C56A]' : 'text-[#5E9E48]'">
                {{ isEn ? 'View all' : '查看全部' }}
              </span>
            </div>

            <div
              class="flex items-center gap-[11px] rounded-[9px] px-[10px] py-[8px]"
              :class="isDark ? 'bg-white/[0.06]' : 'bg-[rgba(8,20,56,0.04)]'"
            >
              <div class="relative flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[9px] bg-[#5B6EF5] text-white">
                <ContactRound class="h-[19px] w-[19px]" :stroke-width="1.9" />
                <span class="absolute -top-[4px] -right-[4px] inline-flex h-[15px] min-w-[15px] items-center justify-center rounded-full bg-[#F04A4A] px-[4px] text-[9.5px] font-semibold text-white">
                  2
                </span>
              </div>
              <div class="min-w-0 flex-1">
                <p class="truncate text-[13.5px] font-medium">
                  {{ isEn ? 'CRM · Customer Management' : '客户关系管理（CRM）' }}
                </p>
                <p
                  class="truncate text-[12px]"
                  :class="isDark ? 'text-[#98989D]' : 'text-[#8F959E]'"
                >
                  {{ isEn ? 'Leads, deals, follow-up timeline & pipeline metrics' : '客户线索、商机金额、跟进时间线与项目联动' }}
                </p>
              </div>
              <span
                class="shrink-0 rounded-[6px] px-[10px] py-[4.5px] text-[11.5px] font-medium"
                :class="isDark ? 'bg-[#5E9E48]/22 text-[#A7E290]' : 'bg-[#84C56A]/18 text-[#2D6E18]'"
              >
                {{ isEn ? 'Search in app' : '搜应用内' }}
              </span>
            </div>
          </div>

          <!-- Group 2: Federated App Content Results (CRM Records returned from microapp) -->
          <div class="px-[4px] pt-[6px]">
            <div
              class="flex items-center justify-between px-[8px] py-[5px] text-[12px] font-medium"
              :class="isDark ? 'text-[#AEAEB2]' : 'text-[#646A73]'"
            >
              <span class="flex items-center gap-[6px]">
                <span>{{ isEn ? 'CRM' : '客户关系管理' }}</span>
                <span
                  class="rounded-full px-[6px] py-[1px] text-[10.5px]"
                  :class="isDark ? 'bg-white/[0.08] text-[#AEAEB2]' : 'bg-[rgba(8,20,56,0.06)] text-[#646A73]'"
                >
                  {{ isEn ? 'From App' : '应用内数据' }}
                </span>
              </span>
              <span class="text-[11.5px]" :class="isDark ? 'text-[#84C56A]' : 'text-[#5E9E48]'">
                {{ isEn ? 'View all' : '查看全部' }}
              </span>
            </div>

            <div class="flex items-start gap-[11px] rounded-[9px] px-[10px] py-[7px]">
              <span class="mt-[1px] flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[9px] bg-[#5B6EF5]/15 text-[#5B6EF5]">
                <Users class="h-[18px] w-[18px]" :stroke-width="1.9" />
              </span>
              <div class="min-w-0 flex-1">
                <div class="flex items-center justify-between gap-2">
                  <span class="truncate text-[13.5px] font-medium">
                    {{ isEn ? 'Huadong Smart Mfg · 500-Seat Private Deployment' : '华东智造集团 · 500 席私有化采购' }}
                  </span>
                  <span class="shrink-0 text-[11.5px]" :class="isDark ? 'text-[#8E8E93]' : 'text-[#8F959E]'">12/07</span>
                </div>
                <div class="mt-[2px] flex items-center gap-[6px] truncate text-[12px]">
                  <span class="rounded-[3px] bg-[#3B82F6] px-[5px] py-[1px] text-[10.5px] text-white">
                    {{ isEn ? 'Deal' : '商机' }}
                  </span>
                  <span class="truncate" :class="isDark ? 'text-[#98989D]' : 'text-[#8F959E]'">
                    {{ isEn ? 'Shanghai · ¥680,000 · Owner: Alex Lin' : '上海 · 预算 ¥680,000 · 负责人：林舟' }}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Group 3: Core Tasks & Files -->
          <div class="px-[4px] pt-[6px]">
            <div
              class="flex items-center justify-between px-[8px] py-[5px] text-[12px] font-medium"
              :class="isDark ? 'text-[#AEAEB2]' : 'text-[#646A73]'"
            >
              <span>{{ isEn ? 'Tasks' : '任务' }}</span>
              <span class="text-[11.5px]" :class="isDark ? 'text-[#84C56A]' : 'text-[#5E9E48]'">
                {{ isEn ? 'View all' : '查看全部' }}
              </span>
            </div>

            <div class="flex items-start gap-[11px] rounded-[9px] px-[10px] py-[7px]">
              <span class="mt-[1px] flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full bg-[#7C7CF5] text-white">
                <ListChecks class="h-[18px] w-[18px]" :stroke-width="2" />
              </span>
              <div class="min-w-0 flex-1">
                <div class="flex items-center justify-between gap-2">
                  <span class="truncate text-[13.5px] font-medium">
                    {{ isEn ? 'Q4 Key Customer Rollout & AI Onboarding Checklist' : 'Q4 重点客户私有化交付与 AI 员工启用核对' }}
                  </span>
                  <span class="shrink-0 text-[11.5px]" :class="isDark ? 'text-[#8E8E93]' : 'text-[#8F959E]'">12/06</span>
                </div>
                <div class="mt-[2px] flex items-center gap-[6px] truncate text-[12px]">
                  <span class="rounded-[3px] bg-[#5E9E48] px-[5px] py-[1px] text-[10.5px] text-white">
                    {{ isEn ? 'In Progress' : '进行中' }}
                  </span>
                  <span class="truncate" :class="isDark ? 'text-[#98989D]' : 'text-[#8F959E]'">
                    {{ isEn ? 'Project: Q4 Customer Growth · Milestone verified' : '所属项目：Q4 客户成功与增长 · 安全架构评审已通过' }}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div class="px-[4px] pt-[6px]">
            <div
              class="flex items-center justify-between px-[8px] py-[5px] text-[12px] font-medium"
              :class="isDark ? 'text-[#AEAEB2]' : 'text-[#646A73]'"
            >
              <span>{{ isEn ? 'Files' : '文件' }}</span>
            </div>

            <div class="flex items-start gap-[11px] rounded-[9px] px-[10px] py-[7px]">
              <span class="mt-[1px] flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[8px] bg-[#F97316] text-white font-bold text-[14px]">
                P
              </span>
              <div class="min-w-0 flex-1">
                <div class="flex items-center justify-between gap-2">
                  <span class="truncate text-[13.5px] font-medium">
                    {{ isEn ? 'DooTask_v2.0_Enterprise_Customer_Proposal.pptx' : 'DooTask_v2.0_企业客户私有化交付方案.pptx' }}
                  </span>
                  <span class="shrink-0 text-[11.5px]" :class="isDark ? 'text-[#8E8E93]' : 'text-[#8F959E]'">10:15</span>
                </div>
                <div class="mt-[2px] flex items-center gap-[6px] text-[12px]">
                  <span class="rounded-[3px] bg-[#5E9E48] px-[5px] py-[1px] text-[10.5px] text-white">
                    {{ isEn ? 'Shared' : '已共享' }}
                  </span>
                  <span :class="isDark ? 'text-[#98989D]' : 'text-[#8F959E]'">6.53 MB</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Bottom On-Demand Federated App Search Section (1:1 SearchPanel.vue!) -->
          <div
            class="mx-[10px] mt-[8px] border-t pt-[11px]"
            :class="isDark ? 'border-white/[0.08]' : 'border-[#EFF0F2]'"
          >
            <div
              class="mb-[8px] text-[11.5px]"
              :class="isDark ? 'text-[#98989D]' : 'text-[#8F959E]'"
            >
              {{ isEn ? 'Continue searching in apps' : '在应用中继续搜索' }}
            </div>
            <div class="flex flex-wrap items-center gap-[6.5px]">
              <span
                v-for="pill in onDemandApps"
                :key="pill.key"
                class="inline-flex h-[28px] items-center gap-[6px] rounded-full pl-[7px] pr-[11px] text-[12px]"
                :class="pill.loaded
                  ? (isDark ? 'bg-[#5E9E48]/20 text-[#A7E290] font-medium' : 'bg-[#84C56A]/18 text-[#2D6E18] font-medium')
                  : (isDark ? 'bg-white/[0.08] text-[#E5E5EA]' : 'bg-[rgba(8,20,56,0.055)] text-[#1F2329]')"
              >
                <span
                  class="flex h-[17px] w-[17px] shrink-0 items-center justify-center rounded-[5px] text-white"
                  :style="{ backgroundColor: pill.color }"
                >
                  <component :is="pill.icon" class="h-[10.5px] w-[10.5px]" :stroke-width="2.1" />
                </span>
                <span>{{ isEn ? pill.en : pill.zh }}</span>
                <span v-if="pill.loaded" class="text-[10.5px] opacity-85">
                  {{ isEn ? '3 hits' : '3条' }}
                </span>
              </span>

              <span
                class="inline-flex h-[28px] items-center gap-[4px] rounded-full px-[10px] text-[12px]"
                :class="isDark ? 'bg-white/[0.07] text-[#AEAEB2]' : 'bg-[rgba(8,20,56,0.055)] text-[#646A73]'"
              >
                <span>{{ isEn ? 'More (18)' : '更多 (18)' }}</span>
                <ChevronDown class="h-[12px] w-[12px]" :stroke-width="2" />
              </span>

              <span
                class="inline-flex h-[28px] items-center gap-[5px] rounded-full px-[10px] text-[12px]"
                :class="isDark ? 'bg-white/[0.07] text-[#AEAEB2]' : 'bg-[rgba(8,20,56,0.055)] text-[#646A73]'"
              >
                <Search class="h-[12px] w-[12px]" :stroke-width="2" />
                <span>{{ isEn ? 'Search all apps' : '搜索全部应用' }}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ContactRound,
  FileText,
  Headphones,
  ListChecks,
  Search,
  Sparkles,
  Users,
  X,
} from 'lucide-vue-next'
import HeroDashboardView from './HeroDashboardView.vue'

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

const filterTabs = [
  { key: 'all', zh: '全部', en: 'All' },
  { key: 'apps', zh: '应用', en: 'Apps' },
  { key: 'crm', zh: '客户关系管理', en: 'CRM' },
  { key: 'task', zh: '任务', en: 'Task' },
  { key: 'project', zh: '项目', en: 'Project' },
  { key: 'message', zh: '消息', en: 'Message' },
  { key: 'file', zh: '文件', en: 'File' },
]

const onDemandApps = [
  { key: 'crm', zh: '客户关系管理', en: 'CRM', icon: ContactRound, color: '#5B6EF5', loaded: true },
  { key: 'approve', zh: '审批中心', en: 'Approval', icon: CheckCircle2, color: '#F05252', loaded: false },
  { key: 'contracts', zh: '合同台账', en: 'Contracts', icon: FileText, color: '#6366F1', loaded: false },
  { key: 'helpdesk', zh: '工单中心', en: 'Helpdesk', icon: Headphones, color: '#0D9488', loaded: false },
  { key: 'wiki', zh: '团队知识库', en: 'Team Wiki', icon: BookOpen, color: '#4F46E5', loaded: false },
]
</script>
