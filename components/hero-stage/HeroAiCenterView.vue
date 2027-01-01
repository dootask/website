<template>
  <HeroStageShell
    :is-dark="isDark"
    :is-en="isEn"
    :embedded="embedded"
    active-nav="ai"
    :show-ai-fab="false"
    @switch-tab="emit('switchTab', $event)"
  >
    <div class="flex h-full min-w-0 flex-1 flex-col overflow-hidden pl-[31.2px] pr-[30px]">
      <!-- Top Bar: Title + Miniapp Capsule -->
      <div class="mt-[47.5px] flex h-[38.5px] shrink-0 items-center justify-between gap-4">
        <h3 class="whitespace-nowrap text-[25.67px] leading-[38.5px] font-semibold text-(--hs-text)">
          {{ isEn ? 'AI Center' : 'AI 中心' }}
        </h3>

        <!-- Miniapp Capsule (••• | ◉) -->
        <div
          class="inline-flex h-[26.7px] w-[77.1px] shrink-0 items-center rounded-full pl-[10px] pr-[11.2px]"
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

      <!-- Sub-Nav Tabs + Create Staff Button -->
      <div class="mt-[18.5px] flex h-[31.63px] shrink-0 items-center justify-between gap-4">
        <div class="flex h-full min-w-0 items-center" :class="isEn ? 'gap-[25.7px]' : 'gap-[25px]'">
          <button
            v-for="tab in subTabs"
            :key="tab.key"
            type="button"
            class="relative flex h-full shrink-0 cursor-pointer items-center px-[1.83px] pt-[3.67px] pb-[7.33px] text-[13.75px] leading-[20.63px] whitespace-nowrap transition-colors"
            :class="activeSubTab === tab.key
              ? 'text-(--hs-text)'
              : 'text-(--hs-text-2) hover:text-(--hs-text)'"
            @click="activeSubTab = tab.key"
          >
            <span>{{ isEn ? tab.en : tab.zh }}</span>
            <span
              v-if="activeSubTab === tab.key"
              class="absolute inset-x-0 bottom-0 h-[1.83px] rounded-full bg-(--hs-primary)"
            />
          </button>
        </div>

        <button
          type="button"
          class="inline-flex h-[29.33px] shrink-0 translate-y-[0.3px] cursor-pointer items-center justify-center gap-[5.5px] rounded-[7.33px] bg-(--hs-primary) px-[12.83px] text-[12.83px] leading-none font-normal whitespace-nowrap text-white transition-opacity hover:opacity-90"
        >
          <Plus class="h-[14.67px] w-[14.67px] shrink-0" :stroke-width="2" />
          <span>{{ isEn ? 'New staff' : '新建员工' }}</span>
        </button>
      </div>

      <!-- 3x3 AI Employee Cards Grid -->
      <div
        class="mt-[27.47px] grid h-[629.4px] shrink-0 grid-cols-3 grid-rows-3 gap-[15.7px]"
      >
        <article
          v-for="staff in staffList"
          :key="staff.id"
          class="flex min-w-0 flex-col rounded-[7.33px] transition-colors"
          :class="[
            isDark ? 'bg-(--hs-surface)' : 'bg-(--hs-surface-2)',
            isEn ? 'gap-[5.8px] p-[10px]' : 'gap-[11px] p-[14.67px]',
            enabledMap[staff.id] ? '' : 'opacity-60',
          ]"
        >
          <!-- Card Header: Avatar + Name + Switch -->
          <div class="flex items-center gap-[11px]">
            <img
              v-if="staff.avatar"
              :src="staff.avatar"
              alt=""
              class="h-[44px] w-[44px] shrink-0 rounded-full object-cover"
            >
            <span
              v-else
              class="inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-[#078C33] text-[15.2px] leading-none font-normal text-white"
            >
              {{ isEn ? 'TO' : '千问' }}
            </span>

            <div class="min-w-0 flex-1">
              <div class="truncate text-[14.67px] leading-[22px] font-medium text-(--hs-text)">
                {{ isEn ? staff.en : staff.zh }}
              </div>
              <div v-if="staff.isDefault" class="mt-[3.67px] flex flex-wrap gap-1">
                <span
                  class="inline-flex items-center rounded-[5.5px] bg-(--hs-primary-soft) px-[7.33px] py-[1.83px] text-[11px] leading-[14.67px] text-(--hs-primary-text)"
                >
                  {{ isEn ? 'Default' : '默认' }}
                </span>
              </div>
            </div>

            <!-- Switch (preset assistant is shown at 50% like the real plugin) -->
            <button
              type="button"
              role="switch"
              :aria-checked="enabledMap[staff.id]"
              class="relative -translate-y-[2.7px] h-[22px] w-[36.67px] shrink-0 cursor-pointer rounded-full transition-colors"
              :class="[
                enabledMap[staff.id] ? 'bg-(--hs-primary)' : (isDark ? 'bg-white/20' : 'bg-[rgba(8,20,56,0.17)]'),
                staff.id === 'assistant' ? 'opacity-50' : '',
              ]"
              @click="enabledMap[staff.id] = !enabledMap[staff.id]"
            >
              <span
                class="absolute top-[1.83px] left-[1.83px] block h-[18.33px] w-[18.33px] rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.2)] transition-transform"
                :class="enabledMap[staff.id] ? 'translate-x-[14.68px]' : 'translate-x-0'"
              />
            </button>
          </div>

          <!-- Description -->
          <p
            class="line-clamp-2 min-h-[36.67px] text-[12.83px] leading-[18.33px] break-words text-(--hs-text-2)"
          >
            {{ isEn ? staff.descEn : staff.descZh }}
          </p>

          <!-- Capability Pills -->
          <div class="flex flex-wrap gap-[5.5px]">
            <span
              v-for="pill in (isEn ? staff.pillsEn : staff.pillsZh)"
              :key="pill"
              class="inline-flex items-center rounded-[5.5px] bg-(--hs-ctrl-fill) px-[7.33px] py-[1.83px] text-[11px] leading-[14.67px] font-normal whitespace-nowrap text-(--hs-text-2)"
            >
              {{ pill }}
            </span>
          </div>

          <!-- Card Footer: Model + Scope -->
          <div class="mt-auto flex flex-wrap gap-x-[14.67px] gap-y-[3.67px] text-[11px] leading-[14.67px] text-(--hs-text-3)">
            <span class="flex min-w-0 items-center gap-[5.5px]">
              <Cpu class="h-[12.83px] w-[12.83px] shrink-0" :stroke-width="2" />
              <span class="truncate">{{ isEn ? staff.modelEn : staff.modelZh }}</span>
            </span>
            <span class="flex shrink-0 items-center gap-[5.5px]">
              <Users class="h-[12.83px] w-[12.83px] shrink-0" :stroke-width="2" />
              <span>{{ isEn ? 'Everyone' : '全体成员' }}</span>
            </span>
          </div>
        </article>
      </div>
    </div>
  </HeroStageShell>
</template>

<script setup lang="ts">
import { Cpu, Plus, Users } from 'lucide-vue-next'
import HeroStageShell from './HeroStageShell.vue'
import { HERO_AI_MODELS, HERO_AVATARS, type HeroViewTab } from './types'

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

const activeSubTab = ref('staff')

const subTabs = [
  { key: 'home', zh: '首页', en: 'Home' },
  { key: 'staff', zh: '员工', en: 'Staff' },
  { key: 'models', zh: '模型来源', en: 'Models' },
  { key: 'usage', zh: '用量', en: 'Usage' },
  { key: 'settings', zh: '设置', en: 'Settings' },
]

const basePillsZh = ['使用帮助', '任务', '消息', '汇报', '文件与知识库', '跟进', '全部外部工具']
const basePillsEn = ['Help', 'Tasks', 'Messages', 'Reports', 'Files & knowledge', 'Follow-up', 'All external tools']

const staffList = [
  {
    id: 'assistant',
    avatar: HERO_AVATARS.dooai,
    isDefault: true,
    zh: 'AI 助手',
    en: 'AI Assistant',
    descZh: '全员默认智能助手：跨项目问答、拆解任务、起草汇报、快速定位文件。',
    descEn: 'Default team assistant for cross-project Q&A, task breakdowns, reports, and quick file lookup.',
    pillsZh: ['使用帮助', '任务', '消息', '汇报', '文件与知识库', '跟进', '系统管理', '全部外部工具'],
    pillsEn: ['Help', 'Tasks', 'Messages', 'Reports', 'Files & knowledge', 'Follow-up', 'System admin', 'All external tools'],
    modelZh: `${HERO_AI_MODELS.dooai} · 可切换全部`,
    modelEn: `${HERO_AI_MODELS.dooai} · all switchable`,
  },
  {
    id: 'monitor',
    avatar: HERO_AVATARS.openai,
    zh: '项目巡检专员',
    en: 'Project Monitor',
    descZh: '每天自动扫描项目延期与阻塞任务，定时向负责人推送风险预警与周报。',
    descEn: 'Scans project delays and blockers daily, pushing risk alerts and weekly briefings to owners.',
    pillsZh: basePillsZh,
    pillsEn: basePillsEn,
    modelZh: `${HERO_AI_MODELS.openai} · 可切换全部`,
    modelEn: `${HERO_AI_MODELS.openai} · all switchable`,
  },
  {
    id: 'docs',
    avatar: HERO_AVATARS.claude,
    zh: '文档与 PPT 专家',
    en: 'Docs & PPT Specialist',
    descZh: '基于项目资料与会议纪要，原地润色文档、美化表格并一键生成商务 PPT。',
    descEn: 'Polishes documents in place, formats spreadsheets, and generates executive PPT decks.',
    pillsZh: basePillsZh,
    pillsEn: basePillsEn,
    modelZh: `${HERO_AI_MODELS.claude} · 可切换全部`,
    modelEn: `${HERO_AI_MODELS.claude} · all switchable`,
  },
  {
    id: 'deepseek',
    avatar: HERO_AVATARS.deepseek,
    zh: 'DeepSeek 研发顾问',
    en: 'DeepSeek Dev Advisor',
    descZh: '擅长需求拆解、技术方案评审与代码文档整理，支持私有化本地部署。',
    descEn: 'Excels at requirement breakdowns, architecture reviews, and code docs with private local models.',
    pillsZh: basePillsZh,
    pillsEn: basePillsEn,
    modelZh: `${HERO_AI_MODELS.deepseekPro} · 可切换全部`,
    modelEn: `${HERO_AI_MODELS.deepseekPro} · all switchable`,
  },
  {
    id: 'cs',
    avatar: HERO_AVATARS.gemini,
    zh: '客户成功助手',
    en: 'Customer Success Agent',
    descZh: '结合 CRM 商机与项目进度，自动汇总客户交付状态与续约提醒。',
    descEn: 'Combines CRM deals with project milestones to summarize delivery status and renewals.',
    pillsZh: basePillsZh,
    pillsEn: basePillsEn,
    modelZh: `${HERO_AI_MODELS.gemini} · 可切换全部`,
    modelEn: `${HERO_AI_MODELS.gemini} · all switchable`,
  },
  {
    id: 'hr',
    avatar: HERO_AVATARS.grok,
    zh: '行政审批助手',
    en: 'HR & Approval Assistant',
    descZh: '自动解答考勤、报销与制度规范，协助员工快速发起对应审批流程。',
    descEn: 'Answers attendance, expense, and policy questions while guiding staff to submit approvals.',
    pillsZh: basePillsZh,
    pillsEn: basePillsEn,
    modelZh: `${HERO_AI_MODELS.grok} · 可切换全部`,
    modelEn: `${HERO_AI_MODELS.grok} · all switchable`,
  },
  {
    id: 'ollama',
    avatar: HERO_AVATARS.ollama,
    zh: '本地私有模型 (Ollama)',
    en: 'Private Model (Ollama)',
    descZh: '运行于企业内网 GPU 的私有大模型，核心业务数据 100% 不出内网。',
    descEn: 'Runs privately on intranet GPUs so 100% of core business data stays inside your corporate network.',
    pillsZh: basePillsZh,
    pillsEn: basePillsEn,
    modelZh: `${HERO_AI_MODELS.ollama} · 可切换全部`,
    modelEn: `${HERO_AI_MODELS.ollama} · all switchable`,
  },
  {
    id: 'kb',
    avatar: HERO_AVATARS.zhipu,
    zh: '知识库问答专家',
    en: 'Knowledge Base Expert',
    descZh: '串联企业云盘、规范文档与历史讨论，按权限秒级检索并附原文溯源。',
    descEn: 'Searches cloud files, SOPs, and chat history in milliseconds with permission checks and citations.',
    pillsZh: basePillsZh,
    pillsEn: basePillsEn,
    modelZh: `${HERO_AI_MODELS.zhipu} · 可切换全部`,
    modelEn: `${HERO_AI_MODELS.zhipu} · all switchable`,
  },
  {
    id: 'analyst',
    avatar: '',
    zh: '数据分析专员',
    en: 'Data Analyst Agent',
    descZh: '汇总部门任务负载、OKR 达成率与审批耗时，生成管理者决策简报。',
    descEn: 'Aggregates team workload, OKR progress, and approval cycle times into executive summaries.',
    pillsZh: basePillsZh,
    pillsEn: basePillsEn,
    modelZh: `${HERO_AI_MODELS.qwen} · 可切换全部`,
    modelEn: `${HERO_AI_MODELS.qwen} · all switchable`,
  },
]

const enabledMap = reactive<Record<string, boolean>>(
  Object.fromEntries(staffList.map(s => [s.id, true])),
)
</script>
