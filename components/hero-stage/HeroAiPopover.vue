<template>
  <div
    class="hs-ai-popover absolute z-30 select-none"
    :style="popoverStyle"
  >
    <div class="hs-ai-scale" :style="scaleStyle">
      <!-- Title bar: title, history, new session, maximize, close -->
      <div class="flex h-[50px] shrink-0 items-center gap-2 pr-2.5 pl-4">
        <Sparkles class="size-[18px] shrink-0" :stroke-width="1.75" :style="{ color: p.text }" />
        <span class="min-w-0 flex-1 truncate text-[17px] font-medium" :style="{ color: p.text }">
          {{ isEn ? 'AI Assistant' : 'AI 助手' }}
        </span>
        <button
          type="button"
          class="relative flex size-7 shrink-0 items-center justify-center rounded-md"
          :style="{ color: p.text3 }"
          :aria-label="isEn ? 'History' : '历史会话'"
        >
          <Clock class="size-[18px]" :stroke-width="1.75" />
          <span class="absolute top-1 right-1 size-1.5 rounded-full" :style="{ background: p.danger }" />
        </button>
        <button
          type="button"
          class="flex size-7 shrink-0 items-center justify-center rounded-md"
          :style="{ color: p.text3 }"
          :aria-label="isEn ? 'New session' : '新会话'"
        >
          <Plus class="size-[18px]" :stroke-width="1.75" />
        </button>
        <button
          type="button"
          class="flex size-7 shrink-0 items-center justify-center rounded-md"
          :style="{ color: p.text3 }"
          :aria-label="isEn ? 'Fullscreen' : '全屏'"
        >
          <Maximize class="size-[18px]" :stroke-width="1.75" />
        </button>
        <button
          type="button"
          class="flex size-7 shrink-0 items-center justify-center rounded-md"
          :style="{ color: p.text3 }"
          :aria-label="isEn ? 'Close' : '关闭'"
        >
          <X class="size-[22px]" :stroke-width="1.5" />
        </button>
      </div>

      <!-- Body -->
      <div class="flex min-h-0 flex-1 flex-col overflow-hidden">
        <!-- Welcome -->
        <div v-if="stage === 1" class="flex h-full min-h-0 flex-col items-center justify-center px-2 pt-2 pb-4">
          <div
            class="mb-5 flex size-[52px] shrink-0 items-center justify-center rounded-full"
            :style="{ background: p.primary, color: '#FFFFFF' }"
          >
            <Sparkles class="size-[28px]" :stroke-width="1.75" />
          </div>
          <div class="mb-5 text-base leading-6 font-medium" :style="{ color: p.text }">
            {{ isEn ? 'Welcome to AI Assistant' : '欢迎使用 AI 助手' }}
          </div>
          <div class="flex max-w-full flex-wrap justify-center gap-3 px-2">
            <button
              v-for="item in welcomeItems"
              :key="item.key"
              type="button"
              class="flex max-w-full min-w-0 cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-[13px] leading-[20px]"
              :style="{ borderColor: p.border, background: p.bg, color: p.text }"
              @click="draft = isEn ? item.en : item.zh"
            >
              <component :is="item.icon" class="size-4 shrink-0" :stroke-width="1.75" :style="{ color: p.primary }" />
              <span class="truncate">{{ isEn ? item.en : item.zh }}</span>
            </button>
          </div>
        </div>

        <!-- Conversation -->
        <div v-else class="min-h-0 flex-1 overflow-hidden">
          <div class="pt-[11px] pr-4 pb-3 pl-[15px]">
            <!-- User message -->
            <div class="flex w-full items-end justify-end">
              <div
                class="max-w-[85%] rounded-2xl rounded-tr-sm px-3.5 py-2 text-sm leading-[22px] break-words whitespace-pre-wrap"
                :style="{ background: p.bubble, color: p.text }"
              >
                {{ scenePrompt }}
              </div>
            </div>

            <!-- Assistant reply -->
            <div class="mt-3 text-sm leading-6" :style="{ color: p.text }">
              <!-- Stage 2: thinking -->
              <template v-if="stage === 2">
                <div class="flex min-w-0 flex-col gap-2">
                  <div class="flex items-center gap-1.5 text-[13px] leading-6" :style="{ color: p.text3 }">
                    <span class="hs-matrix" aria-hidden="true">
                      <i
                        v-for="n in 9"
                        :key="n"
                        :style="{ animationDelay: `${(Math.floor((n - 1) / 3) + ((n - 1) % 3)) * 0.15}s` }"
                      />
                    </span>
                    <span>{{ isEn ? 'Thinking…' : '思考中…' }}</span>
                  </div>
                  <div class="flex flex-col gap-2.5">
                    <span class="hs-shimmer block h-3 w-11/12 rounded-md" :style="{ background: p.skeleton }" />
                    <span class="hs-shimmer block h-3 w-4/5 rounded-md" :style="{ background: p.skeleton }" />
                    <span class="hs-shimmer block h-3 w-3/5 rounded-md" :style="{ background: p.skeleton }" />
                  </div>
                </div>
              </template>

              <!-- Stage 3: kanban -->
              <template v-else-if="scene === 'kanban'">
                <div class="flex min-w-0 flex-col gap-2">
                  <div class="text-[13px] leading-6" :style="{ color: p.text3 }">
                    <span class="inline-flex items-center gap-1">
                      <span>{{ isEn ? 'Ran 2 tools' : '执行工具 2 次' }}</span>
                      <ChevronRight class="size-[12px]" :stroke-width="1.75" />
                    </span>
                  </div>
                  <p class="m-0 text-sm leading-6">
                    <template v-if="isEn">
                      <strong class="font-semibold">3 tasks</strong> to close out today (on track, zero overdue):
                    </template>
                    <template v-else>
                      今日重点收口 <strong class="font-semibold">3 项任务</strong>（零逾期，推进健康）：
                    </template>
                  </p>
                  <div class="mt-[2px] rounded-xl px-3 py-2.5" :style="{ background: p.card }">
                    <ul class="m-0 list-none p-0 text-sm">
                      <li
                        v-for="(row, index) in taskRows"
                        :key="row.key"
                        class="flex min-h-8 items-center gap-2"
                      >
                        <span class="flex shrink-0 items-center text-[16px]" :style="{ color: p.text4 }">
                          <Circle class="size-4" :stroke-width="1.75" />
                        </span>
                        <div
                          class="min-w-0 flex-1 py-1.5"
                          :class="index > 0 ? 'border-t' : ''"
                          :style="index > 0 ? { borderColor: p.separator } : undefined"
                        >
                          <div class="flex items-center gap-2">
                            <span class="min-w-0 flex-1 truncate leading-5" :style="{ color: p.text }">
                              {{ row.title }}
                            </span>
                            <span class="flex shrink-0 -space-x-1">
                              <HeroMemberAvatar
                                v-for="member in row.avatars"
                                :key="member"
                                :member="member"
                                :size="18"
                                :is-dark="isDark"
                              />
                            </span>
                          </div>
                          <div
                            class="mt-0.5 flex items-center gap-2 text-xs leading-4"
                            :style="{ color: p.text3 }"
                          >
                            <span class="min-w-0 flex-1 truncate">{{ row.note }}</span>
                            <span class="shrink-0 tabular-nums" :style="{ color: p.warning }">{{ row.time }}</span>
                          </div>
                        </div>
                      </li>
                    </ul>
                  </div>
                  <p class="m-0 text-sm leading-6">
                    <template v-if="isEn">
                      Finish <strong class="font-semibold">#3007</strong> regression first. Want a release note?
                    </template>
                    <template v-else>
                      建议优先完成 <strong class="font-semibold">#3007</strong> 权限回归，需要我起草发布公告吗？
                    </template>
                  </p>
                </div>
                <div
                  class="mt-2 flex min-h-7 flex-wrap items-center gap-x-3 gap-y-1 text-xs leading-4"
                  :style="{ color: p.text3 }"
                >
                  <span>{{ HERO_AI_MODELS.deepseekFlash }}</span>
                </div>
                <div class="mt-1 flex items-center gap-0.5 text-xs leading-4" :style="{ color: p.text3 }">
                  <span class="flex size-7 items-center justify-center rounded-md">
                    <Copy class="size-[15px]" :stroke-width="1.75" />
                  </span>
                  <span class="flex size-7 items-center justify-center rounded-md" :style="{ color: p.primary }">
                    <ThumbsUp class="size-[15px] fill-current" :stroke-width="1.75" />
                  </span>
                  <span class="flex size-7 items-center justify-center rounded-md">
                    <ThumbsDown class="size-[15px]" :stroke-width="1.75" />
                  </span>
                  <span class="flex size-7 items-center justify-center rounded-md">
                    <RotateCw class="size-[15px]" :stroke-width="1.75" />
                  </span>
                  <span class="ml-1.5 flex h-7 items-center tabular-nums">10:15</span>
                </div>
              </template>

              <!-- Stage 3: document diff -->
              <template v-else-if="scene === 'doc'">
                <div class="flex min-w-0 flex-col gap-2">
                  <div class="text-[13px] leading-6" :style="{ color: p.text3 }">
                    <span class="inline-flex items-center gap-1">
                      <span>{{ isEn ? 'Ran 1 tool' : '执行工具 1 次' }}</span>
                      <ChevronRight class="size-[12px]" :stroke-width="1.75" />
                    </span>
                  </div>
                  <div class="rounded-xl px-3 py-2.5" :style="{ background: p.card }">
                    <div class="text-sm">
                      <div class="flex items-center justify-between gap-2">
                        <div
                          class="flex min-w-0 items-center gap-1.5 font-medium"
                          :style="{ color: p.text }"
                        >
                          <FileDiff class="size-4 shrink-0" :stroke-width="1.75" :style="{ color: p.primary }" />
                          <span class="truncate">{{ diffFileName }}</span>
                        </div>
                        <div class="flex shrink-0 items-center gap-1.5 text-xs tabular-nums">
                          <span :style="{ color: p.addText }">+3</span>
                          <span :style="{ color: p.delText }">-2</span>
                          <ChevronDown class="size-[14px]" :stroke-width="1.75" :style="{ color: p.text3 }" />
                        </div>
                      </div>
                      <p class="mt-1 mb-2 text-xs leading-4" :style="{ color: p.text2 }">
                        {{ isEn ? 'Sharpen the three-phase delivery cadence with measurable outcomes' : '优化三阶段交付节奏，补充可量化收益指标' }}
                      </p>
                      <div
                        class="overflow-hidden rounded-lg border px-2.5 py-2 font-mono text-[11px] leading-[17px]"
                        :style="{ borderColor: p.separator, background: p.bg }"
                      >
                        <div
                          v-for="(line, index) in diffLines"
                          :key="index"
                          class="truncate rounded-[3px] px-1"
                          :style="diffLineStyle(line.type)"
                        >
                          {{ line.text }}
                        </div>
                      </div>
                      <div class="mt-2 flex items-center justify-end gap-2">
                        <button
                          v-if="!applied"
                          type="button"
                          data-demo-target="ai-apply-diff"
                          class="inline-flex h-7 cursor-pointer items-center gap-1 rounded-lg px-2.5 text-xs font-medium text-white"
                          :style="applyButtonStyle"
                          @click="applied = true"
                        >
                          {{ isEn ? 'Apply edit' : '采纳修改' }}
                        </button>
                        <button
                          v-else
                          type="button"
                          data-demo-target="ai-apply-diff"
                          disabled
                          class="inline-flex h-7 cursor-default items-center gap-1 rounded-lg px-2.5 text-xs font-medium"
                          :style="appliedButtonStyle"
                        >
                          <CircleCheck class="size-3.5" :stroke-width="1.75" />
                          <span>{{ isEn ? 'Applied' : '已采纳' }}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                  <div
                    class="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs leading-5"
                    :style="{ background: p.addBg, color: p.primaryText }"
                  >
                    <CircleCheck class="size-4 shrink-0" :stroke-width="1.75" :style="{ color: p.primary }" />
                    <span class="min-w-0 flex-1 truncate">
                      {{ isEn ? 'Auto-created 3 tasks in the DooTask v2.0 Launch board' : '已自动拆解 3 条 DooTask v2.0 看板任务' }}
                    </span>
                  </div>
                </div>
              </template>

              <!-- Stage 3: presentation deck -->
              <template v-else>
                <div class="flex min-w-0 flex-col gap-2">
                  <div class="text-[13px] leading-6" :style="{ color: p.text3 }">
                    <span class="inline-flex items-center gap-1">
                      <span>{{ isEn ? 'Ran 2 tools' : '执行工具 2 次' }}</span>
                      <ChevronRight class="size-[12px]" :stroke-width="1.75" />
                    </span>
                  </div>
                  <p class="m-0 text-sm leading-6">
                    {{ isEn ? 'Generated a launch review deck ready to present or download:' : '已生成发布复盘演示文稿，可直接预览或下载：' }}
                  </p>
                  <div class="rounded-xl p-3" :style="{ background: p.card }">
                    <div class="flex items-center gap-2">
                      <span
                        class="flex size-8 shrink-0 items-center justify-center rounded-lg"
                        :style="{ background: pptThemeStyle.accentSoft, color: pptThemeStyle.accent }"
                      >
                        <Presentation class="size-[18px]" :stroke-width="1.75" />
                      </span>
                      <div class="min-w-0 flex-1">
                        <div class="truncate text-sm leading-5 font-medium" :style="{ color: p.text }">
                          DooTask_v2.0_发布与交付复盘.pptx
                        </div>
                        <div class="mt-0.5 text-xs leading-4" :style="{ color: p.text3 }">
                          {{ isEn ? `5 slides · 3.2 MB · ${pptThemeStyle.en} theme` : `5 页 · 3.2 MB · ${pptThemeStyle.zh}主题` }}
                        </div>
                      </div>
                      <CircleCheck class="size-4 shrink-0" :stroke-width="1.75" :style="{ color: p.primary }" />
                    </div>
                    <div
                      class="relative mt-2.5 h-[128px] overflow-hidden rounded-lg"
                      :style="{ background: pptThemeStyle.bg, border: `1px solid ${pptThemeStyle.border}` }"
                    >
                      <span
                        class="absolute -top-10 -right-8 size-[150px] rounded-full opacity-25"
                        :style="{ background: pptThemeStyle.accent }"
                      />
                      <span
                        class="absolute -bottom-12 -left-6 size-[110px] rounded-full opacity-15"
                        :style="{ background: pptThemeStyle.accent }"
                      />
                      <div class="relative flex h-full flex-col justify-between p-3">
                        <div class="flex items-start justify-between gap-2">
                          <span
                            class="inline-flex h-4 items-center rounded-full px-1.5 text-[9px] leading-none font-medium"
                            :style="{ background: pptThemeStyle.badgeBg, color: pptThemeStyle.accent }"
                          >
                            {{ isEn ? 'DooTask v2.0 · Launch Review' : 'DooTask v2.0 · 交付复盘' }}
                          </span>
                          <span class="text-[9px] leading-none tabular-nums" :style="{ color: pptThemeStyle.sub }">
                            02 / 05
                          </span>
                        </div>
                        <div>
                          <div class="text-[16px] leading-[22px] font-semibold" :style="{ color: pptThemeStyle.title }">
                            {{ isEn ? 'Launch & Delivery Review' : '发布与交付复盘' }}
                          </div>
                          <div class="mt-1 flex items-center gap-2 text-[9px] leading-none" :style="{ color: pptThemeStyle.sub }">
                            <span>{{ isEn ? 'Q4 · 12 releases' : 'Q4 · 12 项发布' }}</span>
                            <span class="size-[2px] rounded-full" :style="{ background: pptThemeStyle.accent }" />
                            <span>{{ isEn ? '96.4% on-time' : '按时交付 96.4%' }}</span>
                            <span class="size-[2px] rounded-full" :style="{ background: pptThemeStyle.accent }" />
                            <span>{{ isEn ? '0 overdue' : '零逾期' }}</span>
                          </div>
                        </div>
                        <div class="h-[2px] w-14 rounded-full" :style="{ background: pptThemeStyle.accent }" />
                      </div>
                    </div>
                    <div class="mt-2.5 flex items-center gap-2">
                      <button
                        type="button"
                        class="inline-flex h-7 cursor-pointer items-center rounded-lg px-2.5 text-xs font-medium"
                        :style="{ background: p.fill, color: p.text2 }"
                      >
                        {{ isEn ? 'Preview' : '打开预览' }}
                      </button>
                      <button
                        type="button"
                        class="inline-flex h-7 cursor-pointer items-center rounded-lg px-2.5 text-xs font-medium text-white"
                        :style="{ background: p.primary }"
                      >
                        {{ isEn ? 'Download PPTX' : '下载 PPTX' }}
                      </button>
                    </div>
                  </div>
                </div>
              </template>
            </div>
          </div>
        </div>
      </div>

      <!-- Context chip + composer -->
      <div class="flex shrink-0 flex-col">
        <div class="flex shrink-0 px-3 pb-2">
          <span
            class="inline-flex h-6 max-w-[min(100%,280px)] items-center gap-1 rounded-full pr-1.5 pl-2 text-xs"
            :style="{ background: p.chipBg, color: p.text2 }"
          >
            <component :is="contextInfo.icon" class="size-3 shrink-0" :stroke-width="1.75" :style="{ color: p.primary }" />
            <img
              v-if="contextInfo.emoji"
              :src="contextInfo.emoji"
              class="block size-[13px] shrink-0"
              alt=""
              draggable="false"
            >
            <span class="truncate">{{ contextInfo.label }}</span>
            <X class="size-[14px] shrink-0" :stroke-width="1.75" :style="{ color: p.text3 }" />
          </span>
        </div>
        <div class="flex flex-col gap-3 p-3" :style="{ background: p.surface2 }">
          <div class="px-1">
            <textarea
              v-model="draft"
              rows="1"
              class="hs-textarea block h-[22px] w-full resize-none border-0 bg-transparent p-0 text-[14px] leading-[22px] outline-none"
              :placeholder="isEn ? 'How can I help you?' : '有什么可以帮你的？'"
              :style="{ color: p.text, '--hs-ph': p.text4 }"
            />
          </div>
          <div class="mt-1 flex items-center gap-3">
            <button
              type="button"
              class="flex h-7 min-w-0 max-w-60 cursor-pointer items-center gap-1 rounded-full pr-2 pl-3 text-[13px]"
              :style="{ background: p.pillBg, color: p.text2 }"
            >
              <span class="truncate">{{ HERO_AI_MODELS.deepseekFlash }}</span>
              <span class="size-[3px] shrink-0 rounded-full" :style="{ background: p.text3 }" />
              <span class="shrink-0" :style="{ color: p.text3 }">{{ isEn ? 'Auto' : '自动' }}</span>
              <ChevronDown class="size-[13px] shrink-0" :stroke-width="1.75" :style="{ color: p.text3 }" />
            </button>
            <span class="flex-1" />
            <div class="flex items-center gap-2">
              <button
                type="button"
                class="flex size-8 cursor-pointer items-center justify-center rounded-full"
                :style="{ color: p.text2 }"
                :aria-label="isEn ? 'Upload image' : '上传图片'"
              >
                <ImageIcon class="size-[18px]" :stroke-width="1.75" />
              </button>
              <button
                type="button"
                data-demo-target="ai-send"
                class="flex size-8 cursor-pointer items-center justify-center rounded-full text-white"
                :style="sendButtonStyle"
                :aria-label="isEn ? 'Send' : '发送'"
              >
                <ArrowUp class="size-[18px]" :stroke-width="1.75" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch, type Component } from 'vue'
import {
  ArrowUp,
  ChevronDown,
  ChevronRight,
  Circle,
  Clipboard,
  CircleCheck,
  Clock,
  Copy,
  FileDiff,
  FileText,
  Folder,
  Image as ImageIcon,
  Maximize,
  Plus,
  Presentation,
  RotateCw,
  Search,
  Send,
  Sparkles,
  SquareCheckBig,
  ThumbsDown,
  ThumbsUp,
  X,
} from 'lucide-vue-next'
import HeroMemberAvatar from './HeroMemberAvatar.vue'
import { HERO_AI_MODELS, HERO_EMOJI, HERO_V2_TASKS } from './types'

type MemberId = 'lin' | 'su' | 'chen' | 'xu' | 'lu' | 'wen'
type SceneKey = 'kanban' | 'doc' | 'ppt'

const props = withDefaults(
  defineProps<{
    isDark: boolean
    isEn: boolean
    scene: SceneKey
    stage: 1 | 2 | 3
    diffApplied?: boolean
    pptTheme?: 'emerald' | 'obsidian'
    demoHoverTarget?: string
  }>(),
  {
    diffApplied: false,
    pptTheme: 'emerald',
    demoHoverTarget: '',
  },
)

const SCALE = 422 / 460

const p = computed(() => props.isDark
  ? {
      bg: '#1C1C1E',
      text: '#F2F2F2',
      text2: '#AEAEB2',
      text3: '#98989D',
      text4: '#5C5C60',
      bubble: '#2C2C2E',
      card: '#29292B',
      surface2: '#242426',
      fill: 'rgba(255, 255, 255, 0.08)',
      pillBg: 'rgba(255, 255, 255, 0.08)',
      chipBg: '#2C2C2E',
      skeleton: 'rgba(255, 255, 255, 0.06)',
      border: 'rgba(255, 255, 255, 0.14)',
      separator: 'rgba(255, 255, 255, 0.04)',
      primary: '#5E9E48',
      primaryText: '#9AD682',
      addBg: 'rgba(132, 197, 106, 0.16)',
      addText: '#9AD682',
      delBg: 'rgba(255, 105, 97, 0.16)',
      delText: '#FF7A72',
      infoText: '#6AA6F5',
      warning: '#C98419',
      danger: '#D9473F',
      shadow: '0 0 0 1px rgba(255, 255, 255, 0.08), 0 14px 44px rgba(0, 0, 0, 0.6)',
    }
  : {
      bg: '#FFFFFF',
      text: '#1F2329',
      text2: '#646A73',
      text3: '#8F959E',
      text4: '#BBBFC4',
      bubble: '#EFF0F2',
      card: '#F5F6F7',
      surface2: '#F7F8FA',
      fill: 'rgba(8, 20, 56, 0.06)',
      pillBg: 'rgba(8, 20, 56, 0.06)',
      chipBg: '#EFF0F2',
      skeleton: 'rgba(8, 20, 56, 0.06)',
      border: 'rgba(8, 20, 56, 0.15)',
      separator: 'rgba(8, 20, 56, 0.06)',
      primary: '#84C56A',
      primaryText: '#347D1A',
      addBg: 'rgba(132, 197, 106, 0.14)',
      addText: '#347D1A',
      delBg: 'rgba(240, 74, 74, 0.10)',
      delText: '#D12C32',
      infoText: '#1C6BD5',
      warning: '#F5A524',
      danger: '#F04A4A',
      shadow: '0 14px 44px rgba(0, 0, 0, 0.2)',
    })

const popoverStyle = computed(() => ({
  right: '20px',
  bottom: '20px',
  width: '422px',
  height: '552px',
  borderRadius: '14px',
  background: p.value.bg,
  boxShadow: p.value.shadow,
}))

const scaleStyle = computed(() => ({
  width: '460px',
  height: '602px',
  transform: `scale(${SCALE})`,
  transformOrigin: 'top left',
}))

// ==================== Demo copy ====================

const scenePrompts: Record<SceneKey, { zh: string; en: string }> = {
  kanban: {
    zh: '帮我梳理今天待收口的高优发布任务',
    en: "Summarize today's high-priority launch tasks",
  },
  doc: {
    zh: '帮我优化这份交付规划文档，并拆成看板任务',
    en: 'Polish this plan and split it into board tasks',
  },
  ppt: {
    zh: '根据发布数据生成一份交付复盘 PPT',
    en: 'Create a launch review deck from the release data',
  },
}

const scenePrompt = computed(() => scenePrompts[props.scene][props.isEn ? 'en' : 'zh'])
const draft = ref(props.stage === 1 ? scenePrompt.value : '')
watch(() => props.scene, () => {
  draft.value = scenePrompt.value
})
watch(() => props.stage, (stage) => {
  draft.value = stage === 1 ? scenePrompt.value : ''
})
watch(() => props.isEn, () => {
  if (props.stage === 1) {
    draft.value = scenePrompt.value
  }
})

interface WelcomeItem {
  key: string
  icon: Component
  zh: string
  en: string
}

const docWelcomeDark: WelcomeItem[] = [
  { key: 'doc-search-msg', icon: Search, zh: '搜索与该文件相关的消息', en: 'Search messages about this file' },
  { key: 'doc-task-list', icon: SquareCheckBig, zh: '从文件提取任务清单', en: 'Extract a task list from this file' },
  { key: 'doc-share', icon: Send, zh: '生成文件分享说明', en: 'Draft a file share note' },
  { key: 'doc-similar', icon: Search, zh: '搜索相似文件并对比', en: 'Find similar files and compare' },
  { key: 'doc-summary', icon: FileText, zh: '总结文件要点与结论', en: 'Summarize key points & conclusions' },
  { key: 'doc-material', icon: FileText, zh: '把文件内容写成汇报素材', en: 'Turn this file into report material' },
]

const docWelcomeLight: WelcomeItem[] = [
  { key: 'doc-forward', icon: Send, zh: '生成文件转发说明文案', en: 'Draft a file forward message' },
  { key: 'doc-actions', icon: Clipboard, zh: '从文件提取行动项清单', en: 'Extract action items from this file' },
  { key: 'doc-search', icon: Search, zh: '搜索文件（名称/关键词）', en: 'Search files (name / keyword)' },
]

const kanbanWelcome: WelcomeItem[] = [
  { key: 'kb-review', icon: SquareCheckBig, zh: '梳理今天待收口的发布任务', en: 'Review launch tasks to close today' },
  { key: 'kb-risk', icon: FileText, zh: '汇总当前迭代风险与阻塞项', en: 'Summarize iteration risks & blockers' },
  { key: 'kb-sync', icon: Send, zh: '生成今日发布进度同步文案', en: 'Draft a release progress update' },
  { key: 'kb-split', icon: Copy, zh: '把待办清单拆解为看板任务', en: 'Split to-dos into board tasks' },
]

const pptWelcome: WelcomeItem[] = [
  { key: 'ppt-deck', icon: Presentation, zh: '根据发布数据生成交付复盘 PPT', en: 'Create a launch review deck from release data' },
  { key: 'ppt-metrics', icon: FileText, zh: '提炼本周关键交付指标', en: 'Extract key delivery metrics for the week' },
  { key: 'ppt-summary', icon: Send, zh: '生成管理层汇报摘要文案', en: 'Draft an executive summary' },
  { key: 'ppt-outline', icon: SquareCheckBig, zh: '整理 PPT 大纲与演讲备注', en: 'Outline slides and speaker notes' },
]

const welcomeItems = computed(() => {
  if (props.scene === 'doc') {
    return props.isDark ? docWelcomeDark : docWelcomeLight
  }
  return props.scene === 'kanban' ? kanbanWelcome : pptWelcome
})

const taskRows = computed<Array<{
  key: string
  title: string
  note: string
  time: string
  avatars: MemberId[]
}>>(() => {
  const en = props.isEn
  return [
    {
      key: 'aiMemory',
      title: en ? HERO_V2_TASKS.aiMemory.en : HERO_V2_TASKS.aiMemory.zh,
      note: en ? 'Permission review · 3/4 subtasks' : '权限分级回归中 · 子任务 3/4',
      time: '12-04 18:00',
      avatars: ['lin', 'xu'],
    },
    {
      key: 'microappProtocol',
      title: en ? HERO_V2_TASKS.microappProtocol.en : HERO_V2_TASKS.microappProtocol.zh,
      note: en ? 'AppToken merged · 85% progress' : 'AppToken 鉴权已合入 · 进度 85%',
      time: '12-05 18:00',
      avatars: ['lu', 'chen'],
    },
    {
      key: 'vuePerfAudit',
      title: en ? HERO_V2_TASKS.vuePerfAudit.en : HERO_V2_TASKS.vuePerfAudit.zh,
      note: en ? 'All pages passed · 180ms first paint' : '全量页面已通过 · 首屏 180ms',
      time: '12-03 18:00',
      avatars: ['chen', 'lin'],
    },
  ]
})

const contextInfo = computed(() => {
  if (props.scene === 'doc') {
    return {
      icon: FileText,
      emoji: '',
      label: props.isEn ? '2026_Private_Deployment_AI_Plan' : '2026_企业私有化交付与AI落地规划',
    }
  }
  return {
    icon: Folder,
    emoji: HERO_EMOJI.rocket,
    label: props.isEn ? 'DooTask v2.0 Launch' : 'DooTask v2.0 发布',
  }
})

// ==================== Document diff ====================

const applied = ref(props.diffApplied)
watch(() => props.diffApplied, (value) => {
  applied.value = value
})

const diffFileName = computed(() => props.isEn
  ? '2026_Private_Deployment_AI_Plan.md'
  : '2026_企业私有化交付与AI落地规划.md')

const diffLines = computed(() => props.isEn
  ? [
      { type: 'info', text: '@@ -12,4 +12,5 @@' },
      { type: 'del', text: '- Phase 1 (W1): Docker private deployment & basic setup' },
      { type: 'add', text: '+ Phase 1 (W1): Containerized deploy with LDAP / AD sync' },
      { type: 'del', text: '- Phase 2 (W2): Import boards, Gantt & approval flows' },
      { type: 'add', text: '+ Phase 2 (W2): R&D boards & approval templates for everyone' },
      { type: 'add', text: '+ Phase 3 (W3): AI Center + private Ollama, daily digest' },
    ]
  : [
      { type: 'info', text: '@@ -12,4 +12,5 @@' },
      { type: 'del', text: '- 第一阶段（第1周）：完成 Docker 私有化部署与基础配置' },
      { type: 'add', text: '+ 第一阶段（第1周）：容器化部署，完成 LDAP / AD 同步' },
      { type: 'del', text: '- 第二阶段（第2周）：导入核心看板、甘特排期与审批模板' },
      { type: 'add', text: '+ 第二阶段（第2周）：研发看板与审批模板全员启用' },
      { type: 'add', text: '+ 第三阶段（第3周）：启用 AI 中心与私有 Ollama 模型' },
    ])

function diffLineStyle(type: string) {
  if (type === 'add') {
    return { background: p.value.addBg, color: p.value.addText }
  }
  if (type === 'del') {
    return { background: p.value.delBg, color: p.value.delText }
  }
  return { color: p.value.infoText }
}

const applyButtonStyle = computed(() => {
  const style: Record<string, string> = { background: p.value.primary }
  if (props.demoHoverTarget === 'ai-apply-diff') {
    style.boxShadow = '0 0 0 3px rgba(132, 197, 106, 0.35)'
  }
  return style
})

const appliedButtonStyle = computed(() => ({
  background: p.value.addBg,
  color: p.value.addText,
}))

// ==================== Presentation theme ====================

const pptThemeStyle = computed(() => {
  const en = props.isEn
  if (props.pptTheme === 'obsidian') {
    return {
      zh: '黑金',
      en: 'Obsidian',
      bg: 'linear-gradient(135deg, #0B0B0C 0%, #1C1917 55%, #2A2318 100%)',
      accent: '#D8B25C',
      accentSoft: 'rgba(216, 178, 92, 0.16)',
      badgeBg: 'rgba(216, 178, 92, 0.18)',
      border: 'rgba(216, 178, 92, 0.35)',
      title: '#F4EBDD',
      sub: 'rgba(244, 235, 221, 0.72)',
    }
  }
  return {
    zh: en ? 'Emerald' : '深翠',
    en: 'Emerald',
    bg: 'linear-gradient(135deg, #063B2B 0%, #0B5A43 55%, #117A5A 100%)',
    accent: '#8FE3B5',
    accentSoft: 'rgba(94, 158, 72, 0.18)',
    badgeBg: 'rgba(143, 227, 181, 0.16)',
    border: 'rgba(143, 227, 181, 0.32)',
    title: '#F1FBF5',
    sub: 'rgba(241, 251, 245, 0.72)',
  }
})

// ==================== Composer send ====================

const sendButtonStyle = computed(() => {
  const style: Record<string, string> = { background: p.value.primary, color: '#FFFFFF' }
  if (props.stage === 1) {
    style.boxShadow = '0 2px 6px rgba(132, 197, 106, 0.35)'
  }
  if (props.demoHoverTarget === 'ai-send') {
    style.boxShadow = '0 0 0 3px rgba(132, 197, 106, 0.35)'
  }
  return style
})
</script>

<style scoped>
.hs-ai-popover {
  overflow: hidden;
  font-family: var(--font-sans, -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Noto Sans', sans-serif);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.hs-ai-scale {
  display: flex;
  min-height: 0;
  flex-direction: column;
}

.hs-textarea::placeholder {
  color: var(--hs-ph);
}

.hs-matrix {
  display: inline-grid;
  width: 1em;
  height: 1em;
  flex-shrink: 0;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(3, 1fr);
  gap: 0.125em;
  vertical-align: -0.125em;
}

.hs-matrix i {
  display: block;
  border-radius: 9999px;
  background: currentColor;
  opacity: 0.15;
  animation: hs-matrix-dot 1.2s ease-in-out infinite;
}

@keyframes hs-matrix-dot {
  0%,
  60%,
  100% {
    opacity: 0.15;
  }
  25% {
    opacity: 1;
  }
}

.hs-shimmer {
  animation: hs-shimmer 1.5s ease-in-out infinite;
}

@keyframes hs-shimmer {
  0%,
  100% {
    opacity: 0.55;
  }
  50% {
    opacity: 1;
  }
}
</style>
