<template>
  <div>
    <!-- ============================================================ -->
    <!-- 1. HERO · Cal.com v7 Architecture + 100% Real App Windows    -->
    <!-- ============================================================ -->
    <section class="pb-20 sm:pb-24 px-5 sm:px-8">
      <div class="max-w-[1320px] mx-auto">
        <!-- 三档自适应 Hero 首屏：很矮(<660px)自然排布；中等(660~852px如MacBook)整屏Hero上下对称；超高(>852px)封顶780px上下144px对称并露出演示窗 -->
        <div class="flex flex-col min-h-[min(calc(100svh-72px),640px)] sm:min-h-[min(calc(100svh-72px),780px)] min-w-0">
          <div class="flex-1 flex flex-col justify-center pt-7 pb-9 sm:py-12 min-w-0">
            <div class="w-full max-w-[820px] mx-auto text-center min-w-0">
              <div
                class="mb-6 sm:mb-7 flex justify-center"
                @mouseenter="announcementPaused = true"
                @mouseleave="announcementPaused = false"
                @focusin="announcementPaused = true"
                @focusout="announcementPaused = false"
              >
                <NuxtLink
                  v-if="currentAnnouncement"
                  :to="currentAnnouncement.href"
                  aria-live="polite"
                  class="inline-flex items-center gap-2 max-w-full px-3 py-1.5 rounded-full border border-line-strong bg-surface hover:bg-bg-subtle transition-colors text-[12.5px] text-ink-2 shadow-[0_1px_2px_rgba(0,0,0,0.03)] overflow-hidden"
                >
                  <Transition name="announcement-slide" mode="out-in">
                    <span :key="activeAnnouncementIdx" class="inline-flex items-center gap-2 min-w-0">
                      <span class="px-1.5 py-0.5 rounded-full bg-brand text-white text-[10.5px] font-bold tracking-wider uppercase shrink-0">
                        {{ currentAnnouncement.tag }}
                      </span>
                      <span class="font-medium text-ink truncate">{{ currentAnnouncement.text }}</span>
                    </span>
                  </Transition>
                  <ArrowRight class="w-3.5 h-3.5 text-ink-3 shrink-0" />
                </NuxtLink>
              </div>

              <h1
                class="text-[clamp(42px,min(5.4vw,8.8svh),74px)] font-bold text-ink"
                :class="isCjkLocale ? 'tracking-[-0.02em] leading-[1.16]' : 'tracking-[-0.04em] leading-[1.06]'"
              >
                <span>{{ $t('home.heroTitleLine1') }}</span>
                <br />
                <span>{{ $t('home.heroTitleLine2') }}</span>
              </h1>

              <p
                class="mt-5 sm:mt-6 text-[clamp(15px,min(1.8vw,2.35svh),19px)] text-ink-2 max-w-[350px] sm:max-w-[660px] mx-auto leading-[1.68] sm:leading-[1.65] font-normal"
                :class="isCjkLocale ? '' : 'text-balance'"
              >
                <template v-if="heroSubParts">
                  <span class="block">
                    <span>{{ heroSubParts.leadA }}</span><br class="sm:hidden" /><span>{{ heroSubParts.leadB }}</span>
                  </span>
                  <span class="block">{{ heroSubParts.tail }}</span>
                </template>
                <template v-else>
                  {{ $t('home.heroSub') }}
                </template>
              </p>

              <div class="mt-8 sm:mt-9 flex flex-wrap items-center justify-center gap-3 sm:gap-3.5">
                <a
                  :href="demoUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="dt-btn-primary inline-flex items-center justify-center gap-2 h-[52px] sm:h-[54px] min-w-[216px] sm:min-w-[186px] px-8 sm:px-9 rounded-[14px] text-[16px] font-semibold"
                >
                  <span>{{ $t('home.ctaPrimary') }}</span>
                  <ArrowRight class="w-[18px] h-[18px]" />
                </a>
                <button
                  type="button"
                  class="dt-btn-secondary inline-flex items-center justify-center h-[52px] sm:h-[54px] min-w-[216px] sm:min-w-[186px] px-8 sm:px-9 rounded-[14px] text-[16px] font-semibold cursor-pointer"
                  @click="openConsult('contact')"
                >
                  {{ $t('home.ctaSecondary') }}
                </button>
              </div>

              <p class="mt-4 text-[12.5px] text-ink-2/75 dark:text-ink-2/80">
                {{ $t('home.heroFootnote') }}
              </p>
            </div>
          </div>

          <!-- Hero Product Stage Tabs -->
          <div ref="heroStageRef" class="flex items-center justify-center pb-5 sm:pb-6 scroll-mt-24 w-full min-w-0">
            <div class="inline-flex flex-nowrap items-center max-w-full gap-0.5 sm:gap-1 p-1 rounded-xl bg-bg-subtle border border-line overflow-hidden">
              <button
                v-for="tab in heroTabs"
                :key="tab.key"
                type="button"
                class="items-center justify-center gap-1.5 min-w-0 px-2 sm:px-3.5 py-1.5 rounded-lg text-[12px] sm:text-[13px] font-medium transition-all cursor-pointer"
                :class="[
                  tab.key === 'live' ? 'hidden sm:inline-flex' : 'inline-flex',
                  activeHeroTab === tab.key
                    ? 'bg-surface dark:bg-[#27272B] text-ink dark:text-white shadow-[0_1px_3px_rgba(0,0,0,0.08)] dark:shadow-none'
                    : 'text-ink-2 hover:text-ink',
                ]"
                @click="selectHeroTab(tab.key)"
              >
                <span
                  v-if="tab.key === 'live'"
                  class="w-1.5 h-1.5 rounded-full bg-brand shrink-0"
                />
                <span class="truncate">{{ $t(`home.heroTabs.${tab.key}`) }}</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Hero Product Stage Content: Full-Width 1:1 Interactive Desktop DOM Views (sm+) + Mobile Retina Screenshots (<sm) -->
        <div ref="heroContentRef">
          <div class="hidden sm:block">
            <HeroLiveDesktop v-if="activeHeroTab === 'live'" />
            <template v-else>
              <HeroDashboardView
                v-if="activeHeroTab === 'dashboard'"
                :is-dark="isDark"
                :is-en="!isZhLocale(locale)"
                @switch-tab="selectHeroTab"
              />
              <HeroKanbanView
                v-else-if="activeHeroTab === 'kanban'"
                :is-dark="isDark"
                :is-en="!isZhLocale(locale)"
                @switch-tab="selectHeroTab"
              />
              <HeroGanttView
                v-else-if="activeHeroTab === 'gantt'"
                :is-dark="isDark"
                :is-en="!isZhLocale(locale)"
                @switch-tab="selectHeroTab"
              />
              <HeroImView
                v-else-if="activeHeroTab === 'im'"
                :is-dark="isDark"
                :is-en="!isZhLocale(locale)"
                @switch-tab="selectHeroTab"
              />
              <HeroAiCenterView
                v-else-if="activeHeroTab === 'ai'"
                :is-dark="isDark"
                :is-en="!isZhLocale(locale)"
                @switch-tab="selectHeroTab"
              />
              <div class="mt-4 h-9 flex items-center justify-center">
                <span class="text-[12.5px] text-ink-3">
                  {{ isZhLocale(locale) ? currentHeroMedia.title : currentHeroMedia.enTitle }}
                </span>
              </div>
            </template>
          </div>

          <div class="sm:hidden">
            <button
              type="button"
              class="relative block w-full aspect-[16/10] rounded-[10px] overflow-hidden transition-shadow p-0 border-0 text-left cursor-zoom-in"
              :class="isDark ? 'dt-app-window-dark bg-[#141518]' : 'dt-app-window-light bg-surface'"
              :aria-label="isZhLocale(locale) ? currentHeroMedia.title : currentHeroMedia.enTitle"
              @click="openLightbox(resolveScreenshot(currentHeroMedia.light, currentHeroMedia.dark), isZhLocale(locale) ? currentHeroMedia.title : currentHeroMedia.enTitle, { mobileOnly: true })"
            >
              <img
                :src="resolveScreenshot(currentHeroMedia.light, currentHeroMedia.dark)"
                :alt="isZhLocale(locale) ? currentHeroMedia.title : currentHeroMedia.enTitle"
                loading="eager"
                class="w-full h-full object-cover object-top block select-none"
              />
              <span
                class="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-black/48 text-white/92 backdrop-blur-xs shadow-sm"
                aria-hidden="true"
              >
                <ZoomIn class="w-3.5 h-3.5" :stroke-width="2" />
              </span>
            </button>
            <div class="mt-4 h-9 flex items-center justify-center">
              <span class="text-[12.5px] text-ink-3">
                {{ isZhLocale(locale) ? currentHeroMedia.title : currentHeroMedia.enTitle }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================================ -->
    <!-- 2. METRICS & QUIET PARTNER STRIP                             -->
    <!-- ============================================================ -->
    <section v-reveal class="py-12 sm:py-16 px-5 sm:px-8 border-y border-line bg-bg-subtle/60">
      <div class="max-w-[1320px] mx-auto">
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 pb-10 border-b border-line">
          <div v-for="(m, idx) in metrics" :key="idx">
            <div class="text-[28px] sm:text-[34px] font-bold tracking-[-0.03em] text-ink dt-tabular leading-none mb-2">
              {{ m.val }}
            </div>
            <div class="text-[13.5px] text-ink-2">{{ m.label }}</div>
          </div>
        </div>

        <div class="pt-9 text-center">
          <p class="text-[12.5px] text-ink-3 mb-6 tracking-wide">{{ $t('home.trustCaption') }}</p>
          <div
            v-if="isZhLocale(locale)"
            class="grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-items-center sm:justify-center gap-x-8 sm:gap-x-14 gap-y-6"
          >
            <img
              v-for="p in partnerLogos"
              :key="p.id"
              :src="`/brand/partner-${p.id}-${isDark ? 'dark' : 'light'}.png`"
              :alt="p.zh"
              loading="lazy"
              class="h-7 sm:h-8 w-auto object-contain opacity-65 hover:opacity-100 transition-opacity"
            />
          </div>
          <div
            v-else
            class="grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-items-center sm:justify-center gap-x-6 sm:gap-x-12 gap-y-6"
          >
            <div
              v-for="p in partnerLogos"
              :key="p.id"
              class="inline-flex items-center gap-2 sm:gap-2.5 opacity-70 hover:opacity-100 transition-opacity select-none"
            >
              <img
                :src="`/brand/partner-${p.id}-mark-${isDark ? 'dark' : 'light'}.png`"
                :alt="p.en"
                loading="lazy"
                class="h-6 sm:h-7 w-auto object-contain shrink-0"
              />
              <span
                class="text-[13.5px] sm:text-[15px] font-semibold leading-none whitespace-nowrap text-[#A6A6A6] dark:text-[#747474]"
                :class="p.tracking"
              >
                {{ p.en }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================================ -->
    <!-- 3. CAL.COM V7 INTERACTIVE 3-STEP WORKFLOW SPLIT              -->
    <!-- ============================================================ -->
    <section v-reveal class="py-24 sm:py-32 px-5 sm:px-8">
      <div class="max-w-[1320px] mx-auto">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div class="lg:col-span-5">
            <span class="dt-eyebrow-pill mb-5">{{ $t('home.flowEyebrow') }}</span>
            <h2 class="text-[32px] sm:text-[42px] font-bold tracking-[-0.035em] leading-[1.12] text-ink whitespace-pre-line">
              {{ $t('home.flowTitle') }}
            </h2>
            <p class="mt-4 text-[15.5px] text-ink-2 leading-[1.7] mb-8">
              {{ $t('home.flowSub') }}
            </p>

            <div class="space-y-3">
              <button
                v-for="(step, idx) in flowSteps"
                :key="step.key"
                type="button"
                class="w-full text-left p-5 rounded-2xl border transition-all cursor-pointer"
                :class="activeFlowIdx === idx
                  ? 'bg-surface border-line-strong shadow-[0_6px_24px_-12px_rgba(0,0,0,0.12)]'
                  : 'bg-bg-subtle/80 border-transparent hover:bg-bg-subtle'"
                @click="activeFlowIdx = idx"
              >
                <div class="text-[15.5px] font-semibold text-ink tracking-[-0.01em]">
                  {{ step.title }}
                </div>
                <p
                  v-if="activeFlowIdx === idx"
                  class="mt-2 text-[14px] text-ink-2 leading-[1.7]"
                >
                  {{ step.desc }}
                </p>
              </button>
            </div>
          </div>

          <!-- Right: Clean Borderless DooTask Window (1:1 DOM on sm+, PNG on <sm) -->
          <div class="lg:col-span-7">
            <HeroStageFrame
              :view="flowMedia[activeFlowIdx].view"
              :light-src="flowMedia[activeFlowIdx].light"
              :dark-src="flowMedia[activeFlowIdx].dark"
              aspect-class="aspect-[16/10]"
              :alt="flowMedia[activeFlowIdx].title"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================================ -->
    <!-- 4. DRAMATIC OBSIDIAN AI THEATER (100% Real Dark App Windows) -->
    <!-- ============================================================ -->
    <section v-reveal class="px-5 sm:px-8 pb-8">
      <div class="dt-theater-section max-w-[1320px] mx-auto rounded-[28px] sm:rounded-[32px] py-9 sm:py-10 lg:py-12 px-6 sm:px-10 lg:px-12 border border-white/[0.08]">
        <div class="max-w-[1260px] mx-auto">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end mb-7">
            <div class="lg:col-span-6">
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-white/15 bg-white/[0.06] text-[12px] font-semibold text-[#86EFAC] mb-3.5">
                <Sparkles class="w-3.5 h-3.5" />
                <span>{{ $t('home.aiEyebrow') }}</span>
              </span>
              <h2 class="text-[34px] sm:text-[48px] font-bold tracking-[-0.035em] leading-[1.1] text-white whitespace-pre-line">
                {{ $t('home.aiTitle') }}
              </h2>
            </div>

            <div class="lg:col-span-6">
              <p class="text-[16px] sm:text-[17px] text-[#A1A1AA] leading-[1.7] mb-4">
                {{ $t('home.aiSub') }}
              </p>
              <div class="flex flex-wrap items-center gap-3">
                <NuxtLink
                  :to="localePath('/ai')"
                  class="inline-flex items-center gap-1.5 h-10 px-5 rounded-xl bg-white text-[#111111] text-[14px] font-semibold hover:bg-[#E4E4E7] transition-colors"
                >
                  <span>{{ $t('home.aiBtnPrimary') }}</span>
                  <ArrowRight class="w-4 h-4" />
                </NuxtLink>
                <a
                  :href="docsPath('ai/overview')"
                  class="inline-flex items-center gap-1.5 h-10 px-5 rounded-xl border border-white/15 bg-white/[0.04] text-white text-[14px] font-medium hover:bg-white/[0.09] transition-colors"
                >
                  {{ $t('home.aiBtnSecondary') }}
                </a>
              </div>
            </div>
          </div>

          <!-- Glass Segmented Switcher -->
          <div class="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-white/[0.05] border border-white/[0.09] w-fit mb-3">
            <button
              v-for="tab in aiTabs"
              :key="tab"
              type="button"
              class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-[13.5px] font-medium transition-all cursor-pointer"
              :class="activeAiTab === tab
                ? 'bg-white text-[#111111] shadow-sm'
                : 'text-[#A1A1AA] hover:text-white'"
              @click="activeAiTab = tab"
            >
              <span>{{ $t(`home.aiTabs.${tab}`) }}</span>
            </button>
          </div>

          <p class="text-[13.5px] text-[#A1A1AA] mb-4">
            {{ $t(`home.aiTabCaptions.${activeAiTab}`) }}
          </p>

          <!-- Full-Width 100% Real Dark App Window (top 72% crop, 1:1 DOM on sm+) -->
          <HeroStageFrame
            :view="currentAiMedia.view"
            :light-src="currentAiMedia.src"
            :dark-src="currentAiMedia.src"
            force-dark
            aspect-class="aspect-[2232/1002]"
            :alt="currentAiMedia.title"
          />
        </div>
      </div>
    </section>

    <!-- ============================================================ -->
    <!-- 5. 6-CARD PRECISION BENTO GRID (100% Light + Dark Paired!)   -->
    <!-- ============================================================ -->
    <section v-reveal class="py-24 sm:py-32 px-5 sm:px-8">
      <div class="max-w-[1320px] mx-auto">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div class="max-w-[560px]">
            <span class="dt-eyebrow-pill mb-5">{{ $t('home.bentoEyebrow') }}</span>
            <h2 class="text-[32px] sm:text-[44px] font-bold tracking-[-0.035em] leading-[1.1] text-ink whitespace-pre-line">
              {{ $t('home.bentoTitle') }}
            </h2>
          </div>
          <div class="max-w-[400px]">
            <p class="text-[15.5px] text-ink-2 leading-[1.7] mb-4">
              {{ $t('home.bentoSub') }}
            </p>
            <NuxtLink
              :to="localePath('/product')"
              class="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-ink hover:text-brand transition-colors"
            >
              <span>{{ $t('home.bentoLink') }}</span>
              <ArrowRight class="w-4 h-4" />
            </NuxtLink>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
          <article
            v-for="(card, idx) in bentoCards"
            :key="idx"
            class="dt-bento-card overflow-hidden flex flex-col"
            :class="idx === 0 || idx === 3 ? 'lg:col-span-4' : idx === 1 || idx === 2 ? 'lg:col-span-2' : 'lg:col-span-3'"
          >
            <div
              class="relative bg-bg-subtle border-b border-line overflow-hidden aspect-[16/10] lg:aspect-auto lg:h-[268px] max-sm:cursor-zoom-in"
              @click="openLightbox(resolveScreenshot(card.lightImg, card.darkImg), card.title, { mobileOnly: true })"
            >
              <img
                :src="resolveScreenshot(card.lightImg, card.darkImg)"
                :alt="card.title"
                loading="lazy"
                class="w-full h-full object-cover object-left-top block"
              />
              <span
                class="sm:hidden pointer-events-none absolute right-2.5 bottom-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-black/48 text-white/92 backdrop-blur-xs shadow-sm"
                aria-hidden="true"
              >
                <ZoomIn class="w-3.5 h-3.5" :stroke-width="2" />
              </span>
            </div>

            <div class="px-6 py-5 flex-1 flex flex-col">
              <div class="flex items-center justify-between gap-2 mb-2">
                <h3 class="text-[17px] font-semibold tracking-[-0.015em] text-ink">
                  {{ card.title }}
                </h3>
                <span class="px-2 py-0.5 rounded-md bg-bg-subtle border border-line text-[11.5px] font-medium text-ink-3 shrink-0">
                  {{ card.tag }}
                </span>
              </div>
              <p class="text-[14px] text-ink-2 leading-[1.68]">
                {{ card.desc }}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- ============================================================ -->
    <!-- 6. OPEN ECOSYSTEM & INTEGRATIONS MARQUEE                     -->
    <!-- ============================================================ -->
    <section v-reveal class="py-20 sm:py-28 border-y border-line bg-bg-subtle/60 overflow-hidden">
      <div class="max-w-[1320px] mx-auto px-5 sm:px-8 mb-12">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div class="max-w-[540px]">
            <span class="dt-eyebrow-pill mb-5">{{ $t('home.ecoEyebrow') }}</span>
            <h2 class="text-[30px] sm:text-[42px] font-bold tracking-[-0.035em] leading-[1.12] text-ink whitespace-pre-line">
              {{ $t('home.ecoTitle') }}
            </h2>
          </div>
          <div class="max-w-[400px]">
            <p class="text-[15px] text-ink-2 leading-[1.7] mb-4">
              {{ $t('home.ecoSub') }}
            </p>
            <div class="flex flex-wrap items-center gap-5">
              <a
                :href="appstoreUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-ink hover:text-brand transition-colors"
              >
                <span>{{ $t('nav.visitAppstore') }}</span>
                <ArrowRight class="w-4 h-4" />
              </a>
              <a
                :href="docsPath('apps/appstore')"
                class="inline-flex items-center gap-1.5 text-[14px] font-medium text-ink-2 hover:text-ink transition-colors"
              >
                <span>{{ $t('home.ecoLink') }}</span>
                <ArrowRight class="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div class="dt-marquee-wrap space-y-3.5">
        <div class="dt-marquee-track-l gap-3.5">
          <a
            v-for="(item, i) in [...liveEcoRow1, ...liveEcoRow1]"
            :key="`r1-${i}`"
            :href="item.url"
            target="_blank"
            rel="noopener noreferrer"
            class="flex items-center gap-3 px-4 py-3 rounded-2xl bg-surface border border-line hover:border-line-strong transition-colors shrink-0 max-w-[260px]"
          >
            <img
              v-if="item.iconUrl"
              :src="item.iconUrl"
              :alt="item.name || (isZhLocale(locale) ? item.zh : item.en)"
              loading="lazy"
              class="w-9 h-9 rounded-xl object-contain shrink-0"
            />
            <span
              v-else
              class="w-9 h-9 rounded-xl flex items-center justify-center text-white text-[13px] font-bold shrink-0"
              :style="{ backgroundColor: item.color || '#52AD36' }"
            >
              <component :is="item.icon" v-if="item.icon" class="w-4 h-4" :stroke-width="1.8" />
            </span>
            <div class="min-w-0">
              <div class="text-[14px] font-semibold text-ink leading-tight truncate">{{ item.name || (isZhLocale(locale) ? item.zh : item.en) }}</div>
              <div class="text-[12px] text-ink-3 mt-0.5 truncate">{{ item.desc || (isZhLocale(locale) ? item.subZh : item.subEn) }}</div>
            </div>
          </a>
        </div>

        <div class="dt-marquee-track-r gap-3.5">
          <a
            v-for="(item, i) in [...liveEcoRow2, ...liveEcoRow2]"
            :key="`r2-${i}`"
            :href="item.url"
            target="_blank"
            rel="noopener noreferrer"
            class="flex items-center gap-3 px-4 py-3 rounded-2xl bg-surface border border-line hover:border-line-strong transition-colors shrink-0 max-w-[260px]"
          >
            <img
              v-if="item.iconUrl"
              :src="item.iconUrl"
              :alt="item.name || (isZhLocale(locale) ? item.zh : item.en)"
              loading="lazy"
              class="w-9 h-9 rounded-xl object-contain shrink-0"
            />
            <span
              v-else
              class="w-9 h-9 rounded-xl flex items-center justify-center text-white text-[13px] font-bold shrink-0"
              :style="{ backgroundColor: item.color || '#52AD36' }"
            >
              <component :is="item.icon" v-if="item.icon" class="w-4 h-4" :stroke-width="1.8" />
            </span>
            <div class="min-w-0">
              <div class="text-[14px] font-semibold text-ink leading-tight truncate">{{ item.name || (isZhLocale(locale) ? item.zh : item.en) }}</div>
              <div class="text-[12px] text-ink-3 mt-0.5 truncate">{{ item.desc || (isZhLocale(locale) ? item.subZh : item.subEn) }}</div>
            </div>
          </a>
        </div>
      </div>
    </section>

    <!-- ============================================================ -->
    <!-- 7. CAL.COM V7 SCENARIO ACCORDION STORIES                     -->
    <!-- ============================================================ -->
    <section v-reveal class="py-24 sm:py-32 px-5 sm:px-8">
      <div class="max-w-[1320px] mx-auto">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span class="dt-eyebrow-pill mb-5">{{ $t('home.storiesEyebrow') }}</span>
            <h2 class="text-[32px] sm:text-[44px] font-bold tracking-[-0.035em] leading-[1.1] text-ink whitespace-pre-line">
              {{ $t('home.storiesTitle') }}
            </h2>
          </div>
          <NuxtLink
            :to="localePath('/price')"
            class="dt-btn-secondary inline-flex items-center gap-1.5 h-10 px-4 text-[13.5px] font-medium w-fit"
          >
            <span>{{ $t('home.storiesLink') }}</span>
            <ArrowRight class="w-3.5 h-3.5" />
          </NuxtLink>
        </div>

        <div class="space-y-3">
          <div
            v-for="(story, idx) in stories"
            :key="idx"
            class="rounded-[24px] border transition-all overflow-hidden"
            :class="activeStoryIdx === idx ? 'bg-surface border-line-strong shadow-[0_12px_36px_-20px_rgba(0,0,0,0.12)]' : 'bg-bg-subtle border-line'"
          >
            <button
              type="button"
              class="w-full text-left px-6 sm:px-8 py-5 sm:py-6 flex items-center justify-between gap-4 cursor-pointer"
              @click="activeStoryIdx = idx"
            >
              <div>
                <div class="text-[12.5px] font-medium text-ink-3 mb-1">{{ story.org }}</div>
                <h3 class="text-[17px] sm:text-[20px] font-semibold tracking-[-0.015em] text-ink">
                  {{ story.headline }}
                </h3>
              </div>
              <span class="w-8 h-8 rounded-full border border-line bg-surface flex items-center justify-center shrink-0 text-ink-2">
                <ChevronDown class="w-4 h-4 transition-transform duration-200" :class="activeStoryIdx === idx ? 'rotate-180' : ''" />
              </span>
            </button>

            <div
              class="grid transition-[grid-template-rows,opacity] duration-300 ease-out"
              :class="activeStoryIdx === idx ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'"
            >
              <div class="overflow-hidden">
                <div class="px-6 sm:px-8 pb-6 sm:pb-8">
                  <HeroStageFrame
                    :view="storyImages[idx].view"
                    :light-src="storyImages[idx].light"
                    :dark-src="storyImages[idx].dark"
                    :framed="false"
                    frame-class="h-[260px] sm:h-[440px]"
                    :alt="story.org"
                  />
                  <div class="mt-4 pt-4 border-t border-line flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div class="flex flex-wrap items-center gap-2">
                      <span
                        v-for="metric in story.metrics"
                        :key="metric"
                        class="px-3 py-1.5 rounded-full bg-bg-subtle border border-line text-ink text-[12.5px] font-semibold"
                      >
                        {{ metric }}
                      </span>
                    </div>
                    <div class="flex flex-wrap items-center justify-between lg:justify-end gap-3.5 shrink-0">
                      <span class="text-[12.5px] text-ink-3">
                        {{ story.tags }}
                      </span>
                      <button
                        type="button"
                        class="px-4 py-1.5 rounded-full bg-brand text-white text-[12.5px] font-semibold hover:bg-brand-hover transition-colors cursor-pointer shrink-0"
                        @click="openConsult('contact')"
                      >
                        {{ $t('home.ctaSecondary') }}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================================ -->
    <!-- 8. PRICING SNAPSHOT + BUYER FAQ ACCORDION + CLOSING CTA      -->
    <!-- ============================================================ -->
    <section v-reveal class="py-24 sm:py-28 px-5 sm:px-8 bg-bg-subtle/60 border-t border-line">
      <div class="max-w-[1320px] mx-auto">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span class="dt-eyebrow-pill mb-5">{{ $t('home.priceEyebrow') }}</span>
            <h2 class="text-[32px] sm:text-[42px] font-bold tracking-[-0.035em] leading-[1.1] text-ink">
              {{ $t('home.priceTitle') }}
            </h2>
            <p class="mt-3 text-[15.5px] text-ink-2">{{ $t('home.priceSub') }}</p>
          </div>
          <NuxtLink
            :to="localePath('/price')"
            class="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-ink hover:text-brand transition-colors"
          >
            <span>{{ $t('home.priceLink') }}</span>
            <ArrowRight class="w-4 h-4" />
          </NuxtLink>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-5 mb-24">
          <div class="dt-bento-card p-7 flex flex-col">
            <div class="text-[14px] font-semibold text-ink-2 mb-3">{{ $t('price.plans.open.name') }}</div>
            <div class="text-[40px] font-bold tracking-[-0.035em] text-ink dt-tabular leading-none mb-2">{{ $t('price.plans.open.price') }}</div>
            <div class="text-[13px] text-ink-3 mb-5">{{ $t('price.plans.open.unit') }}</div>
            <p class="text-[14px] text-ink-2 leading-[1.68] mb-7 flex-1">{{ $t('price.plans.open.desc') }}</p>
            <a :href="docsPath('deploy/quickstart')" class="dt-btn-secondary w-full h-11 inline-flex items-center justify-center text-[14px] font-medium">
              {{ $t('price.plans.open.cta') }}
            </a>
          </div>

          <div class="dt-bento-card p-7 flex flex-col">
            <div class="text-[14px] font-semibold text-ink-2 mb-3">{{ $t('price.plans.basic.name') }}</div>
            <div class="text-[40px] font-bold tracking-[-0.035em] text-ink dt-tabular leading-none mb-2">{{ $t('price.plans.basic.price') }}</div>
            <div class="text-[13px] text-ink-3 mb-5">{{ $t('price.plans.basic.unit') }}</div>
            <p class="text-[14px] text-ink-2 leading-[1.68] mb-7 flex-1">{{ $t('price.plans.basic.desc') }}</p>
            <button type="button" class="dt-btn-secondary w-full h-11 text-[14px] font-medium cursor-pointer" @click="openConsult('buy')">
              {{ $t('price.plans.basic.cta') }}
            </button>
          </div>

          <div class="rounded-[22px] p-7 bg-[#111317] text-white border border-white/10 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.35)] dark:shadow-[0_24px_56px_-18px_rgba(0,0,0,0.75)] flex flex-col relative">
            <div class="flex items-center justify-between mb-3">
              <span class="text-[14px] font-semibold text-white/90">{{ $t('price.plans.pro.name') }}</span>
              <span class="px-2.5 py-0.5 rounded-full bg-brand text-white text-[11px] font-semibold">{{ $t('price.recommended') }}</span>
            </div>
            <div class="text-[40px] font-bold tracking-[-0.035em] text-white dt-tabular leading-none mb-2">{{ $t('price.plans.pro.price') }}</div>
            <div class="text-[13px] text-[#86EFAC] mb-5">{{ $t('price.plans.pro.unit') }}</div>
            <p class="text-[14px] text-[#A1A1AA] leading-[1.68] mb-7 flex-1">{{ $t('price.plans.pro.desc') }}</p>
            <button type="button" class="w-full h-11 rounded-xl bg-white text-[#111111] text-[14px] font-semibold hover:bg-[#E4E4E7] transition-colors cursor-pointer" @click="openConsult('buy')">
              {{ $t('price.plans.pro.cta') }}
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-16 border-t border-line">
          <div class="lg:col-span-4">
            <span class="dt-eyebrow-pill mb-5">{{ $t('home.faqEyebrow') }}</span>
            <h2 class="text-[30px] sm:text-[38px] font-bold tracking-[-0.035em] leading-[1.12] text-ink whitespace-pre-line">
              {{ $t('home.faqTitle') }}
            </h2>
          </div>

          <div class="lg:col-span-8 divide-y divide-line border-t border-b border-line">
            <div v-for="(item, idx) in faqs" :key="idx">
              <button
                type="button"
                class="w-full text-left py-5 flex items-center justify-between gap-4 cursor-pointer group"
                @click="openFaqIdx = openFaqIdx === idx ? -1 : idx"
              >
                <span class="text-[16px] font-semibold text-ink group-hover:text-brand transition-colors">
                  {{ item.q }}
                </span>
                <Plus
                  class="w-4 h-4 text-ink-3 shrink-0 transition-transform duration-200"
                  :class="openFaqIdx === idx ? 'rotate-45 text-ink' : ''"
                />
              </button>
              <div v-if="openFaqIdx === idx" class="pb-5 text-[14.5px] text-ink-2 leading-[1.78] pr-6">
                {{ item.a }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Closing CTA -->
    <section v-reveal class="py-24 sm:py-32 px-5 sm:px-8">
      <div class="max-w-[780px] mx-auto text-center">
        <h2 class="text-[36px] sm:text-[54px] font-bold tracking-[-0.04em] leading-[1.08] text-ink whitespace-pre-line">
          {{ $t('home.ctaTitle') }}
        </h2>
        <p class="mt-5 text-[16.5px] text-ink-2 leading-relaxed">
          {{ $t('home.ctaSub') }}
        </p>
        <div class="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a
            :href="demoUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="dt-btn-primary inline-flex items-center justify-center gap-2 h-13 px-8 text-[15.5px] font-medium"
          >
            <span>{{ $t('home.ctaBtnPrimary') }}</span>
            <ArrowRight class="w-4 h-4" />
          </a>
          <button
            type="button"
            class="dt-btn-secondary inline-flex items-center justify-center h-13 px-8 text-[15.5px] font-medium cursor-pointer"
            @click="openConsult('contact')"
          >
            {{ $t('home.ctaBtnSecondary') }}
          </button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import {
  ArrowRight,
  BarChart3,
  Bot,
  Briefcase,
  CalendarDays,
  CheckSquare,
  ChevronDown,
  Cpu,
  FileSpreadsheet,
  FolderGit2,
  HardDrive,
  KeyRound,
  Layers,
  Network,
  Package,
  Plus,
  Receipt,
  Search,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
  Workflow,
  ZoomIn,
} from 'lucide-vue-next'

import HeroAiCenterView from '~/components/hero-stage/HeroAiCenterView.vue'
import HeroDashboardView from '~/components/hero-stage/HeroDashboardView.vue'
import HeroGanttView from '~/components/hero-stage/HeroGanttView.vue'
import HeroImView from '~/components/hero-stage/HeroImView.vue'
import HeroKanbanView from '~/components/hero-stage/HeroKanbanView.vue'
import HeroStageFrame, { type HeroStageViewKey } from '~/components/hero-stage/HeroStageFrame.vue'
import { isZhLocale } from '~/utils/locales'

const { t, tm, rt, locale } = useI18n()
const isCjkLocale = computed(() => ['zh', 'zh-CHT', 'ja', 'ko'].includes(locale.value))
const heroSubParts = computed<{ leadA: string; leadB: string; tail: string } | null>(() => {
  if (!isZhLocale(locale.value)) return null
  const text = t('home.heroSub')
  const periodIdx = text.indexOf('。')
  if (periodIdx <= 0 || periodIdx >= text.length - 1) return null
  const lead = text.slice(0, periodIdx + 1)
  const tail = text.slice(periodIdx + 1)
  const conjIdx = lead.search(/[与與]/)
  if (conjIdx <= 0) return { leadA: lead, leadB: '', tail }
  return {
    leadA: lead.slice(0, conjIdx),
    leadB: lead.slice(conjIdx),
    tail,
  }
})
const localePath = useLocalePath()
const { demoUrl, docsPath, appstoreUrl } = useDooSite()
const { openConsult } = useConsultModal()
const { isDark } = useThemeMode()
const { resolveScreenshot } = useLocalizedScreenshot()
const { openLightbox } = useImageLightbox()

useSeoMeta({
  title: () => t('seo.homeTitle'),
  description: () => t('seo.homeDesc'),
  ogTitle: () => t('seo.homeTitle'),
  ogDescription: () => t('seo.homeDesc'),
})

const activeAnnouncementIdx = ref(0)
const announcementPaused = ref(false)
let announcementTimer: ReturnType<typeof setInterval> | null = null

function resolveAnnouncementTo(to: string) {
  if (to.startsWith('/docs/')) {
    return docsPath(to.slice('/docs/'.length))
  }
  return localePath(to)
}

const announcements = computed(() =>
  (tm('home.announcements') as Array<{ tag: string; text: string; to: string }>).map(item => ({
    tag: rt(item.tag),
    text: rt(item.text),
    href: resolveAnnouncementTo(rt(item.to)),
  })),
)

const currentAnnouncement = computed(() => {
  const list = announcements.value
  if (!list.length) return null
  return list[activeAnnouncementIdx.value % list.length]
})

const heroTabs = [
  { key: 'live' },
  { key: 'dashboard' },
  { key: 'kanban' },
  { key: 'gantt' },
  { key: 'im' },
  { key: 'ai' },
] as const
const activeHeroTab = ref<(typeof heroTabs)[number]['key']>('live')
const heroStageRef = ref<HTMLElement | null>(null)
const heroContentRef = ref<HTMLElement | null>(null)

function selectHeroTab(key: (typeof heroTabs)[number]['key']) {
  activeHeroTab.value = key
  nextTick(() => {
    const stageEl = heroStageRef.value
    const contentEl = heroContentRef.value
    const headerBottom = Math.max(0, document.querySelector('header')?.getBoundingClientRect().bottom ?? 0)

    if (contentEl) {
      const rect = contentEl.getBoundingClientRect()
      const visibleTop = Math.max(rect.top, headerBottom)
      const visibleBottom = Math.min(rect.bottom, window.innerHeight)
      const visibleHeight = Math.max(0, visibleBottom - visibleTop)
      if (rect.height > 0 && visibleHeight / rect.height > 0.66) {
        return
      }
    }

    if (!stageEl) return
    const stageRect = stageEl.getBoundingClientRect()
    const availableHeight = window.innerHeight - headerBottom

    // Tab 栏已经位于导航栏下方可视区的上半屏时，原地切换不主动滚动定位
    if (stageRect.top < headerBottom + availableHeight * 0.5) {
      return
    }

    const contentBottom = contentEl ? contentEl.getBoundingClientRect().bottom : stageRect.bottom
    const totalStageHeight = Math.max(stageRect.height, contentBottom - stageRect.top)
    if (availableHeight > totalStageHeight) {
      const stageTopInDoc = stageRect.top + window.scrollY
      const centeredTop = stageTopInDoc - headerBottom - (availableHeight - totalStageHeight) / 2
      window.scrollTo({ top: Math.max(0, centeredTop), behavior: 'smooth' })
      return
    }
    stageEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
  })
}

let mobileHeroMql: MediaQueryList | null = null
function syncMobileHeroTab(e?: MediaQueryListEvent | MediaQueryList) {
  const isSmall = e ? e.matches : (mobileHeroMql?.matches ?? false)
  if (isSmall && activeHeroTab.value === 'live') {
    activeHeroTab.value = 'dashboard'
  }
}

onMounted(() => {
  mobileHeroMql = window.matchMedia('(max-width: 639px)')
  syncMobileHeroTab(mobileHeroMql)
  mobileHeroMql.addEventListener('change', syncMobileHeroTab)

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!prefersReducedMotion && announcements.value.length > 1) {
    announcementTimer = setInterval(() => {
      if (!announcementPaused.value && announcements.value.length > 1) {
        activeAnnouncementIdx.value = (activeAnnouncementIdx.value + 1) % announcements.value.length
      }
    }, 4500)
  }
})

onUnmounted(() => {
  mobileHeroMql?.removeEventListener('change', syncMobileHeroTab)
  if (announcementTimer) {
    clearInterval(announcementTimer)
    announcementTimer = null
  }
})

const heroMediaMap = {
  dashboard: { light: '/screenshots/dashboard.png', dark: '/screenshots/hero-dashboard-dark.png', title: 'DooTask — 工作台', enTitle: 'DooTask — Workspace' },
  kanban: { light: '/screenshots/kanban.png', dark: '/screenshots/kanban-dark.png', title: 'DooTask — 项目看板', enTitle: 'DooTask — Kanban Board' },
  gantt: { light: '/screenshots/gantt.png', dark: '/screenshots/hero-gantt-dark.png', title: 'DooTask — 甘特排期', enTitle: 'DooTask — Gantt Timeline' },
  im: { light: '/screenshots/im.png', dark: '/screenshots/hero-im-dark.png', title: 'DooTask — 即时通讯', enTitle: 'DooTask — Team Chat' },
  ai: { light: '/screenshots/hero-ai.png', dark: '/screenshots/hero-ai-dark.png', title: 'DooTask — AI 中心', enTitle: 'DooTask — AI Center' },
} as const
const currentHeroMedia = computed(() => {
  const key = activeHeroTab.value === 'live' ? 'dashboard' : activeHeroTab.value
  return heroMediaMap[key]
})

const partnerLogos = [
  { id: 1, zh: '陕建集团', en: 'SHAANJIAN GROUP', tracking: 'tracking-[0.03em]' },
  { id: 2, zh: '艾特科', en: 'AITECH', tracking: 'tracking-[0.07em]' },
  { id: 3, zh: '中国联通', en: 'China Unicom', tracking: 'tracking-[-0.01em]' },
  { id: 4, zh: '旗雲科技', en: 'QIYUN TECH', tracking: 'tracking-[0.04em]' },
] as const

const activeFlowIdx = ref(0)
const flowMedia: Array<{ view: HeroStageViewKey; light: string; dark: string; title: string }> = [
  { view: 'im', light: '/screenshots/im.png', dark: '/screenshots/hero-im-dark.png', title: 'DooTask — 即时通讯与待办' },
  { view: 'kanban', light: '/screenshots/kanban.png', dark: '/screenshots/kanban-dark.png', title: 'DooTask — 项目看板与甘特排期' },
  { view: 'doc-ai', light: '/screenshots/flow-doc.png', dark: '/screenshots/flow-doc-dark.png', title: 'DooTask — 在线文档与 AI 助手' },
]

const aiTabs = ['employees', 'doc', 'brief', 'models'] as const
const activeAiTab = ref<(typeof aiTabs)[number]>('employees')
const aiMediaMap: Record<(typeof aiTabs)[number], { view: HeroStageViewKey; src: string; title: string }> = {
  employees: { view: 'ai', src: '/screenshots/hero-ai-dark.png', title: 'DooTask — AI 中心 · 员工团队' },
  doc: { view: 'doc-ai', src: '/screenshots/flow-doc-dark.png', title: 'DooTask — 在线文档协同 · AI 助手' },
  brief: { view: 'assistant', src: '/screenshots/hero-assistant-dark.png', title: 'DooTask — AI 助手 · 晨间简报' },
  models: { view: 'ai-models', src: '/screenshots/story-models-dark.png', title: 'DooTask — AI 中心 · 模型来源' },
}
const currentAiMedia = computed(() => aiMediaMap[activeAiTab.value])

const activeStoryIdx = ref(0)
const openFaqIdx = ref(0)

interface AppstoreHighlightResp {
  total: number
  apps: Array<{
    id: string
    name?: string
    desc?: string
    zhName: string
    enName: string
    zhDesc: string
    enDesc: string
    icon: string
    url: string
  }>
}

const { data: appstoreHighlights } = useFetch<AppstoreHighlightResp>('/api/appstore/highlights', {
  query: computed(() => ({ lang: locale.value })),
  default: () => ({ total: 0, apps: [] }),
})

const metrics = computed(() => {
  const liveTotal = appstoreHighlights.value?.total || 0
  return (tm('home.metrics') as Array<{ val: string; label: string }>).map((item, idx) => {
    const baseVal = rt(item.val)
    const val = idx === 1 && liveTotal >= 100 ? `${Math.floor(liveTotal / 10) * 10}+` : baseVal
    return {
      val,
      label: rt(item.label),
    }
  })
})

const flowSteps = computed(() =>
  (tm('home.flowSteps') as Array<{ title: string; desc: string; key: string }>).map(item => ({
    title: rt(item.title),
    desc: rt(item.desc),
    key: rt(item.key),
  })),
)

const bentoMedia = [
  { lightImg: '/screenshots/dashboard.png', darkImg: '/screenshots/hero-dashboard-dark.png' },
  { lightImg: '/screenshots/files.png', darkImg: '/screenshots/hero-files-dark.png' },
  { lightImg: '/screenshots/app-okr.png', darkImg: '/screenshots/app-okr-dark.png' },
  { lightImg: '/screenshots/app-approve.png', darkImg: '/screenshots/app-approve-dark.png' },
  { lightImg: '/screenshots/app-search.png', darkImg: '/screenshots/app-search-dark.png' },
  { lightImg: '/screenshots/app-crm.png', darkImg: '/screenshots/app-crm-dark.png' },
]

const bentoCards = computed(() =>
  (tm('home.bentoCards') as Array<{ title: string; desc: string; tag: string }>).map((item, idx) => ({
    title: rt(item.title),
    desc: rt(item.desc),
    tag: rt(item.tag),
    ...bentoMedia[idx],
  })),
)

const stories = computed(() =>
  (tm('home.stories') as Array<{ org: string; headline: string; metrics: string[]; tags: string }>).map(item => ({
    org: rt(item.org),
    headline: rt(item.headline),
    metrics: item.metrics.map(m => rt(m)),
    tags: rt(item.tags),
  })),
)

const storyImages: Array<{ view: HeroStageViewKey; light: string; dark: string }> = [
  { view: 'gantt', light: '/screenshots/gantt.png', dark: '/screenshots/hero-gantt-dark.png' },
  { view: 'crm', light: '/screenshots/story-crm.png', dark: '/screenshots/story-crm-dark.png' },
  { view: 'ai-models', light: '/screenshots/story-models.png', dark: '/screenshots/story-models-dark.png' },
]

const faqs = computed(() =>
  (tm('home.faqs') as Array<{ q: string; a: string }>).map(item => ({
    q: rt(item.q),
    a: rt(item.a),
  })),
)

interface EcoMarqueeItem {
  name?: string
  desc?: string
  zh: string
  en: string
  subZh: string
  subEn: string
  url: string
  iconUrl?: string
  color?: string
  icon?: typeof Bot
}

const fallbackEcoRow1: EcoMarqueeItem[] = [
  { zh: 'AI 中心', en: 'AI Center', subZh: '员工 · 助手 · 模型', subEn: 'Agents & Models', color: '#52AD36', icon: Bot, url: `${appstoreUrl}/apps/ai` },
  { zh: 'OKR 目标管理', en: 'OKR Goals', subZh: '战略对齐与复盘', subEn: 'Goal Alignment', color: '#2563EB', icon: Target, url: `${appstoreUrl}/apps/okr` },
  { zh: '审批中心', en: 'Approvals', subZh: '请假 · 报销 · 用章', subEn: 'Visual Workflows', color: '#059669', icon: CheckSquare, url: `${appstoreUrl}/apps/approve` },
  { zh: 'CRM 客户管理', en: 'CRM Pipeline', subZh: '线索 · 商机 · 跟进', subEn: 'Deals & Contacts', color: '#7C3AED', icon: Briefcase, url: `${appstoreUrl}/apps/community_kuaifan_crm` },
  { zh: 'OnlyOffice 10.0', en: 'OnlyOffice 10.0', subZh: 'Word · Excel · PPT', subEn: 'Live Office Suite', color: '#D97706', icon: FileSpreadsheet, url: `${appstoreUrl}/apps/office` },
  { zh: 'Draw.io 流程图', en: 'Draw.io Diagrams', subZh: '流程图与架构图', subEn: 'Diagrams + AI', color: '#EA580C', icon: Workflow, url: `${appstoreUrl}/apps/drawio` },
  { zh: 'Minder 脑图', en: 'Minder', subZh: '在线思维导图', subEn: 'Mind Mapping', color: '#0891B2', icon: Network, url: `${appstoreUrl}/apps/minder` },
  { zh: '固定资产管理', en: 'Asset Hub', subZh: '设备领用与盘点', subEn: 'Asset Lifecycle', color: '#0F172A', icon: Package, url: `${appstoreUrl}/apps/community_kuaifan_asset-hub` },
]

const fallbackEcoRow2: EcoMarqueeItem[] = [
  { zh: '绩效考核 KPI', en: 'KPI Reviews', subZh: '多维评分与统计', subEn: 'Performance', color: '#4F46E5', icon: BarChart3, url: `${appstoreUrl}/apps/community_kuaifan_kpi` },
  { zh: '电子工资条', en: 'Payslips', subZh: '批量加密发放', subEn: 'Encrypted Payroll', color: '#0D9488', icon: Receipt, url: `${appstoreUrl}/apps/community_kuaifan_payslip` },
  { zh: 'Manticore 语义搜索', en: 'Semantic Search', subZh: '毫秒向量检索', subEn: 'Vector Search', color: '#16A34A', icon: Search, url: `${appstoreUrl}/apps/search` },
  { zh: 'Ollama 本地模型', en: 'Local Ollama', subZh: '数据 100% 不出内网', subEn: 'Private LLMs', color: '#18181B', icon: Cpu, url: appstoreUrl },
  { zh: 'MCP 外部工具', en: 'MCP Protocol', subZh: '打通外部 AI 生态', subEn: 'Tool Integration', color: '#6366F1', icon: Layers, url: `${appstoreUrl}/apps/community_kuaifan_mcp` },
  { zh: 'LDAP / AD 同步', en: 'LDAP / AD', subZh: '企业目录单点登录', subEn: 'Directory Sync', color: '#334155', icon: KeyRound, url: appstoreUrl },
  { zh: 'WebDAV 挂载', en: 'WebDAV Mount', subZh: '本地盘直接读写', subEn: 'Desktop Drive', color: '#0284C7', icon: HardDrive, url: appstoreUrl },
  { zh: '全端原生客户端', en: 'Native Clients', subZh: 'Mac · Win · iOS · Android', subEn: 'Desktop & Mobile', color: '#111827', icon: Smartphone, url: appstoreUrl },
  { zh: 'Docker 私有化', en: 'Docker Deploy', subZh: '5 分钟一键启动', subEn: '5-Min Self-Host', color: '#1D4ED8', icon: Server, url: appstoreUrl },
  { zh: '会议室预约', en: 'Meeting Rooms', subZh: '日程冲突检测', subEn: 'Room Booking', color: '#B45309', icon: CalendarDays, url: `${appstoreUrl}/apps/meeting-room` },
  { zh: 'Git / Webhook', en: 'Git & Webhooks', subZh: '研发事件自动推送', subEn: 'Dev Alerts', color: '#374151', icon: FolderGit2, url: appstoreUrl },
  { zh: '离线内网授权', en: 'Offline License', subZh: '纯内网安全运行', subEn: 'Air-Gapped Ready', color: '#15803D', icon: ShieldCheck, url: appstoreUrl },
]

const liveEcoItems = computed<EcoMarqueeItem[]>(() => {
  const apps = appstoreHighlights.value?.apps || []
  if (apps.length < 12) return []
  return apps.map(a => ({
    name: a.name,
    desc: a.desc,
    zh: a.zhName,
    en: a.enName,
    subZh: a.zhDesc,
    subEn: a.enDesc,
    iconUrl: a.icon,
    url: a.url,
  }))
})

const liveEcoRow1 = computed<EcoMarqueeItem[]>(() => {
  if (!liveEcoItems.value.length) return fallbackEcoRow1
  const half = Math.ceil(liveEcoItems.value.length / 2)
  return liveEcoItems.value.slice(0, half)
})

const liveEcoRow2 = computed<EcoMarqueeItem[]>(() => {
  if (!liveEcoItems.value.length) return fallbackEcoRow2
  const half = Math.ceil(liveEcoItems.value.length / 2)
  return liveEcoItems.value.slice(half)
})
</script>

<style scoped>
.announcement-slide-enter-active,
.announcement-slide-leave-active {
  transition: opacity 220ms ease, transform 220ms ease;
}

.announcement-slide-enter-from {
  opacity: 0;
  transform: translateY(6px);
}

.announcement-slide-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
