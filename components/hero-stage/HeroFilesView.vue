<template>
  <HeroStageShell
    :is-dark="isDark"
    :is-en="isEn"
    :embedded="embedded"
    :demo-hover-target="demoHoverTarget"
    active-nav="file"
    @switch-tab="emit('switchTab', $event)"
  >
    <div class="flex min-h-0 flex-1 flex-col">
      <!-- Header (FilePage.vue titlebar-area mx-8 mt-8 mb-4) -->
      <div class="flex shrink-0 items-center pl-[29.33px] pr-[26.67px] pt-[29.33px] pb-[14.67px]">
        <h1 class="text-[25.67px] leading-[33.33px] font-semibold tracking-[-0.01em] text-(--hs-text)">
          {{ isEn ? 'File' : '文件' }}
        </h1>

        <div class="ml-auto flex shrink-0 items-center gap-[16.5px]">
          <!-- Search input (DooInput w-40 [--input-height:32px] [--input-radius:16px] [--input-padding:14px]) -->
          <div
            class="flex h-[29.33px] w-[146.67px] shrink-0 items-center gap-[5.5px] rounded-[14.67px] px-[12.83px] text-[12.83px]"
            :class="isDark
              ? 'bg-white/[0.08] text-[#5C5C60]'
              : 'bg-[rgba(8,20,56,0.06)] text-[#BBBFC4]'"
          >
            <span class="min-w-0 flex-1 truncate whitespace-nowrap">{{ isEn ? 'Search name' : '搜索名称' }}</span>
            <Search class="h-[14.67px] w-[14.67px] shrink-0" :stroke-width="1.75" :class="isDark ? 'text-[#98989D]' : 'text-[#8F959E]'" />
          </div>

          <!-- New (DooButton circle default: 32px, bg-fill-button, text-text) -->
          <button
            type="button"
            :aria-label="isEn ? 'New' : '新建'"
            class="flex h-[29.33px] w-[29.33px] shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors"
            :class="isDark
              ? 'bg-white/[0.12] text-[#F2F2F2] hover:bg-white/[0.16]'
              : 'bg-[rgba(8,20,56,0.09)] text-[#1F2329] hover:bg-[rgba(8,20,56,0.13)]'"
          >
            <Plus class="h-[14.75px] w-[14.75px]" :stroke-width="2" />
          </button>

          <!-- More (DooDropdown trigger DooButton circle) -->
          <button
            type="button"
            :aria-label="isEn ? 'More' : '更多'"
            class="flex h-[29.33px] w-[29.33px] shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors"
            :class="isDark
              ? 'bg-white/[0.12] text-[#F2F2F2] hover:bg-white/[0.16]'
              : 'bg-[rgba(8,20,56,0.09)] text-[#1F2329] hover:bg-[rgba(8,20,56,0.13)]'"
          >
            <Ellipsis class="h-[14.75px] w-[14.75px]" :stroke-width="2" />
          </button>
        </div>
      </div>

      <!-- Boards + ViewSwitch (FilePage.vue mx-8 mb-1 flex items-center) -->
      <div class="mt-[2px] flex shrink-0 items-center pl-[29.33px] pr-[26.67px] pb-[3.67px]">
        <div class="flex items-end gap-[22px]">
          <button
            v-for="tab in boards"
            :key="tab.key"
            type="button"
            class="relative shrink-0 cursor-pointer px-[1.83px] pt-[3.67px] pb-[9.33px] text-[13.75px] leading-[20.63px] font-medium whitespace-nowrap transition-colors duration-200"
            :class="activeBoard === tab.key
              ? (isDark ? 'text-[#F2F2F2]' : 'text-[#1F2329]') + ' after:absolute after:inset-x-0 after:bottom-0 after:h-[1.83px] after:rounded-[1.83px] after:bg-(--hs-primary)'
              : (isDark ? 'text-[#AEAEB2] hover:text-[#F2F2F2]' : 'text-[#646A73] hover:text-[#1F2329]')"
            @click="activeBoard = tab.key"
          >
            {{ isEn ? tab.en : tab.zh }}
          </button>
        </div>

        <!-- ViewSwitch.vue: 2 × 32px, h-30 rounded-md bg-surface-raised, selected half primary/10 + border-primary -->
        <div
          class="relative ml-auto flex h-[27.5px] w-[58.67px] shrink-0 items-center rounded-[5.5px]"
          :class="isDark ? 'bg-[#28282B]' : 'bg-white'"
        >
          <span
            class="pointer-events-none absolute inset-y-0 w-1/2 rounded-[5.5px] border border-(--hs-primary) bg-[color-mix(in_srgb,var(--hs-primary)_10%,transparent)] transition-[left] duration-200"
            :class="viewMode === 'table' ? 'left-1/2' : 'left-0'"
          />
          <button
            v-for="m in viewModes"
            :key="m.key"
            type="button"
            :aria-label="isEn ? m.en : m.zh"
            class="relative z-1 flex h-full w-1/2 cursor-pointer items-center justify-center transition-colors"
            :class="viewMode === m.key
              ? 'text-(--hs-primary)'
              : (isDark ? 'text-[#AEAEB2] hover:text-[#F2F2F2]' : 'text-[#646A73] hover:text-[#1F2329]')"
            @click="viewMode = m.key"
          >
            <component :is="m.icon" class="h-[15.58px] w-[15.58px]" :stroke-width="1.75" />
          </button>
        </div>
      </div>

      <!-- Grid (FilePage.vue gridBox: px-5 mt-4 pb-5; FileGrid.vue: grid auto-fill 100px gap-x-3 gap-y-0.5) -->
      <div class="relative mt-[14.67px] min-h-0 flex-1 overflow-auto pl-[18.72px] pr-[15.96px] pb-[18.33px]">
        <ul class="grid grid-cols-[repeat(auto-fill,91.67px)] justify-between gap-x-[11px] gap-y-[2.83px]">
          <li
            v-for="file in files"
            :key="file.key"
            class="h-[113.67px] w-[91.67px]"
          >
            <div
              :data-demo-target="file.key === 'plan' ? 'file-plan-doc' : undefined"
              class="group relative flex h-full cursor-pointer flex-col items-center justify-between rounded-[4.58px] transition-colors hover:bg-[var(--hs-fill)]"
              :class="file.key === 'plan' && demoHoverTarget === 'file-plan-doc'
                ? 'bg-(--hs-primary-soft) ring-1 ring-inset ring-(--hs-primary)'
                : ''"
            >
              <!-- File icon container (size-16 mt-3) + shared badge (size-5 bottom-0 right-0 scale-90) -->
              <div class="relative mt-[11px] h-[58.67px] w-[58.67px] shrink-0">
                <svg
                  class="absolute inset-0 h-full w-full"
                  viewBox="0 0 1024 1024"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <g :transform="svgTransform(file)">
                    <path
                      v-for="(p, pi) in iconPaths(file)"
                      :key="pi"
                      :d="p.d"
                      :fill="p.fill"
                      :fill-opacity="p.opacity"
                      :opacity="p.groupOpacity"
                    />
                  </g>
                </svg>
                <span
                  v-if="file.share"
                  class="absolute right-0 bottom-0 flex h-[18.33px] w-[18.33px] scale-90 items-center justify-center rounded-full bg-(--hs-primary) text-white"
                >
                  <Users class="h-[14.67px] w-[14.67px]" :stroke-width="1.75" />
                </span>
              </div>

              <!-- File name (mt-[11px] mb-[5px] px-1 text-[12px] leading-4 line-clamp-2 break-all) -->
              <div
                class="mt-[11.08px] mb-[4.58px] line-clamp-2 w-full flex-1 px-[3.67px] text-center text-[11px] leading-[14.67px] break-all text-(--hs-text-2)"
                :class="isEn && file.key === 'ai-arch' ? 'tracking-[-0.05px]' : ''"
                :title="isEn ? file.en : file.zh"
              >
                {{ isEn ? file.en : file.zh }}
              </div>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </HeroStageShell>
</template>

<script setup lang="ts">
import { Ellipsis, LayoutGrid, Menu, Plus, Search, Users } from 'lucide-vue-next'
import HeroStageShell from './HeroStageShell.vue'
import type { HeroViewTab } from './types'

const props = withDefaults(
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

const activeBoard = ref<'mine' | 'shared' | 'collaboration'>('mine')
const viewMode = ref<'block' | 'table'>('block')

const boards = [
  { key: 'mine' as const, zh: '我的文件', en: 'My Files' },
  { key: 'shared' as const, zh: '共享文件', en: 'Shared Files' },
  { key: 'collaboration' as const, zh: '协作文件', en: 'Collaboration files' },
]

const viewModes = [
  { key: 'block' as const, zh: '宫格', en: 'Grid', icon: LayoutGrid },
  { key: 'table' as const, zh: '列表', en: 'List', icon: Menu },
]

type FileKind = 'folder' | 'folder-share' | 'drawio' | 'ppt' | 'excel' | 'document' | 'txt' | 'code' | 'mind' | 'pdf' | 'word'

interface FileItem {
  key: string
  zh: string
  en: string
  kind: FileKind
  share: boolean
}

const allFiles: FileItem[] = [
  { key: 'design-assets', zh: '产品设计资产', en: 'Design Assets', kind: 'folder-share', share: true },
  { key: 'meeting-notes', zh: '会议纪要归档', en: 'Meeting Notes', kind: 'folder', share: false },
  { key: 'success-plans', zh: '客户成功方案库', en: 'Customer Playbooks', kind: 'folder-share', share: true },
  { key: 'dev-specs', zh: '研发架构与规范', en: 'Engineering Specs', kind: 'folder-share', share: true },
  { key: 'ai-arch', zh: 'AI 员工系统架构流程图.drawio', en: 'AI Employee Architecture.drawio', kind: 'drawio', share: true },
  { key: 'launch-deck', zh: 'DooTask v2.0 产品发布方案.pptx', en: 'DooTask v2.0 Launch Deck.pptx', kind: 'ppt', share: true },
  { key: 'q4-budget', zh: 'Q4 研发排期与预算表.xlsx', en: 'Q4 Roadmap & Budget.xlsx', kind: 'excel', share: true },
  { key: 'plan', zh: 'v2.0 上线核对清单.md', en: 'v2.0 Release Checklist.md', kind: 'document', share: true },
  { key: 'theme-tokens', zh: '主题色板样式配置.css', en: 'Theme Token Styles.css', kind: 'code', share: true },
  { key: 'roadmap-mind', zh: '产品年度路线思维导图.mind', en: 'Annual Product Mindmap.mind', kind: 'mind', share: true },
  { key: 'brand-pdf', zh: '品牌设计系统色板手册.pdf', en: 'Design System Guide.pdf', kind: 'pdf', share: true },
  { key: 'window-spec', zh: '微应用窗口协议 v2 规范.docx', en: 'Microapp Protocol v2 Spec.docx', kind: 'word', share: true },
]

const zhOrder = ['design-assets', 'meeting-notes', 'success-plans', 'dev-specs', 'ai-arch', 'launch-deck', 'q4-budget', 'plan', 'theme-tokens', 'roadmap-mind', 'brand-pdf', 'window-spec']
const enOrder = ['success-plans', 'design-assets', 'dev-specs', 'meeting-notes', 'ai-arch', 'roadmap-mind', 'brand-pdf', 'launch-deck', 'window-spec', 'q4-budget', 'theme-tokens', 'plan']
const files = computed<FileItem[]>(() => {
  const map = new Map(allFiles.map(file => [file.key, file]))
  return (props.isEn ? enOrder : zhOrder).map(key => map.get(key)!).filter(Boolean)
})

interface IconPath {
  d: string
  fill: string
  opacity?: number
  groupOpacity?: number
}

const FOLD_F = 'M631.8,352.1h154L553.8,120v154.1C553.9,317.1,588.8,351.9,631.8,352.1'
const FOLD_M = 'M628.8,352.1h154L550.8,120v154.1C550.9,317.1,585.8,351.9,628.8,352.1'
const PAPER = 'M270,120c-43,0.1-77.9,35-78,78v624c0.1,43,35,77.9,78,78h468c43-0.1,77.9-35,78-78V352.1L584,120H270z'
const PAPER_MIND = 'M267,120c-43,0.1-77.9,35-78,78v624c0.1,43,35,77.9,78,78h468c43-0.1,77.9-35,78-78V352.1L581,120H267z'
const PAPER_TXT = 'M278,122c-43,0.1-77.9,35-78,78v624c0.1,43,35,77.9,78,78h468c43-0.1,77.9-35,78-78V354.1L592,122H278z'

const DRAWIO_GLYPHS = [
  'M363.3,683.7c-2.1,0-4.2-0.8-5.7-2.4l-39-39c-3.2-3.2-3.2-8.3,0-11.5l39-39c3-3,8.4-3,11.5,0l39,39c1.5,1.5,2.4,3.6,2.4,5.7c0,2.2-0.9,4.2-2.4,5.7l-39,39C367.4,682.9,365.4,683.7,363.3,683.7z M335.8,636.6l27.5,27.5l27.5-27.5l-27.5-27.5L335.8,636.6z',
  'M558.3,664.2h-92.9c-4.5,0-8.1-3.6-8.1-8.1v-39c0-4.5,3.6-8.1,8.1-8.1h92.9c4.5,0,8.1,3.6,8.1,8.1v39C566.4,660.5,562.8,664.2,558.3,664.2z M473.5,647.9h76.7v-22.8h-76.7V647.9z',
  'M558.3,754.5h-92.9c-4.5,0-8.1-3.6-8.1-8.1v-39c0-4.5,3.6-8.1,8.1-8.1h92.9c4.5,0,8.1,3.6,8.1,8.1v39C566.4,750.9,562.8,754.5,558.3,754.5z M473.5,738.3h76.7v-22.8h-76.7V738.3z',
  'M382.8,531.9c0,10.8-8.7,19.5-19.5,19.5s-19.5-8.7-19.5-19.5c0-10.8,8.7-19.5,19.5-19.5S382.8,521.1,382.8,531.9',
  'M363.3,559.5c-15.2,0-27.6-12.4-27.6-27.6s12.4-27.6,27.6-27.6s27.6,12.4,27.6,27.6S378.5,559.5,363.3,559.5z M363.3,520.5c-6.3,0-11.4,5.1-11.4,11.4s5.1,11.4,11.4,11.4s11.4-5.1,11.4-11.4S369.5,520.5,363.3,520.5z',
  'M363.3,605.7c-4.5,0-8.1-3.6-8.1-8.1v-85.2c0-4.5,3.6-8.1,8.1-8.1s8.1,3.6,8.1,8.1v85.2C371.4,602.1,367.8,605.7,363.3,605.7z',
  'M464.2,644.7h-62c-4.5,0-8.1-3.6-8.1-8.1s3.6-8.1,8.1-8.1h62c4.5,0,8.1,3.6,8.1,8.1S468.7,644.7,464.2,644.7z',
  'M363.3,735c-4.5,0-8.1-3.6-8.1-8.1v-51.3c0-4.5,3.6-8.1,8.1-8.1s8.1,3.6,8.1,8.1v51.3C371.4,731.4,367.8,735,363.3,735z',
  'M464.2,735H363.7c-4.5,0-8.1-3.6-8.1-8.1s3.6-8.1,8.1-8.1h100.5c4.5,0,8.1,3.6,8.1,8.1S468.7,735,464.2,735z',
]

const PDF_GLYPHS = [
  'M541.4,693.4c-0.3,0-0.6,0-0.9-0.1c-24.1-2.7-46.6-12.3-65.2-27.9c-0.5-0.2-0.9-0.5-1.3-0.7c-13.2-9.8-25.5-20.9-36.6-32.9c-6.5-7.1-12.7-14.7-18.4-22.5c-22.5-30.5-35.1-62.8-33.9-86.3c0.1-5.5,1.7-11.2,4.7-16.1c2.3-3.9,7.3-5.1,11.1-2.8c3.9,2.3,5.1,7.3,2.8,11.1c-1.5,2.5-2.3,5.4-2.4,8.4c-1.1,19.8,10.7,48.9,30.7,76.1c5.4,7.4,11.1,14.5,17.2,21.1c10.1,10.9,21.2,21,33.2,30c0.7,0.3,1.4,0.7,2,1.2c16.3,14.1,36.3,22.8,57.7,25.1c4.5,0.5,7.7,4.5,7.2,9C549,690.3,545.5,693.4,541.4,693.4z',
  'M353.9,750.1c-2.3,0-4.5-0.9-6.1-2.8c-3-3.4-2.6-8.5,0.7-11.5c0.7-0.6,1.3-1.3,1.9-1.9c13.8-16.6,26-34.9,36.1-54.2c0.4-0.7,0.8-1.3,1.3-1.9c6.5-13,12-25.2,16.9-37.3c5-12.4,9.3-25.3,13-38.2c8.5-25.7,12.4-52,11.7-78.7c0-2.2-0.4-4.1-1.1-5.9c-1.7-4.1,0.2-8.9,4.3-10.6c4.1-1.8,8.9,0.2,10.6,4.3c1.6,3.8,2.4,7.9,2.4,12.1c0.7,28.3-3.4,56.5-12.4,83.6c-3.7,13.1-8.3,26.5-13.5,39.5c-5.3,13.1-11.4,26.4-18.5,40.5c-0.4,0.8-0.9,1.5-1.5,2.1c-10.4,19.6-22.9,38.2-37.1,55.3c-1.2,1.4-2.3,2.5-3.6,3.6C357.7,749.4,355.8,750.1,353.9,750.1z M394.2,683.5h0.1H394.2z',
  'M329.6,723.5c-2.2,0-4.4-0.9-6-2.6c-3-3.3-2.8-8.4,0.5-11.5c2.3-2.1,4.8-3.9,7.6-5.3c18.5-11,38.7-20.6,59.4-28.3c0.5-0.2,0.9-0.3,1.4-0.4c9.6-3.8,20.5-7.6,35.3-12.2c19.1-5.9,35.3-10.1,49.5-13c0.4-0.1,0.7-0.1,1.1-0.1c20.4-4.4,41.2-6.8,62-7.1h1.9c4.5,0,8.1,3.6,8.1,8.1s-3.6,8.1-8.1,8.1h-1.8c-19.9,0.3-39.9,2.6-59.5,6.9c-0.6,0.1-1.2,0.2-1.7,0.2c-12.5,2.6-28.2,6.8-46.8,12.5c-14.9,4.7-25.8,8.4-35.2,12.2c-0.6,0.2-1.2,0.4-1.8,0.5c-19.4,7.3-38.3,16.3-56.1,26.9c-1.9,1-3.2,1.9-4.4,3C333.5,722.8,331.6,723.5,329.6,723.5z',
  'M436,522.7c-3.1,0-6.1-1.8-7.5-4.9c-2.2-5.1-7.2-8.4-12.8-8.4c0,0-0.1,0-0.2,0c-4.8,0-9.2,2.3-11.9,6.2c-2.5,3.7-7.6,4.7-11.3,2.1c-3.7-2.5-4.7-7.6-2.1-11.3c5.7-8.3,15.1-13.3,25.2-13.3c0.1,0,0.2,0,0.4,0c12,0,22.8,7.1,27.6,18.2c1.8,4.1-0.1,8.9-4.2,10.7C438.1,522.5,437,522.7,436,522.7z',
  'M342.7,754.5c-0.1,0-0.2,0-0.3,0c-7.5-0.1-14-2.9-18.8-7.9s-7.5-11.6-7.4-18.5c-0.1-6.8,2.7-13.6,7.7-18.5c3.2-3.1,8.4-3.1,11.5,0.1c3.1,3.2,3.1,8.3-0.1,11.5c-1.9,1.8-2.9,4.4-2.9,6.9c-0.1,5.6,4.3,10.1,9.7,10.2c2.6,0.2,4.8-0.8,6.4-2.3c3.3-3,8.4-2.8,11.5,0.5c3,3.3,2.8,8.4-0.5,11.5C354.9,752.2,349,754.5,342.7,754.5z',
  'M541.6,693.4l-0.1-16.2c4.8,0,8.7-3.9,8.7-8.7c0.1-4.9-3.6-8.9-8.3-9.2c-4.5-0.3-7.9-4.1-7.6-8.6c0.3-4.5,4.1-8,8.6-7.6c13.4,0.9,23.8,12.1,23.6,25.5C566.5,682.1,555.3,693.3,541.6,693.4z',
]

const MIND_GLYPHS = [
  'M428.5,670.7c-22.8,0-41.3-18.5-41.3-41.3s18.5-41.3,41.3-41.3s41.3,18.5,41.3,41.3S451.2,670.7,428.5,670.7z M428.5,604.4c-13.8,0-25,11.2-25,25s11.2,25,25,25s25-11.2,25-25S442.3,604.4,428.5,604.4z',
  'M465.3,571.2c-18.5,0-33.5-15-33.5-33.5s15-33.5,33.5-33.5s33.5,15,33.5,33.5S483.8,571.2,465.3,571.2z M465.3,520.5c-9.5,0-17.2,7.7-17.2,17.2s7.7,17.2,17.2,17.2s17.2-7.7,17.2-17.2S474.8,520.5,465.3,520.5z',
  'M346.6,572.6c-18.5,0-33.5-15-33.5-33.5s15-33.5,33.5-33.5s33.5,15,33.5,33.5S365.1,572.6,346.6,572.6z M346.6,521.9c-9.5,0-17.2,7.7-17.2,17.2s7.7,17.2,17.2,17.2s17.2-7.7,17.2-17.2S356.1,521.9,346.6,521.9z',
  'M346.6,746.4c-18.5,0-33.5-15-33.5-33.5s15-33.5,33.5-33.5s33.5,15,33.5,33.5S365.1,746.4,346.6,746.4z M346.6,695.7c-9.5,0-17.2,7.7-17.2,17.2s7.7,17.2,17.2,17.2s17.2-7.7,17.2-17.2S356.1,695.7,346.6,695.7z',
  'M478.9,754.5c-18.5,0-33.5-15-33.5-33.5s15-33.5,33.5-33.5s33.5,15,33.5,33.5S497.4,754.5,478.9,754.5z M478.9,703.8c-9.5,0-17.2,7.7-17.2,17.2s7.7,17.2,17.2,17.2s17.2-7.7,17.2-17.2S488.4,703.8,478.9,703.8z',
  'M529.9,667.1c-18.5,0-33.5-15-33.5-33.5s15-33.5,33.5-33.5s33.5,15,33.5,33.5S548.4,667.1,529.9,667.1z M529.9,616.3c-9.5,0-17.2,7.7-17.2,17.2s7.7,17.2,17.2,17.2s17.2-7.7,17.2-17.2S539.4,616.3,529.9,616.3z',
  'M400.2,618.9c-2.5,0-4.9-1.1-6.5-3.2l-33.3-44.4c-2.7-3.6-2-8.7,1.6-11.4s8.7-2,11.4,1.6l33.3,44.4c2.7,3.6,2,8.7-1.6,11.4C403.6,618.3,401.9,618.9,400.2,618.9z',
  'M470.5,704.3c-2.5,0-5-1.2-6.6-3.4l-23.2-32.4c-2.6-3.7-1.8-8.7,1.9-11.3c3.7-2.6,8.7-1.8,11.3,1.9l23.2,32.4c2.6,3.7,1.8,8.7-1.9,11.3C473.7,703.8,472.1,704.3,470.5,704.3z',
  'M504.6,641.7h-41.8c-4.5,0-8.1-3.6-8.1-8.1s3.6-8.1,8.1-8.1h41.8c4.5,0,8.1,3.6,8.1,8.1S509.1,641.7,504.6,641.7z',
  'M446.2,604.5c-1.4,0-2.8-0.3-4-1.1c-3.9-2.2-5.2-7.2-3-11.1l19.2-33.3c2.2-3.9,7.2-5.2,11.1-3s5.2,7.2,3,11.1l-19.2,33.3C451.7,603.1,449,604.5,446.2,604.5z',
  'M364.5,700.5c-2.2,0-4.5-0.9-6.1-2.8c-3-3.4-2.6-8.5,0.7-11.5l38.7-34.1c3.4-3,8.5-2.7,11.5,0.7s2.6,8.5-0.7,11.5l-38.7,34.1C368.3,699.9,366.4,700.5,364.5,700.5z',
]

const FOLDER_BACK_A = 'M224,752.4h576.1c35.3-0.1,63.9-28.7,64-64V299.8c-0.1-35.3-28.7-63.9-64-64H224c-35.3,0.1-63.9,28.7-64,64v388.6C160.1,723.7,188.7,752.3,224,752.4'
const FOLDER_BODY = 'M842.7,871.6H181.3c-47.1,0-85.3-38.2-85.3-85.3V252.8c0-47.1,38.2-85.3,85.3-85.3h268.5c36.6,0,69.1,23.3,80.9,58l24.1,71.4c11.7,34.7,44.3,58,80.9,58h206.6c47.1,0,85.3,38.1,85.3,85.2l0.5,346C928,833.3,889.8,871.6,842.7,871.6L842.7,871.6'
const FOLDER_PERSON = 'M532.8,586c28.4-15.1,47.3-45.4,47.3-79.5c0-51.1-41.7-90.9-90.9-90.9c-51.1,0-90.9,41.7-90.9,90.9c0,34.1,18.9,62.5,45.4,79.5c-62.5,18.9-109.8,72-115.5,140.1c0,5.7,3.8,9.5,9.5,9.5h303c5.7,0,9.5-5.7,9.5-9.5C642.7,659.8,595.3,604.9,532.8,586z M614.3,565.1c18.9-11.4,32.2-32.2,32.2-56.8c0-34.1-24.6-60.6-56.8-64.4c11.4,18.9,17,39.8,17,62.5c0,26.5-9.5,51.1-22.7,70.1c36,20.8,64.4,54.9,79.5,92.8H690c3.8,0,5.7-3.8,5.7-7.6C691.9,616.3,659.7,576.5,614.3,565.1z'

const PPT_GLYPH = 'M510.2,555.6c-3.4-8.4-8.9-15.7-16-21.3c-7.2-5.4-15.6-8.9-24.5-10.4c-9.7-1.6-19.4-2.3-29.2-2.1h-74V737h30.8v-85.1h45.4c27.4,0,46.8-6.6,57.5-19.6c10.8-13.3,16.5-30,16-47.1C516.3,575,514.2,564.9,510.2,555.6 M484.6,586.1c0.6,9.6-2.8,19-9.3,26c-9.2,7-20.7,10.3-32.3,9.1h-45.8v-68.9h45.2c7.5-0.3,15,0.2,22.4,1.7c5.9,1.8,11,5.8,14.2,11.2C482.9,571.5,484.8,578.7,484.6,586.1'
const EXCEL_GLYPH = 'M351.8,735.6l69.8-110.4l-64.6-102h40.5l29.3,49.8c5.5,9.5,9.9,17.4,13.4,23.8c5.3-8.8,10.1-16.6,14.5-23.4l32.2-50.2h38.7l-66.1,100l71.1,112.4h-39.7l-39.2-66l-10.4-17.8l-50.2,83.7h-39.3V735.6z'
const WORD_GLYPH = 'M368.7,735.8l-58.5-212.4h33.4L374,646l11.3,45.6c0.5-2.3,3.8-16.9,9.9-43.8l30.4-124.4h33.3l28.6,123.2l9.5,40.6l11-41l32.8-122.8h31.6l-59.8,212.4H479l-30.4-127.1l-7.4-36.2l-38.6,163.3H368.7z'
const CODE_GLYPHS = [
  'M297.2,668.8v-17.1l98.6-41.6v18.2l-78.2,32.1l78.2,32.4V711L297.2,668.8z',
  'M407.3,736.4l43.2-154h14.6l-43.1,154H407.3z',
  'M575.1,668.8l-98.6,42.1v-18.2l78.1-32.4l-78.1-32.1V610l98.6,41.6V668.8z',
]
const DOC_GLYPHS = [
  'M480.3,754.9h-156c-4.5,0-8.1-3.6-8.1-8.1s3.6-8.1,8.1-8.1h156c4.5,0,8.1,3.6,8.1,8.1S484.8,754.9,480.3,754.9z',
  'M558.3,676.5h-234c-4.5,0-8.1-3.6-8.1-8.1s3.6-8.1,8.1-8.1h234c4.5,0,8.1,3.6,8.1,8.1S562.8,676.5,558.3,676.5z',
  'M558.3,598.5h-234c-4.5,0-8.1-3.6-8.1-8.1s3.6-8.1,8.1-8.1h234c4.5,0,8.1,3.6,8.1,8.1S562.8,598.5,558.3,598.5z',
  'M558.3,520.5h-234c-4.5,0-8.1-3.6-8.1-8.1s3.6-8.1,8.1-8.1h234c4.5,0,8.1,3.6,8.1,8.1C566.4,516.9,562.8,520.5,558.3,520.5z',
]
const TXT_GLYPHS = [
  'M345.4,698.9V598.4h-35.9V578h96.1v20.5h-35.8V699L345.4,698.9L345.4,698.9z',
  'M409.1,698.9l41.3-63.1L413,578h28.6l24.3,38.9l23.8-38.9H518l-37.6,58.8l41.3,62.2h-29.5l-26.8-41.8L438.5,699L409.1,698.9L409.1,698.9z',
  'M561.4,698.9V598.4h-35.9V578h96.1v20.5h-35.8V699L561.4,698.9L561.4,698.9z',
]

function svgTransform(file: FileItem) {
  if (file.kind === 'folder' || file.kind === 'folder-share') return undefined
  return file.kind === 'mind' ? 'translate(7.75 2)' : 'translate(8 2)'
}

function folderIcon(share: boolean): IconPath[] {
  const body = props.isDark ? '#E6A82E' : '#FFCF5C'
  const accent = props.isDark ? '#CC8829' : '#F9B552'
  const paths: IconPath[] = [
    { d: FOLDER_BACK_A, fill: accent },
    { d: FOLDER_BODY, fill: body },
  ]
  if (share) {
    paths.push({ d: FOLDER_PERSON, fill: accent })
  }
  return paths
}

function paperIcon(color: string, glyphs: string[], fold = FOLD_F): IconPath[] {
  return [
    { d: PAPER, fill: color },
    { d: fold, fill: '#FFFFFF', opacity: 0.4 },
    ...glyphs.map(d => ({ d, fill: '#FFFFFF' })),
  ]
}

function iconPaths(file: FileItem): IconPath[] {
  const dark = props.isDark
  switch (file.kind) {
    case 'folder':
      return folderIcon(false)
    case 'folder-share':
      return folderIcon(true)
    case 'drawio':
      return [
        { d: PAPER, fill: '#434343' },
        { d: FOLD_F, fill: '#FFFFFF', opacity: 0.4 },
        ...DRAWIO_GLYPHS.map(d => ({ d, fill: '#FFFFFF' })),
      ]
    case 'ppt':
      return paperIcon(dark ? '#CC7356' : '#FF8F6B', [PPT_GLYPH])
    case 'excel':
      return paperIcon(dark ? '#26915F' : '#33C481', [EXCEL_GLYPH])
    case 'word':
      return paperIcon(dark ? '#3282BA' : '#41A5EE', [WORD_GLYPH])
    case 'document':
      return paperIcon(dark ? '#3A6ACC' : '#447AF9', DOC_GLYPHS)
    case 'code':
      return paperIcon(dark ? '#3661C7' : '#447AF9', CODE_GLYPHS)
    case 'pdf':
      return paperIcon(dark ? '#E04A4D' : '#EA4845', PDF_GLYPHS)
    case 'mind':
      return [
        { d: PAPER_MIND, fill: dark ? '#6441A6' : '#925DF1' },
        { d: FOLD_M, fill: '#FFFFFF', opacity: 0.4 },
        ...MIND_GLYPHS.map(d => ({ d, fill: '#FFFFFF' })),
      ]
    case 'txt':
      return [
        { d: PAPER_TXT, fill: dark ? '#E5E5E5' : '#999999', groupOpacity: dark ? 0.375 : 1 },
        { d: FOLD_F, fill: '#FFFFFF', opacity: 0.4 },
        ...TXT_GLYPHS.map(d => ({ d, fill: '#FFFFFF' })),
      ]
    default:
      return []
  }
}
</script>
