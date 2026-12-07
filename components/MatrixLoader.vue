<template>
  <span class="block shrink-0" role="presentation">
    <span class="inline-block size-[1em] overflow-hidden align-[-0.125em]">
      <span class="grid size-full grid-cols-3 gap-[0.125em]">
        <i
          v-for="(delay, index) in DOTS"
          :key="index"
          class="matrix-dot rounded-full bg-current"
          :style="{ animationDelay: `${delay}s` }"
        />
      </span>
    </span>
  </span>
</template>

<script setup lang="ts">
const DOTS = Array.from({ length: 9 }, (_, index) => (Math.floor(index / 3) + (index % 3)) * 0.15)
</script>

<style scoped>
.matrix-dot {
  opacity: 0.15;
  animation: matrix-dot 1.2s ease-in-out infinite;
}

@keyframes matrix-dot {
  0%, 60%, 100% {
    opacity: 0.15;
  }
  25% {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .matrix-dot {
    animation-duration: 3s;
  }
}
</style>
