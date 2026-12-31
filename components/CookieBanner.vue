<template>
  <div
    v-if="visible"
    class="fixed bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-auto z-40 sm:max-w-[360px] rounded-2xl bg-surface border border-line-strong p-4 dt-window-shadow"
  >
    <p class="text-[13px] text-ink-2 leading-relaxed mb-3.5">
      {{ $t('cookie.text') }}
      <NuxtLink :to="localePath('/cookie')" class="text-brand-deep underline underline-offset-2 ml-1">
        {{ $t('cookie.policy') }}
      </NuxtLink>
    </p>
    <div class="flex items-center justify-end gap-2">
      <button
        type="button"
        class="h-8 px-3 rounded-lg border border-line-strong text-[12.5px] font-medium text-ink-2 hover:text-ink cursor-pointer"
        @click="save('essential')"
      >
        {{ $t('cookie.decline') }}
      </button>
      <button
        type="button"
        class="h-8 px-3.5 rounded-lg bg-brand text-white dark:text-[#091406] text-[12.5px] font-semibold hover:bg-brand-hover cursor-pointer"
        @click="save('all')"
      >
        {{ $t('cookie.accept') }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()
const visible = useState<boolean>('cookieBannerVisible', () => false)

onMounted(() => {
  try {
    if (!localStorage.getItem('dootask-cookie-consent')) {
      visible.value = true
    }
  } catch {
    visible.value = false
  }
})

function save(val: string) {
  visible.value = false
  try {
    localStorage.setItem('dootask-cookie-consent', val)
  } catch {
    // ignore
  }
}
</script>
