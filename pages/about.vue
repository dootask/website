<template>
  <div>
    <!-- Hero -->
    <section class="pt-20 pb-16 sm:pt-28 sm:pb-20 text-center">
      <div class="max-w-[760px] mx-auto px-5 sm:px-8">
        <h1 class="text-[36px] sm:text-[52px] font-bold tracking-[-0.04em] leading-[1.1] text-ink mb-5">
          {{ $t('about.heroTitle') }}
        </h1>
        <p class="text-[16.5px] sm:text-[18.5px] text-ink-2 leading-relaxed">
          {{ $t('about.heroSub') }}
        </p>
      </div>
    </section>

    <!-- Key Numbers -->
    <section class="pb-20 sm:pb-24">
      <div class="max-w-[920px] mx-auto px-5 sm:px-8">
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div
            v-for="st in stats"
            :key="st.label"
            class="rounded-[24px] bg-surface border border-line p-8 text-center dt-card-shadow"
          >
            <div class="text-[34px] font-bold tracking-tight tabular-nums text-ink mb-1">{{ st.val }}</div>
            <div class="text-[14px] text-ink-2">{{ st.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Beliefs -->
    <section v-reveal class="py-24 bg-bg-subtle border-y border-line">
      <div class="max-w-[1320px] mx-auto px-5 sm:px-8">
        <h2 class="text-[28px] sm:text-[36px] font-bold tracking-[-0.03em] text-ink text-center mb-14">
          {{ $t('about.beliefTitle') }}
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            v-for="item in beliefs"
            :key="item.title"
            class="rounded-[22px] bg-surface border border-line p-8 dt-card-shadow"
          >
            <h3 class="text-[18px] font-semibold text-ink mb-2.5">{{ item.title }}</h3>
            <p class="text-[14.5px] text-ink-2 leading-[1.75]">{{ item.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact -->
    <section v-reveal class="py-24 text-center">
      <div class="max-w-[640px] mx-auto px-5 sm:px-8">
        <h2 class="text-[28px] sm:text-[40px] font-bold tracking-[-0.035em] text-ink mb-3.5">
          {{ $t('about.contactTitle') }}
        </h2>
        <p class="text-[16px] text-ink-2 mb-9">{{ $t('about.contactSub') }}</p>
        <button
          type="button"
          class="dt-btn-primary inline-flex items-center justify-center h-12 px-8 text-[15px] font-medium cursor-pointer"
          @click="openConsult('contact')"
        >
          {{ $t('about.contactBtn') }}
        </button>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const { t, tm, rt } = useI18n()
const { openConsult } = useConsultModal()

const stats = computed(() => {
  const raw = tm('about.stats') as Array<{ val: string; label: string }>
  return Array.isArray(raw) ? raw.map((s) => ({ val: rt(s.val), label: rt(s.label) })) : []
})

const beliefs = computed(() => {
  const raw = tm('about.beliefs') as Array<{ title: string; desc: string }>
  return Array.isArray(raw) ? raw.map((b) => ({ title: rt(b.title), desc: rt(b.desc) })) : []
})

useSeoMeta({
  title: () => t('seo.aboutTitle'),
  description: () => t('seo.aboutDesc'),
})
</script>
