<template>
  <section class="py-16 sm:py-24">
    <div class="max-w-[820px] mx-auto px-5 sm:px-7">
      <article class="dt-prose" v-html="html" />
    </div>
  </section>
</template>

<script setup lang="ts">
import { marked } from 'marked'
import { isZhLocale } from '~/utils/locales'

const { t, locale } = useI18n()
const file = computed(() => (isZhLocale(locale.value) ? '/privacy.md' : '/privacy_en.md'))

const { data: md } = await useFetch<string>(file, {
  responseType: 'text',
  default: () => '',
})

const html = computed(() => marked.parse(md.value || '') as string)

useSeoMeta({
  title: () => t('seo.privacyTitle'),
  robots: 'noindex, nofollow',
})
</script>
