<template>
  <div class="min-h-screen flex flex-col items-center justify-center bg-bg text-ink px-6 text-center">
    <BrandLogo class="mb-8" />
    <p class="text-sm font-semibold text-brand-deep mb-2">{{ error?.statusCode || 404 }}</p>
    <h1 class="text-3xl font-bold tracking-tight mb-3">
      {{ locale === 'en' ? 'Page not found' : '页面不存在' }}
    </h1>
    <p class="text-ink-2 text-base max-w-md mb-8">
      {{
        locale === 'en'
          ? 'The page you requested may have moved or no longer exists.'
          : '您访问的页面可能已迁移或不存在，请返回首页继续浏览。'
      }}
    </p>
    <button
      type="button"
      class="inline-flex items-center justify-center h-11 px-6 rounded-xl bg-brand text-white dark:text-[#091406] font-semibold text-sm hover:opacity-90 transition cursor-pointer"
      @click="handleBackHome"
    >
      {{ locale === 'en' ? 'Back to Home' : '返回首页' }}
    </button>
  </div>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{ error: NuxtError }>()
const { locale } = useI18n()
const localePath = useLocalePath()

function handleBackHome() {
  clearError({ redirect: localePath('/') })
}
</script>
