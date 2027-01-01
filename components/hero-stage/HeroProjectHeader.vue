<template>
  <!-- 1:1 scaled ProjectPanel.vue header (1320×825 stage: total height 123px) -->
  <div class="h-[123px] px-[29.3px] pt-[29.3px] shrink-0 flex flex-col justify-start">
    <!-- Top Row: Project Title + Stacked Member Avatars + 4 Circular Action Buttons -->
    <div class="flex items-center justify-between gap-[16px] h-[38.5px]">
      <div class="flex items-center gap-[8px] min-w-0">
        <img
          :src="HERO_EMOJI.rocket"
          class="w-[24.5px] h-[24.5px] shrink-0 block"
          alt=""
          draggable="false"
        >
        <h3 class="text-[25.67px] font-semibold leading-[1.2] tracking-[-0.015em] text-(--hs-text) truncate">
          {{ isEn ? HERO_PROJECT_MAP.v2.en : HERO_PROJECT_MAP.v2.zh }}
        </h3>
      </div>

      <div class="flex items-center shrink-0">
        <!-- Stacked Member Avatars (ProjectPanel.vue: size=32→29.3px + border-2 border-surface, -ml-1.5→-5.5px) -->
        <div class="flex items-center">
          <div
            v-for="(m, idx) in memberAvatars"
            :key="m.id"
            class="relative flex shrink-0 items-center justify-center rounded-full border-[1.8px]"
            :class="[idx > 0 ? '-ml-[5.5px]' : '', isDark ? 'border-[#1C1C1E]' : 'border-white']"
          >
            <HeroMemberAvatar
              :member="m.id"
              :size="29.3"
              :is-dark="isDark"
              :status="m.status"
              :dot-ring="isDark ? '#1C1C1E' : '#FFFFFF'"
            />
          </div>
        </div>

        <!-- Circular Action Buttons (ProjectPanel.vue: ml-4→14.7px, size-9→33px, bg-fill, icon 20→18.3px) -->
        <div class="flex items-center">
          <button
            v-for="act in actions"
            :key="act.key"
            type="button"
            class="ml-[14.7px] w-[33px] h-[33px] rounded-full inline-flex items-center justify-center bg-(--hs-ctrl-fill) text-(--hs-text) hover:bg-(--hs-ctrl-fill-hover) transition-colors cursor-pointer"
            @click="act.onClick?.()"
          >
            <component :is="act.icon" class="w-[18.3px] h-[18.3px]" :stroke-width="1.8" />
          </button>
        </div>
      </div>
    </div>

    <!-- Second Row: Subtitle + Filter Pill + 3-Way View Switcher (Kanban / Table / Gantt) -->
    <div class="mt-[10.5px] flex items-center justify-between gap-[16px] h-[29px]">
      <p class="text-[12.83px] leading-[1.4] text-(--hs-text-3) truncate">
        {{ isEn ? 'Next-gen Vue 3 workspace, AI Employees, and Microapp Protocol v2 launch' : '新一代 Vue 3 前端、AI 员工体系与微应用协议 2.0 协同交付' }}
      </p>

      <div class="flex items-center shrink-0">
        <!-- FlowFilterDropdown trigger: h-7→25.7px, rounded-[4px], border, px-[7.5px], text-[12px] -->
        <span
          class="mr-[12.8px] h-[25.7px] px-[8px] rounded-[4px] border border-(--hs-border) bg-(--hs-surface) text-[11.92px] leading-[24px] text-(--hs-text-2) inline-flex items-center whitespace-nowrap opacity-90"
        >
          {{ isEn ? 'All (16)' : '全部 (16)' }}
        </span>

        <!-- View Switcher: h-[30px]→27.5px, 3 × w-8→29.3px = 88px, rounded-[6px] bg-surface -->
        <div class="relative inline-flex h-[27.5px] items-center rounded-[6px] bg-(--hs-surface)">
          <div
            class="absolute top-0 z-0 h-full w-1/3 rounded-[6px] border border-(--hs-primary) transition-[left] duration-200"
            :style="{
              left: mode === 'gantt' ? '66.66%' : '0%',
              background: isDark ? 'rgba(94, 158, 72, 0.14)' : 'rgba(132, 197, 106, 0.10)',
            }"
          />
          <button
            type="button"
            class="relative z-10 flex h-[27.5px] w-[29.3px] items-center justify-center rounded-[6px] cursor-pointer"
            :class="mode === 'kanban' ? 'text-(--hs-primary)' : 'text-(--hs-text-2)'"
            :title="isEn ? 'Kanban Board' : '看板视图'"
            @click="emit('switchTab', 'kanban')"
          >
            <LayoutGrid class="w-[15.6px] h-[15.6px]" :stroke-width="1.85" />
          </button>
          <span
            class="relative z-10 flex h-[27.5px] w-[29.3px] items-center justify-center rounded-[6px] text-(--hs-text-2)"
          >
            <Menu class="w-[15.6px] h-[15.6px]" :stroke-width="1.85" />
          </span>
          <button
            type="button"
            class="relative z-10 flex h-[27.5px] w-[29.3px] items-center justify-center rounded-[6px] cursor-pointer"
            :class="mode === 'gantt' ? 'text-(--hs-primary)' : 'text-(--hs-text-2)'"
            :title="isEn ? 'Gantt Timeline' : '甘特图视图'"
            @click="emit('switchTab', 'gantt')"
          >
            <svg class="w-[15.6px] h-[15.6px]" viewBox="0 0 1024 1024" fill="currentColor" aria-hidden="true">
              <path d="M862 235H542Q528 235 518 225.5Q508 216 508 200.5Q508 185 518.5 178Q529 171 546 171H866Q879 171 887.5 180Q896 189 896 205Q896 235 862 235ZM862 853H307Q294 853 283.5 843.5Q273 834 273 818.5Q273 803 282 794Q291 785 307 785H862Q875 785 885.5 794.5Q896 804 896 819.5Q896 835 887 844Q878 853 862 853ZM717 546H162Q147 546 137.5 536Q128 526 128 512Q128 498 137.5 488Q147 478 162 478H717Q730 478 740.5 487.5Q751 497 751 512Q751 527 740.5 536.5Q730 546 717 546Z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Ellipsis, LayoutGrid, Menu, MessagesSquare, Plus, Search } from 'lucide-vue-next'
import HeroMemberAvatar from './HeroMemberAvatar.vue'
import type { HeroMemberId } from './HeroMemberAvatar.vue'
import { HERO_EMOJI, HERO_PROJECT_MAP } from './types'

defineProps<{
  isDark: boolean
  isEn: boolean
  mode: 'kanban' | 'gantt'
}>()

const emit = defineEmits<{
  switchTab: [tab: 'kanban' | 'gantt' | 'im']
}>()

const memberAvatars: Array<{ id: HeroMemberId; status: 'online' | 'away' }> = [
  { id: 'lin', status: 'online' },
  { id: 'su', status: 'online' },
  { id: 'chen', status: 'online' },
  { id: 'xu', status: 'online' },
  { id: 'lu', status: 'online' },
  { id: 'wen', status: 'away' },
]

const actions = [
  { key: 'add', icon: Plus },
  { key: 'search', icon: Search },
  { key: 'chat', icon: MessagesSquare, onClick: () => emit('switchTab', 'im') },
  { key: 'more', icon: Ellipsis },
]
</script>
