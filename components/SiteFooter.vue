<template>
  <footer class="bg-[#0D0D0D] text-[#A1A1AA] pt-16 pb-12 text-[13.5px]">
    <div class="max-w-[1320px] mx-auto px-5 sm:px-8">
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-10 pb-14 border-b border-white/[0.08]">
        <!-- Brand Column -->
        <div class="col-span-2">
          <NuxtLink :to="localePath('/')" class="inline-flex mb-4">
            <BrandLogo inverted />
          </NuxtLink>
          <p class="text-[13.5px] leading-[1.7] text-[#A1A1AA] max-w-[290px] mb-5">
            {{ $t('brand.tagline') }}
          </p>
          <div class="flex flex-wrap items-center gap-2.5">
            <span class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.05] border border-white/[0.08] text-[12px] text-[#D4D4D8]">
              <span class="w-1.5 h-1.5 rounded-full bg-brand" />
              {{ $t('footer.statusText') }}
            </span>
            <div ref="langMenuRef" class="relative">
              <button
                type="button"
                class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.05] border border-white/[0.08] text-[12px] leading-none text-[#D4D4D8] hover:text-white hover:bg-white/[0.09] transition-colors cursor-pointer"
                :aria-expanded="langMenuOpen"
                @click.stop="langMenuOpen = !langMenuOpen"
              >
                <Globe class="w-3.5 h-3.5 shrink-0" />
                <span>{{ currentLocaleName }}</span>
                <ChevronDown class="w-3 h-3 shrink-0 opacity-75 transition-transform duration-200" :class="langMenuOpen ? 'rotate-180' : ''" />
              </button>
              <div
                v-if="langMenuOpen"
                class="absolute left-0 bottom-full mb-2 w-44 rounded-xl bg-[#18181B] border border-white/[0.12] p-1.5 shadow-xl z-40 max-h-[300px] overflow-y-auto"
              >
                <button
                  v-for="lang in SITE_LOCALES"
                  :key="lang.code"
                  type="button"
                  class="flex w-full items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-[12.5px] transition-colors cursor-pointer text-left"
                  :class="lang.code === locale
                    ? 'bg-brand/20 text-[#86EFAC] font-semibold'
                    : 'text-[#D4D4D8] hover:text-white hover:bg-white/[0.07]'"
                  @click="selectFooterLanguage(lang.code)"
                >
                  <span class="truncate">{{ lang.name }}</span>
                  <Check v-if="lang.code === locale" class="w-3.5 h-3.5 shrink-0" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Product -->
        <div>
          <h4 class="text-[12.5px] font-semibold text-white mb-4">{{ $t('footer.colProduct') }}</h4>
          <ul class="space-y-2.5">
            <li><NuxtLink :to="localePath('/product#workspace')" class="hover:text-white transition-colors">{{ $t('navMenu.workspaceTitle') }}</NuxtLink></li>
            <li><NuxtLink :to="localePath('/product#im')" class="hover:text-white transition-colors">{{ $t('navMenu.imTitle') }}</NuxtLink></li>
            <li><NuxtLink :to="localePath('/product#files')" class="hover:text-white transition-colors">{{ $t('navMenu.filesTitle') }}</NuxtLink></li>
            <li><NuxtLink :to="localePath('/product#apps')" class="hover:text-white transition-colors">{{ $t('navMenu.appsTitle') }}</NuxtLink></li>
            <li><NuxtLink :to="localePath('/product#security')" class="hover:text-white transition-colors">{{ $t('navMenu.securityTitle') }}</NuxtLink></li>
          </ul>
        </div>

        <!-- AI -->
        <div>
          <h4 class="text-[12.5px] font-semibold text-white mb-4">{{ $t('footer.colAi') }}</h4>
          <ul class="space-y-2.5">
            <li><NuxtLink :to="localePath('/ai#employees')" class="hover:text-white transition-colors">{{ $t('navMenu.aiEmpTitle') }}</NuxtLink></li>
            <li><NuxtLink :to="localePath('/ai#ppt')" class="hover:text-white transition-colors">{{ $t('navMenu.aiPptTitle') }}</NuxtLink></li>
            <li><NuxtLink :to="localePath('/ai#assistant')" class="hover:text-white transition-colors">{{ $t('navMenu.aiAsstTitle') }}</NuxtLink></li>
            <li><NuxtLink :to="localePath('/ai#models')" class="hover:text-white transition-colors">{{ $t('navMenu.aiModelsTitle') }}</NuxtLink></li>
          </ul>
        </div>

        <!-- Resources -->
        <div>
          <h4 class="text-[12.5px] font-semibold text-white mb-4">{{ $t('footer.colResources') }}</h4>
          <ul class="space-y-2.5">
            <li><a :href="appstoreUrl" target="_blank" rel="noopener noreferrer" class="hover:text-white transition-colors">{{ $t('nav.appstore') }}</a></li>
            <li>
              <NuxtLink v-if="docsUrl.startsWith('/')" :to="docsUrl" class="hover:text-white transition-colors">{{ $t('footer.docs') }}</NuxtLink>
              <a v-else :href="docsUrl" class="hover:text-white transition-colors">{{ $t('footer.docs') }}</a>
            </li>
            <li><NuxtLink :to="localePath('/download')" class="hover:text-white transition-colors">{{ $t('footer.download') }}</NuxtLink></li>
            <li><NuxtLink :to="localePath('/price')" class="hover:text-white transition-colors">{{ $t('footer.price') }}</NuxtLink></li>
            <li><NuxtLink :to="localePath('/log')" class="hover:text-white transition-colors">{{ $t('footer.log') }}</NuxtLink></li>
            <li><a :href="githubUrl" target="_blank" rel="noopener noreferrer" class="hover:text-white transition-colors">{{ $t('footer.github') }}</a></li>
            <li v-if="locale === 'zh'"><a :href="giteeUrl" target="_blank" rel="noopener noreferrer" class="hover:text-white transition-colors">{{ $t('footer.gitee') }}</a></li>
          </ul>
        </div>

        <!-- Company -->
        <div>
          <h4 class="text-[12.5px] font-semibold text-white mb-4">{{ $t('footer.colCompany') }}</h4>
          <ul class="space-y-2.5">
            <li><NuxtLink :to="localePath('/about')" class="hover:text-white transition-colors">{{ $t('footer.about') }}</NuxtLink></li>
            <li>
              <button type="button" class="hover:text-white transition-colors cursor-pointer" @click="openConsult('contact')">
                {{ $t('nav.consult') }}
              </button>
            </li>
            <li><a href="mailto:service@hitosea.com" class="hover:text-white transition-colors">service@hitosea.com</a></li>
            <li><NuxtLink :to="localePath('/privacy')" class="hover:text-white transition-colors">{{ $t('footer.privacy') }}</NuxtLink></li>
            <li><NuxtLink :to="localePath('/cookie')" class="hover:text-white transition-colors">{{ $t('footer.cookie') }}</NuxtLink></li>
          </ul>
        </div>
      </div>

      <div class="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12.5px] text-[#71717A]">
        <span>© 2022–{{ year }} DooTask. {{ $t('footer.rights') }}</span>
        <div v-if="locale === 'zh'" class="flex flex-wrap items-center gap-x-5 gap-y-1.5">
          <span class="inline-flex items-center gap-1.5">
            <img src="/brand/beian.png" alt="" class="w-4 h-4 object-contain opacity-80" />
            <span>{{ $t('footer.police') }}</span>
          </span>
          <a
            href="https://beian.miit.gov.cn/"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-[#A1A1AA] transition-colors"
          >
            {{ $t('footer.icp') }}
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { Check, ChevronDown, Globe } from 'lucide-vue-next'
import { getSiteLocaleMeta, isZhLocale, SITE_LOCALES, type SiteLocaleCode } from '~/utils/locales'

const route = useRoute()
const { locale, setLocale } = useI18n()
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()
const { openConsult } = useConsultModal()
const { docsUrl, appstoreUrl, githubUrl, giteeUrl } = useDooSite()

const year = new Date().getFullYear()
const langMenuOpen = ref(false)
const langMenuRef = ref<HTMLElement | null>(null)
const currentLocaleName = computed(() => getSiteLocaleMeta(locale.value).name)

async function selectFooterLanguage(code: SiteLocaleCode) {
  langMenuOpen.value = false
  if (route.path === '/docs' || route.path.startsWith('/docs/')) {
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

function onOutsideClick(e: MouseEvent) {
  if (langMenuRef.value && !langMenuRef.value.contains(e.target as Node)) {
    langMenuOpen.value = false
  }
}

onMounted(() => document.addEventListener('click', onOutsideClick))
onUnmounted(() => document.removeEventListener('click', onOutsideClick))
</script>
