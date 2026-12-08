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
            <NuxtLink
              :to="switchLocalePath(otherLocale)"
              class="inline-flex items-center px-3 py-1.5 rounded-lg bg-white/[0.05] border border-white/[0.08] text-[12px] text-[#D4D4D8] hover:text-white hover:bg-white/[0.09] transition-colors"
            >
              {{ $t('nav.switchLang') }}
            </NuxtLink>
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
const { locale } = useI18n()
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()
const { openConsult } = useConsultModal()
const { docsUrl, appstoreUrl, githubUrl, giteeUrl } = useDooSite()

const year = new Date().getFullYear()
const otherLocale = computed(() => (locale.value === 'zh' ? 'en' : 'zh'))
</script>
