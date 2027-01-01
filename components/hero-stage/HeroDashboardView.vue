<template>
  <HeroStageShell
    :is-dark="isDark"
    :is-en="isEn"
    :embedded="embedded"
    :demo-hover-target="demoHoverTarget"
    active-nav="dashboard"
    @switch-tab="emit('switchTab', $event)"
  >
    <div class="flex-1 overflow-hidden pl-[30px] pr-[28px] pt-[30px] pb-4 flex flex-col">
      <!-- Header: Greeting + Search + Mode Pills (DashboardHeader.vue scaled) -->
      <div class="flex items-start justify-between gap-4 shrink-0">
        <div class="flex min-w-0 flex-col gap-[10px]">
          <h3 class="text-[25.6px] leading-[32.5px] font-medium tracking-[-0.01em] whitespace-nowrap text-[var(--hs-text)]">
            {{ isEn ? 'Good morning, Alex Lin' : '早上好，林舟' }}
          </h3>
          <p class="text-[14.7px] leading-[22px] text-[var(--hs-text-2)]">
            {{
              isEn
                ? `12/3 Thursday · ${remainingDueCount} items are due today`
                : `12月3日 周四 · 有 ${remainingDueCount} 项今日到期`
            }}
          </p>
        </div>

        <div class="-mt-[3px] flex items-center gap-[11px] shrink-0">
          <!-- Search Box (DashboardHeader.vue: h-10 w-[200px] rounded-xl bg-dashboard-fill px-4 text-[14px]) -->
          <div
            class="flex h-[37px] w-[184px] items-center gap-[7.3px] rounded-[11px] px-[14.7px] text-[12.83px]"
            :class="isDark ? 'bg-white/[0.03] text-[#98989D]' : 'bg-[rgba(8,20,56,0.04)] text-[#8F959E]'"
          >
            <Search class="w-[18.3px] h-[18.3px] shrink-0" :stroke-width="1.75" />
            <span class="whitespace-nowrap">{{ isEn ? 'Search (⌘+F)' : '搜索 (⌘+F)' }}</span>
          </div>

          <!-- View Mode Segmented Control (DashboardHeader.vue: min-h-10 rounded-xl p-1, items px-4) -->
          <div
            class="inline-flex h-[37px] min-h-[37px] shrink-0 items-center overflow-hidden rounded-[11px] p-[3.7px] text-[12.83px]"
            :class="isDark ? 'bg-white/[0.03]' : 'bg-[rgba(8,20,56,0.04)]'"
          >
            <button
              v-for="m in viewModes"
              :key="m.key"
              type="button"
              class="flex h-[29.33px] min-h-[29.33px] min-w-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-[7.3px] px-[14.3px] transition-colors"
              :class="activeMode === m.key
                ? (isDark ? 'bg-white/[0.09] text-[#F2F2F2]' : 'bg-white text-[#1F2329]')
                : (isDark ? 'text-[#98989D] hover:text-[#F2F2F2]' : 'text-[#8F959E] hover:text-[#1F2329]')"
              @click="activeMode = m.key"
            >
              {{ isEn ? m.en : m.zh }}
            </button>
          </div>
        </div>
      </div>

      <!-- AI Today Briefing Card (DashboardAiToday.vue: rounded-xl bg-dashboard-fill px-6 py-4) -->
      <div
        v-if="showBriefing"
        class="mt-[28.8px] flex shrink-0 items-start gap-[11px] rounded-[11px] px-[22px] pt-[14.67px] pb-[13.8px]"
        :class="isDark ? 'bg-white/[0.03]' : 'bg-[rgba(8,20,56,0.04)]'"
      >
        <span
          class="mt-[2px] flex w-[29px] h-[29px] shrink-0 items-center justify-center rounded-full bg-[var(--hs-primary-soft)] text-[var(--hs-primary)]"
        >
          <Sparkles class="w-[14.7px] h-[14.7px]" :stroke-width="1.75" />
        </span>
        <div class="min-w-0 flex-1">
          <div class="text-[11px] leading-[14.7px] text-[var(--hs-text-3)]">
            {{ isEn ? 'AI today' : 'AI 今日' }}
          </div>
          <div class="mt-[3.7px] text-[12.83px] leading-[18.3px] font-medium text-[var(--hs-text)]">
            <template v-if="isEn">
              Today's Focus: <img :src="HERO_EMOJI.rocket" class="inline-block w-[16px] h-[16px] mx-[1px] align-[-0.22em]" alt="" draggable="false"> DooTask v2.0 Launch is at 82% — wrap up AI permission regression & dark mode tokens for the 5 PM release.
            </template>
            <template v-else>
              今日聚焦：<img :src="HERO_EMOJI.rocket" class="inline-block w-[16px] h-[16px] mx-[1px] align-[-0.22em]" alt="" draggable="false">DooTask v2.0 发布整体进度 82%，优先收口 AI 员工权限回归与深色模式定稿，预计 17:00 准时发布。
            </template>
          </div>
          <div class="mt-[7.3px] flex min-h-[26px] flex-wrap items-center gap-x-[11px] gap-y-[3.7px] text-[11px] leading-[15.4px]">
            <span class="text-[var(--hs-warning-text)]">{{ isEn ? 'Due today 14' : '今天到期14' }}</span>
            <span class="text-[var(--hs-primary)]">{{ isEn ? '@me 1' : '@我1' }}</span>
            <span class="text-[var(--hs-text-2)]">{{ isEn ? 'To-dos 4' : '待办4' }}</span>
            <button
              type="button"
              class="ml-auto translate-x-[29.3px] inline-flex h-[26px] items-center justify-center rounded-[5.5px] bg-[var(--hs-primary)] px-[9.2px] text-[11.92px] leading-normal text-white transition-opacity hover:opacity-90 cursor-pointer"
              @click="emit('switchTab', 'kanban')"
            >
              {{ isEn ? 'Handle it' : '去处理' }}
            </button>
          </div>
        </div>
        <button
          type="button"
          class="-mt-[3.7px] -mr-[7.3px] flex w-[25.7px] h-[25.7px] shrink-0 items-center justify-center rounded-[5.5px] text-[var(--hs-text-3)] hover:bg-[var(--hs-fill-pressed)] cursor-pointer"
          @click="showBriefing = false"
        >
          <X class="w-[12.8px] h-[12.8px]" :stroke-width="1.75" />
        </button>
      </div>

      <!-- 4 KPI Metric Cards (DashboardList.vue: min-h-[124px] rounded-xl px-6 py-5, number 48px bold) -->
      <div class="mt-[27.2px] grid grid-cols-4 gap-[23.5px] shrink-0">
        <div
          v-for="card in kpiCards"
          :key="card.key"
          class="relative flex h-[113.2px] min-w-0 flex-col justify-center rounded-[11px] px-[22px] text-white"
          :style="{ background: card.bg }"
        >
          <div class="text-[12.83px] leading-[14.7px] text-white/85">{{ isEn ? card.en : card.zh }}</div>
          <div class="mt-[11px] text-[44px] leading-[51.3px] font-bold tabular-nums">
            {{ card.value }}
          </div>
          <div
            v-if="card.upcoming"
            class="absolute top-[18.3px] right-[22px] origin-bottom-right scale-90 text-right text-white"
          >
            <div class="text-[18.3px] leading-[18.3px] font-medium tabular-nums">{{ card.upcoming }}</div>
            <div class="mt-px text-[11px] leading-[14.7px] whitespace-nowrap">{{ isEn ? 'Not started' : '待开始' }}</div>
          </div>
        </div>
      </div>

      <!-- Task Groups: Due today / To do -->
      <div
        v-for="(group, gi) in taskGroups"
        :key="group.key"
        :class="gi === 0 ? 'mt-[37.9px]' : ''"
      >
        <div class="flex h-[40px] min-h-[40px] cursor-pointer items-center gap-[11px] pr-[11px]">
          <span class="h-[14.5px] w-[3px] shrink-0" :style="{ background: group.barColor }" />
          <span
            class="relative -top-[2.5px] text-[14.67px] leading-[22px] font-semibold"
            :style="{ color: group.titleColor }"
          >
            {{ isEn ? group.titleEn : group.titleZh }}
          </span>
          <ChevronDown
            class="ml-auto w-[16.5px] h-[16.5px] shrink-0"
            :stroke-width="1.75"
            :style="{ color: group.chevronColor }"
          />
        </div>

        <div class="mb-[15px] flex flex-col gap-[8px]">
          <!-- Table Header (ROW_LAYOUT at ≤1200px container: 16/1fr/76/110/90/90/90, gap-3 px-3) -->
          <div
            class="grid h-[42px] grid-cols-[15px_minmax(0,1fr)_70px_101px_82px_83px_82px] items-center gap-[11px] rounded-[7.3px] px-[11px] text-[12.83px] [&>span]:translate-y-[0.5px]"
            :class="isDark ? 'bg-white/[0.03] text-[#98989D]' : 'bg-[rgba(8,20,56,0.04)] text-[#8F959E]'"
          >
            <span />
            <span
              v-for="col in tableCols"
              :key="col.key"
              class="inline-flex items-center gap-[3.7px] whitespace-nowrap"
            >
              <!-- DooTask dashboard icon assets (public/images/dashboard/*.svg) -->
              <svg
                v-if="col.key === 'task'"
                class="inline-block shrink-0"
                width="13"
                height="13"
                viewBox="0 0 14 14"
                fill="none"
                aria-hidden="true"
              >
                <path d="M11.6667 4.08333L2.33333 4.08333" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" />
                <path d="M8.75 7L2.33333 7" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" />
                <path d="M5.25 9.91667H2.33333" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" />
              </svg>
              <svg
                v-else-if="col.key === 'subtask'"
                class="inline-block shrink-0"
                width="13"
                height="13"
                viewBox="0 0 14 14"
                fill="none"
                aria-hidden="true"
              >
                <path d="M1.16667 3.20833L1.875 4.08333L4.375 1.75" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M1.16667 7.29167L1.875 8.16667L4.375 5.83333" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M1.16667 11.375L1.875 12.25L4.375 9.91667" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M12.8333 11.0833L7 11.0833" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" />
                <path d="M12.8333 7L7 7" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" />
                <path d="M12.8333 2.91667L7 2.91667" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" />
              </svg>
              <svg
                v-else-if="col.key === 'project'"
                class="inline-block shrink-0"
                width="13"
                height="13"
                viewBox="0 0 14 14"
                fill="none"
                aria-hidden="true"
              >
                <path d="M10.5 5.83333L7.58333 5.83333" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" />
                <path d="M5.83333 1.75H9.625C9.89591 1.75 10.0314 1.75 10.1451 1.76497C10.9304 1.86836 11.5483 2.4863 11.6517 3.27158C11.6667 3.3853 11.6667 3.52075 11.6667 3.79167" stroke="currentColor" stroke-width="1.25" />
                <path d="M1.16667 4.05402C1.16667 3.53921 1.16667 3.2818 1.20712 3.06739C1.38521 2.12351 2.12351 1.38521 3.06739 1.20712C3.2818 1.16667 3.53921 1.16667 4.05402 1.16667C4.27958 1.16667 4.39236 1.16667 4.50075 1.1768C4.96805 1.2205 5.4113 1.4041 5.77263 1.70363C5.85644 1.77311 5.93619 1.85286 6.09569 2.01235L6.41667 2.33333C6.89254 2.8092 7.13047 3.04714 7.4154 3.20566C7.57192 3.29275 7.73795 3.36152 7.91021 3.41062C8.22377 3.5 8.56027 3.5 9.23325 3.5H9.45122C10.9868 3.5 11.7545 3.5 12.2536 3.94885C12.2995 3.99014 12.3432 4.03383 12.3845 4.07973C12.8333 4.57879 12.8333 5.34656 12.8333 6.88211V8.16667C12.8333 10.3666 12.8333 11.4665 12.1499 12.1499C11.4665 12.8333 10.3666 12.8333 8.16667 12.8333H5.83333C3.63345 12.8333 2.5335 12.8333 1.85008 12.1499C1.16667 11.4665 1.16667 10.3666 1.16667 8.16667V4.05402Z" stroke="currentColor" stroke-width="1.25" />
              </svg>
              <svg
                v-else-if="col.key === 'priority'"
                class="inline-block shrink-0"
                width="13"
                height="13"
                viewBox="0 0 14 14"
                fill="none"
                aria-hidden="true"
              >
                <path d="M2.91667 12.8333V8.16667M2.91667 8.16667V2.33333M2.91667 8.16667L4.35789 7.87842C5.3207 7.68586 6.31873 7.77749 7.23038 8.14215C8.21828 8.53731 9.30558 8.6111 10.3378 8.35305L10.3962 8.33844C10.7381 8.25297 10.9002 7.86152 10.7189 7.55934L9.80856 6.04204C9.60935 5.71003 9.50975 5.54403 9.48614 5.36346C9.47629 5.28814 9.47629 5.21186 9.48614 5.13654C9.50975 4.95597 9.60935 4.78997 9.80856 4.45796L10.5544 3.21493C10.7496 2.8896 10.454 2.49067 10.0859 2.58269C9.21744 2.79981 8.30263 2.73772 7.47146 2.40525L7.23038 2.30882C6.31873 1.94416 5.3207 1.85253 4.35789 2.04509L2.91667 2.33333M2.91667 2.33333V1.16667" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" />
              </svg>
              <svg
                v-else-if="col.key === 'calendar'"
                class="inline-block shrink-0"
                width="13"
                height="13"
                viewBox="0 0 14 14"
                fill="none"
                aria-hidden="true"
              >
                <path d="M1.16667 7C1.16667 4.80011 1.16667 3.70017 1.85008 3.01675C2.5335 2.33333 3.63345 2.33333 5.83333 2.33333H8.16667C10.3666 2.33333 11.4665 2.33333 12.1499 3.01675C12.8333 3.70017 12.8333 4.80011 12.8333 7V8.16667C12.8333 10.3666 12.8333 11.4665 12.1499 12.1499C11.4665 12.8333 10.3666 12.8333 8.16667 12.8333H5.83333C3.63345 12.8333 2.5335 12.8333 1.85008 12.1499C1.16667 11.4665 1.16667 10.3666 1.16667 8.16667V7Z" stroke="currentColor" stroke-width="1.25" />
                <path d="M4.08333 2.33333V1.45833" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" />
                <path d="M9.91667 2.33333V1.45833" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" />
                <path d="M1.45833 5.25H12.5417" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" />
                <path d="M10.5 9.91667C10.5 10.2388 10.2388 10.5 9.91667 10.5C9.5945 10.5 9.33333 10.2388 9.33333 9.91667C9.33333 9.5945 9.5945 9.33333 9.91667 9.33333C10.2388 9.33333 10.5 9.5945 10.5 9.91667ZM10.5 7.58333C10.5 7.9055 10.2388 8.16667 9.91667 8.16667C9.5945 8.16667 9.33333 7.9055 9.33333 7.58333C9.33333 7.26117 9.5945 7 9.91667 7C10.2388 7 10.5 7.26117 10.5 7.58333ZM7.58333 9.91667C7.58333 10.2388 7.32217 10.5 7 10.5C6.67783 10.5 6.41667 10.2388 6.41667 9.91667C6.41667 9.5945 6.67783 9.33333 7 9.33333C7.32217 9.33333 7.58333 9.5945 7.58333 9.91667ZM7.58333 7.58333C7.58333 7.9055 7.32217 8.16667 7 8.16667C6.67783 8.16667 6.41667 7.9055 6.41667 7.58333C6.41667 7.26117 6.67783 7 7 7C7.32217 7 7.58333 7.26117 7.58333 7.58333ZM4.66667 9.91667C4.66667 10.2388 4.4055 10.5 4.08333 10.5C3.76117 10.5 3.5 10.2388 3.5 9.91667C3.5 9.5945 3.76117 9.33333 4.08333 9.33333C4.4055 9.33333 4.66667 9.5945 4.66667 9.91667ZM4.66667 7.58333C4.66667 7.9055 4.4055 8.16667 4.08333 8.16667C3.76117 8.16667 3.5 7.9055 3.5 7.58333C3.5 7.26117 3.76117 7 4.08333 7C4.4055 7 4.66667 7.26117 4.66667 7.58333Z" fill="currentColor" />
              </svg>
              <svg
                v-else
                class="inline-block shrink-0"
                width="13"
                height="13"
                viewBox="0 0 14 14"
                fill="none"
                aria-hidden="true"
              >
                <path d="M7 11.6667V10.2667M7 3.73333V2.33333M11.6667 7H10.2667M3.73333 7H2.33333M10.2998 3.70017L9.30988 4.69012M4.69012 9.30988L3.70017 10.2998M3.70004 3.70027L4.68999 4.69022M9.30976 9.30998L10.2997 10.2999" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" />
              </svg>
              {{ isEn ? col.en : col.zh }}
            </span>
          </div>

          <!-- Task Rows (DashboardTaskRow.vue scaled) -->
          <div
            v-for="task in group.tasks"
            :key="task.id"
            class="grid h-[42px] grid-cols-[15px_minmax(0,1fr)_70px_101px_82px_83px_82px] items-center gap-[11px] rounded-[7.3px] px-[11px] text-[12.7px] transition-colors cursor-pointer"
            :class="isDark ? 'bg-white/[0.03] hover:bg-white/[0.06]' : 'bg-[rgba(8,20,56,0.04)] hover:bg-[rgba(8,20,56,0.06)]'"
            @click="toggleDone(task.id)"
          >
            <!-- Status circle (TaskMenu.vue: lucide Circle 16px, text-text-4) -->
            <span
              :data-demo-target="task.id === 1 ? 'task-0' : undefined"
              class="flex w-[22px] h-[22px] shrink-0 items-center justify-center rounded-full transition-shadow"
              :class="task.id === 1 && demoHoverTarget === 'task-0' ? 'ring-2 ring-[#84C56A]/55' : ''"
            >
              <CircleCheck
                v-if="isTaskDone(task.id)"
                class="w-[14.67px] h-[14.67px] text-[var(--hs-primary)]"
                :stroke-width="1.75"
              />
              <Circle
                v-else
                class="w-[14.67px] h-[14.67px] text-[var(--hs-text-4)]"
                :stroke-width="1.75"
              />
            </span>

            <!-- Title + Flow tags -->
            <div class="relative -left-[1px] flex min-w-0 items-center" :class="isTaskDone(task.id) ? 'opacity-50' : ''">
              <span
                v-if="task.badge"
                class="mr-[3px] inline-flex h-[16.5px] min-w-[18.3px] shrink-0 items-center justify-center rounded-[3px] border border-[var(--hs-primary)] px-[1.8px] text-center text-[11px] leading-none text-[var(--hs-primary)]"
              >
                {{ task.badge }}
              </span>
              <span
                class="min-w-0 truncate text-[var(--hs-text)]"
                :class="isTaskDone(task.id) ? 'line-through' : ''"
              >
                {{ isEn ? task.en : task.zh }}
              </span>
            </div>

            <!-- Subtask progress -->
            <div class="flex items-center gap-[5.5px] text-[10.54px] tabular-nums text-[var(--hs-text-3)]">
              <span>{{ task.sub }}</span>
              <span class="block h-[5.5px] min-w-0 flex-1 overflow-hidden rounded-[2px] bg-[var(--hs-fill)]">
                <span class="block h-full rounded-[2px] bg-[var(--hs-blue)]" :style="{ width: `${task.pct}%` }" />
              </span>
            </div>

            <!-- Project (Apple emoji asset + project name) -->
            <div class="flex min-w-0 items-center gap-[4px] text-[11.46px] text-[var(--hs-text-3)]">
              <img
                :src="HERO_EMOJI[task.projEmoji]"
                class="w-[14px] h-[14px] shrink-0 block"
                alt=""
                draggable="false"
              >
              <span class="truncate">{{ isEn ? task.projEn : task.projZh }}</span>
            </div>

            <!-- Priority -->
            <div class="flex items-center gap-[4.6px] text-[11px] text-[var(--hs-text-3)]">
              <span
                class="w-[7.33px] h-[7.33px] shrink-0 rounded-full"
                :style="{ background: priorityColor(task.priTone) }"
              />
              <span class="truncate">{{ isEn ? task.priEn : task.priZh }}</span>
            </div>

            <!-- Deadline -->
            <div
              class="truncate whitespace-nowrap tabular-nums"
              :class="[
                isEn ? 'text-[10.9px]' : 'text-[11.46px]',
                task.dueTone === 'today'
                  ? 'font-semibold text-[var(--hs-warning-text)]'
                  : 'text-[var(--hs-text-3)]',
              ]"
            >
              {{ isEn ? task.dueEn : task.dueZh }}
            </div>

            <!-- Status pill (StatusPill.vue: rounded-full bg-dashboard-fill text-text-2) -->
            <div class="flex items-center">
              <span
                class="inline-block max-w-full truncate whitespace-nowrap rounded-full px-[7.8px] pt-[0.8px] pb-[2.8px] text-[10.4px] leading-[1.4] tracking-[-0.15px]"
                :class="doneIds.has(task.id)
                  ? 'bg-[var(--hs-primary-soft)] text-[var(--hs-primary-text)]'
                  : 'bg-[var(--hs-fill)] text-[var(--hs-text-2)]'"
              >
                {{ doneIds.has(task.id) ? (isEn ? 'Done' : '已完成') : (isEn ? 'Incomplete' : '未完成') }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Collapsed Footer Row: Not Started (tokens.css: dashboard-purple / dashboard-chevron-upcoming) -->
      <div class="flex h-[40px] min-h-[40px] items-center gap-[11px] pr-[11px]">
        <span class="h-[14.5px] w-[3px] shrink-0 bg-[var(--hs-purple)]" />
        <span class="relative -top-[2.5px] text-[14.67px] leading-[22px] font-semibold text-[var(--hs-purple-text)]">
          {{ isEn ? 'Not started (6)' : '待开始（6）' }}
        </span>
        <ChevronDown
          class="ml-auto w-[16.5px] h-[16.5px] shrink-0 -rotate-90"
          :stroke-width="1.75"
          :style="{ color: 'var(--hs-chevron-upcoming)' }"
        />
      </div>
    </div>
  </HeroStageShell>
</template>

<script setup lang="ts">
import {
  ChevronDown,
  Circle,
  CircleCheck,
  Search,
  Sparkles,
  X,
} from 'lucide-vue-next'
import HeroStageShell from './HeroStageShell.vue'
import { HERO_EMOJI, HERO_PROJECT_MAP, HERO_V2_TASKS, type HeroProjectEmoji, type HeroViewTab } from './types'

const props = withDefaults(
  defineProps<{
    isDark: boolean
    isEn: boolean
    embedded?: boolean
    demoHoverTarget?: string
    demoTaskDone?: boolean
  }>(),
  {
    embedded: false,
    demoHoverTarget: '',
    demoTaskDone: false,
  },
)

const emit = defineEmits<{
  switchTab: [tab: HeroViewTab]
}>()

const showBriefing = ref(true)
const activeMode = ref<'list' | 'matrix' | 'team'>('list')
const doneIds = ref<Set<number>>(new Set())

function isTaskDone(id: number) {
  return doneIds.value.has(id) || (props.demoTaskDone && id === 1)
}

function toggleDone(id: number) {
  const next = new Set(doneIds.value)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  doneIds.value = next
}

function priorityColor(tone: 'urgent' | 'high') {
  if (tone === 'urgent') return props.isDark ? '#E5534B' : '#EF403F'
  return '#F59E0A'
}

const viewModes = [
  { key: 'list' as const, zh: '列表', en: 'List' },
  { key: 'matrix' as const, zh: '四象限', en: 'Matrix' },
  { key: 'team' as const, zh: '部门总览', en: 'Team' },
]

const tableCols = [
  { key: 'task', zh: '任务', en: 'Task' },
  { key: 'subtask', zh: '子任务', en: 'Subtask' },
  { key: 'project', zh: '项目', en: 'Project' },
  { key: 'priority', zh: '优先级', en: 'Priority' },
  { key: 'calendar', zh: '截止时间', en: 'Deadline' },
  { key: 'status', zh: '状态', en: 'Status' },
]

const dueTasks = [
  {
    id: 1,
    zh: HERO_V2_TASKS.vuePerfAudit.zh,
    en: HERO_V2_TASKS.vuePerfAudit.en,
    badge: '',
    sub: '6/6',
    pct: 100,
    projEmoji: 'rocket' as HeroProjectEmoji,
    projZh: HERO_PROJECT_MAP.v2.zh,
    projEn: HERO_PROJECT_MAP.v2.en,
    priTone: 'high' as const,
    priZh: '重要不紧急',
    priEn: 'High Priority',
    dueTone: 'today' as const,
    dueZh: '今天 18:00',
    dueEn: 'Today 18:00',
  },
  {
    id: 2,
    zh: HERO_V2_TASKS.pluginSdk32.zh,
    en: HERO_V2_TASKS.pluginSdk32.en,
    badge: '',
    sub: '10/10',
    pct: 100,
    projEmoji: 'rocket' as HeroProjectEmoji,
    projZh: HERO_PROJECT_MAP.v2.zh,
    projEn: HERO_PROJECT_MAP.v2.en,
    priTone: 'high' as const,
    priZh: '重要不紧急',
    priEn: 'High Priority',
    dueTone: 'today' as const,
    dueZh: '今天 18:00',
    dueEn: 'Today 18:00',
  },
]

const todoTasks = [
  {
    id: 3,
    badge: '+1',
    zh: HERO_V2_TASKS.aiMemory.zh,
    en: HERO_V2_TASKS.aiMemory.en,
    sub: '3/4',
    pct: 75,
    projEmoji: 'rocket' as HeroProjectEmoji,
    projZh: HERO_PROJECT_MAP.v2.zh,
    projEn: HERO_PROJECT_MAP.v2.en,
    priTone: 'urgent' as const,
    priZh: '重要且紧急',
    priEn: 'Urgent',
    dueTone: '' as const,
    dueZh: '明天 18:00',
    dueEn: 'Tomorrow 18:00',
  },
  {
    id: 4,
    badge: '',
    zh: 'AI 助手块时间线与工具确认流打磨',
    en: 'AI Block Timeline & Tool Approval Flow',
    sub: '2/3',
    pct: 66,
    projEmoji: 'sparkles' as HeroProjectEmoji,
    projZh: HERO_PROJECT_MAP.ai.zh,
    projEn: HERO_PROJECT_MAP.ai.en,
    priTone: 'high' as const,
    priZh: '重要不紧急',
    priEn: 'High Priority',
    dueTone: '' as const,
    dueZh: '12-06',
    dueEn: '12-06',
  },
]

const remainingDueCount = computed(() => dueTasks.filter(t => !isTaskDone(t.id)).length)
const remainingTodoCount = computed(() => Math.max(0, 3 - todoTasks.filter(t => doneIds.value.has(t.id)).length))

const taskGroups = computed(() => [
  {
    key: 'due',
    titleZh: `今日到期（${remainingDueCount.value}）`,
    titleEn: `Due today (${remainingDueCount.value})`,
    tasks: dueTasks,
    barColor: 'var(--hs-blue)',
    titleColor: 'var(--hs-blue-text)',
    chevronColor: 'var(--hs-chevron-today)',
  },
  {
    key: 'todo',
    titleZh: `待完成（${remainingTodoCount.value}）`,
    titleEn: `To do (${remainingTodoCount.value})`,
    tasks: todoTasks,
    barColor: 'var(--hs-primary)',
    titleColor: 'var(--hs-primary)',
    chevronColor: 'var(--hs-chevron-todo)',
  },
])

const kpiCards = computed(() => [
  {
    key: 'overdue',
    zh: '已超期',
    en: 'Overdue',
    value: 0,
    bg: 'var(--hs-card-red)',
  },
  {
    key: 'today',
    zh: '今日到期',
    en: 'Due today',
    value: remainingDueCount.value,
    bg: 'var(--hs-card-blue)',
  },
  {
    key: 'todo',
    zh: '待完成',
    en: 'To do',
    value: remainingTodoCount.value,
    upcoming: 6,
    bg: 'var(--hs-card-green)',
  },
  {
    key: 'assist',
    zh: '我协助的',
    en: 'I assist with',
    value: 4,
    bg: 'var(--hs-card-grey)',
  },
])
</script>
