<template>
  <HeroStageShell
    :is-dark="isDark"
    :is-en="isEn"
    :embedded="embedded"
    :demo-hover-target="demoHoverTarget"
    active-nav="project"
    surface-tone="project"
    :active-project="true"
    @switch-tab="emit('switchTab', $event)"
  >
    <HeroProjectHeader
      :is-dark="isDark"
      :is-en="isEn"
      mode="kanban"
      @switch-tab="emit('switchTab', $event)"
    />

    <!-- Kanban Board (BoardView.vue / BoardColumn.vue / BoardCard.vue @ 1320×825 stage scale) -->
    <div class="flex-1 min-h-0 overflow-hidden pt-[0.62px]">
      <div class="flex items-start">
        <div
          v-for="col in columns"
          :key="col.key"
          class="flex h-full w-[276px] shrink-0 flex-col first:ml-[20.2px]"
        >
          <!-- Column Header Bar (BoardColumn.vue: mx-2.5 rounded px-2.5 py-[7px]) -->
          <div
            class="mx-[9.7px] flex h-[35px] shrink-0 items-center rounded-[3.7px] px-[9.2px] text-white"
            :style="{ backgroundColor: col.color }"
          >
            <div class="flex min-w-0 flex-1 items-center">
              <span class="relative truncate text-[13.75px] font-medium leading-[20.6px]" :class="isEn ? '' : '-top-[2px]'">{{ isEn ? col.en : col.zh }}</span>
              <em class="relative top-[0.5px] shrink-0 pl-[5.5px] text-[12.83px] font-normal not-italic leading-[19.25px] text-white/60">({{ col.cards.length }})</em>
            </div>
            <div class="ml-[14.67px] flex shrink-0 items-center text-[14.67px] text-white/50">
              <span class="flex h-[22px] w-[22px] cursor-pointer items-center justify-center">
                <Ellipsis class="h-[14.67px] w-[14.67px]" :stroke-width="2" />
              </span>
              <span class="flex h-[22px] cursor-pointer items-center justify-center px-[3.67px]">
                <Plus class="h-[14.67px] w-[14.67px]" :stroke-width="2" />
              </span>
            </div>
          </div>

          <!-- Cards Stack (BoardColumn.vue: ul pb-4, card mx-2.5 mt-4) -->
          <div class="flex flex-col gap-[14.65px] px-[9.7px] pt-[14.75px]">
            <div
              v-for="card in col.cards"
              :key="card.id"
              class="relative cursor-pointer overflow-hidden rounded-[11px] p-[11px] pb-[10.8px] transition-[box-shadow,opacity] duration-150 hover:shadow-md"
              :class="[
                isDark ? 'bg-[#1C1C1E]' : 'bg-white',
                completedCards.has(card.id) ? 'opacity-50 hover:opacity-80' : '',
              ]"
              @click="toggleCardDone(card.id)"
            >
              <!-- Priority Accent Bar (BoardCard.vue: top-3 left-0 h-[42px] max-h-1/2 w-[3px] rounded-[2px]) -->
              <span
                v-if="!completedCards.has(card.id)"
                class="absolute top-[11px] left-0 h-[38.5px] max-h-[50%] w-[2.75px] rounded-[1.83px]"
                :style="{ backgroundColor: card.accent }"
              />

              <!-- Title + More (BoardCard.vue: template v-if=visible) -->
              <div class="flex items-start">
                <div
                  class="min-w-0 flex-1 pt-px"
                  :class="card.descZh ? (isEn ? 'font-semibold' : 'font-semibold tracking-[0.01em]') : ''"
                >
                  <p
                    class="text-[12.83px] leading-[19.25px] wrap-break-word whitespace-pre-wrap text-(--hs-text)"
                    :class="[
                      isEn ? 'translate-y-[0.4px] tracking-[-0.025em]' : '-translate-y-[1.1px]',
                      completedCards.has(card.id) ? 'line-through' : '',
                    ]"
                  >
                    {{ isEn ? card.en : card.zh }}
                  </p>
                </div>
                <div class="ml-[7.33px] flex h-[20.17px] shrink-0 items-center">
                  <Ellipsis
                    class="h-[21px] w-[21px] shrink-0 translate-y-[0.7px] text-(--hs-text-4)"
                    :stroke-width="2"
                  />
                </div>
              </div>

              <template v-if="!completedCards.has(card.id)">
                <!-- Description -->
                <p
                  v-if="card.descZh"
                  class="mt-[9.17px] truncate text-[12.83px] leading-[18.33px] text-(--hs-text-3)" :class="isEn ? 'translate-y-[0.4px] tracking-[-0.02em]' : 'tracking-[0.0125em]'"
                >
                  {{ isEn ? card.descEn : card.descZh }}
                </p>

                <!-- Tags (TaskTags.vue: mt-2.5 gap-2, li h-6 rounded-xl px-2.5 text-[13px]) -->
                <ul v-if="card.tags.length" class="mt-[10.1px] flex flex-wrap gap-[7.33px]">
                  <li
                    v-for="tag in card.tags"
                    :key="tag.zh"
                    class="relative -top-[0.5px] inline-flex h-[22px] max-w-[183px] cursor-default items-center truncate rounded-[11px] px-[9.17px] text-[11.92px] leading-none tracking-[0.01em] select-none"
                    :style="{ backgroundColor: tag.bg, color: tag.fg }"
                  >
                    {{ isEn ? tag.en : tag.zh }}
                  </li>
                </ul>

                <!-- Owners + Files/Comments -->
                <div class="mt-[9.98px] flex items-center">
                  <ul class="mr-[22px] flex min-w-0 flex-1 items-center overflow-hidden pl-[5.5px]">
                    <li
                      v-for="av in card.avatars"
                      :key="av"
                      class="-ml-[5.5px] shrink-0"
                    >
                      <span
                        class="flex rounded-full border-[1.83px]"
                        :class="isDark ? 'border-[#1C1C1E]' : 'border-white'"
                      >
                        <HeroMemberAvatar
                          :member="av"
                          :size="25.67"
                          :is-dark="isDark"
                          status="online"
                          :dot-ring="isDark ? '#1C1C1E' : '#FFFFFF'"
                        />
                      </span>
                    </li>
                  </ul>
                  <div
                    v-if="card.files || card.comments"
                    class="ml-[5.5px] flex shrink-0 items-center text-[11px] leading-[16.5px] text-(--hs-text-3) tabular-nums"
                  >
                    <span v-if="card.files" class="flex shrink-0 items-center">
                      {{ card.files }}<LinkIcon class="ml-[1.83px] h-[11.92px] w-[11.92px]" :stroke-width="1.75" />
                    </span>
                    <span v-if="card.comments" class="ml-[5.5px] flex shrink-0 items-center">
                      {{ card.comments }}<MessageCircle class="ml-[1.83px] h-[11.92px] w-[11.92px]" :stroke-width="1.75" />
                    </span>
                  </div>
                </div>

                <!-- Subtask Progress + Due Pill -->
                <div class="mt-[9.91px] flex items-center justify-end">
                  <span
                    v-if="card.sub"
                    class="mr-[7.33px] shrink-0 text-[11px] leading-[16.5px] text-(--hs-text-3) tabular-nums"
                  >
                    {{ card.sub }}
                  </span>
                  <div class="flex min-w-0 flex-1 items-center gap-[5.5px]">
                    <div
                      class="h-[5.5px] min-w-0 flex-1 overflow-hidden rounded-full"
                      :class="isDark ? 'bg-white/[0.08]' : 'bg-[rgba(8,20,56,0.06)]'"
                    >
                      <div
                        class="h-full rounded-full transition-[width] duration-200 ease-linear"
                        :style="{
                          width: `${card.pct}%`,
                          backgroundColor: isDark ? '#5E9E48' : '#84C56A',
                        }"
                      />
                    </div>
                    <span
                      class="min-w-[33px] shrink-0 text-right text-[11px] leading-none text-(--hs-text-3) tabular-nums"
                    >
                      {{ card.pct }}%
                    </span>
                  </div>
                  <span
                    class="ml-[16.5px] flex shrink-0 items-center rounded-[2.75px] px-[2px] text-[11px] leading-[16.8px]"
                    :class="card.urgent
                      ? 'font-medium text-white'
                      : 'text-(--hs-text-3)'"
                    :style="card.urgent
                      ? { backgroundColor: isDark ? '#C98419' : '#F5A524' }
                      : { backgroundColor: isDark ? 'rgba(255,255,255,0.10)' : 'rgba(8,20,56,0.08)' }"
                  >
                    <Clock class="mr-[2.75px] h-[11px] w-[11px]" :stroke-width="1.75" />
                    {{ card.due }}
                  </span>
                </div>
              </template>
            </div>

            <!-- Add Task Ghost Button (TaskAddSimple.vue card mode: p-3) -->
            <div
              class="flex cursor-pointer items-center rounded-[11px] p-[11px] text-[12.83px] leading-[19.25px]"
              :class="isDark ? 'bg-[#1C1C1E] text-(--hs-text-3)' : 'bg-white text-(--hs-text-3)'"
            >
              <Plus class="relative mr-[3.67px] h-[12.83px] w-[12.83px] shrink-0" :class="isEn ? 'top-[0.5px]' : '-top-[2px]'" :stroke-width="1.75" />
              <span class="relative whitespace-nowrap" :class="isEn ? 'top-[0.5px]' : '-top-[2px]'">{{ isEn ? 'Add Task' : '添加任务' }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </HeroStageShell>
</template>

<script setup lang="ts">
import {
  Clock,
  Ellipsis,
  Link as LinkIcon,
  MessageCircle,
  Plus,
} from 'lucide-vue-next'
import HeroMemberAvatar from './HeroMemberAvatar.vue'
import type { HeroMemberId } from './HeroMemberAvatar.vue'
import HeroProjectHeader from './HeroProjectHeader.vue'
import HeroStageShell from './HeroStageShell.vue'
import { HERO_V2_TASKS, type HeroViewTab } from './types'

withDefaults(
  defineProps<{
    isDark: boolean
    isEn: boolean
    embedded?: boolean
    demoHoverTarget?: string
  }>(),
  {
    embedded: false,
    demoHoverTarget: '',
  },
)

const emit = defineEmits<{
  switchTab: [tab: HeroViewTab]
}>()

const completedCards = ref<Set<string>>(new Set())

function toggleCardDone(id: string) {
  const next = new Set(completedCards.value)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  completedCards.value = next
}

interface KanbanTag {
  zh: string
  en: string
  bg: string
  fg: string
}

interface KanbanCard {
  id: string
  zh: string
  en: string
  descZh?: string
  descEn?: string
  accent: string
  tags: KanbanTag[]
  avatars: HeroMemberId[]
  files?: number
  comments?: number
  sub?: string
  pct: number
  due: string
  urgent?: boolean
}

interface KanbanColumn {
  key: string
  zh: string
  en: string
  color: string
  cards: KanbanCard[]
}

const TAG = {
  ui: { zh: '设计系统', en: 'Design System', bg: '#ec4899', fg: '#ffffff' },
  be: { zh: '核心架构', en: 'Architecture', bg: '#3b82f6', fg: '#ffffff' },
  feFirst: { zh: 'Vue 3', en: 'Vue 3', bg: '#10b981', fg: '#ffffff' },
  feSecond: { zh: 'Vue 3', en: 'Vue 3', bg: '#3feeb4', fg: '#000000' },
  appSecond: { zh: '移动端', en: 'Mobile App', bg: '#f9c36c', fg: '#000000' },
  ai: { zh: 'AI 引擎', en: 'AI Engine', bg: '#8b5cf6', fg: '#ffffff' },
  shipSecond: { zh: '里程碑', en: 'Milestone', bg: '#43e1f9', fg: '#000000' },
  shipFirst: { zh: '里程碑', en: 'Milestone', bg: '#06b6d4', fg: '#000000' },
} satisfies Record<string, KanbanTag>

const columns: KanbanColumn[] = [
  {
    key: 'backlog',
    zh: '需求规划',
    en: 'Backlog',
    color: '#64748B',
    cards: [
      {
        id: 'b1',
        ...HERO_V2_TASKS.workspaceSwitcher,
        tags: [TAG.ui],
        avatars: ['lin'],
        comments: 3,
        pct: 15,
        due: '5d,07h',
      },
      {
        id: 'b2',
        ...HERO_V2_TASKS.webhookTriggers,
        tags: [TAG.be],
        avatars: ['lu'],
        files: 1,
        pct: 0,
        due: '12-10',
      },
      {
        id: 'b3',
        ...HERO_V2_TASKS.offlineDrafts,
        tags: [TAG.feFirst, TAG.appSecond],
        avatars: ['chen'],
        pct: 0,
        due: '12-11',
      },
    ],
  },
  {
    key: 'design',
    zh: '设计评审',
    en: 'In Design',
    color: '#8B5CF6',
    cards: [
      {
        id: 'd1',
        ...HERO_V2_TASKS.darkTokens,
        tags: [TAG.ui],
        avatars: ['su'],
        files: 3,
        comments: 8,
        sub: '3/4',
        pct: 75,
        due: '1d,07h',
        urgent: true,
      },
      {
        id: 'd2',
        ...HERO_V2_TASKS.mobileGesture,
        tags: [TAG.ui, TAG.appSecond],
        avatars: ['su', 'chen'],
        files: 2,
        comments: 5,
        sub: '2/3',
        pct: 65,
        due: '2d,07h',
      },
      {
        id: 'd3',
        ...HERO_V2_TASKS.ganttMilestone,
        tags: [TAG.ui, TAG.feSecond],
        avatars: ['su'],
        files: 1,
        comments: 2,
        pct: 40,
        due: '4d,07h',
      },
    ],
  },
  {
    key: 'progress',
    zh: '研发进行中',
    en: 'In Progress',
    color: '#3B82F6',
    cards: [
      {
        id: 'p1',
        ...HERO_V2_TASKS.aiMemory,
        descZh: '支持 AI 员工按项目自动沉淀团队记忆、生成每日行动简报并巡检逾期风险。',
        descEn: 'Persistent team memory, daily executive briefing, and automated project risk radar.',
        tags: [TAG.ai, TAG.shipSecond],
        avatars: ['lin', 'xu'],
        files: 2,
        comments: 12,
        sub: '3/4',
        pct: 80,
        due: '1d,07h',
        urgent: true,
      },
      {
        id: 'p2',
        ...HERO_V2_TASKS.microappProtocol,
        tags: [TAG.be, TAG.feSecond],
        avatars: ['lu', 'chen'],
        files: 2,
        comments: 9,
        sub: '4/5',
        pct: 85,
        due: '2d,07h',
        urgent: true,
      },
      {
        id: 'p3',
        ...HERO_V2_TASKS.electronMultiTab,
        tags: [TAG.feFirst],
        avatars: ['chen'],
        comments: 6,
        sub: '2/3',
        pct: 70,
        due: '3d,07h',
        urgent: true,
      },
    ],
  },
  {
    key: 'ship',
    zh: '验收发布',
    en: 'Ready to Ship',
    color: '#10B981',
    cards: [
      {
        id: 's1',
        ...HERO_V2_TASKS.vuePerfAudit,
        tags: [TAG.feFirst, TAG.shipSecond],
        avatars: ['chen', 'lin'],
        files: 2,
        comments: 14,
        sub: '6/6',
        pct: 100,
        due: '07:44:00',
        urgent: true,
      },
      {
        id: 's2',
        ...HERO_V2_TASKS.webdavAcl,
        tags: [TAG.be],
        avatars: ['lu'],
        comments: 4,
        sub: '3/3',
        pct: 95,
        due: '07:44:00',
      },
      {
        id: 's3',
        ...HERO_V2_TASKS.pluginSdk32,
        tags: [TAG.shipFirst],
        avatars: ['lin', 'lu'],
        files: 1,
        comments: 7,
        sub: '10/10',
        pct: 100,
        due: '07:44:00',
      },
    ],
  },
]
</script>
