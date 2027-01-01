<template>
  <HeroStageShell
    :is-dark="isDark"
    :is-en="isEn"
    :embedded="embedded"
    :show-sidebar="false"
    :show-ai-fab="false"
    active-nav="file"
  >
    <div
      class="doc-window flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-(--hs-surface) text-(--hs-text-2)"
    >
      <!-- Header: macOS traffic lights + filename row + editor controls -->
      <header
        class="relative h-[84px] shrink-0 border-b border-(--hs-separator)"
      >
        <div class="absolute top-[13px] left-[15px] flex items-center gap-[9px]">
          <span
            class="h-[13.5px] w-[13.5px] shrink-0 rounded-full"
            :class="isDark ? 'shadow-[inset_0_0_0_0.5px_rgba(255,255,255,0.22)]' : 'shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.12)]'"
            style="background: radial-gradient(circle at 38% 32%, #FF7B73 0%, #FF5F57 65%, #E0443E 100%)"
          />
          <span
            class="h-[13.5px] w-[13.5px] shrink-0 rounded-full"
            :class="isDark ? 'shadow-[inset_0_0_0_0.5px_rgba(255,255,255,0.22)]' : 'shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.12)]'"
            style="background: radial-gradient(circle at 38% 32%, #FFD35A 0%, #FEBC2E 65%, #DDA01E 100%)"
          />
          <span
            class="h-[13.5px] w-[13.5px] shrink-0 rounded-full"
            :class="isDark ? 'shadow-[inset_0_0_0_0.5px_rgba(255,255,255,0.22)]' : 'shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.12)]'"
            style="background: radial-gradient(circle at 38% 32%, #4BE064 0%, #28C840 65%, #1CA832 100%)"
          />
        </div>

        <div
          class="absolute top-[45.3px] right-[12.83px] left-[12.83px] flex h-[25.67px] items-center justify-between gap-[16px]"
        >
          <div
            class="flex min-w-0 items-center text-[14.67px] leading-[25.67px] font-medium tracking-[-0.021em]"
          >
            <span
              class="mr-[3.67px] shrink-0 whitespace-nowrap transition-colors duration-300"
              :class="diffApplied ? 'text-(--hs-primary-text)' : 'text-(--hs-warning-text)'"
            >
              {{ statusText }}
            </span>
            <span class="truncate text-(--hs-text)">{{ fileName }}</span>
          </div>

          <div class="flex shrink-0 items-center">
            <!-- MD编辑器 | 文本编辑器 -->
            <div class="inline-flex items-center gap-[0.92px]">
              <button
                type="button"
                class="inline-flex h-[25.67px] cursor-default items-center justify-center rounded-l-[5.5px] px-[9.17px] text-[11.92px] leading-none font-normal whitespace-nowrap transition-colors"
                :class="isDark
                  ? 'bg-white/[0.12] text-(--hs-text)'
                  : 'bg-[rgba(8,20,56,0.09)] text-(--hs-text)'"
              >
                {{ isEn ? 'MD Editor' : 'MD编辑器' }}
              </button>
              <button
                type="button"
                class="inline-flex h-[25.67px] cursor-default items-center justify-center rounded-r-[5.5px] bg-(--hs-primary) px-[9.17px] text-[11.92px] leading-none font-normal whitespace-nowrap text-white transition-colors"
              >
                {{ isEn ? 'Text editor' : '文本编辑器' }}
              </button>
            </div>

            <div class="ml-[10.8px] flex items-center">
              <button
                type="button"
                class="inline-flex h-[29.33px] w-[29.33px] cursor-default items-center justify-center rounded-[5.5px] text-(--hs-text-2)"
                :aria-label="isEn ? 'File link' : '文件链接'"
              >
                <Link class="h-[16.5px] w-[16.5px]" :stroke-width="1.75" />
              </button>
              <button
                type="button"
                class="inline-flex h-[29.33px] w-[29.33px] cursor-default items-center justify-center rounded-[5.5px] text-(--hs-text-2)"
                :aria-label="isEn ? 'History' : '历史版本'"
              >
                <Clock class="h-[16.5px] w-[16.5px]" :stroke-width="1.75" />
              </button>
            </div>

            <button
              type="button"
              class="ml-[10.8px] inline-flex h-[25.67px] cursor-default items-center justify-center rounded-[5.5px] bg-(--hs-primary) px-[9.17px] text-[11.92px] leading-none font-normal whitespace-nowrap text-white transition-colors"
            >
              {{ isEn ? 'Save' : '保存' }}
            </button>
          </div>
        </div>
      </header>

      <!-- Rich text toolbar -->
      <div
        class="flex shrink-0 items-center overflow-hidden border-b border-(--hs-separator) pr-[5.2px] pl-[5.16px]"
        :class="isDark ? 'h-[39px]' : 'h-[41.5px]'"
      >
        <template v-for="(group, index) in toolbarGroups" :key="group.key">
          <span
            v-if="index > 0"
            class="mx-[3.67px] h-[14.67px] w-px shrink-0 bg-(--hs-separator)"
          />

          <template v-if="group.kind === 'block'">
            <button
              type="button"
              class="inline-flex h-[29.33px] shrink-0 cursor-default items-center gap-[1.83px] rounded-[3.67px] px-[7.33px] text-[11.92px] leading-none whitespace-nowrap text-(--hs-text-2)"
            >
              {{ isEn ? 'Quote' : '引用' }}
              <ChevronDown
                class="h-[11px] w-[11px] shrink-0 text-(--hs-text-3)"
                :stroke-width="1.75"
              />
            </button>
          </template>

          <template v-else>
            <button
              v-for="item in group.items"
              :key="item.key"
              type="button"
              class="inline-flex h-[29.33px] shrink-0 cursor-default items-center justify-center rounded-[3.67px] text-(--hs-text-2) transition-colors"
              :class="item.dropdown
                ? 'gap-[1.83px] px-[5.5px]'
                : 'w-[29.33px]'"
            >
              <component
                :is="item.icon"
                class="h-[14.67px] w-[14.67px] shrink-0"
                :stroke-width="1.75"
              />
              <ChevronDown
                v-if="item.dropdown"
                class="h-[11px] w-[11px] shrink-0 text-(--hs-text-3)"
                :stroke-width="1.75"
              />
            </button>
          </template>
        </template>
      </div>

      <!-- Document body -->
      <div
        class="min-h-0 flex-1 overflow-hidden px-[12.83px] pt-[11px] pb-[11px]"
      >
        <div class="doc-rich" :class="isDark ? 'doc-rich-dark' : ''">
          <template v-if="isEn">
            <h1>2026 Enterprise Private Deployment &amp; AI Collaboration Roadmap</h1>
            <p>
              Designed for 50–500 seat growth and enterprise teams, focusing on
              private data sovereignty, unified projects &amp; chat, and
              embedded AI employees across daily workflows.
            </p>
            <h2>1. Phased Delivery Milestones</h2>
            <ul>
              <li>
                Phase 1 (Week 1): One-click Docker self-hosting with LDAP / AD
                directory sync and custom workspace branding.
              </li>
              <li>
                Phase 2 (Week 2): Import engineering &amp; delivery Kanban
                boards, Gantt timelines, approval flows, and native
                desktop/mobile clients.
              </li>
              <li>
                Phase 3 (Week 3): Enable AI Center with Project Monitor agents,
                private intranet Ollama models, morning briefings, and AI
                document collaboration.
              </li>
            </ul>
            <h2>2. Target Efficiency Outcomes</h2>
            <blockquote>
              Cut cross-department handoff cycles by 35%, keep 100% of business
              data on company-owned servers, and replace 5 separate per-seat
              SaaS subscriptions.
            </blockquote>
          </template>
          <template v-else>
            <h1>2026 企业私有化交付与 AI 协作落地规划</h1>
            <p>
              本方案面向 50–500 人成长型与中大型企业，围绕 数据私有化主权、项目与沟通一体化
              以及 AI 员工深度嵌入日常工作流 三个核心目标展开。
            </p>
            <h2>一、阶段交付里程碑</h2>
            <ul>
              <li>
                第一阶段（第 1 周）：Docker
                一键私有化部署，完成企业 LDAP / AD
                组织架构同步与自定义品牌 Logo 配置。
              </li>
              <li>
                第二阶段（第 2 周）：导入核心研发与交付项目看板、甘特排期及审批流模板，全员启用桌面端与移动端推送。
              </li>
              <li>
                第三阶段（第 3 周）：启用 AI
                中心，配置项目巡检专员与内网私有 Ollama
                模型，上线每日晨间简报与在线文档协同。
              </li>
            </ul>
            <h2>二、核心效能预期指标</h2>
            <blockquote>
              预计跨部门项目交接周期缩短 35%，核心业务资料 100%
              留存企业自有服务器，彻底替代 5 套按人头续费的分散 SaaS 工具。
            </blockquote>
          </template>

          <!-- AI rewrite result (diff applied): smoothly expands beneath the quote -->
          <div
            class="doc-ai-reveal"
            :class="diffApplied ? 'is-open' : ''"
            :aria-hidden="!diffApplied"
          >
            <div class="doc-ai-reveal-inner">
              <div
                class="mt-[12.83px] max-w-[760px] rounded-[7.33px] border px-[12px] py-[10px]"
                :class="isDark
                  ? 'border-[rgba(132,197,106,0.32)] bg-[rgba(132,197,106,0.10)]'
                  : 'border-[rgba(132,197,106,0.45)] bg-[rgba(132,197,106,0.10)]'"
              >
                <div class="flex items-start gap-[7px]">
                  <Sparkles
                    class="mt-[1.5px] h-[14.67px] w-[14.67px] shrink-0 text-(--hs-primary)"
                    :stroke-width="1.9"
                  />
                  <p class="doc-ai-final m-0! text-[13.5px] leading-[1.65] font-medium text-(--hs-primary-text)">
                    <template v-if="isEn">
                      Full DooTask v2.0 rollout in 15 days · 96.4% on-time
                      delivery · 100% data retained on company-owned servers
                    </template>
                    <template v-else>
                      15 日全量上线 DooTask v2.0 · 按时交付率 96.4% · 数据 100%
                      留存自有服务器
                    </template>
                  </p>
                </div>

                <div
                  class="mt-[8.5px] inline-flex items-center gap-[5.5px] rounded-[5.5px] border px-[8.5px] py-[4.5px] text-[11.92px] leading-none"
                  :class="isDark
                    ? 'border-[rgba(132,197,106,0.28)] bg-[rgba(132,197,106,0.12)] text-(--hs-primary-text)'
                    : 'border-[rgba(132,197,106,0.38)] bg-white/70 text-(--hs-primary-text)'"
                >
                  <CircleCheck
                    class="h-[13px] w-[13px] shrink-0"
                    :stroke-width="2"
                  />
                  <span class="whitespace-nowrap">
                    {{ isEn ? 'Auto-created 3 v2.0 Kanban tasks' : '已自动拆解 3 条 v2.0 看板任务' }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </HeroStageShell>
</template>

<script setup lang="ts">
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  ChevronDown,
  CircleCheck,
  Clock,
  Code,
  Eye,
  Image as ImageIcon,
  IndentDecrease,
  IndentIncrease,
  Italic,
  Link,
  List,
  ListOrdered,
  Maximize2,
  PaintBucket,
  Palette,
  Paperclip,
  Redo2,
  Search,
  Smile,
  Sparkles,
  Table,
  Underline,
  Undo2,
  Video,
  type LucideIcon,
} from 'lucide-vue-next'
import HeroStageShell from './HeroStageShell.vue'

const props = withDefaults(
  defineProps<{
    isDark: boolean
    isEn: boolean
    embedded?: boolean
    diffApplied?: boolean
  }>(),
  {
    embedded: false,
    diffApplied: false,
  },
)

const statusText = computed(() => {
  if (props.diffApplied) return props.isEn ? '[Saved]' : '[已保存]'
  return props.isEn ? '[Not Saved*]' : '[未保存*]'
})

const fileName = computed(() => (props.isEn
  ? '2026_Enterprise_Private_Deployment_AI_Roadmap.text'
  : '2026_企业私有化交付与AI落地规划.text'))

interface ToolItem {
  key: string
  icon: LucideIcon
  dropdown?: boolean
}

interface ToolGroup {
  key: string
  kind?: 'block' | 'tools'
  items?: ToolItem[]
}

const toolbarGroups: ToolGroup[] = [
  {
    key: 'history',
    kind: 'tools',
    items: [
      { key: 'undo', icon: Undo2 },
      { key: 'redo', icon: Redo2 },
    ],
  },
  { key: 'block', kind: 'block' },
  {
    key: 'insert-media',
    kind: 'tools',
    items: [
      { key: 'image', icon: ImageIcon, dropdown: true },
      { key: 'file', icon: Paperclip },
    ],
  },
  {
    key: 'marks',
    kind: 'tools',
    items: [
      { key: 'bold', icon: Bold },
      { key: 'italic', icon: Italic },
      { key: 'underline', icon: Underline },
      { key: 'color', icon: Palette, dropdown: true },
      { key: 'background', icon: PaintBucket, dropdown: true },
    ],
  },
  {
    key: 'align',
    kind: 'tools',
    items: [
      { key: 'align-left', icon: AlignLeft },
      { key: 'align-center', icon: AlignCenter },
      { key: 'align-right', icon: AlignRight },
    ],
  },
  {
    key: 'lists',
    kind: 'tools',
    items: [
      { key: 'ordered', icon: ListOrdered },
      { key: 'bullet', icon: List },
      { key: 'outdent', icon: IndentDecrease },
      { key: 'indent', icon: IndentIncrease },
    ],
  },
  {
    key: 'insert',
    kind: 'tools',
    items: [
      { key: 'link', icon: Link },
      { key: 'emoji', icon: Smile },
      { key: 'video', icon: Video },
      { key: 'code', icon: Code, dropdown: true },
      { key: 'table', icon: Table, dropdown: true },
    ],
  },
  {
    key: 'view',
    kind: 'tools',
    items: [
      { key: 'find', icon: Search },
      { key: 'preview', icon: Eye },
      { key: 'fullscreen', icon: Maximize2 },
    ],
  },
]
</script>

<style scoped>
.doc-window {
  font-family: 'Helvetica Neue', Helvetica, 'PingFang SC', 'Hiragino Sans GB',
    'Microsoft YaHei', Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.doc-rich {
  font-size: 12.83px;
  line-height: 1.625;
  color: var(--hs-text-2);
  word-break: break-all;
}

.doc-rich h1 {
  margin: 0.67em 0;
  font-size: 2em;
  font-weight: bold;
  letter-spacing: -0.01em;
  color: var(--hs-text-2);
}

.doc-rich h2 {
  margin: 0.83em 0;
  font-size: 1.5em;
  font-weight: bold;
  letter-spacing: 0.016em;
  color: var(--hs-text-2);
}

.doc-rich p {
  margin: 0.3em 0;
  letter-spacing: -0.008em;
}

.doc-rich ul {
  margin: 1em 0;
  padding-left: 3em;
  list-style: none;
}

.doc-rich li {
  position: relative;
  margin: 0.25em 0;
  letter-spacing: -0.01em;
}

.doc-rich li::before {
  content: '';
  position: absolute;
  top: 0.72em;
  left: -0.98em;
  width: 3.8px;
  height: 3.8px;
  border-radius: 50%;
  background: currentColor;
}

.doc-rich blockquote {
  margin: 1.2em 0 1em;
  padding-left: 1em;
  border-left: 2.75px solid var(--hs-border);
  color: var(--hs-text-2);
}

.doc-rich-dark {
  transform: scaleY(0.95);
  transform-origin: left top;
}

.doc-ai-reveal {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition:
    grid-template-rows 0.5s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.35s ease;
}

.doc-ai-reveal.is-open {
  grid-template-rows: 1fr;
  opacity: 1;
}

.doc-ai-reveal-inner {
  overflow: hidden;
}

.doc-ai-reveal:not(.is-open) .doc-ai-reveal-inner > div {
  transform: translateY(-6px);
}

.doc-ai-reveal-inner > div {
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}
</style>
