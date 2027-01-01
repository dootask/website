<template>
  <HeroStageShell
    :is-dark="isDark"
    :is-en="isEn"
    :embedded="embedded"
    active-nav="im"
    @switch-tab="emit('switchTab', $event)"
  >
    <div class="flex min-h-0 flex-1 overflow-hidden">
      <!-- ===== Middle Conversation Pane (DialogList.vue / DialogItem.vue scaled ×0.9167) ===== -->
      <div class="flex w-[294px] shrink-0 flex-col">
        <!-- Search (MessengerPage.vue ReuseSearch) -->
        <div class="flex h-[47.67px] shrink-0 items-start px-[14.67px] pt-[8px]">
          <div
            class="flex h-[29.33px] flex-1 items-center overflow-hidden rounded-[11px] px-[5.5px]"
            :class="isDark ? 'bg-white/[0.08]' : 'bg-[rgba(8,20,56,0.06)]'"
          >
            <span
              class="-mr-[5.5px] flex size-[29.33px] shrink-0 items-center justify-center"
              :class="isDark ? 'text-[#98989D]' : 'text-[#8F959E]'"
            >
              <Search class="h-[14.67px] w-[14.67px]" :stroke-width="2" />
            </span>
            <span
              class="px-[7.33px] text-[12.83px] whitespace-nowrap"
              :class="isDark ? 'text-[#5C5C60]' : 'text-[#BBBFC4]'"
            >
              {{ isEn ? 'Search' : '搜索' }}
            </span>
          </div>
        </div>

        <!-- Category Nav (DialogNav.vue) -->
        <div class="flex h-[25.67px] shrink-0 items-center px-[9.17px] pb-[9.17px]">
          <button
            type="button"
            class="flex h-full w-[26.87px] shrink-0 cursor-pointer items-center justify-center"
            :class="isDark ? 'text-[#98989D]' : 'text-[#8F959E]'"
            :aria-label="isEn ? 'Categories' : '分类'"
          >
            <svg
              class="h-[14.67px] w-[14.67px]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M21 5H3" />
              <path d="M15 11.8H3" />
              <path d="M17 18.6H3" />
            </svg>
          </button>
          <div class="flex min-w-0 flex-1 items-center overflow-x-clip">
            <button
              v-for="tab in filterTabs"
              :key="tab.key"
              type="button"
              class="relative flex shrink-0 cursor-pointer items-center justify-center px-[11px] py-[1.83px] leading-none whitespace-nowrap text-[12.83px] transition-colors"
              :class="activeFilter === tab.key
                ? (isDark ? 'font-medium text-[#AEAEB2]' : 'font-medium text-[#646A73]')
                : (isDark ? 'text-[#98989D] hover:text-[#AEAEB2]' : 'text-[#8F959E] hover:text-[#646A73]')"
              @click="activeFilter = tab.key"
            >
              <span class="relative flex max-w-full items-center justify-center">
                <em class="truncate not-italic">{{ isEn ? tab.en : tab.zh }}</em>
                <span
                  v-if="tab.count"
                  class="absolute -top-[9.17px] -right-[5.5px] inline-flex h-[14.67px] min-w-[14.67px] shrink-0 items-center justify-center rounded-full px-[3.67px] text-[10.08px] leading-none font-medium tabular-nums text-white"
                  :class="isDark ? 'bg-[#D9473F]' : 'bg-[#F04A4A]'"
                >
                  {{ tab.count }}
                </span>
              </span>
            </button>
          </div>
        </div>

        <!-- Conversation Rows (DialogItem.vue) -->
        <div class="flex min-h-0 flex-1 flex-col overflow-hidden">
          <button
            v-for="conv in conversations"
            :key="conv.id"
            type="button"
            class="relative flex w-full cursor-pointer items-start pt-[15.67px] pb-[14px] pl-[11px] pr-[9px] text-left transition-colors"
            :class="activeConvId === conv.id
              ? (isDark ? 'bg-white/[0.10]' : 'bg-[rgba(8,20,56,0.08)]')
              : conv.pinned
                ? (isDark ? 'bg-white/[0.08]' : 'bg-[rgba(8,20,56,0.06)]')
                : (isDark ? 'hover:bg-white/[0.06]' : 'hover:bg-[rgba(8,20,56,0.04)]')"
            @click="activeConvId = conv.id"
          >
            <span class="relative m-[1.83px] size-[38.5px] shrink-0">
              <HeroMemberAvatar
                v-if="conv.member"
                :member="conv.member"
                :size="38.5"
                :is-dark="isDark"
                status="online"
                :dot-ring="listDotRing(conv)"
              />
              <template v-else>
                <img
                  :src="conv.avatar"
                  alt=""
                  class="block size-full rounded-full object-cover"
                  draggable="false"
                >
                <span
                  v-if="conv.onlineDot"
                  class="absolute right-0 bottom-0 size-[8.3px] rounded-full border"
                  :style="{
                    background: isDark ? '#5E9E48' : '#84C56A',
                    borderColor: listDotRing(conv),
                  }"
                />
              </template>
            </span>
            <span
              v-if="conv.unread"
              class="absolute top-[11px] left-[55px] inline-flex h-[14.67px] min-w-[14.67px] -translate-x-full items-center justify-center rounded-full px-[3.67px] text-[10.08px] leading-none font-medium tabular-nums text-white"
              :class="isDark ? 'bg-[#D9473F]' : 'bg-[#F04A4A]'"
            >
              {{ conv.unread }}
            </span>

            <div class="flex w-0 min-w-0 flex-1 flex-col pl-[11px]">
              <!-- Title line -->
              <div class="flex h-[22px] items-center leading-[22px]">
                <span
                  v-if="conv.tagZh"
                  class="mr-[3.67px] shrink-0 text-[12.83px] font-semibold whitespace-nowrap"
                  :class="isDark ? 'text-[#D9473F]' : 'text-[#F04A4A]'"
                >{{ isEn ? conv.tagEn : conv.tagZh }}</span>
                <img
                  v-if="conv.emoji"
                  :src="HERO_EMOJI[conv.emoji]"
                  alt=""
                  class="block shrink-0"
                  :class="conv.emoji === 'rocket'
                    ? 'ml-[2.2px] mr-[4.2px] h-[14.5px] w-[14.5px]'
                    : conv.emoji === 'palette'
                      ? 'mr-[4.05px] h-[16.5px] w-[16.5px] translate-x-[0.8px] translate-y-[2px] scale-x-[0.84]'
                      : 'mr-[2.7px] h-[16.5px] w-[16.5px] translate-x-[1px] translate-y-[1px]'"
                  draggable="false"
                >
                <span
                  class="min-w-0 flex-1 truncate text-[12.83px]"
                  :class="isDark ? 'text-[#F2F2F2]' : 'text-[#1F2329]'"
                >{{ isEn ? conv.nameEn : conv.nameZh }}</span>
                <em
                  class="ml-[7.33px] shrink-0 text-[11px] tracking-[-0.04em] whitespace-nowrap not-italic"
                  :class="isDark ? 'text-[#98989D]' : 'text-[#8F959E]'"
                >{{ isEn ? conv.timeEn : conv.timeZh }}</em>
              </div>
              <!-- Preview line -->
              <div
                class="flex h-[22px] min-h-[22px] items-center leading-[22px] text-[11px]"
                :class="isDark ? 'text-[#98989D]' : 'text-[#8F959E]'"
              >
                <template v-if="conv.senderZh">
                  <span class="relative mr-[5.2px] shrink-0 pr-[3.67px] after:absolute after:top-1/2 after:right-0 after:-translate-y-1/2 after:text-[#98989D] after:content-[':'] max-w-[50%] truncate">
                    {{ isEn ? conv.senderEn : conv.senderZh }}
                  </span>
                </template>
                <span
                  v-if="conv.previewEmoji"
                  class="mr-[3.67px] flex h-[18.33px] w-[23.83px] shrink-0 items-center justify-center rounded-full"
                  :class="isDark ? 'bg-[rgba(152,152,157,0.25)]' : 'bg-[rgba(143,149,158,0.25)]'"
                >
                  <img
                    :src="conv.previewEmoji"
                    alt=""
                    class="block h-[15px] w-[15px] translate-y-[0.5px]"
                    draggable="false"
                  >
                </span>
                <span class="min-w-0 flex-1 truncate">{{ isEn ? conv.previewEn : conv.previewZh }}</span>
              </div>
            </div>
          </button>
        </div>

        <!-- Bottom Tab Switcher (MessengerPage.vue footer) -->
        <div
          class="flex h-[47.67px] shrink-0 items-center justify-center border-t pt-[4px]"
          :class="isDark ? 'border-white/[0.04]' : 'border-[rgba(8,20,56,0.06)]'"
        >
          <button
            type="button"
            class="mx-[22px] flex cursor-pointer opacity-90"
            :class="isDark ? 'text-[#5E9E48]' : 'text-[#84C56A]'"
            :aria-label="isEn ? 'Messages' : '消息'"
          >
            <span class="relative inline-flex">
              <MessagesSquare class="h-[22px] w-[22px]" :stroke-width="1.75" />
              <span
                class="absolute top-0 right-0 inline-flex h-[14.67px] min-w-[14.67px] translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full px-[3.67px] text-[10.08px] leading-none font-medium tabular-nums text-white shadow"
                :class="isDark ? 'bg-[#D9473F]' : 'bg-[#F04A4A]'"
                :style="{ boxShadow: `0 0 0 1.4px ${isDark ? '#0F0F11' : '#FFFFFF'}` }"
              >
                3
              </span>
            </span>
          </button>
          <button
            type="button"
            class="mx-[22px] flex cursor-pointer opacity-90"
            :class="isDark ? 'text-[#5C5C60]' : 'text-[#BBBFC4]'"
            :aria-label="isEn ? 'Contacts' : '通讯录'"
          >
            <User class="h-[22px] w-[22px]" :stroke-width="1.75" />
          </button>
        </div>
      </div>

      <!-- Divider -->
      <div
        class="w-px shrink-0"
        :class="isDark ? 'bg-white/[0.04]' : 'bg-[rgba(8,20,56,0.06)]'"
      />

      <!-- ===== Right Active Chat Thread ===== -->
      <div class="flex min-w-0 flex-1 flex-col">
        <!-- Thread Header (DialogHeader.vue) -->
        <div
          class="relative flex h-[60px] shrink-0 items-start justify-between border-b pl-[20.9px] pr-[11px]"
          :class="isDark ? 'border-white/[0.04]' : 'border-[rgba(8,20,56,0.06)]'"
        >
          <div class="mt-[8.86px] flex min-w-0 items-start">
            <span class="mt-[0.64px] flex size-[38.5px] shrink-0 items-center justify-center">
              <HeroMemberAvatar
                v-if="activeConv.member"
                :member="activeConv.member"
                :size="38.5"
                :is-dark="isDark"
              />
              <img
                v-else
                :src="activeConv.avatar"
                alt=""
                class="block size-full rounded-full object-cover"
                draggable="false"
              >
            </span>
            <div class="ml-[11px] flex min-w-0 flex-col">
              <div class="flex h-[20.17px] max-w-full items-center leading-[20.17px]">
                <img
                  v-if="activeConv.emoji"
                  :src="HERO_EMOJI[activeConv.emoji]"
                  alt=""
                  class="mr-[5.5px] block h-[18px] w-[18px] shrink-0 translate-x-[1.5px] -translate-y-[1px]"
                  draggable="false"
                >
                <h2
                  class="truncate [font-weight:650] whitespace-nowrap select-text"
                  :class="[isDark ? 'text-[#F2F2F2]' : 'text-[#1F2329]', isEn ? 'text-[16.2px] -translate-y-[1px]' : 'text-[16px]']"
                >{{ isEn ? (activeConv.titleEn ?? activeConv.nameEn) : (activeConv.titleZh ?? activeConv.nameZh) }}</h2>
                <em
                  v-if="activeConv.count"
                  class="ml-[5.5px] shrink-0 leading-[20.17px] font-medium whitespace-nowrap not-italic"
                  :class="[isDark ? 'text-[#F2F2F2]' : 'text-[#1F2329]', isEn ? 'text-[16.2px] -translate-y-[1px]' : 'text-[15.58px]']"
                >({{ activeConv.count }})</em>
              </div>
              <ul class="mt-[3.67px] flex items-center gap-[6.2px]">
                <li>
                  <button
                    type="button"
                    class="flex h-[22px] cursor-pointer items-center rounded-[4.58px] px-[5.5px] text-[11px] leading-[22px] font-medium whitespace-nowrap"
                    :class="isDark ? 'bg-[rgba(132,197,106,0.16)] text-[#5E9E48]' : 'bg-[rgba(132,197,106,0.14)] text-[#84C56A]'"
                  >
                    <svg
                      class="mr-[3.67px] size-[12.83px] shrink-0"
                      viewBox="0 0 1024 1024"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path
                        fill="#8BCF70"
                        d="M852.2,116.8H171.8c-47,0-85,38.1-85,85v662.7c0,37.9,45.8,56.9,72.6,30.1l86.4-86.4c16-16,37.6-24.9,60.1-24.9h546.3c47,0,85-38.1,85-85V201.9C937.2,154.9,899.1,116.8,852.2,116.8z M356.6,494.6c-23.5,0-42.7-19-42.7-42.5s18.8-42.5,42.3-42.5h0.4c23.5,0,42.5,19,42.5,42.5S380.1,494.6,356.6,494.6z M526.7,494.6c-23.5,0-42.7-19-42.7-42.5s18.8-42.5,42.3-42.5h0.4c23.5,0,42.5,19,42.5,42.5S550.2,494.6,526.7,494.6z M696.8,494.6c-23.5,0-42.7-19-42.7-42.5s18.8-42.5,42.3-42.5h0.4c23.5,0,42.5,19,42.5,42.5S720.3,494.6,696.8,494.6z"
                      />
                    </svg>
                    <span :class="isEn ? '' : 'translate-y-[1px]'">{{ isEn ? 'Message' : '消息' }}</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    class="flex h-[22px] cursor-pointer items-center rounded-[4.58px] px-[5.5px] text-[11px] leading-[22px] whitespace-nowrap transition-colors hover:bg-black/[0.04]"
                    :class="isDark ? 'text-[#F2F2F2] hover:bg-white/[0.06]' : 'text-[#1F2329]'"
                    @click="emit('switchTab', 'kanban')"
                  >
                    <svg
                      class="mr-[3.67px] size-[12.83px] shrink-0"
                      viewBox="0 0 1024 1024"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path
                        fill="#6E99EB"
                        d="M516.266667 640c-21.333333 0-38.4-4.266667-59.733334-17.066667l-337.066666-192c-21.333333-8.533333-38.4-34.133333-38.4-59.733333 0-25.6 12.8-51.2 38.4-64l337.066666-192c34.133333-21.333333 81.066667-21.333333 115.2 0L900.266667 298.666667c25.6 12.8 38.4 38.4 38.4 68.266666 0 29.866667-17.066667 55.466667-38.4 68.266667l-328.533334 187.733333c-17.066667 12.8-38.4 17.066667-55.466666 17.066667z m366.933333-230.4z"
                      />
                      <path
                        fill="#6E99EB"
                        d="M516.266667 785.066667c-25.6 0-55.466667-8.533333-81.066667-21.333334l-332.8-187.733333c-17.066667-8.533333-21.333333-29.866667-12.8-42.666667 8.533333-17.066667 29.866667-21.333333 42.666667-12.8l332.8 187.733334c29.866667 17.066667 64 17.066667 93.866666 0l332.8-187.733334c17.066667-8.533333 34.133333-4.266667 42.666667 12.8 8.533333 17.066667 4.266667 34.133333-12.8 42.666667l-332.8 187.733333c-21.333333 17.066667-46.933333 21.333333-72.533333 21.333334z"
                      />
                      <path
                        fill="#6E99EB"
                        d="M516.266667 925.866667c-34.133333 0-68.266667-8.533333-98.133334-25.6L102.4 725.333333c-17.066667-8.533333-21.333333-29.866667-12.8-42.666666 8.533333-17.066667 29.866667-21.333333 42.666667-12.8l311.466666 174.933333c42.666667 25.6 93.866667 25.6 136.533334 0l311.466666-174.933333c17.066667-8.533333 34.133333-4.266667 42.666667 12.8 8.533333 17.066667 4.266667 34.133333-12.8 42.666666l-311.466667 174.933334c-25.6 17.066667-59.733333 25.6-93.866666 25.6z"
                      />
                    </svg>
                    <span :class="isEn ? '' : 'translate-y-[1px]'">{{ isEn ? 'Open project' : '打开项目' }}</span>
                  </button>
                </li>
              </ul>
            </div>
          </div>
          <button
            type="button"
            class="mt-[12.08px] flex h-[34.83px] w-[34.83px] shrink-0 cursor-pointer items-center justify-center"
            :class="isDark ? 'text-[#AEAEB2]' : 'text-[#646A73]'"
            :aria-label="isEn ? 'More' : '更多'"
          >
            <Ellipsis class="h-[20.17px] w-[20.17px]" :stroke-width="2" />
          </button>
        </div>

        <!-- Message Feed -->
        <div class="relative min-h-0 flex-1 overflow-hidden">
          <div class="flex h-full flex-col justify-end px-[27.2px] pb-[1.2px] pl-[30.2px]">
            <!-- Message 0: partially scrolled above (group message) -->
            <div class="flex shrink-0 items-start pb-[14.35px]">
              <HeroMemberAvatar
                member="su"
                :size="27.5"
                :is-dark="isDark"
                status="online"
                :dot-ring="isDark ? '#0F0F11' : '#FFFFFF'"
              />
              <div class="ml-[7.33px] flex min-w-0 flex-1 flex-col items-start max-w-[74%]">
                <div class="mb-[5.5px] h-[21.5px] max-w-full truncate text-[11.92px] leading-[21.5px] opacity-80" :class="isDark ? 'text-[#AEAEB2]' : 'text-[#646A73]'">
                  {{ isEn ? 'Maya Su' : '苏禾' }}
                </div>
                <div
                  class="flex w-[514.94px] max-w-full min-w-[29.33px] flex-col rounded-[1.83px_7.33px_7.33px_7.33px] p-[7.33px]"
                  :class="isDark ? 'bg-white/[0.08] text-[#F2F2F2]' : 'bg-[rgba(8,20,56,0.06)] text-[#1F2329]'"
                >
                  <div :class="isDark || isEn ? 'translate-y-[1px]' : ''" class="px-[1.83px] py-[1.83px] text-[12.83px] leading-[18.33px] whitespace-pre-wrap break-words">
                    <p>{{ isEn ? 'The employee memory & proactive daily briefings are live on staging. @Release Copilot' : '发布窗口定在今天 17:00，各模块的验收结论请及时同步到项目群，并提醒 @项目交付官' }}</p>
                    <p>{{ isEn ? 'please summarize today\'s launch checklist!' : '今天待收口的发布任务吧' }}</p>
                  </div>
                </div>
                <div class="flex h-[19.25px] items-center pt-[5.8px] text-[11px] leading-none tracking-[-0.055em]" :class="isDark ? 'text-[#5C5C60]' : 'text-[#BBBFC4]'">09:48</div>
              </div>
            </div>

            <!-- Message 1: 项目交付官 / Release Copilot -->
            <div class="flex shrink-0 items-start pb-[14.35px]">
              <span class="relative inline-flex size-[27.5px] shrink-0">
                <svg class="block size-full rounded-full" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <defs>
                    <linearGradient id="im-bot-grad" x1="4" y1="3" x2="36" y2="38" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stop-color="#8068F7" />
                      <stop offset="100%" stop-color="#6D5FF2" />
                    </linearGradient>
                  </defs>
                  <circle cx="20" cy="20" r="20" fill="url(#im-bot-grad)" />
                  <path d="M20 11.2C20.9 15.5 22.4 17.4 26.6 18.6C22.4 19.8 20.9 21.7 20 26C19.1 21.7 17.6 19.8 13.4 18.6C17.6 17.4 19.1 15.5 20 11.2Z" fill="#FFFFFF" />
                  <path d="M27.4 8.8C27.7 10.5 28.4 11.2 30.1 11.6C28.4 12 27.7 12.7 27.4 14.4C27.1 12.7 26.4 12 24.7 11.6C26.4 11.2 27.1 10.5 27.4 8.8Z" fill="#FFFFFF" opacity="0.9" />
                  <path d="M12.8 24.3C13.1 25.6 13.6 26.1 14.9 26.5C13.6 26.9 13.1 27.4 12.8 28.7C12.5 27.4 12 26.9 10.7 26.5C12 26.1 12.5 25.6 12.8 24.3Z" fill="#FFFFFF" opacity="0.85" />
                </svg>
                <span
                  class="absolute right-0 bottom-0 size-[7px] rounded-full border"
                  :style="{
                    background: isDark ? '#5E9E48' : '#84C56A',
                    borderColor: isDark ? '#0F0F11' : '#FFFFFF',
                  }"
                />
              </span>
              <div class="ml-[7.33px] flex min-w-0 flex-1 flex-col items-start max-w-[74%]">
                <div class="mb-[5.5px] h-[21.5px] max-w-full truncate text-[11.92px] leading-[21.5px] opacity-80" :class="isDark ? 'text-[#AEAEB2]' : 'text-[#646A73]'">
                  {{ isEn ? 'Release Copilot' : '项目交付官' }}
                </div>
                <div
                  class="flex max-w-full min-w-[29.33px] flex-col rounded-[1.83px_7.33px_7.33px_7.33px] p-[7.33px]"
                  :class="isDark ? 'bg-white/[0.08] text-[#F2F2F2]' : 'bg-[rgba(8,20,56,0.06)] text-[#1F2329]'"
                >
                  <div :class="isDark || isEn ? 'translate-y-[1px]' : ''" class="px-[1.83px] py-[1.83px] text-[12.83px] leading-[18.33px] break-words">
                    <p>{{ isEn ? 'Scanned "DooTask v2.0 Launch" status (82% complete, zero overdue blockers):' : '已扫描「DooTask v2.0 发布」当前进度（整体完成度 82%，无逾期阻塞项）：' }}</p>
                    <div class="h-[18.33px]" />
                    <div class="flex h-[18.33px] items-center gap-[3.3px] whitespace-nowrap">
                      <img :src="HERO_EMOJI.imCheck" alt="" class="block h-[14.5px] w-[14.5px] shrink-0" draggable="false">
                      <span>{{ isEn ? 'Vue 3 + Tailwind v4 performance audit passed' : 'Vue 3 + Tailwind v4 全量性能验收已通过' }}</span>
                    </div>
                    <div class="flex h-[18.33px] items-center gap-[3.3px] whitespace-nowrap">
                      <img :src="HERO_EMOJI.imCheck" alt="" class="block h-[14.5px] w-[14.5px] shrink-0" draggable="false">
                      <span>{{ isEn ? 'All 10 official microapps upgraded to @dootask/tools 3.2' : '10 款官方微应用已统一升级至 @dootask/tools 3.2' }}</span>
                    </div>
                    <div class="flex h-[18.33px] items-center gap-[3.3px] whitespace-nowrap">
                      <img :src="HERO_EMOJI.imRefresh" alt="" class="block h-[14.5px] w-[14.5px] shrink-0" draggable="false">
                      <span>{{ isEn ? '2 final checks: AI permission QA (Alex), Electron multi-tab QA (Ethan)' : '剩余 2 项收口：AI 员工权限回归（林舟）、桌面端多标签终测（陈默）' }}</span>
                    </div>
                    <div class="h-[18.33px]" />
                    <p class="flex h-[18.33px] items-center gap-[3.3px]">
                      <span>{{ isEn ? 'On track for today\'s 5:00 PM release window' : '预计今日 17:00 准时切入正式发版窗口' }}</span>
                      <img :src="HERO_EMOJI.imRocket" alt="" class="block h-[14.5px] w-[14.5px] shrink-0" draggable="false">
                    </p>
                  </div>
                  <ul class="flex flex-wrap items-center">
                    <li
                      class="mt-[5.5px] mr-[7.33px] flex cursor-pointer items-start rounded-[12.83px] px-[7.33px] py-[1.83px] leading-[20.17px] transition-colors"
                      :class="reactions.bot
                        ? (isDark ? 'bg-white/[0.10]' : 'bg-[rgba(8,20,56,0.08)]')
                        : (isDark ? 'bg-white/[0.08]' : 'bg-[rgba(8,20,56,0.06)]')"
                      @click="reactions.bot = !reactions.bot"
                    >
                      <img :src="HERO_EMOJI.imRocket" alt="" class="mt-[1.6px] block h-[16.5px] w-[16.5px] shrink-0" draggable="false">
                      <span class="flex items-center pl-[5.5px] text-[11px] whitespace-nowrap" :class="isDark ? 'text-[#98989D]' : 'text-[#8F959E]'">
                        {{ isEn ? 'Alex Lin、Maya Su、Ethan Chen、Chloe Xu、Noah Lu' : '林舟、苏禾、陈默、许晴、陆远' }}
                      </span>
                    </li>
                  </ul>
                </div>
                <div class="flex h-[19.25px] items-center pt-[5.8px] text-[11px] leading-none tracking-[-0.055em]" :class="isDark ? 'text-[#5C5C60]' : 'text-[#BBBFC4]'">09:49</div>
              </div>
            </div>

            <!-- Message 2: 陆远 / Noah Lu -->
            <div class="flex shrink-0 items-start pb-[14.35px]">
              <HeroMemberAvatar
                member="lu"
                :size="27.5"
                :is-dark="isDark"
                status="online"
                :dot-ring="isDark ? '#0F0F11' : '#FFFFFF'"
              />
              <div class="ml-[7.33px] flex min-w-0 flex-1 flex-col items-start max-w-[74%]">
                <div class="mb-[5.5px] h-[21.5px] max-w-full truncate text-[11.92px] leading-[21.5px] opacity-80" :class="isDark ? 'text-[#AEAEB2]' : 'text-[#646A73]'">
                  {{ isEn ? 'Noah Lu' : '陆远' }}
                </div>
                <div
                  class="flex max-w-full min-w-[29.33px] flex-col rounded-[1.83px_7.33px_7.33px_7.33px] p-[7.33px]"
                  :class="isDark ? 'bg-white/[0.08] text-[#F2F2F2]' : 'bg-[rgba(8,20,56,0.06)] text-[#1F2329]'"
                >
                  <div :class="isDark || isEn ? 'translate-y-[1px]' : ''" class="px-[1.83px] py-[1.83px] text-[12.83px] leading-[18.33px] break-words">
                    {{
                      isEn
                        ? 'Awesome! Microapp Protocol v2 AppToken auth and WebDAV locks are merged, and all 12 migrations passed load testing.'
                        : '太省心了！我这边微应用协议 v2 的 AppToken 鉴权和 WebDAV 锁机制已经全部合入主干，数据库迁移脚本也通过了双倍数据量压测。'
                    }}
                  </div>
                </div>
                <div class="flex h-[19.25px] items-center pt-[5.8px] text-[11px] leading-none tracking-[-0.055em]" :class="isDark ? 'text-[#5C5C60]' : 'text-[#BBBFC4]'">10:08</div>
              </div>
            </div>

            <!-- Message 3: self 林舟 / Alex Lin -->
            <div class="flex shrink-0 flex-row-reverse items-start pb-[14.35px]">
              <HeroMemberAvatar
                member="lin"
                :size="27.5"
                :is-dark="isDark"
                status="online"
                :dot-ring="isDark ? '#0F0F11' : '#FFFFFF'"
              />
              <div class="mr-[7.33px] flex min-w-0 flex-1 flex-col items-end max-w-[70%]">
                <div class="mb-[5.5px] h-[21.5px] max-w-full truncate text-[11.92px] leading-[21.5px] opacity-80" :class="isDark ? 'text-[#AEAEB2]' : 'text-[#646A73]'">
                  {{ isEn ? 'Alex Lin' : '林舟' }}
                </div>
                <div
                  class="flex max-w-full min-w-[29.33px] flex-col rounded-[7.33px_1.83px_7.33px_7.33px] p-[7.33px] text-white"
                  :class="isDark ? 'bg-[#346019]' : 'bg-[#84C56A]'"
                >
                  <div :class="isDark || isEn ? 'translate-y-[1px]' : ''" class="px-[1.83px] py-[1.83px] text-[12.83px] leading-[18.33px] break-words">
                    {{
                      isEn
                        ? 'Nice! @Ethan Chen let us know once the final Electron multi-tab & screenshot build is verified — we\'ll ship in order this afternoon.'
                        : '赞！@陈默 桌面端多标签和截图工具的最终包测完在群里同步一下，我们下午按「应用商店 → 10 款插件 → 客户端 → 主程序」顺序一次性推进上线。'
                    }}
                  </div>
                  <ul class="flex flex-wrap items-center">
                    <li
                      class="mt-[5.5px] mr-[7.33px] flex cursor-pointer items-start rounded-[12.83px] px-[7.33px] py-[1.83px] leading-[20.17px] transition-colors"
                      :class="reactions.self
                        ? (isDark ? 'bg-[#558F41]' : 'bg-[#79B461]')
                        : (isDark ? 'bg-[rgba(85,143,65,0.5)]' : 'bg-[rgba(121,180,97,0.5)]')"
                      @click="reactions.self = !reactions.self"
                    >
                      <img :src="HERO_EMOJI.imOk" alt="" class="mt-[1.6px] block h-[16.5px] w-[16.5px] shrink-0" draggable="false">
                      <span class="flex items-center pl-[5.5px] text-[11px] whitespace-nowrap text-white">
                        {{ isEn ? 'Ethan Chen、Noah Lu' : '陈默、陆远' }}
                      </span>
                    </li>
                  </ul>
                </div>
                <div class="flex h-[19.25px] items-center pt-[5.8px] text-[11px] leading-none tracking-[-0.055em]" :class="isDark ? 'text-[#5C5C60]' : 'text-[#BBBFC4]'">10:16</div>
              </div>
            </div>

            <!-- Message 4: 陈默 / Ethan Chen -->
            <div class="flex shrink-0 items-start pb-[14.35px]">
              <HeroMemberAvatar
                member="chen"
                :size="27.5"
                :is-dark="isDark"
                status="online"
                :dot-ring="isDark ? '#0F0F11' : '#FFFFFF'"
              />
              <div class="ml-[7.33px] flex min-w-0 flex-1 flex-col items-start max-w-[74%]">
                <div class="mb-[5.5px] h-[21.5px] max-w-full truncate text-[11.92px] leading-[21.5px] opacity-80" :class="isDark ? 'text-[#AEAEB2]' : 'text-[#646A73]'">
                  {{ isEn ? 'Ethan Chen' : '陈默' }}
                </div>
                <div
                  class="flex max-w-full min-w-[29.33px] flex-col rounded-[1.83px_7.33px_7.33px_7.33px] p-[7.33px]"
                  :class="isDark ? 'bg-white/[0.08] text-[#F2F2F2]' : 'bg-[rgba(8,20,56,0.06)] text-[#1F2329]'"
                >
                  <div :class="isDark || isEn ? 'translate-y-[1px]' : ''" class="px-[1.83px] py-[1.83px] text-[12.83px] leading-[18.33px] break-words">
                    <template v-if="isEn">
                      Dark mode &amp; all 10 plugin windows verified — first paint is under 180ms, ready to ship anytime
                      <img :src="HERO_EMOJI.imSparkles" alt="" class="ml-[2px] inline-block h-[14.5px] w-[14.5px] align-[-2.6px]" draggable="false">
                    </template>
                    <template v-else>
                      <p class="whitespace-nowrap">刚测完深色模式和 10 款插件的窗口适配，首屏渲染压到了 180ms 以内，随时可以发版</p>
                      <p class="h-[18.33px]">
                        <img :src="HERO_EMOJI.imSparkles" alt="" class="inline-block h-[14.5px] w-[14.5px] align-[-2.6px]" draggable="false">
                      </p>
                    </template>
                  </div>
                  <ul class="flex flex-wrap items-center">
                    <li
                      class="mt-[5.5px] mr-[7.33px] flex cursor-pointer items-start rounded-[12.83px] px-[7.33px] py-[1.83px] leading-[20.17px] transition-colors"
                      :class="reactions.eta
                        ? (isDark ? 'bg-white/[0.10]' : 'bg-[rgba(8,20,56,0.08)]')
                        : (isDark ? 'bg-white/[0.08]' : 'bg-[rgba(8,20,56,0.06)]')"
                      @click="reactions.eta = !reactions.eta"
                    >
                      <img :src="HERO_EMOJI.imParty" alt="" class="mt-[1.6px] block h-[16.5px] w-[16.5px] shrink-0" draggable="false">
                      <span class="flex items-center pl-[5.5px] text-[11px] whitespace-nowrap" :class="isDark ? 'text-[#98989D]' : 'text-[#8F959E]'">
                        {{ isEn ? 'Alex Lin、Maya Su、Chloe Xu、Hannah Wen' : '林舟、苏禾、许晴、温宁' }}
                      </span>
                    </li>
                  </ul>
                </div>
                <div class="flex h-[19.25px] items-center pt-[5.8px] text-[11px] leading-none tracking-[-0.055em]" :class="isDark ? 'text-[#5C5C60]' : 'text-[#BBBFC4]'">10:28</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Composer (ChatInput.vue scaled ×0.9167) -->
        <div class="shrink-0 pb-[12px] pl-[22.5px] pr-[19.3px]">
          <div
            class="relative flex h-[42.17px] items-center rounded-[9.17px]"
            :class="isDark ? 'bg-white/[0.08]' : 'bg-[rgba(8,20,56,0.06)]'"
          >
            <span
              class="pl-[13.5px] text-[12.83px] leading-[20.17px] whitespace-nowrap"
              :class="isDark ? 'text-[#5C5C60]' : 'text-[#BBBFC4]'"
            >
              {{ isEn ? 'Enter message...' : '输入消息...' }}
            </span>
            <div class="absolute right-[1.83px] bottom-[7.33px] flex items-center" :class="isDark ? 'text-[#AEAEB2]' : 'text-[#646A73]'">
              <button type="button" class="flex size-[27.5px] cursor-pointer items-center justify-center" :aria-label="isEn ? 'Emoji' : '表情'">
                <Smile class="size-[20.17px]" :stroke-width="1.75" />
              </button>
              <button type="button" class="flex size-[27.5px] cursor-pointer items-center justify-center" :aria-label="isEn ? 'Mention' : '选择成员'">
                <AtSign class="size-[20.17px]" :stroke-width="1.75" />
              </button>
              <button type="button" class="flex size-[27.5px] cursor-pointer items-center justify-center" :aria-label="isEn ? 'Task' : '选择任务'">
                <Hash class="size-[20.17px]" :stroke-width="1.75" />
              </button>
              <button type="button" class="flex size-[27.5px] cursor-pointer items-center justify-center" :aria-label="isEn ? 'More' : '展开'">
                <CirclePlus class="size-[20.17px]" :stroke-width="1.75" />
              </button>
              <button
                type="button"
                class="relative z-20 flex h-[27.5px] w-[44px] cursor-pointer items-center justify-center"
                :aria-label="isEn ? 'Send' : '发送'"
              >
                <span
                  class="absolute top-1/2 left-1/2 size-[33px] -translate-x-1/2 -translate-y-1/2 rounded-full"
                  :class="isDark ? 'bg-[#5E9E48]' : 'bg-[#84C56A]'"
                />
                <Mic class="relative size-[18.33px] text-white" :stroke-width="2" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </HeroStageShell>
</template>

<script setup lang="ts">
import {
  AtSign,
  CirclePlus,
  Ellipsis,
  Hash,
  MessagesSquare,
  Mic,
  Search,
  Smile,
  User,
} from 'lucide-vue-next'
import HeroMemberAvatar from './HeroMemberAvatar.vue'
import type { HeroMemberId } from './HeroMemberAvatar.vue'
import HeroStageShell from './HeroStageShell.vue'
import { HERO_AVATARS, HERO_EMOJI, type HeroProjectEmoji, type HeroViewTab } from './types'

const props = withDefaults(
  defineProps<{
    isDark: boolean
    isEn: boolean
    embedded?: boolean
  }>(),
  {
    embedded: false,
  },
)

const emit = defineEmits<{
  switchTab: [tab: HeroViewTab]
}>()

const { isDark, isEn } = toRefs(props)

const activeFilter = ref('all')
const activeConvId = ref('v2')
const reactions = reactive({
  bot: true,
  self: false,
  eta: true,
})

const filterTabs = [
  { key: 'all', zh: '全部', en: 'All', count: 3 },
  { key: 'project', zh: '项目', en: 'Project', count: 2 },
  { key: 'task', zh: '任务', en: 'Task', count: 0 },
  { key: 'direct', zh: '单聊', en: 'Personal', count: 1 },
  { key: 'group', zh: '群聊', en: 'Group', count: 0 },
]

interface ConversationItem {
  id: string
  avatar?: string
  member?: HeroMemberId
  emoji?: HeroProjectEmoji
  tagZh?: string
  tagEn?: string
  nameZh: string
  nameEn: string
  titleZh?: string
  titleEn?: string
  timeZh: string
  timeEn: string
  unread?: number
  pinned?: boolean
  onlineDot?: boolean
  count?: number
  senderZh?: string
  senderEn?: string
  previewEmoji?: string
  previewZh: string
  previewEn: string
}

const conversations: ConversationItem[] = [
  {
    id: 'v2',
    avatar: HERO_AVATARS.groupProject,
    emoji: 'rocket',
    tagZh: '[待办]',
    tagEn: '[To-Do]',
    nameZh: 'DooTask v2.0 发布',
    nameEn: 'DooTask v2.0 Lau…',
    titleZh: 'DooTask v2.0 发布',
    titleEn: 'DooTask v2.0 Launch',
    timeZh: '10:28',
    timeEn: '10:28',
    count: 6,
    senderZh: '陈默',
    senderEn: 'Ethan Chen',
    previewEmoji: HERO_EMOJI.imParty,
    previewZh: '刚测完深色模式和 10 款插件…',
    previewEn: 'Dark mode & all 10 plu…',
  },
  {
    id: 'ai',
    avatar: HERO_AVATARS.dooai,
    nameZh: 'AI 助手',
    nameEn: 'AI Assistant',
    timeZh: '09:00',
    timeEn: '09:00',
    unread: 1,
    pinned: true,
    onlineDot: true,
    previewZh: '早安！今日有 4 项核心发布任务待推进，…',
    previewEn: 'Morning! 4 launch milestones ready for to…',
  },
  {
    id: 'mem',
    avatar: HERO_AVATARS.groupProject,
    emoji: 'sparkles',
    tagZh: '[@1]',
    tagEn: '[@1]',
    nameZh: 'AI 员工与记忆引擎',
    nameEn: 'AI Employees & Me…',
    timeZh: '10:05',
    timeEn: '10:05',
    unread: 2,
    count: 5,
    senderZh: '许晴',
    senderEn: 'Chloe Xu',
    previewZh: '@林舟 权限分级回归全部 17/17 通…',
    previewEn: '@Alex Lin All 17/17 permission…',
  },
  {
    id: 'su',
    member: 'su',
    nameZh: '苏禾',
    nameEn: 'Maya Su',
    timeZh: '09:42',
    timeEn: '09:42',
    previewZh: '深色模式的色板和微应用标题栏间距终稿…',
    previewEn: 'Final dark mode tokens & microapp heade…',
  },
  {
    id: 'brand',
    avatar: HERO_AVATARS.groupProject,
    emoji: 'palette',
    nameZh: '品牌设计与官网改版',
    nameEn: 'Brand & Website …',
    timeZh: '昨天 17:50',
    timeEn: 'Yesterday 17:50',
    count: 4,
    senderZh: '温宁',
    senderEn: 'Hannah Wen',
    previewZh: '新版案例展示页的文案已校对完成，…',
    previewEn: 'Case study copy proofread,…',
  },
  {
    id: 'chen',
    member: 'chen',
    nameZh: '陈默',
    nameEn: 'Ethan Chen',
    timeZh: '昨天 16:20',
    timeEn: 'Yesterday 16:20',
    previewZh: 'Vitest 865 个单测和 Playwright 端到端全…',
    previewEn: 'All 865 Vitest tests & Playwright E2E suite…',
  },
  {
    id: 'lu',
    member: 'lu',
    nameZh: '陆远',
    nameEn: 'Noah Lu',
    timeZh: '昨天 15:10',
    timeEn: 'Yesterday 15:10',
    previewZh: '10 个官方插件的 lockfile 和最低版本门禁…',
    previewEn: 'All 10 official plugin lockfiles & version gat…',
  },
]

const activeConv = computed(() => conversations.find(c => c.id === activeConvId.value) ?? conversations[0])

function listDotRing(conv: ConversationItem) {
  if (conv.pinned && activeConvId.value !== conv.id) {
    return isDark.value ? '#222224' : '#F0F1F3'
  }
  return isDark.value ? '#0F0F11' : '#FFFFFF'
}
</script>

