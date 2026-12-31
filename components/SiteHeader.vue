<template>
  <header class="sticky top-0 z-50 pt-2 px-4 sm:px-6 pointer-events-none">
    <div
      ref="navWrapRef"
      class="pointer-events-auto max-w-[1320px] mx-auto rounded-[16px] dt-cal-nav px-4 sm:px-6 h-[64px] flex items-center justify-between gap-4 relative"
    >
      <div class="flex items-center gap-6 xl:gap-8 min-w-0">
        <NuxtLink :to="localePath('/')" aria-label="DooTask Home" class="inline-flex items-center shrink-0" @click="closeMenus">
          <BrandLogo />
        </NuxtLink>

        <!-- Desktop Nav with Cal.com v7 precision dropdowns -->
        <nav class="hidden lg:flex items-center gap-0.5" aria-label="Primary Navigation">
        <!-- Products Dropdown -->
        <div
          class="relative"
          @mouseenter="openMenu('products')"
          @mouseleave="scheduleClose"
        >
          <NuxtLink
            :to="localePath('/product')"
            class="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-[13.5px] font-medium whitespace-nowrap transition-colors"
            :class="activeMenu === 'products' || isRouteActive('/product') ? 'text-ink bg-black/[0.04] dark:bg-white/[0.07]' : 'text-ink-2 hover:text-ink'"
            @click="closeMenus"
          >
            <span>{{ $t('nav.product') }}</span>
            <ChevronDown class="w-3.5 h-3.5 transition-transform duration-200" :class="activeMenu === 'products' ? 'rotate-180' : ''" />
          </NuxtLink>

          <Transition
            enter-active-class="transition duration-150 ease-out"
            enter-from-class="opacity-0 translate-y-1.5 scale-[0.98]"
            enter-to-class="opacity-100 translate-y-0 scale-100"
            leave-active-class="transition duration-100 ease-in"
            leave-from-class="opacity-100 translate-y-0 scale-100"
            leave-to-class="opacity-0 translate-y-1 scale-[0.98]"
          >
            <div
              v-if="activeMenu === 'products'"
              class="absolute left-0 top-full pt-3 w-[560px]"
              @mouseenter="cancelClose"
              @mouseleave="scheduleClose"
            >
              <div class="rounded-2xl bg-surface border border-line-strong p-3 dt-window-shadow grid grid-cols-2 gap-1.5">
                <NuxtLink
                  v-for="item in productMenu"
                  :key="item.to"
                  :to="localePath(item.to)"
                  class="flex items-start gap-3 p-3 rounded-xl hover:bg-bg-subtle transition-colors group"
                  @click="closeMenus"
                >
                  <div class="w-9 h-9 rounded-xl bg-bg-subtle border border-line flex items-center justify-center shrink-0 text-ink group-hover:border-line-strong transition-colors">
                    <component :is="item.icon" class="w-4 h-4" :stroke-width="1.75" />
                  </div>
                  <div class="min-w-0">
                    <div class="text-[13.5px] font-semibold text-ink leading-tight mb-0.5">{{ $t(item.title) }}</div>
                    <div class="text-[12px] text-ink-3 leading-snug line-clamp-2">{{ $t(item.desc) }}</div>
                  </div>
                </NuxtLink>
              </div>
            </div>
          </Transition>
        </div>

        <!-- AI Dropdown -->
        <div
          class="relative"
          @mouseenter="openMenu('ai')"
          @mouseleave="scheduleClose"
        >
          <NuxtLink
            :to="localePath('/ai')"
            class="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-[13.5px] font-medium whitespace-nowrap transition-colors"
            :class="activeMenu === 'ai' || isRouteActive('/ai') ? 'text-ink bg-black/[0.04] dark:bg-white/[0.07]' : 'text-ink-2 hover:text-ink'"
            @click="closeMenus"
          >
            <span>{{ $t('nav.ai') }}</span>
            <ChevronDown class="w-3.5 h-3.5 transition-transform duration-200" :class="activeMenu === 'ai' ? 'rotate-180' : ''" />
          </NuxtLink>

          <Transition
            enter-active-class="transition duration-150 ease-out"
            enter-from-class="opacity-0 translate-y-1.5 scale-[0.98]"
            enter-to-class="opacity-100 translate-y-0 scale-100"
            leave-active-class="transition duration-100 ease-in"
            leave-from-class="opacity-100 translate-y-0 scale-100"
            leave-to-class="opacity-0 translate-y-1 scale-[0.98]"
          >
            <div
              v-if="activeMenu === 'ai'"
              class="absolute left-0 top-full pt-3 w-[340px]"
              @mouseenter="cancelClose"
              @mouseleave="scheduleClose"
            >
              <div class="rounded-2xl bg-surface border border-line-strong p-2.5 dt-window-shadow space-y-1">
                <NuxtLink
                  v-for="item in aiMenu"
                  :key="item.to"
                  :to="localePath(item.to)"
                  class="flex items-start gap-3 p-3 rounded-xl hover:bg-bg-subtle transition-colors group"
                  @click="closeMenus"
                >
                  <div class="w-9 h-9 rounded-xl bg-brand/10 border border-brand/20 flex items-center justify-center shrink-0 text-brand">
                    <component :is="item.icon" class="w-4 h-4" :stroke-width="1.75" />
                  </div>
                  <div class="min-w-0">
                    <div class="text-[13.5px] font-semibold text-ink leading-tight mb-0.5">{{ $t(item.title) }}</div>
                    <div class="text-[12px] text-ink-3 leading-snug">{{ $t(item.desc) }}</div>
                  </div>
                </NuxtLink>
              </div>
            </div>
          </Transition>
        </div>

        <NuxtLink
          :to="localePath('/price')"
          class="px-3 py-2 rounded-xl text-[13.5px] font-medium whitespace-nowrap transition-colors"
          :class="isRouteActive('/price') ? 'text-ink bg-black/[0.04] dark:bg-white/[0.07]' : 'text-ink-2 hover:text-ink'"
        >
          {{ $t('nav.price') }}
        </NuxtLink>
        <NuxtLink
          :to="localePath('/download')"
          class="px-3 py-2 rounded-xl text-[13.5px] font-medium whitespace-nowrap transition-colors"
          :class="isRouteActive('/download') ? 'text-ink bg-black/[0.04] dark:bg-white/[0.07]' : 'text-ink-2 hover:text-ink'"
        >
          {{ $t('nav.download') }}
        </NuxtLink>
        <NuxtLink
          v-if="isDocsInternal"
          :to="docsUrl"
          class="px-3 py-2 rounded-xl text-[13.5px] font-medium whitespace-nowrap transition-colors"
          :class="isDocsActive ? 'text-ink bg-black/[0.04] dark:bg-white/[0.07]' : 'text-ink-2 hover:text-ink'"
        >
          {{ $t('nav.docs') }}
        </NuxtLink>
        <a
          v-else
          :href="docsUrl"
          class="px-3 py-2 rounded-xl text-[13.5px] font-medium whitespace-nowrap text-ink-2 hover:text-ink transition-colors"
        >
          {{ $t('nav.docs') }}
        </a>
        <NuxtLink
          :to="localePath('/log')"
          class="px-3 py-2 rounded-xl text-[13.5px] font-medium whitespace-nowrap transition-colors"
          :class="isRouteActive('/log') ? 'text-ink bg-black/[0.04] dark:bg-white/[0.07]' : 'text-ink-2 hover:text-ink'"
        >
          {{ $t('footer.log') }}
        </NuxtLink>
        <a
          v-if="saasUrl"
          :href="saasUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="px-3 py-2 rounded-xl text-[13.5px] font-medium whitespace-nowrap text-ink-2 hover:text-ink transition-colors"
        >
          {{ $t('nav.saas') }}
        </a>
        </nav>
      </div>

      <!-- Right Controls -->
      <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
        <!-- Language Dropdown -->
        <div class="relative hidden sm:block">
          <button
            type="button"
            class="inline-flex items-center justify-center gap-1.5 h-8 px-2.5 rounded-lg text-[13px] leading-none font-medium text-ink-2 hover:text-ink hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-colors whitespace-nowrap cursor-pointer"
            :aria-expanded="activeMenu === 'lang'"
            @click.stop="toggleLangMenu"
          >
            <Globe class="w-3.5 h-3.5 shrink-0" :stroke-width="1.8" />
            <span class="leading-none">{{ currentLocaleName }}</span>
            <ChevronDown class="w-3 h-3 shrink-0 opacity-75 transition-transform duration-200" :class="activeMenu === 'lang' ? 'rotate-180' : ''" />
          </button>

          <Transition
            enter-active-class="transition duration-150 ease-out"
            enter-from-class="opacity-0 translate-y-1.5 scale-[0.98]"
            enter-to-class="opacity-100 translate-y-0 scale-100"
            leave-active-class="transition duration-100 ease-in"
            leave-from-class="opacity-100 translate-y-0 scale-100"
            leave-to-class="opacity-0 translate-y-1.5 scale-[0.98]"
          >
            <div
              v-if="activeMenu === 'lang'"
              class="absolute right-0 top-full pt-2 w-44 z-50"
            >
              <div class="rounded-2xl bg-surface border border-line-strong p-1.5 dt-window-shadow max-h-[360px] overflow-y-auto">
                <button
                  v-for="lang in SITE_LOCALES"
                  :key="lang.code"
                  type="button"
                  class="flex w-full items-center justify-between gap-2 px-3 py-2 rounded-xl text-[13px] transition-colors cursor-pointer text-left"
                  :class="lang.code === locale
                    ? 'bg-brand/10 text-brand-deep dark:text-brand font-semibold'
                    : 'text-ink-2 hover:text-ink hover:bg-bg-subtle'"
                  @click="selectLanguage(lang.code)"
                >
                  <span class="truncate">{{ lang.name }}</span>
                  <Check v-if="lang.code === locale" class="w-3.5 h-3.5 shrink-0" />
                </button>
              </div>
            </div>
          </Transition>
        </div>

        <button
          type="button"
          class="inline-flex items-center justify-center w-8 h-8 rounded-lg text-ink-2 hover:text-ink hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
          :title="$t('nav.switchTheme')"
          :aria-label="$t('nav.switchTheme')"
          @click="toggleTheme"
        >
          <Sun v-if="isDark" class="w-[16px] h-[16px]" :stroke-width="1.75" />
          <Moon v-else class="w-[16px] h-[16px]" :stroke-width="1.75" />
        </button>

        <button
          type="button"
          class="hidden sm:inline-flex items-center justify-center h-9 px-3.5 rounded-xl text-[13.5px] font-medium text-ink-2 hover:text-ink hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-colors whitespace-nowrap cursor-pointer"
          @click="openConsult('contact')"
        >
          {{ $t('nav.consult') }}
        </button>

        <a
          :href="demoUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="dt-btn-primary inline-flex items-center justify-center h-9 px-4 text-[13.5px] font-medium whitespace-nowrap"
        >
          {{ $t('nav.tryFree') }}
        </a>

        <button
          type="button"
          class="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl text-ink-2 hover:text-ink hover:bg-black/[0.05] dark:hover:bg-white/[0.08] cursor-pointer"
          aria-label="Toggle Menu"
          @click="mobileOpen = !mobileOpen"
        >
          <X v-if="mobileOpen" class="w-5 h-5" />
          <Menu v-else class="w-5 h-5" />
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <div
      v-if="mobileOpen"
      class="lg:hidden pointer-events-auto max-w-[1320px] mx-auto mt-2 rounded-2xl bg-surface border border-line-strong p-4 dt-window-shadow space-y-1"
    >
      <NuxtLink :to="localePath('/product')" class="block px-3.5 py-2.5 rounded-xl text-[15px] font-medium text-ink hover:bg-bg-subtle" @click="mobileOpen = false">
        {{ $t('nav.product') }}
      </NuxtLink>
      <NuxtLink :to="localePath('/ai')" class="block px-3.5 py-2.5 rounded-xl text-[15px] font-medium text-ink hover:bg-bg-subtle" @click="mobileOpen = false">
        {{ $t('nav.ai') }}
      </NuxtLink>
      <NuxtLink :to="localePath('/price')" class="block px-3.5 py-2.5 rounded-xl text-[15px] font-medium text-ink hover:bg-bg-subtle" @click="mobileOpen = false">
        {{ $t('nav.price') }}
      </NuxtLink>
      <NuxtLink :to="localePath('/download')" class="block px-3.5 py-2.5 rounded-xl text-[15px] font-medium text-ink hover:bg-bg-subtle" @click="mobileOpen = false">
        {{ $t('nav.download') }}
      </NuxtLink>
      <NuxtLink v-if="isDocsInternal" :to="docsUrl" class="block px-3.5 py-2.5 rounded-xl text-[15px] font-medium text-ink hover:bg-bg-subtle" @click="mobileOpen = false">
        {{ $t('nav.docs') }}
      </NuxtLink>
      <a v-else :href="docsUrl" class="block px-3.5 py-2.5 rounded-xl text-[15px] font-medium text-ink hover:bg-bg-subtle" @click="mobileOpen = false">
        {{ $t('nav.docs') }}
      </a>
      <NuxtLink :to="localePath('/log')" class="block px-3.5 py-2.5 rounded-xl text-[15px] font-medium text-ink hover:bg-bg-subtle" @click="mobileOpen = false">
        {{ $t('footer.log') }}
      </NuxtLink>

      <div class="pt-3 mt-2 border-t border-line space-y-2.5">
        <div class="grid grid-cols-3 gap-1.5">
          <button
            v-for="lang in SITE_LOCALES"
            :key="lang.code"
            type="button"
            class="px-2.5 py-1.5 rounded-xl text-[12.5px] font-medium transition-colors cursor-pointer truncate text-center"
            :class="lang.code === locale
              ? 'bg-brand/12 text-brand-deep dark:text-brand font-semibold'
              : 'text-ink-2 hover:text-ink bg-bg-subtle'"
            @click="selectLanguage(lang.code)"
          >
            {{ lang.name }}
          </button>
        </div>
        <button
          type="button"
          class="w-full h-10 dt-btn-secondary text-sm font-medium cursor-pointer"
          @click="mobileOpen = false; openConsult('contact')"
        >
          {{ $t('nav.consult') }}
        </button>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import {
  Bot,
  Check,
  ChevronDown,
  Cpu,
  FileText,
  FolderKanban,
  Globe,
  Grid2x2,
  Menu,
  MessageSquare,
  Moon,
  Presentation,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sun,
  X,
} from 'lucide-vue-next'
import { getSiteLocaleMeta, isZhLocale, SITE_LOCALES, type SiteLocaleCode } from '~/utils/locales'

const route = useRoute()
const { locale, setLocale } = useI18n()
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()
const { isDark, toggleTheme } = useThemeMode()
const { openConsult } = useConsultModal()
const { demoUrl, saasUrl, docsUrl } = useDooSite()

const mobileOpen = ref(false)
const activeMenu = ref<'products' | 'ai' | 'lang' | null>(null)
const navWrapRef = ref<HTMLElement | null>(null)
let closeTimer: ReturnType<typeof setTimeout> | null = null

const currentLocaleName = computed(() => getSiteLocaleMeta(locale.value).name)
const isDocsInternal = computed(() => docsUrl.value.startsWith('/'))
const isDocsActive = computed(() => route.path === '/docs' || route.path.startsWith('/docs/'))

async function selectLanguage(code: SiteLocaleCode) {
  closeMenus()
  if (isDocsActive.value) {
    await setLocale(code)
    const rest = route.path.replace(/^\/docs\/?/, '').replace(/\/+$/, '')
    const pureSlug = rest === 'en' ? '' : rest.replace(/^en\//, '')
    const targetPath = isZhLocale(code)
      ? (pureSlug ? `/docs/${pureSlug}` : '/docs/')
      : (pureSlug ? `/docs/en/${pureSlug}` : '/docs/en/')
    if (targetPath !== route.path) {
      await navigateTo(targetPath)
    }
    return
  }
  const target = switchLocalePath(code)
  if (target && target !== route.fullPath) {
    await navigateTo(target)
  }
  else if (locale.value !== code) {
    await setLocale(code)
  }
}

const productMenu = [
  { to: '/product#workspace', title: 'navMenu.workspaceTitle', desc: 'navMenu.workspaceDesc', icon: FolderKanban },
  { to: '/product#im', title: 'navMenu.imTitle', desc: 'navMenu.imDesc', icon: MessageSquare },
  { to: '/product#files', title: 'navMenu.filesTitle', desc: 'navMenu.filesDesc', icon: FileText },
  { to: '/product#apps', title: 'navMenu.appsTitle', desc: 'navMenu.appsDesc', icon: Grid2x2 },
  { to: '/product#security', title: 'navMenu.securityTitle', desc: 'navMenu.securityDesc', icon: ShieldCheck },
  { to: '/download', title: 'navMenu.clientsTitle', desc: 'navMenu.clientsDesc', icon: Smartphone },
]

const aiMenu = [
  { to: '/ai#employees', title: 'navMenu.aiEmpTitle', desc: 'navMenu.aiEmpDesc', icon: Bot },
  { to: '/ai#ppt', title: 'navMenu.aiPptTitle', desc: 'navMenu.aiPptDesc', icon: Presentation },
  { to: '/ai#assistant', title: 'navMenu.aiAsstTitle', desc: 'navMenu.aiAsstDesc', icon: Sparkles },
  { to: '/ai#models', title: 'navMenu.aiModelsTitle', desc: 'navMenu.aiModelsDesc', icon: Cpu },
]

function openMenu(name: 'products' | 'ai') {
  cancelClose()
  activeMenu.value = name
}

function toggleLangMenu() {
  cancelClose()
  activeMenu.value = activeMenu.value === 'lang' ? null : 'lang'
}

function scheduleClose() {
  cancelClose()
  closeTimer = setTimeout(() => {
    activeMenu.value = null
  }, 140)
}

function cancelClose() {
  if (closeTimer) {
    clearTimeout(closeTimer)
    closeTimer = null
  }
}

function closeMenus() {
  activeMenu.value = null
  mobileOpen.value = false
}

function isRouteActive(path: string) {
  const clean = route.path.replace(/^\/(?:zh-CHT|zh|en|ja|ko|de|fr|ru|id)(?=\/|$)/, '') || '/'
  return clean === path
}

function onClickOutside(e: MouseEvent) {
  if (navWrapRef.value && !navWrapRef.value.contains(e.target as Node)) {
    activeMenu.value = null
  }
}

onMounted(() => document.addEventListener('click', onClickOutside))
onUnmounted(() => {
  document.removeEventListener('click', onClickOutside)
  cancelClose()
})
</script>
