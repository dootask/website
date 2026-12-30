<template>
  <div>
    <!-- Backdrop on mobile or expanded desktop drawer -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="isOpen && isExpanded"
        class="hidden sm:block fixed inset-0 z-40 bg-black/25 backdrop-blur-[2px]"
        @click="closeAssistant"
      />
    </Transition>

    <!-- Chat Panel (Desktop Floating Popover <-> Expanded Side Drawer / Mobile Full Sheet) -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 translate-y-3 sm:scale-[0.97]"
      enter-to-class="opacity-100 translate-y-0 sm:scale-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0 sm:scale-100"
      leave-to-class="opacity-0 translate-y-2 sm:scale-[0.97]"
    >
      <section
        v-if="isOpen"
        role="dialog"
        :aria-label="$t('aiWidget.title')"
        class="fixed z-50 flex flex-col bg-surface sm:ring-1 sm:ring-ink/10 sm:shadow-[0_20px_48px_-12px_rgba(0,0,0,0.14)] dark:sm:shadow-[0_24px_60px_-12px_rgba(0,0,0,0.65)] overflow-hidden"
        :class="[
          isResizing ? 'transition-none select-none' : 'transition-all duration-200',
          isExpanded
            ? 'inset-0 sm:inset-y-3 sm:right-3 sm:left-auto sm:rounded-[20px]'
            : 'inset-0 sm:inset-auto sm:bottom-5 sm:right-5 sm:w-[460px] sm:h-[min(660px,calc(100vh-40px))] sm:rounded-[20px]',
        ]"
        :style="drawerInlineStyle"
      >
        <!-- Left-Edge Drag Handle for Expanded Desktop Drawer -->
        <div
          v-if="isExpanded"
          class="hidden sm:flex items-center justify-center absolute inset-y-0 left-0 w-2.5 z-30 cursor-ew-resize group/resize"
          :title="locale === 'en' ? 'Drag to resize · Double-click to reset' : '拖动调整宽度 · 双击还原默认宽度'"
          @pointerdown="startDrawerResize"
          @dblclick="resetDrawerWidth"
        >
          <span
            class="w-1 h-10 rounded-full transition-colors duration-150"
            :class="isResizing ? 'bg-brand' : 'bg-transparent group-hover/resize:bg-ink/25'"
          />
        </div>
        <!-- Panel Header (seamless like main app AI Assistant, no divider) -->
        <header class="shrink-0 flex items-center justify-between gap-3 px-4 pt-3.5 pb-2.5 bg-surface">
          <div class="flex items-center gap-2.5 min-w-0">
            <AiMascotAvatar size="header" :animate="true" />
            <div class="min-w-0">
              <div class="flex items-center gap-1.5">
                <h2 class="text-[14.5px] font-semibold text-ink tracking-[-0.01em] truncate">
                  {{ $t('aiWidget.title') }}
                </h2>
                <span class="w-1.5 h-1.5 rounded-full bg-brand shrink-0" />
              </div>
              <p class="text-[11.5px] text-ink-3 truncate leading-tight">
                {{ kbSubtitle }}
              </p>
            </div>
          </div>

          <div class="flex items-center gap-1 shrink-0">
            <button
              v-if="messages.length > 0"
              type="button"
              class="w-8 h-8 rounded-lg inline-flex items-center justify-center text-ink-2 hover:text-ink hover:bg-bg-subtle transition-colors cursor-pointer"
              :title="$t('aiWidget.newChat')"
              :aria-label="$t('aiWidget.newChat')"
              @click="handleReset"
            >
              <RotateCcw class="w-4 h-4" :stroke-width="1.8" />
            </button>
            <button
              type="button"
              class="hidden sm:inline-flex w-8 h-8 rounded-lg items-center justify-center text-ink-2 hover:text-ink hover:bg-bg-subtle transition-colors cursor-pointer"
              :title="isExpanded ? $t('aiWidget.collapse') : $t('aiWidget.expand')"
              :aria-label="isExpanded ? $t('aiWidget.collapse') : $t('aiWidget.expand')"
              @click="toggleExpanded"
            >
              <Minimize2 v-if="isExpanded" class="w-4 h-4" :stroke-width="1.8" />
              <PanelRightOpen v-else class="w-4 h-4" :stroke-width="1.8" />
            </button>
            <button
              type="button"
              class="w-8 h-8 rounded-lg inline-flex items-center justify-center text-ink-2 hover:text-ink hover:bg-bg-subtle transition-colors cursor-pointer"
              :title="$t('aiWidget.close')"
              :aria-label="$t('aiWidget.close')"
              @click="closeAssistant"
            >
              <X class="w-4 h-4" :stroke-width="1.9" />
            </button>
          </div>
        </header>

        <!-- Messages Area (column-reverse keeps latest messages anchored naturally at bottom) -->
        <div
          ref="scrollRef"
          class="flex-1 overflow-y-auto px-4 py-4 flex"
          :class="messages.length > 0 ? 'flex-col-reverse' : 'flex-col'"
          @click="handleMessageAreaClick"
        >
          <!-- Empty Welcome State with Route-Aware Suggested Questions -->
          <div v-if="messages.length === 0" class="py-4">
            <div class="mb-5">
              <p class="text-[15.5px] font-semibold text-ink tracking-[-0.015em] mb-1.5">
                {{ $t('aiWidget.welcomeTitle') }}
              </p>
              <p class="text-[13px] text-ink-2 leading-[1.65]">
                {{ $t('aiWidget.welcomeDesc') }}
              </p>
            </div>

            <div class="space-y-2">
              <p class="text-[11.5px] font-medium text-ink-3 uppercase tracking-wider mb-2">
                {{ $t('aiWidget.suggestionsLabel') }}
              </p>
              <button
                v-for="(q, idx) in contextSuggestions"
                :key="idx"
                type="button"
                class="w-full text-left px-3.5 py-2.5 rounded-xl bg-bg-subtle dark:bg-[#1F1F23] hover:bg-bg-card dark:hover:bg-[#28282D] sm:border sm:border-line sm:hover:border-line-strong text-[13.5px] sm:text-[13px] text-ink transition-colors flex items-center justify-between gap-2.5 group cursor-pointer"
                @click="sendQuestion(q)"
              >
                <span class="truncate">{{ q }}</span>
                <ArrowUpRight class="w-3.5 h-3.5 text-ink-3 group-hover:text-ink shrink-0 transition-colors" />
              </button>
            </div>
          </div>

          <!-- Chat Bubbles (wrapped in chronological flex-col inside flex-col-reverse scroll container) -->
          <div v-else class="flex flex-col gap-4">
            <div
              v-for="msg in messages"
              :key="msg.id"
              class="flex flex-col"
              :class="msg.role === 'user' ? 'items-end' : 'items-start'"
            >
              <!-- User Message -->
              <div
                v-if="msg.role === 'user'"
                class="max-w-[86%] px-3.5 py-2.5 rounded-2xl rounded-br-md bg-ink text-bg text-[13.5px] leading-[1.6] whitespace-pre-wrap break-words"
              >
                {{ msg.content }}
              </div>

              <!-- Assistant Message -->
              <div v-else class="w-full min-w-0 max-w-full">
                <div class="flex items-center gap-2 mb-1.5">
                  <AiMascotAvatar size="message" :animate="false" />
                  <span class="text-[11.5px] font-medium text-ink-3">DooTask AI</span>
                </div>

                <!-- Borderless Same-Height Inline Thinking State (0px shift when first token arrives) -->
                <div
                  v-if="msg.streaming && !hasVisibleMarkdown(msg.content)"
                  class="flex items-center gap-2 min-h-[23px] text-[13.5px] leading-[1.7] text-ink-2"
                >
                  <MatrixLoader class="text-brand text-[13px] leading-none shrink-0" />
                  <Transition
                    mode="out-in"
                    enter-active-class="transition-opacity duration-200 ease-out"
                    enter-from-class="opacity-0"
                    enter-to-class="opacity-100"
                    leave-active-class="transition-opacity duration-150 ease-in"
                    leave-from-class="opacity-100"
                    leave-to-class="opacity-0"
                  >
                    <span :key="thinkingPhrase">{{ thinkingPhrase }}</span>
                  </Transition>
                </div>

                <!-- Rendered Markdown Content -->
                <div
                  v-else
                  class="dt-ai-prose min-h-[23px] text-[13.5px] leading-[1.7] text-ink break-words"
                  v-html="renderMarkdown(msg.content)"
                />

                <!-- Citation Sources -->
                <div v-if="msg.sources && msg.sources.length > 0 && !msg.streaming" class="mt-3 pt-2.5 border-t border-ink/10">
                  <p class="text-[11px] font-medium text-ink-3 mb-1.5">
                    {{ $t('aiWidget.sourcesLabel') }}
                  </p>
                  <div class="flex flex-wrap gap-1.5">
                    <a
                      v-for="src in msg.sources"
                      :key="src.id"
                      :href="src.url"
                      :target="/^https?:\/\//i.test(src.url) ? '_blank' : undefined"
                      :rel="/^https?:\/\//i.test(src.url) ? 'noopener noreferrer' : undefined"
                      class="inline-flex items-center gap-1.5 max-w-full px-2.5 py-1 rounded-lg bg-black/[0.045] hover:bg-black/[0.08] dark:bg-white/[0.06] dark:hover:bg-white/[0.11] text-[11.5px] text-ink-2 hover:text-ink transition-colors"
                      @click="handleSourceClick($event, src.url)"
                    >
                      <span class="-ml-1 px-1.5 py-0.5 rounded bg-surface/90 dark:bg-white/[0.08] text-[10px] font-semibold text-ink-3 shrink-0">
                        {{ sourceTagLabel(src.source) }}
                      </span>
                      <span class="truncate max-w-[200px]">{{ src.title }}</span>
                      <ArrowUpRight class="w-3 h-3 text-ink-3 shrink-0" />
                    </a>
                  </div>
                </div>

                <!-- Inline Pre-Filled Lead Card (Shown when AI detects buying / demo / message intent) -->
                <div
                  v-if="msg.leadDraft && !msg.streaming"
                  class="mt-3 rounded-2xl bg-bg-subtle dark:bg-[#1F1F23] ring-1 ring-ink/10 p-3.5"
                >
                  <div class="flex items-center justify-between gap-2 mb-2.5">
                    <div class="flex items-center gap-1.5 min-w-0">
                      <span class="w-1.5 h-1.5 rounded-full bg-brand shrink-0" />
                      <span class="text-[12.5px] font-semibold text-ink truncate">
                        {{ leadCardTitle(msg.leadDraft.reason) }}
                      </span>
                    </div>
                    <button
                      type="button"
                      class="inline-flex items-center gap-1 text-[11.5px] text-ink-2 hover:text-ink transition-colors shrink-0 cursor-pointer"
                      @click="openConsult(msg.leadDraft.reason, { tab: 'qr' })"
                    >
                      <QrCode class="w-3 h-3" :stroke-width="1.8" />
                      <span>{{ $t('aiWidget.leadSwitchQr') }}</span>
                    </button>
                  </div>

                  <!-- Submitted State -->
                  <div
                    v-if="msg.leadSubmitted"
                    class="flex items-center gap-2 rounded-xl bg-brand/10 border border-brand/25 px-3 py-2.5 text-[12.5px] text-ink"
                  >
                    <span class="w-4.5 h-4.5 rounded-full bg-brand text-white inline-flex items-center justify-center shrink-0">
                      <Check class="w-3 h-3" :stroke-width="2.5" />
                    </span>
                    <span>{{ $t('aiWidget.leadSubmittedText') }}</span>
                  </div>

                  <!-- Pre-filled Inline Form -->
                  <form
                    v-else
                    class="space-y-2"
                    @submit.prevent="submitAiLead(msg)"
                  >
                    <input
                      v-model="ensureLeadForm(msg).website"
                      type="text"
                      tabindex="-1"
                      autocomplete="off"
                      class="sr-only"
                      aria-hidden="true"
                    >
                    <div class="grid grid-cols-1 sm:grid-cols-5 gap-2">
                      <input
                        v-model="ensureLeadForm(msg).name"
                        type="text"
                        maxlength="60"
                        :placeholder="$t('aiWidget.leadNamePlaceholder')"
                        class="sm:col-span-2 h-9 px-3 rounded-xl bg-surface dark:bg-[#27272C] border border-line focus:border-line-strong text-[16px] sm:text-[12.5px] text-ink placeholder:text-ink-3 outline-none transition-colors"
                      >
                      <input
                        v-model="ensureLeadForm(msg).contact"
                        type="text"
                        maxlength="120"
                        required
                        :placeholder="$t('aiWidget.leadContactPlaceholder')"
                        class="sm:col-span-3 h-9 px-3 rounded-xl bg-surface dark:bg-[#27272C] border border-line focus:border-line-strong text-[16px] sm:text-[12.5px] text-ink placeholder:text-ink-3 outline-none transition-colors"
                      >
                    </div>
                    <textarea
                      v-model="ensureLeadForm(msg).message"
                      rows="2"
                      maxlength="800"
                      required
                      :placeholder="$t('aiWidget.leadSummaryPlaceholder')"
                      class="w-full px-3 py-2 rounded-xl bg-surface dark:bg-[#27272C] border border-line focus:border-line-strong text-[16px] sm:text-[12.5px] text-ink placeholder:text-ink-3 outline-none resize-none leading-relaxed transition-colors"
                    />
                    <p
                      v-if="ensureLeadForm(msg).error"
                      class="text-[11.5px] text-red-500 leading-snug"
                    >
                      {{ ensureLeadForm(msg).error }}
                    </p>
                    <div class="flex items-center justify-between gap-2 pt-0.5">
                      <span class="text-[11px] text-ink-3 truncate">
                        {{ $t('aiWidget.leadAutoHint') }}
                      </span>
                      <button
                        type="submit"
                        :disabled="ensureLeadForm(msg).submitting"
                        class="inline-flex items-center justify-center gap-1.5 h-8 px-3.5 rounded-lg bg-brand hover:bg-brand-hover text-white text-[12px] font-medium transition-colors shrink-0 cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed"
                      >
                        <Loader2 v-if="ensureLeadForm(msg).submitting" class="w-3.5 h-3.5 animate-spin" />
                        <Send v-else class="w-3 h-3" :stroke-width="2" />
                        <span>{{ ensureLeadForm(msg).submitting ? $t('consult.submitting') : $t('aiWidget.leadSubmitBtn') }}</span>
                      </button>
                    </div>
                  </form>
                </div>

                <!-- Contextual Quick CTA Actions (Consult / Demo) -->
                <div
                  v-if="msg.actions && msg.actions.length > 0 && !msg.streaming && (msg.actions.includes('demo') || (!msg.leadDraft && !sessionLeadDraft && msg.actions.includes('consult')))"
                  class="mt-2.5 flex flex-wrap gap-2"
                >
                  <button
                    v-if="!msg.leadDraft && !sessionLeadDraft && msg.actions.includes('consult')"
                    type="button"
                    class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand/10 hover:bg-brand/18 border border-brand/25 text-brand text-[12px] font-medium transition-colors cursor-pointer"
                    @click="openConsult('contact')"
                  >
                    <MessageSquare class="w-3.5 h-3.5" />
                    <span>{{ $t('aiWidget.actionConsult') }}</span>
                  </button>
                  <a
                    v-if="msg.actions.includes('demo')"
                    :href="demoUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-bg-subtle hover:bg-bg-card border border-line-strong text-ink text-[12px] font-medium transition-colors"
                  >
                    <ExternalLink class="w-3.5 h-3.5" />
                    <span>{{ $t('aiWidget.actionDemo') }}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Input Composer (seamless like main app AI Assistant, no divider) -->
        <footer class="shrink-0 px-3.5 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-3.5 sm:pt-2.5 bg-surface">
          <!-- Persistent Lead Entry Pill Above Composer (appears after first lead trigger in session) -->
          <div
            v-if="sessionLeadDraft && messages.length > 0"
            class="mb-2 -mt-0.5 flex items-center"
          >
            <button
              type="button"
              class="inline-flex items-center gap-1.5 max-w-full h-7 px-2.5 rounded-full text-[11.5px] font-medium transition-colors cursor-pointer"
              :class="sessionLeadSubmitted
                ? 'bg-brand/10 text-brand border border-brand/25 hover:bg-brand/15'
                : 'bg-bg-subtle dark:bg-[#222227] text-ink-2 hover:text-ink border border-line hover:border-line-strong'"
              @click="openSessionLeadModal"
            >
              <Check v-if="sessionLeadSubmitted" class="w-3 h-3 text-brand shrink-0" :stroke-width="2.4" />
              <span v-else class="w-1.5 h-1.5 rounded-full bg-brand shrink-0" />
              <span class="truncate">{{ sessionLeadChipLabel }}</span>
              <ArrowUpRight class="w-3 h-3 opacity-60 shrink-0" />
            </button>
          </div>

          <form
            class="flex items-end gap-2 rounded-2xl bg-[#F1F1F4] dark:bg-[#232328] ring-1 ring-ink/10 focus-within:ring-ink/20 px-3.5 py-2 transition-shadow"
            @submit.prevent="handleSubmit"
          >
            <textarea
              ref="inputRef"
              v-model="draft"
              rows="1"
              :placeholder="$t('aiWidget.placeholder')"
              :disabled="isStreaming"
              class="block flex-1 bg-transparent text-[16px] sm:text-[14px] text-ink placeholder:text-ink-3 resize-none outline-none leading-[22px] min-h-[32px] max-h-[110px] py-[5px]"
              @keydown.enter.exact.prevent="handleSubmit"
              @input="autoResize"
            />
            <button
              v-if="isStreaming"
              type="button"
              class="w-8 h-8 rounded-xl bg-ink text-bg inline-flex items-center justify-center shrink-0 hover:opacity-85 transition-opacity cursor-pointer"
              :title="$t('aiWidget.stop')"
              :aria-label="$t('aiWidget.stop')"
              @click="stopStreaming"
            >
              <Square class="w-3.5 h-3.5 fill-current" />
            </button>
            <button
              v-else
              type="submit"
              :disabled="!draft.trim()"
              class="w-8 h-8 rounded-xl bg-ink text-bg inline-flex items-center justify-center shrink-0 transition-opacity cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-90"
              :title="$t('aiWidget.send')"
              :aria-label="$t('aiWidget.send')"
            >
              <ArrowUp class="w-4 h-4" :stroke-width="2.2" />
            </button>
          </form>
          <p class="mt-2 -mb-1 text-center text-[11px] text-ink-3 whitespace-nowrap truncate">
            {{ $t('aiWidget.disclaimer') }}
          </p>
        </footer>
      </section>
    </Transition>

    <!-- Bottom-Right Floating Circular Launcher Button (hidden while panel is open) -->
    <div
      v-if="!isOpen"
      class="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex items-center gap-2.5 group"
    >
      <span
        class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface border border-line-strong dt-window-shadow text-[12.5px] font-medium text-ink opacity-0 translate-x-1 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 whitespace-nowrap"
      >
        <span>{{ $t('aiWidget.launcherTooltip') }}</span>
        <span class="px-1.5 py-0.5 rounded bg-bg-subtle border border-line text-[11px] font-semibold text-ink-3">{{ shortcutLabel('I') }}</span>
      </span>

      <button
        type="button"
        class="relative inline-flex items-center justify-center rounded-full border-0 bg-transparent p-0 outline-none cursor-pointer"
        :aria-label="$t('aiWidget.launcherTooltip')"
        aria-expanded="false"
        @click="toggleAssistant"
      >
        <AiMascotAvatar size="fab" interactive idle-float />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { marked } from 'marked'
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  ExternalLink,
  Loader2,
  MessageSquare,
  Minimize2,
  PanelRightOpen,
  QrCode,
  RotateCcw,
  Send,
  Square,
  X,
} from 'lucide-vue-next'
import type { AiChatMessage, AiCitation, AiLeadDraft } from '~/composables/useAiAssistant'

const route = useRoute()
const { t, locale } = useI18n()
const { demoUrl } = useDooSite()
const { shortcutLabel } = useShortcutHint()
const { isOpen: isConsultOpen, openConsult } = useConsultModal()
const {
  isOpen,
  isExpanded,
  messages,
  sessionLeadDraft,
  sessionLeadSubmitted,
  pendingPrompt,
  closeAssistant,
  toggleAssistant,
  toggleExpanded,
  markSessionLeadSubmitted,
  resetMessages,
} = useAiAssistant()

watch(pendingPrompt, (q) => {
  const trimmed = (q || '').trim()
  if (!trimmed) return
  pendingPrompt.value = ''
  nextTick(() => {
    sendQuestion(trimmed)
  })
})

const DEFAULT_DRAWER_WIDTH = 580
const MIN_DRAWER_WIDTH = 420
const MAX_DRAWER_WIDTH = 960

const THINKING_PHRASES_ZH = [
  '正在理解问题…',
  '检索官方文档中…',
  '查阅产品知识库…',
  '整理回答中…',
  '核对相关细节…',
]

const THINKING_PHRASES_EN = [
  'Understanding your question…',
  'Searching official docs…',
  'Checking knowledge base…',
  'Drafting answer…',
  'Verifying details…',
]

const draft = ref('')
const isStreaming = ref(false)
const scrollRef = ref<HTMLElement | null>(null)
const inputRef = ref<HTMLTextAreaElement | null>(null)
const kbTotal = ref<number>(0)
const drawerWidth = ref<number>(DEFAULT_DRAWER_WIDTH)
const isResizing = ref(false)
const isDesktopViewport = ref(false)
const thinkingPhrase = ref(THINKING_PHRASES_ZH[0])
let abortCtrl: AbortController | null = null
let thinkingTimer: ReturnType<typeof setInterval> | null = null

const drawerInlineStyle = computed(() => {
  if (!isExpanded.value || !isDesktopViewport.value) return undefined
  return { width: `min(${drawerWidth.value}px, calc(100vw - 24px))` }
})

let thinkingStep = 0

function startThinkingTicker() {
  stopThinkingTicker()
  const list = locale.value === 'en' ? THINKING_PHRASES_EN : THINKING_PHRASES_ZH
  thinkingStep = 0
  thinkingPhrase.value = list[0] || ''
  thinkingTimer = setInterval(() => {
    const activeList = locale.value === 'en' ? THINKING_PHRASES_EN : THINKING_PHRASES_ZH
    thinkingStep = (thinkingStep + 1) % activeList.length
    thinkingPhrase.value = activeList[thinkingStep] || ''
  }, 2200)
}

function stopThinkingTicker() {
  if (thinkingTimer) {
    clearInterval(thinkingTimer)
    thinkingTimer = null
  }
}

function updateViewportFlag() {
  if (import.meta.client) {
    isDesktopViewport.value = window.innerWidth >= 640
  }
}

function clampDrawerWidth(w: number): number {
  const maxAllowed = import.meta.client ? Math.min(MAX_DRAWER_WIDTH, window.innerWidth - 48) : MAX_DRAWER_WIDTH
  return Math.max(MIN_DRAWER_WIDTH, Math.min(Math.round(w), Math.max(MIN_DRAWER_WIDTH, maxAllowed)))
}

function startDrawerResize(e: PointerEvent) {
  if (!isExpanded.value || !isDesktopViewport.value) return
  e.preventDefault()
  isResizing.value = true
  document.body.style.cursor = 'ew-resize'

  const onMove = (ev: PointerEvent) => {
    drawerWidth.value = clampDrawerWidth(window.innerWidth - ev.clientX - 12)
  }

  const onUp = () => {
    isResizing.value = false
    document.body.style.cursor = ''
    window.removeEventListener('pointermove', onMove)
    window.removeEventListener('pointerup', onUp)
    try {
      localStorage.setItem('dootask-ai-drawer-width', String(drawerWidth.value))
    }
    catch {
      // ignore
    }
  }

  window.addEventListener('pointermove', onMove)
  window.addEventListener('pointerup', onUp)
}

function resetDrawerWidth() {
  drawerWidth.value = DEFAULT_DRAWER_WIDTH
  try {
    localStorage.setItem('dootask-ai-drawer-width', String(DEFAULT_DRAWER_WIDTH))
  }
  catch {
    // ignore
  }
}

const kbSubtitle = computed(() => {
  if (kbTotal.value > 0) {
    return t('aiWidget.subtitleWithCount', { count: kbTotal.value })
  }
  return t('aiWidget.subtitle')
})

const contextSuggestions = computed(() => {
  const path = route.path.toLowerCase()
  const isEn = locale.value === 'en'

  if (path.includes('/price')) {
    return isEn
      ? [
          'Open Source vs. Pro differences?',
          'How does one-time Pro licensing work?',
          'Is offline air-gapped licensing supported?',
          'Can I upgrade from Open Source to Pro?',
        ]
      : [
          '开源版和商业专业版有什么区别？',
          '专业版一次买断包含哪些服务？',
          '支持纯内网离线部署和授权吗？',
          '从开源版升级专业版会丢数据吗？',
        ]
  }

  if (path.includes('/ai')) {
    return isEn
      ? [
          'How to connect local Ollama or DeepSeek?',
          'What can dedicated AI Employees do?',
          'How does MCP tool integration work?',
          'How does AI doc & PPT creation work?',
        ]
      : [
          '怎么接入本地 Ollama 或 DeepSeek？',
          '专属 AI 员工能自动盯项目发晨报吗？',
          '如何在 DooTask 中接入 MCP 工具？',
          'AI 写文档和一键生成 PPT 怎么用？',
        ]
  }

  if (path.includes('/download')) {
    return isEn
      ? [
          'How to deploy DooTask with Docker?',
          'How to upgrade and back up DooTask?',
          'Which desktop & mobile apps are supported?',
          'How to troubleshoot LDAP or notifications?',
        ]
      : [
          '如何用 Docker 一键部署 DooTask？',
          '日常升级和数据库备份怎么做？',
          '支持哪些桌面端和手机端系统？',
          'LDAP 同步或桌面通知异常怎么排查？',
        ]
  }

  if (path.includes('/product')) {
    return isEn
      ? [
          'How does REST API PAT auth work?',
          'How to build a custom Micro-App?',
          'How to configure LDAP and WebDAV?',
          'Which built-in enterprise apps are included?',
        ]
      : [
          '开放 API 怎么用访问令牌鉴权？',
          '怎么用微应用 SDK 开发内部应用？',
          'LDAP 同步和 WebDAV 挂载怎么配？',
          '内置 OKR、审批、CRM 包含哪些功能？',
        ]
  }

  return isEn
    ? [
        'How to self-host DooTask with Docker?',
        'Open Source vs. Pro licensing differences?',
        'Can AI Center use Ollama or DeepSeek?',
        'How do REST API & Micro-App SDK work?',
      ]
    : [
        '如何用 Docker 私有化部署 DooTask？',
        '开源版和专业版有什么区别？',
        'AI 中心支持本地 Ollama 和 DeepSeek 吗？',
        '怎么调用开放 API 或开发微应用？',
      ]
})

function sourceTagLabel(source: AiCitation['source']) {
  if (source === 'appstore') return t('aiWidget.tagApp')
  if (source === 'docs') return t('aiWidget.tagDocs')
  if (source === 'ai-kb') return t('aiWidget.tagKb')
  return t('aiWidget.tagSite')
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

const mdRenderer = new marked.Renderer()
mdRenderer.code = ({ text, lang }) => {
  const safeLang = (lang || '').replace(/[^a-zA-Z0-9_+-]/g, '').slice(0, 20)
  const copyLabel = locale.value === 'en' ? 'Copy' : '复制'
  return `<div class="dt-code-wrap"><div class="dt-code-head"><span>${safeLang || 'code'}</span><button type="button" class="dt-code-copy" data-copy="${encodeURIComponent(text)}">${copyLabel}</button></div><pre><code>${escapeHtml(text)}</code></pre></div>`
}
mdRenderer.table = function (token) {
  const html = marked.Renderer.prototype.table.call(this, token)
  return `<div class="dt-table-wrap">${html}</div>`
}
mdRenderer.link = function ({ href, title, tokens }) {
  const safeHref = /^(https?:\/\/|\/|#)/i.test(href || '') ? href : '#'
  const isExternal = /^https?:\/\//i.test(safeHref)
  const target = isExternal ? ' target="_blank" rel="noopener noreferrer"' : ''
  const titleAttr = title ? ` title="${escapeHtml(title)}"` : ''
  const inner = tokens ? this.parser.parseInline(tokens) : escapeHtml(safeHref)
  return `<a href="${escapeHtml(safeHref)}"${target}${titleAttr}>${inner}</a>`
}
mdRenderer.image = ({ href, title, text }) => {
  if (!/^(https?:\/\/|\/)/i.test(href || '')) return escapeHtml(text || '')
  const titleAttr = title ? ` title="${escapeHtml(title)}"` : ''
  return `<img src="${escapeHtml(href)}" alt="${escapeHtml(text || '')}"${titleAttr} loading="lazy" />`
}

function normalizeMarkdownUrls(raw: string): string {
  if (!raw) return ''
  const parts = raw.split(/(```[\s\S]*?```|`[^`\n]+`)/g)
  const re = /(!?\[[^\]]*\]\([^)\n]+\)|<https?:\/\/[^>\s]+>)|(https?:\/\/[A-Za-z0-9\-._~:/?#[\]@!$&'()*+,;=%]+)/g
  return parts.map((part, idx) => {
    if (idx % 2 === 1) return part
    return part.replace(re, (_full, existing: string | undefined, bare: string | undefined) => {
      if (existing) return existing
      if (!bare) return _full
      let url = bare
      let suffix = ''
      while (/[.,;:!?]$/.test(url)) {
        suffix = url.slice(-1) + suffix
        url = url.slice(0, -1)
      }
      while (url.endsWith(')') && (url.match(/\(/g) || []).length < (url.match(/\)/g) || []).length) {
        suffix = `)${suffix}`
        url = url.slice(0, -1)
      }
      return `[${url}](${url})${suffix}`
    })
  }).join('')
}

function renderMarkdown(raw: string): string {
  if (!raw) return ''
  const html = marked.parse(normalizeMarkdownUrls(raw), {
    renderer: mdRenderer,
    gfm: true,
    breaks: true,
  }) as string
  // Strip any unexpected script/iframe/event attributes as defense-in-depth
  return html
    .replace(/<(script|iframe|object|embed|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/javascript:/gi, '')
}

function hasVisibleMarkdown(raw: string): boolean {
  if (!raw || !raw.trim()) return false
  const html = renderMarkdown(raw)
  if (!html) return false
  const plain = html
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/gi, ' ')
    .trim()
  if (plain.length > 0) return true
  return /<(?:img|hr)\b/i.test(html)
}

function scrollToBottom() {
  nextTick(() => {
    if (scrollRef.value) {
      // With flex-col-reverse, scrollTop = 0 is naturally anchored at the bottom
      scrollRef.value.scrollTop = 0
    }
  })
}

function autoResize() {
  const el = inputRef.value
  if (!el) return
  el.style.height = 'auto'
  el.style.height = `${Math.min(el.scrollHeight, 110)}px`
}

function persistHistory() {
  if (!import.meta.client) return
  try {
    const clean = messages.value
      .filter(m => !m.streaming && m.content)
      .slice(-16)
    sessionStorage.setItem('dootask-ai-history', JSON.stringify(clean))
    if (sessionLeadDraft.value) {
      sessionStorage.setItem('dootask-ai-lead', JSON.stringify({
        draft: sessionLeadDraft.value,
        submitted: sessionLeadSubmitted.value,
      }))
    }
    else {
      sessionStorage.removeItem('dootask-ai-lead')
    }
  }
  catch {
    // ignore
  }
}

function handleMessageAreaClick(e: MouseEvent) {
  const target = e.target as HTMLElement | null
  const copyBtn = target?.closest('.dt-code-copy') as HTMLButtonElement | null
  if (!copyBtn) return
  const encoded = copyBtn.getAttribute('data-copy') || ''
  const text = decodeURIComponent(encoded)
  navigator.clipboard?.writeText(text).then(() => {
    const prev = copyBtn.textContent
    copyBtn.textContent = locale.value === 'en' ? 'Copied' : '已复制'
    setTimeout(() => {
      copyBtn.textContent = prev
    }, 1500)
  }).catch(() => {})
}

function handleSourceClick(e: MouseEvent, url: string) {
  if (url.startsWith('/')) {
    e.preventDefault()
    navigateTo(url)
    if (window.innerWidth < 640) {
      closeAssistant()
    }
  }
}

function stopStreaming() {
  if (abortCtrl) {
    abortCtrl.abort()
    abortCtrl = null
  }
  stopThinkingTicker()
  isStreaming.value = false
  const last = messages.value[messages.value.length - 1]
  if (last && last.streaming) {
    last.streaming = false
  }
  persistHistory()
}

interface InlineLeadForm {
  name: string
  contact: string
  message: string
  website: string
  submitting: boolean
  error: string
}

const leadForms = ref<Record<string, InlineLeadForm>>({})

const sessionLeadChipLabel = computed(() => {
  if (sessionLeadSubmitted.value) return t('aiWidget.leadChipSubmitted')
  const r = sessionLeadDraft.value?.reason
  if (r === 'buy') return t('aiWidget.leadChipBuy')
  if (r === 'custom') return t('aiWidget.leadChipCustom')
  if (r === 'welfare') return t('aiWidget.leadChipWelfare')
  return t('aiWidget.leadChipContact')
})

function openSessionLeadModal() {
  const draftData = sessionLeadDraft.value
  if (!draftData) {
    openConsult('contact', { tab: 'form' })
    return
  }
  // Carry over any name/contact already typed into the first inline card if still unsubmitted
  const inlineMsg = messages.value.find(m => Boolean(m.leadDraft))
  const inlineForm = inlineMsg ? leadForms.value[inlineMsg.id] : undefined
  openConsult(draftData.reason, {
    tab: 'form',
    prefill: {
      name: inlineForm?.name?.trim() || draftData.name || '',
      contact: inlineForm?.contact?.trim() || draftData.contact || '',
      message: draftData.summary || inlineForm?.message?.trim() || '',
      source: 'ai',
    },
  })
}

function leadCardTitle(reason: AiLeadDraft['reason']) {
  if (reason === 'buy') return t('aiWidget.leadTitleBuy')
  if (reason === 'custom') return t('aiWidget.leadTitleCustom')
  if (reason === 'welfare') return t('aiWidget.leadTitleWelfare')
  return t('aiWidget.leadTitleContact')
}

function ensureLeadForm(msg: AiChatMessage): InlineLeadForm {
  if (!leadForms.value[msg.id]) {
    leadForms.value[msg.id] = {
      name: msg.leadDraft?.name || '',
      contact: msg.leadDraft?.contact || '',
      message: msg.leadDraft?.summary || '',
      website: '',
      submitting: false,
      error: '',
    }
  }
  return leadForms.value[msg.id]
}

async function submitAiLead(msg: AiChatMessage) {
  const form = ensureLeadForm(msg)
  form.error = ''
  if (form.contact.trim().length < 3) {
    form.error = t('consult.errorContact')
    return
  }
  if (form.message.trim().length < 2) {
    form.error = t('consult.errorMessage')
    return
  }

  form.submitting = true
  try {
    await $fetch('/api/lead', {
      method: 'POST',
      body: {
        name: form.name.trim(),
        contact: form.contact.trim(),
        message: form.message.trim(),
        reason: msg.leadDraft?.reason || 'contact',
        source: 'ai',
        locale: locale.value === 'en' ? 'en' : 'zh',
        routePath: route.path,
        website: form.website,
      },
    })
    msg.leadSubmitted = true
    markSessionLeadSubmitted()
    persistHistory()
  }
  catch (err) {
    const fetchErr = err as { statusCode?: number, data?: { statusMessage?: string, message?: string } }
    if (fetchErr?.statusCode === 429) {
      form.error = t('consult.errorRateLimit')
    }
    else {
      form.error = fetchErr?.data?.statusMessage || fetchErr?.data?.message || t('consult.errorFailed')
    }
  }
  finally {
    form.submitting = false
  }
}

function handleReset() {
  stopStreaming()
  leadForms.value = {}
  resetMessages()
}

function handleSubmit() {
  const q = draft.value.trim()
  if (!q || isStreaming.value) return
  draft.value = ''
  if (inputRef.value) inputRef.value.style.height = 'auto'
  sendQuestion(q)
}

async function sendQuestion(question: string) {
  const q = question.trim()
  if (!q || isStreaming.value) return

  const userMsg: AiChatMessage = {
    id: `u-${Date.now()}`,
    role: 'user',
    content: q,
  }
  const assistantMsg: AiChatMessage = {
    id: `a-${Date.now() + 1}`,
    role: 'assistant',
    content: '',
    sources: [],
    actions: [],
    streaming: true,
  }

  messages.value.push(userMsg, assistantMsg)
  const targetIdx = messages.value.length - 1
  isStreaming.value = true
  startThinkingTicker()
  scrollToBottom()

  abortCtrl = new AbortController()

  try {
    const historyPayload = messages.value
      .slice(0, -1)
      .filter(m => !m.error && m.content)
      .slice(-10)
      .map(m => ({ role: m.role, content: m.content }))

    const res = await fetch('/api/ai/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: abortCtrl.signal,
      body: JSON.stringify({
        messages: historyPayload,
        locale: locale.value === 'en' ? 'en' : 'zh',
        routePath: route.path,
      }),
    })

    if (!res.ok || !res.body) {
      const errMsg = res.status === 429
        ? t('aiWidget.rateLimited')
        : t('aiWidget.networkError')
      messages.value[targetIdx].content = errMsg
      messages.value[targetIdx].error = true
      messages.value[targetIdx].streaming = false
      isStreaming.value = false
      return
    }

    const reader = res.body.getReader()
    const decoder = new TextDecoder()
    let buffer = ''
    let currentEvent = ''

    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      buffer += decoder.decode(value, { stream: true })
      const lines = buffer.split('\n')
      buffer = lines.pop() || ''

      for (const rawLine of lines) {
        const line = rawLine.trim()
        if (!line) {
          currentEvent = ''
          continue
        }
        if (line.startsWith('event:')) {
          currentEvent = line.slice(6).trim()
          continue
        }
        if (line.startsWith('data:')) {
          const dataStr = line.slice(5).trim()
          try {
            const payload = JSON.parse(dataStr)
            if (currentEvent === 'sources' && Array.isArray(payload.sources)) {
              messages.value[targetIdx].sources = payload.sources
            }
            else if (currentEvent === 'delta' && typeof payload.text === 'string') {
              messages.value[targetIdx].content += payload.text
              if (thinkingTimer && hasVisibleMarkdown(messages.value[targetIdx].content)) {
                stopThinkingTicker()
              }
            }
            else if (currentEvent === 'done') {
              if (Array.isArray(payload.actions)) {
                messages.value[targetIdx].actions = payload.actions
              }
              if (payload.leadDraft && typeof payload.leadDraft.summary === 'string') {
                const incoming = payload.leadDraft as AiLeadDraft
                const prev = sessionLeadDraft.value
                const merged: AiLeadDraft = {
                  reason: incoming.reason || prev?.reason || 'contact',
                  summary: incoming.summary,
                  contact: incoming.contact || prev?.contact,
                  name: incoming.name || prev?.name,
                }
                const alreadyShownInSession = messages.value.some(m => Boolean(m.leadDraft))
                sessionLeadDraft.value = merged
                if (!alreadyShownInSession) {
                  messages.value[targetIdx].leadDraft = merged
                  ensureLeadForm(messages.value[targetIdx])
                }
              }
            }
            else if (currentEvent === 'error' && payload.message) {
              messages.value[targetIdx].content += `\n\n${payload.message}`
              messages.value[targetIdx].error = true
            }
          }
          catch {
            // ignore malformed frame
          }
        }
      }
    }
  }
  catch (err) {
    if ((err as Error)?.name !== 'AbortError') {
      messages.value[targetIdx].content = messages.value[targetIdx].content || t('aiWidget.networkError')
      messages.value[targetIdx].error = true
    }
  }
  finally {
    if (messages.value[targetIdx]) {
      messages.value[targetIdx].streaming = false
    }
    stopThinkingTicker()
    isStreaming.value = false
    abortCtrl = null
    persistHistory()
  }
}

function handleKeydown(e: KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'i') {
    e.preventDefault()
    toggleAssistant()
    if (isOpen.value) {
      nextTick(() => inputRef.value?.focus())
    }
  }
  else if (e.key === 'Escape' && isOpen.value && !isConsultOpen.value) {
    closeAssistant()
  }
}

watch(isOpen, (open) => {
  if (open) {
    nextTick(() => {
      inputRef.value?.focus()
      scrollToBottom()
    })
  }
})

onMounted(async () => {
  updateViewportFlag()
  window.addEventListener('resize', updateViewportFlag)
  window.addEventListener('keydown', handleKeydown)

  try {
    const savedWidth = Number(localStorage.getItem('dootask-ai-drawer-width'))
    if (savedWidth >= MIN_DRAWER_WIDTH) {
      drawerWidth.value = clampDrawerWidth(savedWidth)
    }
  }
  catch {
    // ignore
  }

  try {
    const saved = sessionStorage.getItem('dootask-ai-history')
    if (saved && messages.value.length === 0) {
      const parsed = JSON.parse(saved)
      if (Array.isArray(parsed)) messages.value = parsed
    }
    const savedLead = sessionStorage.getItem('dootask-ai-lead')
    if (savedLead && !sessionLeadDraft.value) {
      const parsedLead = JSON.parse(savedLead) as { draft?: AiLeadDraft, submitted?: boolean }
      if (parsedLead?.draft?.summary) {
        sessionLeadDraft.value = parsedLead.draft
        sessionLeadSubmitted.value = Boolean(parsedLead.submitted)
      }
    }
    else if (!sessionLeadDraft.value) {
      const lastLeadMsg = [...messages.value].reverse().find(m => Boolean(m.leadDraft))
      if (lastLeadMsg?.leadDraft) {
        sessionLeadDraft.value = lastLeadMsg.leadDraft
        sessionLeadSubmitted.value = Boolean(lastLeadMsg.leadSubmitted)
      }
    }
  }
  catch {
    // ignore
  }

  try {
    const status = await $fetch<{ stats?: { total?: number } }>('/api/ai/status')
    if (status?.stats?.total) {
      kbTotal.value = status.stats.total
    }
  }
  catch {
    // ignore
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', updateViewportFlag)
  window.removeEventListener('keydown', handleKeydown)
  stopStreaming()
})
</script>
