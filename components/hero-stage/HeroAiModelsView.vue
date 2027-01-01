<template>
  <HeroStageShell
    :is-dark="isDark"
    :is-en="isEn"
    :embedded="embedded"
    active-nav="ai"
    :show-ai-fab="false"
    @switch-tab="emit('switchTab', $event)"
  >
    <div class="flex h-full min-w-0 flex-1 flex-col overflow-hidden pl-[31.2px] pr-[29px]">
      <!-- Top Bar: Title + Miniapp Capsule -->
      <div class="mt-[28.5px] flex h-[38.5px] shrink-0 items-center justify-between gap-4">
        <h3
          class="whitespace-nowrap text-[25.67px] leading-[38.5px] font-semibold text-(--hs-text)"
          :class="isDark ? '-translate-x-[0.5px]' : ''"
        >
          {{ isEn ? 'AI Center' : 'AI 中心' }}
        </h3>

        <!-- Miniapp Capsule (••• | ◉) -->
        <div
          class="inline-flex h-[26.7px] w-[78.3px] shrink-0 items-center rounded-full pl-[10px] pr-[11.2px]"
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

      <!-- Sub-Nav Tabs -->
      <div class="mt-[18.5px] flex h-[31.63px] shrink-0 items-center">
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
              class="absolute inset-x-0 bottom-[1px] h-[1.83px] rounded-full bg-(--hs-primary)"
            />
          </button>
        </div>
      </div>

      <!-- Doo AI Card -->
      <div
        class="mt-[17.6px] shrink-0 rounded-[7.33px] p-[14.67px]"
        :class="isDark ? 'bg-(--hs-surface)' : 'bg-(--hs-surface-2)'"
      >
        <!-- Card Header -->
        <div class="flex items-center gap-[11px]">
          <img
            :src="HERO_AVATARS.dooai"
            alt=""
            class="h-[36.67px] w-[36.67px] shrink-0 rounded-full object-cover"
          >
          <div class="min-w-0 flex-1">
            <div class="flex flex-wrap items-center gap-x-[7.33px]">
              <span class="text-[14.67px] leading-[22px] font-medium text-(--hs-text)">Doo AI</span>
              <span class="translate-y-[0.75px] text-[11px] leading-[14.67px] text-(--hs-text-3)">
                {{ isEn ? 'Works out of the box' : '装好即用' }}
              </span>
              <span
                class="inline-flex h-[18.33px] shrink-0 translate-y-[0.75px] items-center rounded-[5.5px] bg-(--hs-primary-soft) px-[7.33px] text-[11px] leading-[14.67px] font-normal whitespace-nowrap text-(--hs-primary-text)"
              >
                {{ isEn ? 'Active' : '已开通' }}
              </span>
            </div>
            <p class="mt-[3.67px] translate-y-[0.75px] text-[11px] leading-[14.67px] text-(--hs-text-2)">
              {{ isEn ? 'Free Plan · Store account linked' : '免费版 · 已绑定商店账号' }}
            </p>
          </div>
          <div class="flex shrink-0 items-center gap-[7.33px]">
            <button
              type="button"
              class="inline-flex h-[25.67px] cursor-pointer items-center justify-center rounded-[7.33px] bg-(--hs-ctrl-fill-hover) px-[8.75px] text-[11.92px] leading-none font-normal whitespace-nowrap text-(--hs-text) transition-colors"
            >
              {{ isEn ? 'Settings' : '设置' }}
            </button>
            <button
              type="button"
              class="inline-flex h-[25.67px] cursor-pointer items-center justify-center rounded-[7.33px] bg-(--hs-primary) px-[9.17px] text-[11.92px] leading-none font-normal whitespace-nowrap text-white transition-opacity hover:opacity-90"
            >
              {{ isEn ? 'Buy quota' : '购买额度' }}
            </button>
          </div>
        </div>

        <!-- Quota Bars -->
        <div class="mt-[14.67px] flex flex-col gap-[11px]">
          <div v-for="bucket in quotaBuckets" :key="bucket.key" class="flex flex-col gap-[5.5px]">
            <div class="flex translate-y-[0.75px] flex-wrap justify-between gap-x-[11px] text-[11px] leading-[14.67px] text-(--hs-text-2)">
              <span>{{ isEn ? bucket.labelEn : bucket.labelZh }}</span>
              <span class="tabular-nums">{{ isEn ? bucket.valueEn : bucket.valueZh }}</span>
            </div>
            <div
              class="h-[5.5px] overflow-hidden rounded-full"
              :class="isDark ? 'bg-[rgba(255,255,255,0.2)]' : 'bg-[rgba(8,20,56,0.17)]'"
            >
              <div class="h-full w-full rounded-full bg-(--hs-primary)" />
            </div>
          </div>

          <!-- Credit Balance -->
          <div class="flex translate-y-[0.75px] flex-wrap items-center justify-between gap-x-[11px] text-[11px] leading-[14.67px] text-(--hs-text-2)">
            <span>{{ isEn ? 'Credit balance' : '积分余额' }}</span>
            <span class="tabular-nums">
              {{ isEn ? '100000 credits · Subscription first' : '100000 积分 · 订阅优先' }}
            </span>
          </div>
        </div>
      </div>

      <!-- Own Key Section -->
      <div class="mt-[32px] min-h-0 shrink-0">
        <h2 class="translate-y-[1.25px] text-[13.75px] leading-[20.63px] font-medium text-(--hs-text)">
          {{ isEn ? 'Your own keys' : '自带 Key' }}
        </h2>

        <div
          class="mt-[10.75px] rounded-[7.33px] px-[14.67px]"
          :class="isDark ? 'bg-(--hs-surface)' : 'bg-(--hs-surface-2)'"
        >
          <div class="flex flex-col">
            <button
              v-for="(provider, idx) in providers"
              :key="provider.key"
              type="button"
              class="relative flex w-full shrink-0 cursor-pointer items-center gap-[11px] text-left"
              :style="{ height: `${provider.height}px` }"
            >
              <span
                v-if="idx < providers.length - 1"
                class="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-(--hs-separator)"
              />
              <img
                v-if="provider.avatar"
                :src="provider.avatar"
                alt=""
                class="h-[29.33px] w-[29.33px] shrink-0 rounded-full object-cover"
              >
              <svg
                v-else
                class="h-[29.33px] w-[29.33px] shrink-0"
                viewBox="0 0 512 512"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="256" cy="256" r="256" fill="#FA8B5E" />
                <rect x="130" y="136.5" width="253.5" height="236" rx="32" fill="#FFFFFF" />
                <path d="M147 203.5 V168.5 Q147 154.5 161 154.5 H352 Q366 154.5 366 168.5 V203.5 Z" fill="#FA8B5E" />
                <rect x="209.5" y="116" width="17" height="58" rx="8.5" fill="#FFFFFF" />
                <rect x="286.5" y="116" width="17" height="58" rx="8.5" fill="#FFFFFF" />
                <path
                  d="M215 274 L249.5 308.5 L310 248"
                  stroke="#FA8B5E"
                  stroke-width="17"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>

              <span class="-translate-y-[1px] min-w-0 flex-1 truncate text-[12.83px] leading-[18.33px] text-(--hs-text)">
                {{ isEn ? provider.nameEn : provider.nameZh }}
              </span>
              <span
                class="inline-flex h-[18.33px] shrink-0 translate-y-[0.25px] items-center rounded-[5.5px] bg-(--hs-primary-soft) px-[7.33px] text-[11px] leading-[14.67px] font-normal whitespace-nowrap text-(--hs-primary-text)"
              >
                {{ isEn ? 'Enabled' : '已启用' }}
              </span>
              <span
                class="shrink-0 text-[11px] leading-[14.67px] whitespace-nowrap tabular-nums text-(--hs-text-3)"
                :class="isEn ? 'translate-y-[0.25px]' : '-translate-x-[0.25px] translate-y-[0.75px]'"
              >
                {{ isEn ? `Models: ${provider.count}` : `${provider.count} 个模型` }}
              </span>
              <ChevronRight
                class="h-[14.67px] w-[14.67px] shrink-0 text-(--hs-text-3)"
                :stroke-width="2"
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  </HeroStageShell>
</template>

<script setup lang="ts">
import { ChevronRight } from 'lucide-vue-next'
import HeroStageShell from './HeroStageShell.vue'
import { HERO_AVATARS, type HeroViewTab } from './types'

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

const activeSubTab = ref('models')

const subTabs = [
  { key: 'home', zh: '首页', en: 'Home' },
  { key: 'staff', zh: '员工', en: 'Staff' },
  { key: 'models', zh: '模型来源', en: 'Models' },
  { key: 'usage', zh: '用量', en: 'Usage' },
  { key: 'settings', zh: '设置', en: 'Settings' },
]

const quotaBuckets = [
  {
    key: 'rolling5h',
    labelZh: '5 小时额度',
    labelEn: '5-hour quota',
    valueZh: '剩 100% · 0 分钟后 重置',
    valueEn: '100% left · resets in 0 min',
  },
  {
    key: 'weekly',
    labelZh: '每周额度',
    labelEn: 'Weekly quota',
    valueZh: '剩 100% · 12-10 重置',
    valueEn: '100% left · resets 12-10',
  },
]

const providers = [
  { key: 'openai', nameZh: 'ChatGPT', nameEn: 'ChatGPT', avatar: HERO_AVATARS.openai, count: 4, height: 44.7 },
  { key: 'claude', nameZh: 'Claude', nameEn: 'Claude', avatar: HERO_AVATARS.claude, count: 3, height: 52.3 },
  { key: 'deepseek', nameZh: 'DeepSeek', nameEn: 'DeepSeek', avatar: HERO_AVATARS.deepseek, count: 2, height: 44.9 },
  { key: 'gemini', nameZh: 'Gemini', nameEn: 'Gemini', avatar: HERO_AVATARS.gemini, count: 4, height: 52.5 },
  { key: 'grok', nameZh: 'Grok', nameEn: 'Grok', avatar: HERO_AVATARS.grok, count: 4, height: 52.0 },
  { key: 'ollama', nameZh: 'Ollama', nameEn: 'Ollama', avatar: HERO_AVATARS.ollama, count: 2, height: 44.8 },
  { key: 'zhipu', nameZh: '智谱清言', nameEn: 'GLM', avatar: HERO_AVATARS.zhipu, count: 4, height: 52.4 },
  { key: 'qianwen', nameZh: '通义千问', nameEn: 'Qwen', avatar: '', count: 3, height: 52.0 },
  { key: 'wenxin', nameZh: '文心一言', nameEn: 'ERNIE Bot', avatar: '', count: 3, height: 44.7 },
]
</script>
