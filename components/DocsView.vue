<template>
  <div class="min-h-screen flex flex-col">
    <!-- Mintlify / Cal.com Ultra-Minimal Pure Docs Header (L4 + N4) -->
    <header class="sticky top-0 z-40 dt-ml-header">
      <!-- Row 1: L4 Brand Lockup (Mobile: Logo + DooTask) + Desktop Center Search/AI + Clean Right Controls -->
      <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
        <!-- Left: Brand (Mobile M4: Logo + DooTask; Desktop L4: Logo + DooTask Docs) -->
        <div class="flex items-center lg:w-[256px] shrink-0">
          <NuxtLink
            :to="isEn ? '/docs/en/' : '/docs/'"
            class="inline-flex items-center gap-2 shrink-0 group"
          >
            <img
              src="/docs/images/logo-light.svg"
              alt="DooTask"
              class="h-[23px] w-auto block dark:hidden"
            >
            <img
              src="/docs/images/logo-dark.svg"
              alt="DooTask"
              class="h-[23px] w-auto hidden dark:block"
            >
            <span class="text-[16.5px] font-bold tracking-[-0.025em] leading-none dt-ml-heading">
              DooTask
            </span>
            <span class="hidden sm:inline text-[15.5px] font-normal tracking-[-0.01em] leading-none dt-ml-muted -ml-0.5">
              Docs
            </span>
          </NuxtLink>
        </div>

        <!-- Center (md+): Cal.com / Mintlify Twin Monochrome Pills (Search + Ask Assistant) -->
        <div class="hidden md:flex items-center gap-2">
          <button
            type="button"
            class="flex items-center justify-between gap-3 w-[220px] lg:w-[265px] h-9 px-3.5 rounded-xl dt-ml-search-pill cursor-pointer"
            @click="openSearch"
          >
            <span class="inline-flex items-center gap-2 truncate text-[13.5px]">
              <Search class="w-4 h-4 shrink-0 opacity-75" :stroke-width="1.9" />
              <span>{{ isEn ? 'Search...' : '搜索文档...' }}</span>
            </span>
            <span class="flex-none text-xs font-semibold dt-ml-inline-kbd">{{ shortcutLabel('K') }}</span>
          </button>

          <button
            type="button"
            class="inline-flex items-center gap-2 h-9 px-3.5 rounded-xl text-[13.5px] font-normal whitespace-nowrap dt-ml-ask-btn cursor-pointer"
            :title="isEn ? `Ask Assistant (${shortcutLabel('I')})` : `询问 AI (${shortcutLabel('I')})`"
            @click="openAssistant()"
          >
            <Sparkles class="w-4 h-4 shrink-0 opacity-75 dt-ml-ask-icon" :stroke-width="1.8" />
            <span>{{ isEn ? 'Ask Assistant' : '询问 AI' }}</span>
            <span class="flex-none text-xs font-semibold dt-ml-inline-kbd ml-0.5">{{ shortcutLabel('I') }}</span>
          </button>
        </div>

        <!-- Right: Mobile M4 (Only Search + Menu) / Desktop N4 (Website + Lang + Theme + Live Demo) -->
        <div class="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <!-- Mobile M4 Minimal Actions (< md) -->
          <div class="flex md:hidden items-center gap-1">
            <button
              type="button"
              class="inline-flex items-center justify-center w-9 h-9 rounded-xl dt-ml-icon-btn cursor-pointer"
              :aria-label="isEn ? 'Search' : '搜索'"
              @click="openSearch"
            >
              <Search class="w-[18px] h-[18px]" :stroke-width="1.9" />
            </button>
            <button
              type="button"
              class="inline-flex items-center justify-center w-9 h-9 rounded-xl dt-ml-icon-btn cursor-pointer"
              :aria-label="isEn ? 'Open menu' : '打开菜单'"
              @click="openMobileDrawer"
            >
              <Menu class="w-[19px] h-[19px]" :stroke-width="1.9" />
            </button>
          </div>

          <!-- Desktop N4 Controls (md+) -->
          <div class="hidden md:flex items-center gap-1.5">
            <!-- Back to Website -->
            <NuxtLink
              :to="localePath('/')"
              class="inline-flex items-center h-8 px-2.5 rounded-lg text-[13px] font-medium whitespace-nowrap dt-ml-nav-link"
            >
              {{ isEn ? 'Website' : '返回官网' }}
            </NuxtLink>

            <!-- Language Switch -->
            <NuxtLink
              :to="counterpartUrl"
              class="inline-flex items-center gap-1 h-8 px-2 rounded-lg text-[12.5px] font-medium dt-ml-icon-btn"
              :title="isEn ? '切换到简体中文' : 'Switch to English'"
            >
              <Globe class="w-3.5 h-3.5" />
              <span>{{ isEn ? '中文' : 'EN' }}</span>
            </NuxtLink>

            <!-- Theme Switch -->
            <button
              type="button"
              class="inline-flex items-center justify-center w-8 h-8 rounded-lg dt-ml-icon-btn cursor-pointer"
              :title="isEn ? 'Toggle theme' : '切换深浅主题'"
              :aria-label="isEn ? 'Toggle theme' : '切换深浅主题'"
              @click="toggleTheme"
            >
              <Sun v-if="isDark" class="w-4 h-4" :stroke-width="1.8" />
              <Moon v-else class="w-4 h-4" :stroke-width="1.8" />
            </button>

            <!-- Mintlify Green Pill Primary Button -->
            <a
              :href="demoUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center gap-1 h-[30px] px-3 rounded-full bg-[#52AD36] hover:bg-[#46982D] text-white text-[12.5px] font-medium whitespace-nowrap shadow-[0_1px_2px_rgba(0,0,0,0.12)] transition-colors ml-0.5"
            >
              <span>{{ isEn ? 'Live Demo' : '立即体验' }}</span>
              <ChevronRight class="w-3.5 h-3.5 -mr-0.5 opacity-90" />
            </a>
          </div>
        </div>
      </div>

      <!-- Row 2 (Mobile / Tablet < lg): M4 Breadcrumb Bar to Open Docs Drawer -->
      <div class="lg:hidden dt-ml-tabs-row dt-ml-border-top">
        <button
          type="button"
          class="w-full max-w-[1440px] mx-auto px-4 sm:px-6 h-10 flex items-center justify-between gap-2 text-[13px] cursor-pointer"
          :aria-label="isEn ? 'Open documentation navigation' : '打开文档目录'"
          @click="openMobileDrawer"
        >
          <span class="flex items-center gap-1.5 min-w-0">
            <PanelLeft class="w-4 h-4 shrink-0 dt-ml-muted" :stroke-width="1.85" />
            <span v-if="activeTab?.tab" class="dt-ml-muted shrink-0">{{ activeTab.tab }}</span>
            <ChevronRight v-if="activeTab?.tab && page?.title" class="w-3.5 h-3.5 shrink-0 dt-ml-muted opacity-55" />
            <span class="font-semibold dt-ml-heading truncate">{{ page?.title || (isEn ? 'Documentation' : '帮助文档') }}</span>
          </span>
          <ChevronDown class="w-3.5 h-3.5 shrink-0 dt-ml-muted" />
        </button>
      </div>

      <!-- Row 2 (Desktop lg+): Mintlify 6 Category Tabs (Including Changelog) -->
      <div class="hidden lg:block dt-ml-tabs-row">
        <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-11 flex items-center">
          <nav
            class="flex items-center gap-6 overflow-x-auto no-scrollbar w-full h-full"
            :aria-label="isEn ? 'Documentation sections' : '文档分类'"
          >
            <NuxtLink
              v-for="tab in navigation"
              :key="tab.tab"
              :to="tab.firstUrl"
              class="relative inline-flex items-center h-full text-[13.5px] font-medium whitespace-nowrap transition-colors shrink-0"
              :class="tab.tab === activeTab?.tab ? 'dt-ml-tab-active' : 'dt-ml-tab-idle'"
            >
              {{ tab.tab }}
              <span
                v-if="tab.tab === activeTab?.tab"
                class="absolute inset-x-0 bottom-0 h-[2px] rounded-full dt-ml-tab-bar"
              />
            </NuxtLink>
          </nav>
        </div>
      </div>
    </header>

    <!-- Mintlify 3-Column Open Layout -->
    <div class="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 flex-1">
      <!-- 404 Fallback inside Docs -->
      <div v-if="!page" class="max-w-lg mx-auto py-24 text-center">
        <div class="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#52AD36]/12 text-[#52AD36] dark:text-[#7BC95E] mb-4">
          <BookOpen class="w-6 h-6" />
        </div>
        <h1 class="text-2xl font-bold mb-2">
          {{ isEn ? 'Documentation page not found' : '未找到该文档页面' }}
        </h1>
        <p class="text-[14.5px] dt-ml-muted mb-6">
          {{ isEn ? `The link may have moved or been renamed. Return to docs home or press ${shortcutLabel('K')} to search.` : `该页面可能已移动或更名，你可以返回文档首页或按 ${shortcutLabel('K')} 站内搜索。` }}
        </p>
        <div class="flex items-center justify-center gap-3">
          <NuxtLink :to="isEn ? '/docs/en/' : '/docs/'" class="inline-flex items-center h-10 px-5 rounded-full bg-[#52AD36] hover:bg-[#46982D] text-white text-sm font-medium transition-colors">
            {{ isEn ? 'Back to Docs Home' : '返回文档首页' }}
          </NuxtLink>
          <button type="button" class="inline-flex items-center h-10 px-4 rounded-full dt-ml-secondary-btn text-sm font-medium cursor-pointer" @click="openSearch">
            {{ isEn ? 'Search Docs' : '搜索文档' }}
          </button>
        </div>
      </div>

      <div v-else class="flex items-start gap-8 xl:gap-12">
        <!-- Left Sidebar (Mintlify Open Airy Style: Active Tab's Groups & Pages) -->
        <aside class="hidden lg:block w-[256px] shrink-0 sticky top-[100px] h-[calc(100vh-100px)] overflow-y-auto py-8 pr-4">
          <div class="space-y-7 pb-10">
            <div v-for="grp in activeTab?.groups || []" :key="grp.group">
              <div class="px-3 mb-2 text-[13px] font-semibold dt-ml-group-title">
                {{ grp.group }}
              </div>
              <ul class="space-y-0.5">
                <li v-for="item in grp.pages" :key="item.slug">
                  <NuxtLink
                    :to="item.url"
                    class="block px-3 py-[7px] rounded-xl text-[14px] leading-snug transition-colors"
                    :class="item.slug === page.slug ? 'dt-ml-side-active' : 'dt-ml-side-idle'"
                  >
                    {{ item.title }}
                  </NuxtLink>
                </li>
              </ul>
            </div>
          </div>
        </aside>

        <!-- Center Article Column -->
        <article class="min-w-0 flex-1 max-w-[780px] mx-auto py-8 lg:py-10 pb-16">
          <!-- Eyebrow Group + C1 Split Copy Page Button -->
          <div class="flex flex-wrap items-center justify-between gap-3 mb-2">
            <span class="text-[13.5px] font-semibold dt-ml-eyebrow">
              {{ page.group }}
            </span>

            <div ref="copyMenuWrapRef" class="dt-ml-split-btn">
              <button
                type="button"
                class="dt-ml-split-main"
                @click="copyPageMarkdown"
              >
                <Check v-if="copyFeedback" class="w-3.5 h-3.5 text-[#52AD36] dark:text-[#7BC95E] shrink-0" />
                <Copy v-else class="w-3.5 h-3.5 shrink-0" />
                <span>{{ copyFeedback || (isEn ? 'Copy page' : '复制页面') }}</span>
              </button>
              <button
                type="button"
                class="dt-ml-split-caret"
                :aria-expanded="copyMenuOpen"
                :aria-label="isEn ? 'More page actions' : '更多页面操作'"
                @click.stop="copyMenuOpen = !copyMenuOpen"
              >
                <ChevronDown class="w-3.5 h-3.5 transition-transform" :class="copyMenuOpen ? 'rotate-180' : ''" />
              </button>

              <div v-if="copyMenuOpen" class="dt-ml-split-menu" role="menu">
                <button type="button" class="dt-ml-split-item" role="menuitem" @click="copyPageMarkdown">
                  <Copy class="w-3.5 h-3.5 opacity-75 shrink-0" />
                  <span>{{ isEn ? 'Copy page as Markdown' : '复制为 Markdown（适配 AI）' }}</span>
                </button>
                <button type="button" class="dt-ml-split-item" role="menuitem" @click="copyPageLink">
                  <Link2 class="w-3.5 h-3.5 opacity-75 shrink-0" />
                  <span>{{ isEn ? 'Copy page URL' : '复制当前页面链接' }}</span>
                </button>
                <button type="button" class="dt-ml-split-item" role="menuitem" @click="askAiAboutPage">
                  <Sparkles class="w-3.5 h-3.5 dt-ml-ask-icon shrink-0" />
                  <span>{{ isEn ? 'Ask DooTask AI about page' : '让 DooTask AI 解读本页' }}</span>
                </button>
                <a
                  :href="rawMarkdownUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="dt-ml-split-item"
                  role="menuitem"
                  @click="copyMenuOpen = false"
                >
                  <FileCode2 class="w-3.5 h-3.5 opacity-75 shrink-0" />
                  <span>{{ isEn ? 'View raw Markdown' : '查看 Markdown 原文' }}</span>
                </a>
              </div>
            </div>
          </div>

          <!-- Mintlify Clean Airy Title & Description -->
          <header class="mb-8">
            <h1 class="text-[30px] sm:text-[34px] font-bold tracking-[-0.025em] leading-[1.2] dt-ml-heading">
              {{ page.title }}
            </h1>
            <p v-if="page.description" class="mt-2.5 text-[16.5px] leading-relaxed dt-ml-lead">
              {{ page.description }}
            </p>
          </header>

          <!-- Live Changelog Timeline (when on /docs/changelog or /docs/en/changelog) -->
          <div
            v-if="page.isChangelog && liveChangelogEntries.length"
            ref="articleRef"
            class="dt-doc-prose"
            @click="onArticleClick"
          >
            <section
              v-for="entry in visibleChangelogEntries"
              :id="entry.id"
              :key="entry.id"
              class="dt-doc-update"
            >
              <div class="dt-doc-update-meta">
                <span class="dt-doc-update-label">{{ entry.version }}</span>
                <span v-if="entry.date" class="dt-doc-update-desc">{{ entry.date }}</span>
              </div>
              <!-- eslint-disable-next-line vue/no-v-html -->
              <div class="dt-doc-update-body" v-html="entry.html" />
            </section>

            <div
              v-if="remainingChangelogCount > 0"
              class="mt-8 pt-6 dt-ml-border-top flex flex-wrap items-center justify-center gap-3"
            >
              <button
                type="button"
                class="h-9 px-4 rounded-xl text-[13px] font-medium dt-ml-secondary-btn cursor-pointer"
                @click="changelogVisibleCount += 20"
              >
                {{ isEn ? `Load more (${remainingChangelogCount} earlier releases)` : `加载更多历史版本（还有 ${remainingChangelogCount} 个版本）` }}
              </button>
              <button
                type="button"
                class="h-9 px-3.5 rounded-xl text-[13px] font-medium dt-ml-icon-btn cursor-pointer"
                @click="changelogVisibleCount = liveChangelogEntries.length"
              >
                {{ isEn ? 'Show all' : '展开全部' }}
              </button>
            </div>
          </div>

          <!-- Compiled Shiki + Mintlify-Compatible MDX Content -->
          <!-- eslint-disable-next-line vue/no-v-html -->
          <div
            v-else
            ref="articleRef"
            class="dt-doc-prose"
            @click="onArticleClick"
            v-html="page.html"
          />

          <!-- Mintlify Minimal Prev / Next Links -->
          <nav
            v-if="page.prev || page.next"
            class="mt-14 pt-6 dt-ml-border-top flex items-center justify-between gap-4"
            :aria-label="isEn ? 'Pagination' : '上一篇与下一篇'"
          >
            <NuxtLink
              v-if="page.prev"
              :to="page.prev.url"
              class="group inline-flex items-center gap-2 py-1 text-[14.5px] font-semibold dt-ml-pager-link"
            >
              <ChevronLeft class="w-4 h-4 dt-ml-muted group-hover:text-current transition-transform group-hover:-translate-x-0.5" />
              <span>{{ page.prev.title }}</span>
            </NuxtLink>
            <span v-else />

            <NuxtLink
              v-if="page.next"
              :to="page.next.url"
              class="group inline-flex items-center gap-2 py-1 text-[14.5px] font-semibold text-right dt-ml-pager-link"
            >
              <span>{{ page.next.title }}</span>
              <ChevronRight class="w-4 h-4 dt-ml-muted group-hover:text-current transition-transform group-hover:translate-x-0.5" />
            </NuxtLink>
          </nav>

          <!-- Mintlify Minimal Footer -->
          <footer class="mt-12 pt-6 dt-ml-border-top flex flex-wrap items-center justify-between gap-4 text-[13px] dt-ml-muted">
            <div class="flex flex-wrap items-center gap-4">
              <NuxtLink :to="isEn ? '/en' : '/'" class="hover:text-[#52AD36] dark:hover:text-[#7BC95E] transition-colors">
                {{ isEn ? 'Website' : '官网' }}
              </NuxtLink>
              <NuxtLink :to="isEn ? '/docs/en/changelog' : '/docs/changelog'" class="hover:text-[#52AD36] dark:hover:text-[#7BC95E] transition-colors">
                {{ isEn ? 'Changelog' : '更新日志' }}
              </NuxtLink>
              <a :href="appstoreUrl" target="_blank" rel="noopener noreferrer" class="hover:text-[#52AD36] dark:hover:text-[#7BC95E] transition-colors">
                {{ isEn ? 'App Store' : '应用商城' }}
              </a>
              <NuxtLink :to="isEn ? '/en/download' : '/download'" class="hover:text-[#52AD36] dark:hover:text-[#7BC95E] transition-colors">
                {{ isEn ? 'Download' : '下载' }}
              </NuxtLink>
              <a :href="githubUrl" target="_blank" rel="noopener noreferrer" class="hover:text-[#52AD36] dark:hover:text-[#7BC95E] transition-colors">
                GitHub
              </a>
            </div>
            <span>© {{ new Date().getFullYear() }} DooTask</span>
          </footer>
        </article>

        <!-- Right On-This-Page TOC (XL+) -->
        <aside
          v-if="effectiveToc.length"
          class="hidden xl:block w-[224px] shrink-0 sticky top-[100px] max-h-[calc(100vh-116px)] overflow-y-auto py-9 pl-2"
        >
          <div class="text-[13px] font-medium dt-ml-heading mb-3 flex items-center gap-1.5">
            <List class="w-3.5 h-3.5 opacity-70" />
            <span>{{ isEn ? 'On this page' : '本页目录' }}</span>
          </div>
          <ul class="space-y-2">
            <li v-for="item in effectiveToc" :key="item.id">
              <a
                :href="`#${item.id}`"
                class="block text-[13.5px] leading-snug transition-colors"
                :class="[
                  item.level === 3 ? 'pl-3.5' : '',
                  activeHeadingId === item.id ? 'dt-ml-toc-active' : 'dt-ml-toc-idle',
                ]"
              >
                {{ item.text }}
              </a>
            </li>
          </ul>
        </aside>
      </div>
    </div>

    <!-- Mobile Sidebar Drawer (M4: Category Chips + Page List + Bottom Utility Bar) -->
    <Teleport to="body">
      <div
        v-if="mobileSidebarOpen"
        class="fixed inset-0 z-50 lg:hidden flex"
      >
        <div class="fixed inset-0 bg-black/55 backdrop-blur-xs" @click="mobileSidebarOpen = false" />
        <div class="relative w-[320px] max-w-[86vw] h-full dt-ml-drawer flex flex-col z-10">
          <!-- Drawer Top (pixel-aligned with Row 1 h-14 header brand lockup) -->
          <div class="shrink-0 h-14 flex items-center justify-between px-4 sm:px-6 dt-ml-border-bottom">
            <NuxtLink
              :to="isEn ? '/docs/en/' : '/docs/'"
              class="inline-flex items-center gap-2 shrink-0"
              @click="mobileSidebarOpen = false"
            >
              <img
                src="/docs/images/logo-light.svg"
                alt="DooTask"
                class="h-[23px] w-auto block dark:hidden"
              >
              <img
                src="/docs/images/logo-dark.svg"
                alt="DooTask"
                class="h-[23px] w-auto hidden dark:block"
              >
              <span class="text-[16.5px] font-bold tracking-[-0.025em] leading-none dt-ml-heading">
                DooTask
              </span>
              <span class="text-[15.5px] font-normal tracking-[-0.01em] leading-none dt-ml-muted -ml-0.5">
                Docs
              </span>
            </NuxtLink>
            <button
              type="button"
              class="inline-flex items-center justify-center w-9 h-9 -mr-1.5 rounded-xl dt-ml-icon-btn cursor-pointer"
              :aria-label="isEn ? 'Close menu' : '关闭菜单'"
              @click="mobileSidebarOpen = false"
            >
              <X class="w-[18px] h-[18px]" />
            </button>
          </div>

          <!-- Category Switcher Chips -->
          <div class="shrink-0 px-4 pt-3 pb-3 dt-ml-border-bottom flex flex-wrap gap-1.5">
            <button
              v-for="tab in navigation"
              :key="tab.tab"
              type="button"
              class="px-2.5 py-1 rounded-lg text-[12.5px] font-medium cursor-pointer"
              :class="tab.tab === drawerActiveTab?.tab ? 'dt-ml-drawer-chip-active' : 'dt-ml-drawer-chip'"
              @click="selectDrawerTab(tab)"
            >
              {{ tab.tab }}
            </button>
          </div>

          <!-- Active Category Groups & Pages -->
          <div class="flex-1 overflow-y-auto px-3 py-3.5 space-y-5">
            <div v-for="grp in drawerActiveTab?.groups || []" :key="grp.group">
              <div class="px-2.5 mb-1.5 text-[12px] font-semibold dt-ml-muted">
                {{ grp.group }}
              </div>
              <ul class="space-y-0.5">
                <li v-for="item in grp.pages" :key="item.slug">
                  <NuxtLink
                    :to="item.url"
                    class="block px-3 py-2 rounded-xl text-[13.5px] leading-snug transition-colors"
                    :class="item.slug === page?.slug ? 'dt-ml-side-active' : 'dt-ml-side-idle'"
                    @click="mobileSidebarOpen = false"
                  >
                    {{ item.title }}
                  </NuxtLink>
                </li>
              </ul>
            </div>
          </div>

          <!-- Sticky Bottom Utility Bar (Lang + Theme + Website + Primary CTA) -->
          <div class="shrink-0 px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] dt-ml-border-top space-y-2.5">
            <div class="grid grid-cols-3 gap-1.5">
              <NuxtLink
                :to="counterpartUrl"
                class="h-8 px-2 rounded-lg text-[12px] font-medium inline-flex items-center justify-center gap-1 dt-ml-drawer-util"
                @click="mobileSidebarOpen = false"
              >
                <Globe class="w-3.5 h-3.5 shrink-0" />
                <span>{{ isEn ? '中文' : 'English' }}</span>
              </NuxtLink>
              <button
                type="button"
                class="h-8 px-2 rounded-lg text-[12px] font-medium inline-flex items-center justify-center gap-1 dt-ml-drawer-util cursor-pointer"
                @click="toggleTheme"
              >
                <Sun v-if="isDark" class="w-3.5 h-3.5 shrink-0" />
                <Moon v-else class="w-3.5 h-3.5 shrink-0" />
                <span>{{ isDark ? (isEn ? 'Light' : '浅色') : (isEn ? 'Dark' : '深色') }}</span>
              </button>
              <NuxtLink
                :to="localePath('/')"
                class="h-8 px-2 rounded-lg text-[12px] font-medium inline-flex items-center justify-center dt-ml-drawer-util"
                @click="mobileSidebarOpen = false"
              >
                {{ isEn ? 'Website' : '返回官网' }}
              </NuxtLink>
            </div>

            <a
              :href="demoUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="w-full h-9 rounded-xl bg-[#52AD36] hover:bg-[#46982D] text-white text-[13px] font-semibold inline-flex items-center justify-center gap-1 transition-colors"
            >
              <span>{{ isEn ? 'Live Demo' : '立即体验' }}</span>
              <ChevronRight class="w-3.5 h-3.5" />
            </a>

            <div class="flex items-center justify-center gap-4 pt-0.5 text-[12px] dt-ml-muted">
              <a :href="appstoreUrl" target="_blank" rel="noopener noreferrer" class="hover:text-[#52AD36] dark:hover:text-[#7BC95E]">
                {{ isEn ? 'App Store' : '应用商城' }}
              </a>
              <NuxtLink :to="isEn ? '/en/download' : '/download'" class="hover:text-[#52AD36] dark:hover:text-[#7BC95E]" @click="mobileSidebarOpen = false">
                {{ isEn ? 'Download' : '下载' }}
              </NuxtLink>
              <a :href="githubUrl" target="_blank" rel="noopener noreferrer" class="hover:text-[#52AD36] dark:hover:text-[#7BC95E]">
                GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- Mintlify-Style Quick Search Modal (Cmd/Ctrl + K) -->
    <Teleport to="body">
      <div
        v-if="searchOpen"
        class="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4"
      >
        <div class="fixed inset-0 bg-black/55 backdrop-blur-xs" @click="closeSearch" />
        <div class="relative w-full max-w-[620px] rounded-2xl dt-ml-modal shadow-2xl overflow-hidden z-10">
          <div class="flex items-center gap-2.5 px-4 h-13 dt-ml-border-bottom">
            <Search class="w-4 h-4 dt-ml-muted shrink-0" />
            <input
              ref="searchInputRef"
              v-model="searchQuery"
              type="text"
              :placeholder="isEn ? 'Search DooTask docs, AI features, deployment...' : '搜索 DooTask 使用文档、AI 功能、私有化部署...'"
              class="flex-1 bg-transparent text-[16px] sm:text-[14.5px] dt-ml-heading placeholder:opacity-50 focus:outline-none"
              @keydown.down.prevent="moveSearchSelection(1)"
              @keydown.up.prevent="moveSearchSelection(-1)"
              @keydown.enter.prevent="goSelectedResult"
              @keydown.esc.prevent="closeSearch"
            >
            <button
              type="button"
              class="text-[11.5px] px-1.5 py-0.5 rounded dt-ml-kbd cursor-pointer"
              @click="closeSearch"
            >
              ESC
            </button>
          </div>

          <div class="max-h-[60vh] overflow-y-auto p-2.5">
            <div v-if="!searchQuery.trim()" class="px-2.5 pt-1 pb-2 text-[11.5px] font-semibold uppercase tracking-wider dt-ml-muted">
              {{ isEn ? 'Popular documentation' : '常用文档推荐' }}
            </div>

            <div v-if="!filteredResults.length" class="py-10 text-center text-[13.5px] dt-ml-muted">
              <p>{{ isEn ? 'No matching documentation pages found.' : '未找到匹配的文档页面。' }}</p>
              <button
                type="button"
                class="mt-3 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl dt-ml-ai-pill text-[13px] font-medium cursor-pointer"
                @click="askAiWithSearchQuery"
              >
                <Sparkles class="w-3.5 h-3.5" />
                <span>{{ isEn ? `Ask AI: "${searchQuery}"` : `直接问 AI 助手：「${searchQuery}」` }}</span>
              </button>
            </div>

            <ul v-else class="space-y-1">
              <li v-for="(res, idx) in filteredResults" :key="res.slug">
                <NuxtLink
                  :to="res.url"
                  class="block px-3.5 py-2.5 rounded-xl transition-colors"
                  :class="idx === selectedResultIdx ? 'dt-ml-search-hit-active' : 'dt-ml-search-hit-idle'"
                  @mouseenter="selectedResultIdx = idx"
                  @click="closeSearch"
                >
                  <div class="flex items-center justify-between gap-2">
                    <!-- eslint-disable-next-line vue/no-v-html -->
                    <span class="text-[14px] font-semibold" :class="idx === selectedResultIdx ? 'dt-ml-eyebrow' : 'dt-ml-heading'" v-html="res.titleHtml" />
                    <span class="text-[11.5px] dt-ml-muted shrink-0">{{ res.tab }} · {{ res.group }}</span>
                  </div>
                  <!-- eslint-disable-next-line vue/no-v-html -->
                  <p v-if="res.snippetHtml" class="mt-0.5 text-[12.5px] dt-ml-lead line-clamp-2 leading-relaxed" v-html="res.snippetHtml" />
                </NuxtLink>
              </li>
            </ul>
          </div>

          <div class="px-4 py-2.5 dt-ml-border-top dt-ml-modal-foot flex items-center justify-between text-[11.5px] dt-ml-muted">
            <div class="flex items-center gap-3">
              <span><kbd class="px-1 py-0.5 rounded dt-ml-kbd font-mono">↑↓</kbd> {{ isEn ? 'Navigate' : '选择' }}</span>
              <span><kbd class="px-1 py-0.5 rounded dt-ml-kbd font-mono">↵</kbd> {{ isEn ? 'Open' : '打开' }}</span>
            </div>
            <span>{{ isEn ? `${searchIndex.length} docs indexed` : `已索引 ${searchIndex.length} 篇文档` }}</span>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- Screenshot Lightbox Modal -->
    <Teleport to="body">
      <div
        v-if="lightboxSrc"
        class="fixed inset-0 z-50 bg-black/82 backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-8 cursor-zoom-out"
        @click="lightboxSrc = ''"
      >
        <button
          type="button"
          class="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
          aria-label="Close"
          @click.stop="lightboxSrc = ''"
        >
          <X class="w-5 h-5" />
        </button>
        <img
          :src="lightboxSrc"
          :alt="lightboxAlt"
          class="max-w-full max-h-[86vh] rounded-xl shadow-2xl border border-white/15 object-contain"
          @click.stop
        >
        <p v-if="lightboxAlt" class="mt-3 text-[13.5px] text-white/80 text-center max-w-2xl">
          {{ lightboxAlt }}
        </p>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { isZhLocale } from '~/utils/locales'
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  FileCode2,
  Globe,
  Link2,
  List,
  Menu,
  Moon,
  PanelLeft,
  Search,
  Sparkles,
  Sun,
  X,
} from 'lucide-vue-next'
import { marked } from 'marked'
import type { DocNavTab, DocPageData, DocSearchItem, DocTocItem } from '~/server/utils/docs-store'

interface DocsPageApiResponse {
  page: DocPageData
  navigation: DocNavTab[]
  searchIndex: DocSearchItem[]
}

interface ChangelogEntry {
  id: string
  version: string
  date: string
  html: string
}

const props = defineProps<{
  slug: string
}>()

const { locale, setLocale } = useI18n()
const localePath = useLocalePath()
const { isDark, toggleTheme } = useThemeMode()
const { demoUrl, appstoreUrl, githubUrl } = useDooSite()
const { openAssistant, askAssistant } = useAiAssistant()
const { shortcutLabel } = useShortcutHint()

const cleanSlug = computed(() => (props.slug || '').replace(/^\/+|\/+$/g, ''))
const isEn = computed(() => cleanSlug.value === 'en' || cleanSlug.value.startsWith('en/'))

watch(
  isEn,
  (en) => {
    // 仅当文档语言与当前语族冲突时同步切换，保留日/韩/德/法/俄/印尼用户在英文文档下的界面语言
    if (en && isZhLocale(locale.value)) {
      setLocale('en')
    }
    else if (!en && !isZhLocale(locale.value)) {
      setLocale('zh')
    }
  },
  { immediate: true },
)

const { data: docPayload } = await useFetch<DocsPageApiResponse>('/api/docs/page', {
  query: computed(() => ({ slug: cleanSlug.value || 'index' })),
})

const page = computed(() => docPayload.value?.page || null)
const navigation = computed(() => docPayload.value?.navigation || [])
const searchIndex = computed(() => docPayload.value?.searchIndex || [])

// Live changelog feed (only fetched when viewing /docs/changelog or /docs/en/changelog)
const changelogLang = computed(() => (isEn.value ? 'en' : 'zh'))
const { data: liveChangelogData, execute: fetchLiveChangelog } = await useFetch<{ data?: { updateLog?: string, lang?: string } }>('/api/changelog', {
  query: computed(() => ({ lang: changelogLang.value })),
  immediate: false,
  watch: false,
  default: () => ({ data: { updateLog: '' } }),
})

if (page.value?.isChangelog) {
  await fetchLiveChangelog()
}

watch(
  () => [page.value?.isChangelog, changelogLang.value] as const,
  ([isCl, lang]) => {
    if (isCl && (!liveChangelogData.value?.data?.updateLog || liveChangelogData.value?.data?.lang !== lang)) {
      void fetchLiveChangelog()
    }
  },
)

const changelogVisibleCount = ref(15)

const liveChangelogEntries = computed<ChangelogEntry[]>(() => {
  if (!page.value?.isChangelog) return []
  const raw = liveChangelogData.value?.data?.updateLog?.trim()
  if (!raw) return []

  const sections = raw.split(/\n(?=##\s+)/).map(s => s.trim()).filter(Boolean)
  const usedIds = new Set<string>()
  return sections.map((sec, idx) => {
    const firstNl = sec.indexOf('\n')
    const headLine = (firstNl === -1 ? sec : sec.slice(0, firstNl)).replace(/^##\s+/, '').trim()
    const bodyMd = firstNl === -1 ? '' : sec.slice(firstNl + 1).trim()
    const match = headLine.match(/^(\S+)(?:\s*[-—–(]\s*([^)]+)\)?)?$/)
    const version = match?.[1] || headLine || `Release ${idx + 1}`
    const date = (match?.[2] || '').trim()
    let id = version.toLowerCase().replace(/[^a-z0-9._-]+/g, '-').replace(/^-|-$/g, '') || `release-${idx + 1}`
    while (usedIds.has(id)) id = `${id}-${idx + 1}`
    usedIds.add(id)
    return {
      id,
      version,
      date,
      html: marked.parse(bodyMd, { gfm: true, breaks: false }) as string,
    }
  })
})

const visibleChangelogEntries = computed(() => liveChangelogEntries.value.slice(0, changelogVisibleCount.value))
const remainingChangelogCount = computed(() => Math.max(0, liveChangelogEntries.value.length - changelogVisibleCount.value))

const effectiveToc = computed<DocTocItem[]>(() => {
  if (page.value?.isChangelog && visibleChangelogEntries.value.length) {
    return visibleChangelogEntries.value.map(entry => ({
      id: entry.id,
      text: entry.version,
      level: 2,
    }))
  }
  return page.value?.toc || []
})

const activeTab = computed(() => {
  if (!page.value) return navigation.value[0] || null
  return navigation.value.find(t => t.tab === page.value?.tab) || navigation.value[0] || null
})

const counterpartUrl = computed(() => {
  const s = page.value?.slug || cleanSlug.value || 'index'
  if (isEn.value) {
    const zhSlug = s.replace(/^en\/?/, '')
    return !zhSlug || zhSlug === 'index' ? '/docs/' : `/docs/${zhSlug}`
  }
  return !s || s === 'index' ? '/docs/en/' : `/docs/en/${s}`
})

const rawMarkdownUrl = computed(() => {
  const s = page.value?.slug || cleanSlug.value || 'index'
  return `/docs/${s}.md`
})

const activePageMarkdown = computed(() => {
  if (!page.value) return ''
  if (page.value.isChangelog) {
    const liveMd = liveChangelogData.value?.data?.updateLog?.trim()
    if (liveMd) {
      return `# ${page.value.title}\n\n> ${page.value.description}\n\nSource: https://www.dootask.com${page.value.url}\n\n${liveMd}\n`
    }
  }
  return page.value.markdown || ''
})

useSeoMeta({
  title: () => (page.value ? `${page.value.title} — DooTask ${isEn.value ? 'Docs' : '帮助文档'}` : `DooTask ${isEn.value ? 'Docs' : '帮助文档'}`),
  description: () => page.value?.description || '',
  ogTitle: () => page.value?.title || 'DooTask Docs',
  ogDescription: () => page.value?.description || '',
})

const copyMenuOpen = ref(false)
const copyMenuWrapRef = ref<HTMLElement | null>(null)
const copyFeedback = ref('')
let copyFeedbackTimer: ReturnType<typeof setTimeout> | null = null

function showCopyFeedback(label: string) {
  copyFeedback.value = label
  if (copyFeedbackTimer) clearTimeout(copyFeedbackTimer)
  copyFeedbackTimer = setTimeout(() => {
    copyFeedback.value = ''
  }, 1800)
}

function copyPageMarkdown() {
  copyMenuOpen.value = false
  if (!import.meta.client || !activePageMarkdown.value) return
  navigator.clipboard?.writeText(activePageMarkdown.value).then(() => {
    showCopyFeedback(isEn.value ? 'Copied!' : '已复制 Markdown')
  }).catch(() => {})
}

function copyPageLink() {
  copyMenuOpen.value = false
  if (!import.meta.client) return
  navigator.clipboard?.writeText(window.location.href).then(() => {
    showCopyFeedback(isEn.value ? 'URL copied' : '已复制链接')
  }).catch(() => {})
}

function askAiAboutPage() {
  copyMenuOpen.value = false
  if (!page.value) return
  const prompt = isEn.value
    ? `Please summarize the key points and best practices from the "${page.value.title}" documentation.`
    : `请帮我提炼并解读《${page.value.title}》这篇文档的核心要点和常见使用建议。`
  askAssistant(prompt)
}

const mobileSidebarOpen = ref(false)
const drawerTabName = ref('')
const drawerActiveTab = computed(() => {
  if (drawerTabName.value) {
    const matched = navigation.value.find(t => t.tab === drawerTabName.value)
    if (matched) return matched
  }
  return activeTab.value || navigation.value[0] || null
})

function openMobileDrawer() {
  drawerTabName.value = activeTab.value?.tab || navigation.value[0]?.tab || ''
  mobileSidebarOpen.value = true
}

function selectDrawerTab(tab: DocNavTab) {
  const singlePage = tab.groups.length === 1 && tab.groups[0]?.pages.length === 1 ? tab.groups[0].pages[0] : null
  if (singlePage) {
    mobileSidebarOpen.value = false
    navigateTo(singlePage.url)
    return
  }
  drawerTabName.value = tab.tab
}

const searchOpen = ref(false)
const searchQuery = ref('')
const selectedResultIdx = ref(0)
const searchInputRef = ref<HTMLInputElement | null>(null)
const articleRef = ref<HTMLElement | null>(null)
const activeHeadingId = ref('')
const lightboxSrc = ref('')
const lightboxAlt = ref('')

const POPULAR_SLUGS_ZH = ['quickstart', 'ai/employees', 'ai/documents', 'deploy/quickstart', 'apps/search', 'guide/projects']
const POPULAR_SLUGS_EN = ['en/quickstart', 'en/ai/employees', 'en/ai/documents', 'en/deploy/quickstart', 'en/apps/search', 'en/guide/projects']

function escapeHtmlText(str: string) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function highlightTerms(text: string, terms: string[]) {
  let out = escapeHtmlText(text)
  for (const term of terms) {
    if (!term) continue
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    out = out.replace(new RegExp(`(${escaped})`, 'gi'), '<mark class="dt-doc-mark">$1</mark>')
  }
  return out
}

function extractContextSnippet(item: DocSearchItem, terms: string[]) {
  const haystack = item.text || item.desc || ''
  if (!terms.length) return escapeHtmlText(item.desc || haystack.slice(0, 110))
  const lower = haystack.toLowerCase()
  let hitPos = -1
  for (const t of terms) {
    const pos = lower.indexOf(t)
    if (pos !== -1 && (hitPos === -1 || pos < hitPos)) hitPos = pos
  }
  if (hitPos === -1) return highlightTerms(item.desc || haystack.slice(0, 120), terms)
  const start = Math.max(0, hitPos - 36)
  const end = Math.min(haystack.length, hitPos + 108)
  const raw = (start > 0 ? '…' : '') + haystack.slice(start, end).trim() + (end < haystack.length ? '…' : '')
  return highlightTerms(raw, terms)
}

const filteredResults = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  const list = searchIndex.value
  if (!q) {
    const preferred = isEn.value ? POPULAR_SLUGS_EN : POPULAR_SLUGS_ZH
    const bySlug = new Map(list.map(i => [i.slug, i]))
    const picked = preferred.map(s => bySlug.get(s)).filter(Boolean) as DocSearchItem[]
    const base = picked.length ? picked : list.slice(0, 8)
    return base.map(item => ({
      ...item,
      titleHtml: escapeHtmlText(item.title),
      snippetHtml: escapeHtmlText(item.desc),
    }))
  }

  const terms = q.split(/\s+/).filter(Boolean)
  return list
    .map((item) => {
      const titleL = item.title.toLowerCase()
      const descL = item.desc.toLowerCase()
      const headL = item.headings.join(' ').toLowerCase()
      const textL = item.text.toLowerCase()
      let score = 0
      for (const t of terms) {
        if (titleL.includes(t)) score += 14
        if (headL.includes(t)) score += 7
        if (descL.includes(t)) score += 4
        if (textL.includes(t)) score += 2
      }
      return { item, score }
    })
    .filter(x => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 15)
    .map(x => ({
      ...x.item,
      titleHtml: highlightTerms(x.item.title, terms),
      snippetHtml: extractContextSnippet(x.item, terms),
    }))
})

watch(searchQuery, () => {
  selectedResultIdx.value = 0
})

function openSearch() {
  searchOpen.value = true
  nextTick(() => searchInputRef.value?.focus())
}

function closeSearch() {
  searchOpen.value = false
  searchQuery.value = ''
}

function askAiWithSearchQuery() {
  const q = searchQuery.value.trim()
  if (!q) return
  closeSearch()
  askAssistant(q)
}

function moveSearchSelection(delta: number) {
  const len = filteredResults.value.length
  if (!len) return
  selectedResultIdx.value = (selectedResultIdx.value + delta + len) % len
}

function goSelectedResult() {
  const hit = filteredResults.value[selectedResultIdx.value]
  if (hit) {
    closeSearch()
    navigateTo(hit.url)
  }
}

function onArticleClick(e: MouseEvent) {
  const target = e.target as HTMLElement | null
  if (!target) return

  const copyBtn = target.closest<HTMLButtonElement>('[data-copy-code]')
  if (copyBtn) {
    const raw = decodeURIComponent(copyBtn.dataset.copyCode || '')
    navigator.clipboard?.writeText(raw).then(() => {
      const span = copyBtn.querySelector('span')
      if (span) {
        const prev = span.textContent
        span.textContent = isEn.value ? 'Copied!' : '已复制'
        setTimeout(() => {
          span.textContent = prev || 'Copy'
        }, 1500)
      }
    }).catch(() => {})
    return
  }

  const tabBtn = target.closest<HTMLButtonElement>('[data-tab-btn]')
  if (tabBtn) {
    const container = tabBtn.closest('[data-doc-tabs]')
    const idx = tabBtn.dataset.tabBtn
    if (container && idx !== undefined) {
      container.querySelectorAll('[data-tab-btn]').forEach((b) => {
        b.classList.toggle('is-active', (b as HTMLElement).dataset.tabBtn === idx)
      })
      container.querySelectorAll('[data-tab-panel]').forEach((p) => {
        p.classList.toggle('is-active', (p as HTMLElement).dataset.tabPanel === idx)
      })
    }
    return
  }

  const zoomImg = target.closest<HTMLImageElement>('img[data-doc-zoomable="true"]')
  if (zoomImg && zoomImg.src) {
    lightboxSrc.value = zoomImg.src
    const fig = zoomImg.closest('figure')
    lightboxAlt.value = fig?.querySelector('figcaption')?.textContent?.trim() || zoomImg.alt || ''
    return
  }

  const anchor = target.closest<HTMLAnchorElement>('a[href]')
  if (anchor && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
    const href = anchor.getAttribute('href') || ''
    if (href.startsWith('/') && !href.startsWith('//')) {
      e.preventDefault()
      navigateTo(href)
    }
  }
}

let headingObserver: IntersectionObserver | null = null

function setupTocObserver() {
  headingObserver?.disconnect()
  if (!import.meta.client || !articleRef.value || !effectiveToc.value.length) return
  activeHeadingId.value = effectiveToc.value[0]?.id || ''
  const selector = page.value?.isChangelog && liveChangelogEntries.value.length
    ? 'section.dt-doc-update[id]'
    : 'h2[id], h3[id]'
  const headings = Array.from(articleRef.value.querySelectorAll<HTMLElement>(selector))
  if (!headings.length) return

  headingObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries.filter(en => en.isIntersecting)
      if (visible.length) {
        activeHeadingId.value = visible[0].target.id
      }
    },
    { rootMargin: '-116px 0px -65% 0px', threshold: 0.1 },
  )
  headings.forEach(h => headingObserver?.observe(h))
}

function onGlobalClick(e: MouseEvent) {
  if (!copyMenuOpen.value) return
  const target = e.target as Node | null
  if (copyMenuWrapRef.value && target && !copyMenuWrapRef.value.contains(target)) {
    copyMenuOpen.value = false
  }
}

function onGlobalKeydown(e: KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    if (searchOpen.value) closeSearch()
    else openSearch()
  }
  else if (e.key === 'Escape') {
    if (copyMenuOpen.value) copyMenuOpen.value = false
    else if (lightboxSrc.value) lightboxSrc.value = ''
    else if (searchOpen.value) closeSearch()
    else if (mobileSidebarOpen.value) mobileSidebarOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('keydown', onGlobalKeydown)
  document.addEventListener('click', onGlobalClick)
  nextTick(setupTocObserver)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onGlobalKeydown)
  document.removeEventListener('click', onGlobalClick)
  headingObserver?.disconnect()
  if (copyFeedbackTimer) clearTimeout(copyFeedbackTimer)
})

watch(
  () => [page.value?.slug, visibleChangelogEntries.value.length],
  () => {
    mobileSidebarOpen.value = false
    copyMenuOpen.value = false
    nextTick(setupTocObserver)
  },
)
</script>
