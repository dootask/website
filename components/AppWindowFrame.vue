<template>
  <div
    class="relative rounded-[10px] sm:rounded-[14px] lg:rounded-[16px] overflow-hidden transition-all duration-300"
    :class="isDarkFrame ? 'dt-app-window-dark bg-[#14161A]' : 'dt-app-window-light bg-surface'"
  >
    <!-- Real Retina Product Screenshot -->
    <img
      :src="activeImgSrc"
      :alt="alt"
      :loading="eager ? 'eager' : 'lazy'"
      class="w-full block select-none"
      :class="[aspectClass ? `${aspectClass} object-cover object-top` : 'h-auto', imgClass]"
    />
  </div>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  lightSrc: string
  darkSrc?: string
  forceDark?: boolean
  windowTitle?: string
  alt?: string
  eager?: boolean
  compact?: boolean
  imgClass?: string
  aspectClass?: string
}>(), {
  darkSrc: '',
  forceDark: false,
  windowTitle: 'DooTask',
  alt: 'DooTask',
  eager: false,
  compact: false,
  imgClass: '',
  aspectClass: '',
})

const { isDark } = useThemeMode()
const { resolveScreenshot } = useLocalizedScreenshot()
const isDarkFrame = computed(() => props.forceDark || isDark.value)

const activeImgSrc = computed(() => resolveScreenshot(props.lightSrc, props.darkSrc, props.forceDark))
</script>
