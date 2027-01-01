<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  <SiteImageLightbox />
</template>

<script setup lang="ts">
const { initTheme } = useThemeMode()
const head = useLocaleHead({ seo: true })

useHead(() => ({
  titleTemplate: '%s',
  htmlAttrs: head.value.htmlAttrs || {},
  link: (head.value.link || []) as Array<Record<string, string>>,
  meta: (head.value.meta || []) as Array<Record<string, string>>,
}))

onMounted(() => {
  initTheme()
})
</script>
