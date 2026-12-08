<template>
  <DocsView :slug="slug" />
</template>

<script setup lang="ts">
definePageMeta({ layout: 'docs' })
defineI18nRoute(false)

const route = useRoute()
const slug = computed(() => {
  const param = route.params.slug
  if (Array.isArray(param)) {
    return param.filter(Boolean).join('/')
  }
  return String(param || '')
})
</script>
