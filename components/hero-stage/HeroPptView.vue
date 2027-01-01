<template>
  <HeroStageShell
    :is-dark="isDark"
    :is-en="isEn"
    :embedded="embedded"
    :show-sidebar="false"
    :show-ai-fab="false"
    active-nav="file"
  >
    <div
      class="ppt-root flex h-full min-h-0 flex-1 flex-col transition-colors duration-500"
      :class="isDark ? 'bg-[#151518]' : 'bg-[#E7E9EC]'"
    >
      <!-- ================================================================ -->
      <!-- TOP DOUBLE-ROW ONLYOFFICE RIBBON                                 -->
      <!-- ================================================================ -->
      <header class="shrink-0 transition-colors duration-500">
        <!-- Row 1: Menu Tabs + Right Utilities + Theme Capsule -->
        <div
          class="flex h-[30px] shrink-0 items-stretch justify-between gap-3 px-[14px] transition-colors duration-500"
          :class="isDark ? 'bg-[#1C1C1E] text-[#C7C7CC]' : 'bg-white text-[#3F444C]'"
        >
          <nav class="flex h-full min-w-0 items-stretch gap-[1px] overflow-hidden">
            <button
              v-for="tab in ribbonTabs"
              :key="tab.key"
              type="button"
              class="relative flex h-full shrink-0 cursor-pointer items-center px-[8px] text-[12.5px] leading-none whitespace-nowrap transition-colors"
              :class="tab.key === 'home'
                ? (isDark ? 'font-medium text-[#F2F2F2]' : 'font-medium text-[#1F2329]')
                : (isDark ? 'text-[#AEAEB2] hover:text-[#F2F2F2]' : 'text-[#4B515A] hover:text-[#1F2329]')"
            >
              <span>{{ isEn ? tab.en : tab.zh }}</span>
              <span
                v-if="tab.key === 'home'"
                class="absolute inset-x-[8px] bottom-0 h-[2px] rounded-full"
                :class="isDark ? 'bg-[#FF7A4D]' : 'bg-[#E0663A]'"
              />
            </button>
          </nav>

          <div class="flex shrink-0 items-center gap-[7px]">
            <span
              class="inline-flex h-[22px] w-[22px] items-center justify-center rounded-[4px] transition-colors"
              :class="isDark ? 'text-[#AEAEB2] hover:bg-white/[0.08] hover:text-white' : 'text-[#5B616A] hover:bg-[#F0F2F4] hover:text-[#1F2329]'"
              :title="isEn ? 'Search' : '搜索'"
            >
              <Search class="h-[14px] w-[14px]" :stroke-width="1.8" />
            </span>
            <span
              class="inline-flex h-[22px] w-[22px] items-center justify-center rounded-[4px] transition-colors"
              :class="isDark ? 'text-[#AEAEB2] hover:bg-white/[0.08] hover:text-white' : 'text-[#5B616A] hover:bg-[#F0F2F4] hover:text-[#1F2329]'"
              :title="isEn ? 'Share' : '分享'"
            >
              <Share2 class="h-[14px] w-[14px]" :stroke-width="1.8" />
            </span>
            <span
              class="inline-flex h-[22px] w-[22px] items-center justify-center rounded-[4px] transition-colors"
              :class="isDark ? 'text-[#AEAEB2] hover:bg-white/[0.08] hover:text-white' : 'text-[#5B616A] hover:bg-[#F0F2F4] hover:text-[#1F2329]'"
              :title="isEn ? 'Version history' : '历史版本'"
            >
              <History class="h-[14px] w-[14px]" :stroke-width="1.8" />
            </span>

            <span
              class="mx-[1px] h-[13px] w-px shrink-0"
              :class="isDark ? 'bg-white/[0.12]' : 'bg-[#E1E4E8]'"
            />

            <!-- Compact PPT Theme Capsule: Emerald / Obsidian -->
            <div
              class="flex h-[24px] shrink-0 items-center gap-[2px] rounded-full border p-[2px] transition-colors duration-500"
              :class="isDark ? 'border-white/[0.12] bg-[#2A2A2D]' : 'border-[#DDE0E5] bg-[#EEF0F3]'"
            >
              <button
                v-for="t in themeOptions"
                :key="t.key"
                type="button"
                :data-demo-target="t.key === 'obsidian' ? 'ppt-theme-obsidian' : undefined"
                class="inline-flex h-full cursor-pointer items-center gap-[4px] rounded-full px-[8px] text-[10.5px] leading-none font-medium whitespace-nowrap transition-all duration-300"
                :class="[
                  activeTheme === t.key
                    ? (isDark ? 'bg-[#3A3A3E] text-[#F2F2F2] shadow-[0_1px_2px_rgba(0,0,0,0.4)]' : 'bg-white text-[#1F2329] shadow-[0_1px_2px_rgba(16,24,40,0.14)]')
                    : (isDark ? 'text-[#AEAEB2] hover:text-[#F2F2F2]' : 'text-[#646A73] hover:text-[#1F2329]'),
                  t.key === 'obsidian' && demoHoverTarget === 'ppt-theme-obsidian'
                    ? ['ring-2 ring-[#FBBF24] ring-offset-1 scale-[1.05]', isDark ? 'ring-offset-[#1C1C1E]' : 'ring-offset-white']
                    : '',
                ]"
                :title="isEn ? t.en : t.zh"
                @click="selectTheme(t.key)"
              >
                <span class="h-[7px] w-[7px] shrink-0 rounded-full" :style="{ background: t.dot }" />
                <span>{{ isEn ? t.en : t.zh }}</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Row 2: Authentic OnlyOffice Formatting Toolbar -->
        <div
          class="flex h-[74px] shrink-0 items-stretch gap-[9px] border-b px-[12px] text-[11px] transition-colors duration-500"
          :class="isDark ? 'border-white/[0.08] bg-[#1C1C1E] text-[#C7C7CC]' : 'border-[#DCE0E5] bg-white text-[#3F444C]'"
        >
          <!-- Clipboard mini grid -->
          <div class="grid shrink-0 grid-cols-2 grid-rows-2 place-items-center gap-x-[11px] gap-y-[3px] py-[10px]">
            <span
              v-for="item in clipboardTools"
              :key="item.key"
              class="inline-flex h-[24px] w-[24px] items-center justify-center rounded-[3px] transition-colors"
              :class="hoverBtn"
              :title="isEn ? item.en : item.zh"
            >
              <component :is="item.icon" class="h-[14px] w-[14px]" :stroke-width="1.6" />
            </span>
          </div>

          <span class="my-[10px] w-px shrink-0" :class="dividerCls" />

          <!-- Add Slide + Present -->
          <div class="flex shrink-0 items-center gap-[6px]">
            <button
              type="button"
              class="flex h-[48px] cursor-pointer items-center gap-[7px] rounded-[4px] px-[5px] transition-colors"
              :class="hoverBtn"
              :title="isEn ? 'Add Slide' : '添加幻灯片'"
            >
              <span
                class="relative flex h-[25px] w-[25px] shrink-0 items-center justify-center rounded-[4px] transition-colors duration-300"
                :class="isDark ? 'bg-[#2D2D31] text-[#FF8A5C]' : 'bg-[#FFF1EC] text-[#D8512B]'"
              >
                <Presentation class="h-[15px] w-[15px]" :stroke-width="1.8" />
                <span class="absolute -right-[3px] -bottom-[3px] inline-flex h-[10px] w-[10px] items-center justify-center rounded-full bg-[#2B72D6] text-white">
                  <Plus class="h-[7px] w-[7px]" :stroke-width="3.4" />
                </span>
              </span>
              <span class="flex flex-col items-start gap-[2px] leading-none">
                <span class="whitespace-nowrap font-medium">{{ isEn ? 'Add Slide' : '添加幻灯片' }}</span>
                <ChevronDown class="h-[10px] w-[10px] opacity-60" :stroke-width="2" />
              </span>
            </button>
            <span
              class="inline-flex h-[26px] w-[24px] items-center justify-center rounded-[3px] border transition-colors"
              :class="[fieldCls, 'cursor-pointer']"
              :title="isEn ? 'Start slideshow' : '开始放映'"
            >
              <Play class="h-[12px] w-[12px]" :stroke-width="1.8" />
            </span>
          </div>

          <span class="my-[10px] w-px shrink-0" :class="dividerCls" />

          <!-- Font group -->
          <div class="flex shrink-0 flex-col justify-center gap-[5px]">
            <div class="flex items-center gap-[4px]">
              <span
                class="flex h-[24px] w-[114px] items-center justify-between gap-[4px] rounded-[2px] border px-[7px] transition-colors"
                :class="fieldCls"
                :title="isEn ? 'Font family' : '字体'"
              >
                <span class="truncate">{{ isEn ? 'Arial' : 'PingFang SC' }}</span>
                <ChevronDown class="h-[10px] w-[10px] shrink-0 opacity-60" :stroke-width="2" />
              </span>
              <span
                class="flex h-[24px] w-[44px] items-center justify-between gap-[2px] rounded-[2px] border px-[6px] tabular-nums transition-colors"
                :class="fieldCls"
                :title="isEn ? 'Font size' : '字号'"
              >
                <span>24</span>
                <ChevronDown class="h-[10px] w-[10px] shrink-0 opacity-60" :stroke-width="2" />
              </span>
              <span class="flex items-center gap-[1px] pl-[2px]">
                <span class="inline-flex h-[22px] w-[20px] items-center justify-center rounded-[3px] text-[11px] font-medium" :class="hoverBtn">
                  A<sup class="text-[7px]">+</sup>
                </span>
                <span class="inline-flex h-[22px] w-[20px] items-center justify-center rounded-[3px] text-[11px] font-medium" :class="hoverBtn">
                  A<sub class="text-[7px]">-</sub>
                </span>
                <span class="inline-flex h-[22px] w-[20px] items-center justify-center rounded-[3px] text-[10.5px] font-medium" :class="hoverBtn">Aa</span>
              </span>
              <span class="inline-flex h-[22px] w-[22px] items-center justify-center rounded-[3px] transition-colors" :class="hoverBtn" :title="isEn ? 'Clear formatting' : '清除格式'">
                <Eraser class="h-[13px] w-[13px]" :stroke-width="1.6" />
              </span>
            </div>

            <div class="flex items-center gap-[1px]">
              <span class="inline-flex h-[22px] w-[22px] items-center justify-center rounded-[3px] transition-colors" :class="hoverBtn" :title="isEn ? 'Bold' : '加粗'">
                <Bold class="h-[13px] w-[13px]" :stroke-width="2.1" />
              </span>
              <span class="inline-flex h-[22px] w-[22px] items-center justify-center rounded-[3px] transition-colors" :class="hoverBtn" :title="isEn ? 'Italic' : '斜体'">
                <Italic class="h-[13px] w-[13px]" :stroke-width="1.8" />
              </span>
              <span class="inline-flex h-[22px] w-[22px] items-center justify-center rounded-[3px] transition-colors" :class="hoverBtn" :title="isEn ? 'Underline' : '下划线'">
                <Underline class="h-[13px] w-[13px]" :stroke-width="1.8" />
              </span>
              <span class="inline-flex h-[22px] w-[22px] items-center justify-center rounded-[3px] transition-colors" :class="hoverBtn" :title="isEn ? 'Strikethrough' : '删除线'">
                <Strikethrough class="h-[13px] w-[13px]" :stroke-width="1.8" />
              </span>
              <span class="inline-flex h-[22px] w-[22px] items-center justify-center rounded-[3px] transition-colors" :class="hoverBtn" :title="isEn ? 'Superscript' : '上标'">
                <Superscript class="h-[13px] w-[13px]" :stroke-width="1.8" />
              </span>
              <span class="inline-flex h-[22px] w-[22px] items-center justify-center rounded-[3px] transition-colors" :class="hoverBtn" :title="isEn ? 'Subscript' : '下标'">
                <Subscript class="h-[13px] w-[13px]" :stroke-width="1.8" />
              </span>
              <span class="ml-[3px] inline-flex h-[22px] w-[22px] flex-col items-center justify-center rounded-[3px] transition-colors" :class="hoverBtn" :title="isEn ? 'Font color' : '字体颜色'">
                <span class="text-[11px] leading-none font-semibold">A</span>
                <span class="mt-[1px] h-[2px] w-[12px] rounded-full bg-[#E0663A]" />
              </span>
              <span class="inline-flex h-[22px] w-[22px] flex-col items-center justify-center rounded-[3px] transition-colors" :class="hoverBtn" :title="isEn ? 'Highlight' : '突出显示'">
                <Highlighter class="h-[12px] w-[12px]" :stroke-width="1.7" />
                <span class="mt-[1px] h-[2px] w-[11px] rounded-full bg-[#F3C623]" />
              </span>
            </div>
          </div>

          <span class="my-[10px] w-px shrink-0" :class="dividerCls" />

          <!-- Paragraph group -->
          <div class="flex shrink-0 flex-col justify-center gap-[5px]">
            <div class="flex items-center gap-[1px]">
              <span
                v-for="item in paragraphTopTools"
                :key="item.key"
                class="inline-flex h-[22px] w-[23px] items-center justify-center rounded-[3px] transition-colors"
                :class="hoverBtn"
                :title="isEn ? item.en : item.zh"
              >
                <component :is="item.icon" class="h-[13px] w-[13px]" :stroke-width="1.7" />
              </span>
            </div>
            <div class="flex items-center gap-[1px]">
              <span
                v-for="item in paragraphBottomTools"
                :key="item.key"
                class="inline-flex h-[22px] w-[23px] items-center justify-center rounded-[3px] transition-colors"
                :class="hoverBtn"
                :title="isEn ? item.en : item.zh"
              >
                <component :is="item.icon" class="h-[13px] w-[13px]" :stroke-width="1.7" />
              </span>
            </div>
          </div>

          <span class="my-[10px] w-px shrink-0" :class="dividerCls" />

          <!-- Insert group: Text Box / Image / Shapes -->
          <div class="flex shrink-0 items-center gap-[4px]">
            <span
              class="flex h-[54px] w-[46px] cursor-pointer flex-col items-center justify-center gap-[5px] rounded-[3px] transition-colors"
              :class="hoverBtn"
              :title="isEn ? 'Text Box' : '文本框'"
            >
              <Type class="h-[16px] w-[16px]" :stroke-width="1.5" />
              <span class="text-[10px] leading-none whitespace-nowrap">{{ isEn ? 'Text Box' : '文本框' }}</span>
            </span>
            <span
              class="flex h-[54px] w-[44px] cursor-pointer flex-col items-center justify-center gap-[5px] rounded-[3px] transition-colors"
              :class="hoverBtn"
              :title="isEn ? 'Image' : '图片'"
            >
              <Image class="h-[16px] w-[16px]" :stroke-width="1.5" />
              <span class="text-[10px] leading-none whitespace-nowrap">{{ isEn ? 'Image' : '图片' }}</span>
            </span>
            <span
              class="flex h-[40px] cursor-pointer items-center gap-[5px] rounded-[3px] border px-[6px] transition-colors"
              :class="fieldCls"
              :title="isEn ? 'Shapes' : '形状'"
            >
              <span class="grid grid-cols-3 gap-[3px]">
                <Square class="h-[10px] w-[10px]" :stroke-width="1.5" />
                <Circle class="h-[10px] w-[10px]" :stroke-width="1.5" />
                <Triangle class="h-[10px] w-[10px]" :stroke-width="1.5" />
                <ArrowRight class="h-[10px] w-[10px]" :stroke-width="1.5" />
                <Star class="h-[10px] w-[10px]" :stroke-width="1.5" />
                <Hexagon class="h-[10px] w-[10px]" :stroke-width="1.5" />
              </span>
              <ChevronDown class="h-[10px] w-[10px] shrink-0 opacity-60" :stroke-width="2" />
            </span>
          </div>

          <span class="my-[10px] w-px shrink-0" :class="dividerCls" />

          <!-- Arrange group -->
          <div class="flex shrink-0 flex-col justify-center gap-[5px]">
            <div class="flex items-center gap-[1px]">
              <span
                v-for="item in arrangeTopTools"
                :key="item.key"
                class="inline-flex h-[22px] w-[23px] items-center justify-center rounded-[3px] transition-colors"
                :class="hoverBtn"
                :title="isEn ? item.en : item.zh"
              >
                <component :is="item.icon" class="h-[13px] w-[13px]" :stroke-width="1.7" />
              </span>
            </div>
            <div class="flex items-center gap-[1px]">
              <span
                v-for="item in arrangeBottomTools"
                :key="item.key"
                class="inline-flex h-[22px] w-[23px] items-center justify-center rounded-[3px] transition-colors"
                :class="hoverBtn"
                :title="isEn ? item.en : item.zh"
              >
                <component :is="item.icon" class="h-[13px] w-[13px]" :stroke-width="1.7" />
              </span>
            </div>
          </div>
        </div>
      </header>

      <!-- ================================================================ -->
      <!-- MIDDLE WORKSPACE: RAILS + THUMBNAILS + SLIDE + NOTES             -->
      <!-- ================================================================ -->
      <div class="flex min-h-0 flex-1">
        <!-- Left Narrow Tool Rail -->
        <aside
          class="flex w-[39px] shrink-0 flex-col items-center gap-[5px] border-r pt-[8px] transition-colors duration-500"
          :class="isDark ? 'border-white/[0.08] bg-[#18181B]' : 'border-[#DCE0E5] bg-[#F1F2F4]'"
        >
          <span
            v-for="tool in leftRailTools"
            :key="tool.key"
            class="inline-flex h-[28px] w-[28px] items-center justify-center rounded-[5px] transition-colors"
            :class="tool.key === 'slides'
              ? (isDark ? 'bg-[#2C2C2E] text-[#F2F2F2]' : 'bg-[#E2E5E9] text-[#2F343B]')
              : (isDark ? 'text-[#8E8E93] hover:bg-white/[0.06] hover:text-[#F2F2F2]' : 'text-[#6B7280] hover:bg-[#E6E8EC] hover:text-[#2F343B]')"
            :title="isEn ? tool.en : tool.zh"
          >
            <component :is="tool.icon" class="h-[15px] w-[15px]" :stroke-width="1.7" />
          </span>
        </aside>

        <!-- Slide Thumbnail Pane (5 Slides, Slide 2 Active) -->
        <aside
          class="flex w-[229px] shrink-0 flex-col border-r pt-[12px] pb-[10px] transition-colors duration-500"
          :class="isDark ? 'border-white/[0.08] bg-[#1A1A1D]' : 'border-[#DCE0E5] bg-[#F1F2F4]'"
        >
          <div class="flex min-h-0 flex-1 flex-col gap-[11px] overflow-hidden pr-[9px] pl-[8px]">
            <div
              v-for="(slide, idx) in slides"
              :key="slide.key"
              class="flex shrink-0 items-start gap-[6px]"
            >
              <span
                class="w-[13px] shrink-0 pt-[3px] text-right text-[10px] leading-none tabular-nums transition-colors"
                :class="idx === 1
                  ? 'font-medium text-[#2B72D6]'
                  : (isDark ? 'text-[#8E8E93]' : 'text-[#6B7280]')"
              >
                {{ idx + 1 }}
              </span>

              <div
                class="relative aspect-video w-full overflow-hidden rounded-[2px] transition-all duration-500"
                :class="idx === 1
                  ? 'ring-2 ring-[#2B72D6] shadow-[0_2px_8px_rgba(43,114,214,0.28)]'
                  : (isDark ? 'ring-1 ring-white/[0.14]' : 'ring-1 ring-black/[0.12]')"
              >
                <!-- Theme crossfade layers -->
                <div
                  class="pointer-events-none absolute inset-0 transition-opacity duration-500"
                  :style="{ background: palettes.emerald.canvas, opacity: activeTheme === 'emerald' ? 1 : 0 }"
                />
                <div
                  class="pointer-events-none absolute inset-0 transition-opacity duration-500"
                  :style="{ background: palettes.obsidian.canvas, opacity: activeTheme === 'obsidian' ? 1 : 0 }"
                />

                <!-- Thumbnail Content -->
                <div class="relative z-10 flex h-full w-full flex-col p-[8px] transition-colors duration-500" :style="{ color: palette.ink }">
                  <!-- Slide 1: Cover -->
                  <template v-if="slide.key === 'cover'">
                    <span class="text-[6px] leading-none tracking-[0.14em] uppercase transition-colors duration-500" :style="{ color: palette.accent }">
                      DOOTASK
                    </span>
                    <div class="mt-auto mb-auto">
                      <div class="text-[9px] leading-[1.25] font-semibold">
                        {{ isEn ? 'DooTask v2.0 Launch' : 'DooTask v2.0 产品发布' }}
                      </div>
                      <div class="mt-[3px] text-[5.5px] leading-none transition-colors duration-500" :style="{ color: palette.muted }">
                        {{ isEn ? 'Q4 Delivery Review · AI Collaboration' : 'Q4 交付复盘 · 智能协作升级' }}
                      </div>
                      <div class="mt-[5px] h-[1.5px] w-[26px] rounded-full transition-colors duration-500" :style="{ backgroundColor: palette.accent }" />
                    </div>
                    <div class="flex items-center justify-between text-[4.5px] leading-none transition-colors duration-500" :style="{ color: palette.subtle }">
                      <span>2024 Q4 · INTERNAL</span>
                      <span>01</span>
                    </div>
                  </template>

                  <!-- Slide 2: Core Metrics (Active) -->
                  <template v-else-if="slide.key === 'metrics'">
                    <div class="text-[7.5px] leading-none font-semibold">
                      {{ isEn ? 'Core Operating Metrics' : '核心经营指标' }}
                    </div>
                    <div class="mt-[2px] text-[4.8px] leading-none transition-colors duration-500" :style="{ color: palette.muted }">
                      {{ isEn ? 'Q4 Delivery & Efficiency' : 'Q4 交付质量与效能' }}
                    </div>
                    <div class="mt-[5px] grid grid-cols-3 gap-[3px]">
                      <div
                        v-for="k in kpiSlidesShort"
                        :key="k"
                        class="rounded-[2px] border px-[3px] py-[3px] transition-colors duration-500"
                        :style="{ backgroundColor: palette.card, borderColor: palette.border }"
                      >
                        <div class="text-[7px] leading-none font-bold tabular-nums transition-colors duration-500" :style="{ color: palette.accent }">
                          {{ k }}
                        </div>
                        <div class="mt-[2px] text-[4.2px] leading-none transition-colors duration-500" :style="{ color: palette.muted }">
                          {{ isEn ? 'Q4' : 'Q4' }}
                        </div>
                      </div>
                    </div>
                    <div class="mt-[4px] flex flex-1 items-end gap-[4px] rounded-[2px] border px-[4px] pt-[3px] pb-[2px] transition-colors duration-500" :style="{ backgroundColor: palette.card, borderColor: palette.border }">
                      <div
                        v-for="(h, bIdx) in [40, 58, 76, 94]"
                        :key="bIdx"
                        class="flex-1 rounded-t-[1px] transition-all duration-500"
                        :style="{ height: h + '%', backgroundColor: bIdx === 3 ? palette.accent : palette.barMuted }"
                      />
                    </div>
                  </template>

                  <!-- Slide 3: Q4 Delivery Review -->
                  <template v-else-if="slide.key === 'review'">
                    <div class="text-[7.5px] leading-none font-semibold">
                      {{ isEn ? 'Q4 Delivery Review' : 'Q4 交付复盘' }}
                    </div>
                    <div class="mt-[2px] text-[4.8px] leading-none transition-colors duration-500" :style="{ color: palette.muted }">
                      {{ isEn ? 'Key outcomes & learnings' : '关键成果与经验总结' }}
                    </div>
                    <div class="mt-[6px] flex flex-1 flex-col justify-between">
                      <div v-for="(row, rIdx) in 3" :key="rIdx" class="flex items-center gap-[4px]">
                        <span class="h-[4px] w-[4px] shrink-0 rounded-[1px] transition-colors duration-500" :style="{ backgroundColor: palette.accent }" />
                        <span
                          class="h-[3px] flex-1 rounded-full transition-colors duration-500"
                          :style="{ backgroundColor: palette.barMuted, width: `${[78, 62, 86][rIdx]}%` }"
                        />
                      </div>
                    </div>
                    <div class="mt-[4px] rounded-[2px] px-[3px] py-[2px] text-[4.2px] leading-none transition-colors duration-500" :style="{ backgroundColor: palette.accentSoft, color: palette.accent }">
                      {{ isEn ? 'On-time delivery 96.4% · +42% velocity' : '按时交付 96.4% · 流转提速 +42%' }}
                    </div>
                  </template>

                  <!-- Slide 4: Roadmap -->
                  <template v-else-if="slide.key === 'roadmap'">
                    <div class="text-[7.5px] leading-none font-semibold">
                      {{ isEn ? '2025 Product Roadmap' : '2025 产品路线' }}
                    </div>
                    <div class="mt-[2px] text-[4.8px] leading-none transition-colors duration-500" :style="{ color: palette.muted }">
                      {{ isEn ? 'AI-native private collaboration' : 'AI 原生私有化协作' }}
                    </div>
                    <div class="mt-[6px] grid flex-1 grid-cols-2 gap-[3px]">
                      <div
                        v-for="n in 4"
                        :key="n"
                        class="rounded-[2px] border p-[3px] transition-colors duration-500"
                        :style="{ backgroundColor: palette.card, borderColor: palette.border }"
                      >
                        <span class="block h-[2px] w-[12px] rounded-full transition-colors duration-500" :style="{ backgroundColor: palette.accent, opacity: 1 - (n - 1) * 0.18 }" />
                        <span class="mt-[3px] block h-[2px] w-[78%] rounded-full transition-colors duration-500" :style="{ backgroundColor: palette.barMuted }" />
                      </div>
                    </div>
                  </template>

                  <!-- Slide 5: Thank You -->
                  <template v-else>
                    <div class="mt-auto mb-auto">
                      <div class="text-[9px] leading-none font-semibold">
                        {{ isEn ? 'Thank You · Q&A' : '感谢聆听 · Q&A' }}
                      </div>
                      <div class="mt-[4px] h-[1.5px] w-[24px] rounded-full transition-colors duration-500" :style="{ backgroundColor: palette.accent }" />
                      <div class="mt-[4px] text-[4.8px] leading-none transition-colors duration-500" :style="{ color: palette.muted }">
                        {{ isEn ? 'Questions & discussion' : '欢迎交流与建议' }}
                      </div>
                    </div>
                    <div class="text-[4.5px] leading-none transition-colors duration-500" :style="{ color: palette.subtle }">
                      DooTask v2.0
                    </div>
                  </template>
                </div>
              </div>
            </div>
          </div>
        </aside>

        <!-- Main Column: Workspace + Notes -->
        <div class="flex min-w-0 flex-1 flex-col">
          <!-- Canvas Workspace -->
          <div
            class="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden transition-colors duration-500"
            :class="isDark ? 'bg-[#151518]' : 'bg-[#E7E9EC]'"
          >
            <!-- 16:9 Slide Canvas -->
            <div
              class="relative aspect-video w-full shrink-0 overflow-hidden rounded-[2px] transition-shadow duration-500"
              :class="[
                isDark ? 'shadow-[0_14px_42px_rgba(0,0,0,0.58)]' : 'shadow-[0_14px_36px_rgba(15,23,42,0.20)]',
                'mr-[32px] ml-[18px]',
              ]"
            >
              <!-- Smooth crossfading theme backgrounds -->
              <div
                class="pointer-events-none absolute inset-0 transition-opacity duration-500"
                :style="{ background: palettes.emerald.canvas, opacity: activeTheme === 'emerald' ? 1 : 0 }"
              />
              <div
                class="pointer-events-none absolute inset-0 transition-opacity duration-500"
                :style="{ background: palettes.obsidian.canvas, opacity: activeTheme === 'obsidian' ? 1 : 0 }"
              />
              <!-- Dot texture + ambient glows -->
              <div class="ppt-dot-grid pointer-events-none absolute inset-0" />
              <div
                class="pointer-events-none absolute -top-[120px] -right-[90px] h-[360px] w-[360px] rounded-full blur-[90px] transition-colors duration-500"
                :style="{ backgroundColor: palette.glow }"
              />
              <div
                class="pointer-events-none absolute -bottom-[150px] -left-[70px] h-[320px] w-[320px] rounded-full blur-[100px] transition-colors duration-500"
                :style="{ backgroundColor: palette.accentSoft }"
              />

              <!-- Right decorative whitespace (keeps AI floating window clear of KPIs) -->
              <div class="pointer-events-none absolute inset-y-[64px] right-[44px] w-[24%]">
                <span
                  class="absolute top-[54px] -right-[10px] text-[128px] leading-none font-black tracking-[-0.07em] transition-colors duration-500"
                  :style="{ color: palette.faint }"
                >
                  Q4
                </span>
                <div class="absolute right-[10px] bottom-[8px] h-[124px] w-[124px]">
                  <svg
                    class="h-full w-full"
                    viewBox="0 0 120 120"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle cx="60" cy="60" r="52" :stroke="palette.ringTrack" stroke-width="1.2" />
                    <circle cx="60" cy="60" r="40" :stroke="palette.ringTrack" stroke-width="1.2" stroke-dasharray="3 5" />
                    <circle
                      cx="60"
                      cy="60"
                      r="52"
                      :stroke="palette.accent"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-dasharray="214 327"
                      transform="rotate(-90 60 60)"
                      class="transition-colors duration-500"
                    />
                  </svg>
                  <div class="absolute inset-0 flex flex-col items-center justify-center gap-[4px]">
                    <span class="text-[15px] leading-none font-semibold tabular-nums transition-colors duration-500" :style="{ color: palette.accent }">
                      96.4%
                    </span>
                    <span class="text-[6.5px] leading-none tracking-[0.16em] uppercase transition-colors duration-500" :style="{ color: palette.subtle }">
                      {{ isEn ? 'On-Time' : '按时交付' }}
                    </span>
                  </div>
                </div>
                <span
                  class="absolute top-0 right-0 h-full w-px"
                  :style="{ background: `linear-gradient(180deg, transparent, ${palette.border} 18%, ${palette.border} 82%, transparent)` }"
                />
              </div>

              <!-- Slide Content -->
              <div class="relative z-10 flex h-full min-h-0 flex-col px-[46px] pt-[28px] pb-[20px]">
                <!-- Eyebrow meta -->
                <div class="flex shrink-0 items-center justify-between">
                  <span class="inline-flex items-center gap-[7px] text-[9.5px] leading-none font-semibold tracking-[0.2em] uppercase transition-colors duration-500" :style="{ color: palette.muted }">
                    <span class="h-[5px] w-[5px] rounded-full transition-colors duration-500" :style="{ backgroundColor: palette.accent }" />
                    DOOTASK · Q4 EXECUTIVE REVIEW
                  </span>
                </div>

                <!-- Slide Title -->
                <div class="mt-[10px] shrink-0" style="max-width: 78%">
                  <h2
                    class="font-semibold tracking-[-0.01em] whitespace-nowrap transition-colors duration-500"
                    :class="isEn ? 'text-[27px] leading-[1.16]' : 'text-[31px] leading-[1.2]'"
                    :style="{ color: palette.ink }"
                  >
                    {{ isEn ? 'DooTask v2.0 Launch & Q4 Delivery Review' : 'DooTask v2.0 产品发布与 Q4 交付复盘' }}
                  </h2>
                  <p class="mt-[7px] truncate text-[12.5px] leading-none transition-colors duration-500" :style="{ color: palette.muted }">
                    {{ isEn ? 'AI collaboration and private deployment powering Q4 delivery efficiency' : '以 AI 协作与私有化部署，驱动 Q4 交付效率与质量双提升' }}
                  </p>
                </div>

                <!-- KPI Cards + Quarterly Trend (confined to left 67% for AI overlay clearance) -->
                <div class="mt-[22px] w-[67%] shrink-0">
                  <div class="grid grid-cols-3 gap-[12px]">
                    <div
                      v-for="kpi in kpis"
                      :key="kpi.key"
                      class="relative flex h-[118px] flex-col justify-between overflow-hidden rounded-[11px] border px-[15px] py-[13px] transition-colors duration-500"
                      :style="{ backgroundColor: palette.card, borderColor: palette.border }"
                    >
                      <span
                        class="absolute top-[15px] left-0 h-[22px] w-[3px] rounded-r-full transition-colors duration-500"
                        :style="{ backgroundColor: palette.accent }"
                      />
                      <div class="flex items-center justify-between">
                        <span class="text-[9px] leading-none font-semibold tracking-[0.14em] uppercase transition-colors duration-500" :style="{ color: palette.subtle }">
                          {{ isEn ? kpi.enCode : kpi.zhCode }}
                        </span>
                        <span
                          class="inline-flex h-[17px] w-[17px] items-center justify-center rounded-full transition-colors duration-500"
                          :style="{ backgroundColor: palette.accentSoft }"
                        >
                          <component :is="kpi.icon" class="h-[9.5px] w-[9.5px] transition-colors duration-500" :style="{ color: palette.accent }" :stroke-width="2" />
                        </span>
                      </div>
                      <div>
                        <div class="text-[30px] leading-none font-bold tracking-[-0.02em] tabular-nums transition-colors duration-500" :style="{ color: palette.accent }">
                          {{ kpi.value }}
                        </div>
                        <div class="mt-[7px] text-[12px] leading-none font-medium transition-colors duration-500" :style="{ color: palette.ink }">
                          {{ isEn ? kpi.enLabel : kpi.zhLabel }}
                        </div>
                        <div class="mt-[4px] text-[9.5px] leading-none transition-colors duration-500" :style="{ color: palette.subtle }">
                          {{ isEn ? kpi.enNote : kpi.zhNote }}
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- Quarterly Trend Bar Chart -->
                  <div
                    class="mt-[14px] flex h-[196px] flex-col overflow-hidden rounded-[11px] border px-[16px] pt-[12px] pb-[9px] transition-colors duration-500"
                    :style="{ backgroundColor: palette.card, borderColor: palette.border }"
                  >
                    <div class="flex shrink-0 items-center justify-between">
                      <span class="text-[12px] leading-none font-semibold transition-colors duration-500" :style="{ color: palette.ink }">
                        {{ isEn ? 'Quarterly Delivery Trend' : '季度交付趋势' }}
                      </span>
                      <div class="flex items-center gap-[12px] text-[9px] leading-none transition-colors duration-500" :style="{ color: palette.subtle }">
                        <span class="inline-flex items-center gap-[5px]">
                          <span class="h-[6px] w-[6px] rounded-[1.5px] transition-colors duration-500" :style="{ backgroundColor: palette.accent }" />
                          {{ isEn ? 'On-time rate' : '按时交付率' }}
                        </span>
                        <span class="inline-flex items-center gap-[5px]">
                          <span class="h-[6px] w-[6px] rounded-[1.5px] transition-colors duration-500" :style="{ backgroundColor: palette.barMuted }" />
                          {{ isEn ? 'Q1–Q3' : 'Q1–Q3' }}
                        </span>
                      </div>
                    </div>

                    <div class="relative mt-[10px] flex min-h-0 flex-1 items-end gap-[18px]">
                      <!-- Grid lines -->
                      <div class="pointer-events-none absolute inset-x-0 top-[6px] bottom-[16px] flex flex-col justify-between">
                        <span v-for="line in 4" :key="line" class="h-px w-full transition-colors duration-500" :style="{ backgroundColor: palette.gridLine }" />
                      </div>
                      <div
                        v-for="(bar, idx) in chartBars"
                        :key="bar.q"
                        class="relative flex h-full flex-1 flex-col items-center justify-end"
                      >
                        <div class="flex h-[96px] w-full items-end justify-center">
                          <div
                            class="relative w-full max-w-[44px] rounded-t-[4px] transition-all duration-700"
                            :style="{ height: bar.height, backgroundColor: idx === chartBars.length - 1 ? palette.accent : palette.barMuted }"
                          >
                            <span
                              class="absolute inset-x-0 -top-[14px] text-center text-[9px] leading-none tabular-nums transition-colors duration-500"
                              :class="idx === chartBars.length - 1 ? 'font-semibold' : ''"
                              :style="{ color: idx === chartBars.length - 1 ? palette.accent : palette.subtle }"
                            >
                              {{ bar.value }}
                            </span>
                          </div>
                        </div>
                        <span
                          class="mt-[5px] text-[9px] leading-none tabular-nums transition-colors duration-500"
                          :class="idx === chartBars.length - 1 ? 'font-semibold' : ''"
                          :style="{ color: idx === chartBars.length - 1 ? palette.ink : palette.subtle }"
                        >
                          {{ bar.q }}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Slide Footer -->
                <div
                  class="mt-auto flex shrink-0 items-center justify-between border-t pt-[9px] text-[9px] leading-none transition-colors duration-500"
                  :style="{ borderColor: palette.border, color: palette.subtle }"
                >
                  <span class="inline-flex items-center gap-[8px]">
                    <span class="font-semibold tracking-[0.08em]">DOOTASK AI CENTER</span>
                    <span class="h-[8px] w-px" :style="{ backgroundColor: palette.border }" />
                    <span>{{ isEn ? 'Collaborative online presentation · OnlyOffice 10.0' : '在线协作演示 · OnlyOffice 10.0' }}</span>
                  </span>
                  <span class="tabular-nums">02 / 05</span>
                </div>
              </div>
            </div>

            <!-- Workspace Scrollbar -->
            <div class="pointer-events-none absolute top-[8px] right-[3px] bottom-[8px] flex w-[5px] flex-col items-center">
              <span class="mt-[18%] h-[44px] w-[5px] rounded-full" :class="isDark ? 'bg-white/[0.14]' : 'bg-black/[0.16]'" />
            </div>
          </div>

          <!-- Notes Bar -->
          <div
            class="flex h-[39px] shrink-0 items-center border-t px-[18px] text-[12.5px] leading-none transition-colors duration-500"
            :class="isDark ? 'border-white/[0.08] bg-[#1B1B1E] text-[#AEAEB2]' : 'border-[#DCE0E5] bg-[#F7F8F9] text-[#3F444C]'"
          >
            <span class="truncate">{{ isEn ? 'Click to add notes' : '单击此处添加批注' }}</span>
          </div>
        </div>

        <!-- Right Narrow Tool Rail -->
        <aside
          class="flex w-[30px] shrink-0 flex-col items-center gap-[4px] border-l pt-[8px] transition-colors duration-500"
          :class="isDark ? 'border-white/[0.08] bg-[#18181B]' : 'border-[#DCE0E5] bg-[#F1F2F4]'"
        >
          <span
            v-for="tool in rightRailTools"
            :key="tool.key"
            class="inline-flex h-[26px] w-[24px] items-center justify-center rounded-[4px] transition-colors"
            :class="isDark ? 'text-[#8E8E93] hover:bg-white/[0.06] hover:text-[#F2F2F2]' : 'text-[#6B7280] hover:bg-[#E6E8EC] hover:text-[#2F343B]'"
            :title="isEn ? tool.en : tool.zh"
          >
            <component :is="tool.icon" class="h-[13.5px] w-[13.5px]" :stroke-width="1.7" />
          </span>
        </aside>
      </div>

      <!-- ================================================================ -->
      <!-- BOTTOM STATUS BAR                                                -->
      <!-- ================================================================ -->
      <footer
        class="flex h-[26px] shrink-0 items-center justify-between border-t px-[12px] text-[10.5px] leading-none transition-colors duration-500"
        :class="isDark ? 'border-white/[0.08] bg-[#1C1C1E] text-[#AEAEB2]' : 'border-[#DCE0E5] bg-[#F7F8FA] text-[#555B63]'"
      >
        <div class="flex items-center gap-[8px]">
          <span
            class="inline-flex h-[15px] w-[15px] items-center justify-center rounded-[2px] bg-[#E0663A] text-white"
            title="OnlyOffice Presentation"
          >
            <Presentation class="h-[10px] w-[10px]" :stroke-width="2" />
          </span>
          <ChevronDown class="h-[10px] w-[10px] opacity-65" :stroke-width="2" />
          <span class="whitespace-nowrap">{{ isEn ? 'Slide 2 of 5' : '幻灯片第 2 张，共 5 张' }}</span>
        </div>

        <div class="flex items-center gap-[10px]">
          <span class="inline-flex items-center gap-[4px] whitespace-nowrap">
            <span>{{ isEn ? 'English - United States' : '中文 - 中华人民共和国' }}</span>
            <ChevronDown class="h-[10px] w-[10px] opacity-65" :stroke-width="2" />
          </span>
          <Globe class="h-[13px] w-[13px] shrink-0 opacity-80" :stroke-width="1.7" />
          <span
            class="inline-flex h-[15px] w-[15px] items-center justify-center rounded-[2px] border text-[9px] leading-none font-semibold"
            :class="isDark ? 'border-white/20 text-[#C7C7CC]' : 'border-[#B9BEC6] text-[#444A52]'"
            :title="isEn ? 'Language' : '语言'"
          >
            A
          </span>
          <span class="h-[12px] w-px" :class="dividerCls" />
          <span
            class="inline-flex h-[20px] w-[20px] items-center justify-center rounded-[3px] transition-colors"
            :class="isDark ? 'hover:bg-white/[0.08]' : 'hover:bg-[#E7E9EC]'"
            :title="isEn ? 'Start slideshow' : '开始放映'"
          >
            <MonitorPlay class="h-[14px] w-[14px]" :stroke-width="1.7" />
          </span>
          <span
            class="inline-flex h-[20px] w-[20px] items-center justify-center rounded-[3px] transition-colors"
            :class="isDark ? 'hover:bg-white/[0.08]' : 'hover:bg-[#E7E9EC]'"
            :title="isEn ? 'Presenter view' : '演讲者视图'"
          >
            <Layers class="h-[13px] w-[13px]" :stroke-width="1.7" />
          </span>
          <span class="h-[12px] w-px" :class="dividerCls" />
          <span class="inline-flex h-[20px] w-[18px] items-center justify-center rounded-[3px] transition-colors" :class="isDark ? 'hover:bg-white/[0.08]' : 'hover:bg-[#E7E9EC]'" :title="isEn ? 'Zoom out' : '缩小'">
            <Minus class="h-[12px] w-[12px]" :stroke-width="1.8" />
          </span>
          <span class="inline-flex items-center gap-[4px] whitespace-nowrap tabular-nums">
            <span>{{ isEn ? 'Zoom' : '缩放' }} 82%</span>
            <ChevronDown class="h-[10px] w-[10px] opacity-65" :stroke-width="2" />
          </span>
          <span class="inline-flex h-[20px] w-[18px] items-center justify-center rounded-[3px] transition-colors" :class="isDark ? 'hover:bg-white/[0.08]' : 'hover:bg-[#E7E9EC]'" :title="isEn ? 'Zoom in' : '放大'">
            <Plus class="h-[12px] w-[12px]" :stroke-width="1.8" />
          </span>
        </div>
      </footer>
    </div>
  </HeroStageShell>
</template>

<script setup lang="ts">
import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  ArrowRight,
  BarChart3,
  Bold,
  ChevronDown,
  Circle,
  ClipboardPaste,
  Copy,
  Eraser,
  Eye,
  Globe,
  Group,
  Hexagon,
  Highlighter,
  History,
  Image,
  IndentDecrease,
  IndentIncrease,
  Italic,
  Layers,
  List,
  ListOrdered,
  Maximize2,
  MessageSquare,
  Minus,
  MonitorPlay,
  Paintbrush,
  Pilcrow,
  Play,
  Plus,
  Presentation,
  RotateCw,
  Scissors,
  Search,
  Share2,
  ShieldCheck,
  SlidersHorizontal,
  Square,
  Star,
  Strikethrough,
  Subscript,
  Superscript,
  Table2,
  Target,
  Triangle,
  Type,
  Underline,
  Zap,
} from 'lucide-vue-next'
import HeroStageShell from './HeroStageShell.vue'

const props = withDefaults(
  defineProps<{
    isDark: boolean
    isEn: boolean
    embedded?: boolean
    pptTheme?: 'emerald' | 'obsidian'
    demoHoverTarget?: string
  }>(),
  {
    embedded: false,
    pptTheme: 'emerald',
    demoHoverTarget: '',
  },
)

const emit = defineEmits<{
  'update:pptTheme': [theme: 'emerald' | 'obsidian']
}>()

type PptTheme = 'emerald' | 'obsidian'

const localTheme = ref<PptTheme>(props.pptTheme)
watch(
  () => props.pptTheme,
  (val) => {
    localTheme.value = val
  },
)

const activeTheme = computed<PptTheme>(() => localTheme.value)

function selectTheme(theme: PptTheme) {
  localTheme.value = theme
  emit('update:pptTheme', theme)
}

interface Palette {
  canvas: string
  accent: string
  accentSoft: string
  barMuted: string
  card: string
  border: string
  gridLine: string
  ink: string
  muted: string
  subtle: string
  glow: string
  faint: string
  ringTrack: string
}

const palettes: Record<PptTheme, Palette> = {
  emerald: {
    canvas: 'linear-gradient(135deg, #062824 0%, #0B3F3B 54%, #0F4C44 100%)',
    accent: '#5CE1B8',
    accentSoft: 'rgba(92, 225, 184, 0.14)',
    barMuted: 'rgba(92, 225, 184, 0.24)',
    card: 'rgba(255, 255, 255, 0.055)',
    border: 'rgba(255, 255, 255, 0.12)',
    gridLine: 'rgba(255, 255, 255, 0.08)',
    ink: '#F2FBF8',
    muted: 'rgba(242, 251, 248, 0.72)',
    subtle: 'rgba(242, 251, 248, 0.54)',
    glow: 'rgba(92, 225, 184, 0.20)',
    faint: 'rgba(92, 225, 184, 0.10)',
    ringTrack: 'rgba(255, 255, 255, 0.14)',
  },
  obsidian: {
    canvas: 'linear-gradient(135deg, #08090C 0%, #0D0F14 54%, #17191F 100%)',
    accent: '#FBBF24',
    accentSoft: 'rgba(251, 191, 36, 0.13)',
    barMuted: 'rgba(251, 191, 36, 0.22)',
    card: 'rgba(255, 255, 255, 0.05)',
    border: 'rgba(255, 255, 255, 0.11)',
    gridLine: 'rgba(255, 255, 255, 0.075)',
    ink: '#FAFAF7',
    muted: 'rgba(250, 250, 247, 0.72)',
    subtle: 'rgba(250, 250, 247, 0.54)',
    glow: 'rgba(251, 191, 36, 0.16)',
    faint: 'rgba(251, 191, 36, 0.09)',
    ringTrack: 'rgba(255, 255, 255, 0.13)',
  },
}

const palette = computed<Palette>(() => palettes[activeTheme.value])

const hoverBtn = computed(() => (props.isDark ? 'cursor-pointer hover:bg-white/[0.08]' : 'cursor-pointer hover:bg-[#EEF0F3]'))
const fieldCls = computed(() => (props.isDark
  ? 'border-white/[0.12] bg-[#252528] text-[#C7C7CC] hover:bg-[#2C2C30]'
  : 'border-[#D5D9DF] bg-white text-[#3F444C] hover:bg-[#F7F8F9]'))
const dividerCls = computed(() => (props.isDark ? 'bg-white/[0.12]' : 'bg-[#E1E4E8]'))

const ribbonTabs = [
  { key: 'file', zh: '文件', en: 'File' },
  { key: 'home', zh: '开始', en: 'Home' },
  { key: 'insert', zh: '插入', en: 'Insert' },
  { key: 'draw', zh: '绘图', en: 'Draw' },
  { key: 'design', zh: '设计', en: 'Design' },
  { key: 'transition', zh: '切换', en: 'Transitions' },
  { key: 'animation', zh: '动画', en: 'Animation' },
  { key: 'collab', zh: '协作', en: 'Collaboration' },
  { key: 'view', zh: '视图', en: 'View' },
  { key: 'plugins', zh: '插件', en: 'Plugins' },
]

const themeOptions = [
  { key: 'emerald' as PptTheme, zh: '深翠', en: 'Emerald', dot: 'linear-gradient(135deg, #5CE1B8, #0B3F3B)' },
  { key: 'obsidian' as PptTheme, zh: '黑金', en: 'Obsidian', dot: 'linear-gradient(135deg, #FBBF24, #0D0F14)' },
]

const clipboardTools = [
  { key: 'copy', zh: '复制', en: 'Copy', icon: Copy },
  { key: 'cut', zh: '剪切', en: 'Cut', icon: Scissors },
  { key: 'paste', zh: '粘贴', en: 'Paste', icon: ClipboardPaste },
  { key: 'format', zh: '格式刷', en: 'Format painter', icon: Paintbrush },
]

const paragraphTopTools = [
  { key: 'bullets', zh: '项目符号', en: 'Bullets', icon: List },
  { key: 'numbers', zh: '编号', en: 'Numbering', icon: ListOrdered },
  { key: 'indent-dec', zh: '减少缩进', en: 'Decrease indent', icon: IndentDecrease },
  { key: 'indent-inc', zh: '增加缩进', en: 'Increase indent', icon: IndentIncrease },
  { key: 'mark', zh: '段落标记', en: 'Paragraph mark', icon: Pilcrow },
]

const paragraphBottomTools = [
  { key: 'align-left', zh: '左对齐', en: 'Align left', icon: AlignLeft },
  { key: 'align-center', zh: '居中', en: 'Align center', icon: AlignCenter },
  { key: 'align-right', zh: '右对齐', en: 'Align right', icon: AlignRight },
  { key: 'align-justify', zh: '两端对齐', en: 'Justify', icon: AlignJustify },
  { key: 'spacing', zh: '行距', en: 'Line spacing', icon: SlidersHorizontal },
]

const arrangeTopTools = [
  { key: 'rotate', zh: '旋转', en: 'Rotate', icon: RotateCw },
  { key: 'group', zh: '组合', en: 'Group', icon: Group },
  { key: 'align', zh: '排列', en: 'Arrange', icon: SlidersHorizontal },
]

const arrangeBottomTools = [
  { key: 'layers', zh: '图层', en: 'Layers', icon: Layers },
  { key: 'fit', zh: '适应', en: 'Fit', icon: Maximize2 },
  { key: 'preview', zh: '预览', en: 'Preview', icon: Eye },
]

const leftRailTools = [
  { key: 'search', zh: '搜索', en: 'Search', icon: Search },
  { key: 'slides', zh: '幻灯片', en: 'Slides', icon: Presentation },
  { key: 'comments', zh: '批注', en: 'Comments', icon: MessageSquare },
  { key: 'history', zh: '历史', en: 'History', icon: History },
]

const rightRailTools = [
  { key: 'comments', zh: '批注', en: 'Comments', icon: MessageSquare },
  { key: 'image', zh: '图片', en: 'Images', icon: Image },
  { key: 'chart', zh: '图表', en: 'Charts', icon: BarChart3 },
  { key: 'table', zh: '表格', en: 'Tables', icon: Table2 },
  { key: 'text', zh: '文本', en: 'Text', icon: Type },
]

const slides = [
  { key: 'cover', zh: '封面', en: 'Cover' },
  { key: 'metrics', zh: '核心经营指标', en: 'Core Operating Metrics' },
  { key: 'review', zh: 'Q4 交付复盘', en: 'Q4 Delivery Review' },
  { key: 'roadmap', zh: '2025 产品路线', en: '2025 Product Roadmap' },
  { key: 'end', zh: '感谢聆听', en: 'Thank You' },
]

const kpiSlidesShort = ['96.4%', '+42%', '100%']

const kpis = [
  {
    key: 'delivery',
    zhCode: '交付质量',
    enCode: 'Delivery',
    value: '96.4%',
    zhLabel: '按时交付率',
    enLabel: 'On-Time Delivery',
    zhNote: '环比提升 +6.2pt',
    enNote: 'Up +6.2pt QoQ',
    icon: Target,
  },
  {
    key: 'velocity',
    zhCode: '协作效率',
    enCode: 'Velocity',
    value: '+42%',
    zhLabel: '流转提速',
    enLabel: 'Faster Workflow',
    zhNote: '流程周期缩短',
    enNote: 'Cycle time reduced',
    icon: Zap,
  },
  {
    key: 'security',
    zhCode: '安全合规',
    enCode: 'On-Prem',
    value: '100%',
    zhLabel: '数据内网留存',
    enLabel: 'On-Prem Data',
    zhNote: '数据不出内网',
    enNote: 'Zero external egress',
    icon: ShieldCheck,
  },
]

const chartBars = [
  { q: 'Q1', value: '68%', height: '48%' },
  { q: 'Q2', value: '76%', height: '61%' },
  { q: 'Q3', value: '88%', height: '78%' },
  { q: 'Q4', value: '96.4%', height: '96%' },
]
</script>

<style scoped>
.ppt-root {
  font-feature-settings: 'tnum' 1;
}

.ppt-dot-grid {
  background-image: radial-gradient(rgba(255, 255, 255, 0.10) 0.8px, transparent 0.8px);
  background-size: 18px 18px;
  mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0.75), transparent 78%);
  -webkit-mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0.75), transparent 78%);
}
</style>
