<template>
  <span
    class="dt-ai-mascot-wrap inline-flex shrink-0"
    :class="idleFloat ? 'dt-ai-mascot-float' : ''"
    aria-hidden="true"
  >
    <span
      class="dt-ai-mascot relative inline-flex items-center justify-center rounded-full select-none shrink-0"
      :class="[sizeClass, surfaceClass, interactive ? 'dt-ai-mascot-interactive' : '']"
    >
      <svg
        :width="svgSize"
        :height="svgSize"
        viewBox="0 0 30 30"
        fill="none"
        class="block"
      >
        <g :class="animate ? 'dt-pet-face' : ''">
          <rect
            :class="animate ? 'dt-pet-eye-normal' : ''"
            x="8.5"
            y="10.5"
            width="4"
            height="7.5"
            rx="2"
            :fill="eyeColor"
          />
          <rect
            :class="animate ? 'dt-pet-eye-normal' : ''"
            x="17.5"
            y="10.5"
            width="4"
            height="7.5"
            rx="2"
            :fill="eyeColor"
          />
          <path
            v-if="interactive"
            class="dt-pet-eye-happy"
            d="M8 15.8C9 12.2 12 12.2 13 15.8"
            :stroke="happyEyeColor"
            stroke-width="2.5"
            stroke-linecap="round"
          />
          <path
            v-if="interactive"
            class="dt-pet-eye-happy"
            d="M17 15.8C18 12.2 21 12.2 22 15.8"
            :stroke="happyEyeColor"
            stroke-width="2.5"
            stroke-linecap="round"
          />
        </g>
      </svg>
    </span>
  </span>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  size?: 'message' | 'header' | 'fab' | 'hero'
  forceDark?: boolean
  animate?: boolean
  interactive?: boolean
  idleFloat?: boolean
}>(), {
  size: 'fab',
  forceDark: false,
  animate: true,
  interactive: false,
  idleFloat: false,
})

const { isDark } = useThemeMode()
const useGreenVariant = computed(() => props.forceDark || isDark.value)

const sizeClass = computed(() => {
  switch (props.size) {
    case 'message': return 'w-[22px] h-[22px]'
    case 'header': return 'w-[34px] h-[34px]'
    case 'hero': return 'w-[120px] h-[120px] sm:w-[144px] sm:h-[144px]'
    default: return 'w-[56px] h-[56px]'
  }
})

const svgSize = computed(() => {
  switch (props.size) {
    case 'message': return 14
    case 'header': return 20
    case 'hero': return 76
    default: return 30
  }
})

const surfaceClass = computed(() => {
  if (props.size === 'message') {
    return useGreenVariant.value ? 'dt-h2-dark-flat' : 'dt-h2-light-flat'
  }
  if (props.size === 'header') {
    return useGreenVariant.value ? 'dt-h2-dark-soft' : 'dt-h2-light-soft'
  }
  if (props.size === 'hero') {
    return useGreenVariant.value ? 'dt-h2-dark-hero' : 'dt-h2-light-hero'
  }
  return useGreenVariant.value ? 'dt-h2-dark-fab' : 'dt-h2-light-fab'
})

const eyeColor = computed(() => (useGreenVariant.value ? '#FFFFFF' : '#7AE058'))
const happyEyeColor = computed(() => (useGreenVariant.value ? '#FFFFFF' : '#A3F77B'))
</script>

<style scoped>
/* H2 Borderless Polarity Surfaces: Deep Obsidian on Light, Vibrant DooTask Green on Dark */
.dt-h2-light-fab {
  background: radial-gradient(circle at 35% 25%, #23262b, #111316);
  box-shadow: 0 16px 32px -8px rgba(17, 17, 17, 0.34);
}

.dt-h2-dark-fab {
  background: radial-gradient(circle at 32% 24%, #7ae058 0%, #52ad36 58%, #388822 100%);
  box-shadow: 0 16px 36px -8px rgba(82, 173, 54, 0.56);
}

.dt-h2-light-hero {
  background: radial-gradient(circle at 35% 25%, #262930, #111316);
  box-shadow: 0 24px 52px -12px rgba(17, 17, 17, 0.36);
}

.dt-h2-dark-hero {
  background: radial-gradient(circle at 32% 24%, #82e861 0%, #52ad36 56%, #358320 100%);
  box-shadow:
    0 28px 72px -12px rgba(82, 173, 54, 0.66),
    0 0 64px -8px rgba(122, 224, 88, 0.42);
}

.dt-h2-light-soft {
  background: radial-gradient(circle at 35% 25%, #23262b, #111316);
  box-shadow: 0 6px 14px -4px rgba(17, 17, 17, 0.25);
}

.dt-h2-dark-soft {
  background: radial-gradient(circle at 32% 24%, #7ae058 0%, #52ad36 60%, #388822 100%);
  box-shadow: 0 6px 16px -4px rgba(82, 173, 54, 0.45);
}

.dt-h2-light-flat {
  background: radial-gradient(circle at 35% 25%, #23262b, #111316);
}

.dt-h2-dark-flat {
  background: radial-gradient(circle at 32% 24%, #7ae058 0%, #52ad36 62%, #388822 100%);
}

/* Outer wrapper handles idle floating; inner orb handles silky hover scale transition (zero jump!) */
.dt-ai-mascot-float {
  animation: dtPetIdle 4s ease-in-out infinite;
  will-change: transform;
}

.dt-ai-mascot {
  border: none;
  transform: scale(1);
  transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.32s ease;
  will-change: transform;
}

.dt-pet-face {
  animation: dtPetGlance 5.4s ease-in-out infinite;
}

.dt-pet-eye-normal {
  transform-origin: center;
  transform-box: fill-box;
  animation: dtPetBlink 4s ease-in-out infinite;
  transition: opacity 0.2s ease;
}

.dt-pet-eye-happy {
  opacity: 0;
  transition: opacity 0.2s ease;
}

.dt-ai-mascot-interactive:hover,
.group:hover .dt-ai-mascot-interactive {
  transform: scale(1.1);
}

.dt-ai-mascot-interactive:hover .dt-pet-eye-normal,
.group:hover .dt-ai-mascot-interactive .dt-pet-eye-normal {
  opacity: 0;
}

.dt-ai-mascot-interactive:hover .dt-pet-eye-happy,
.group:hover .dt-ai-mascot-interactive .dt-pet-eye-happy {
  opacity: 1;
}

@keyframes dtPetIdle {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-3px); }
}

@keyframes dtPetBlink {
  0%, 44%, 52%, 100% { transform: scaleY(1); }
  48% { transform: scaleY(0.1); }
}

@keyframes dtPetGlance {
  0%, 58%, 100% { transform: translate(0, 0); }
  68%, 78% { transform: translate(2.2px, -0.9px); }
  86%, 92% { transform: translate(-1.8px, 0.5px); }
}

@media (prefers-reduced-motion: reduce) {
  .dt-ai-mascot-float,
  .dt-pet-face,
  .dt-pet-eye-normal {
    animation: none;
  }
}
</style>
