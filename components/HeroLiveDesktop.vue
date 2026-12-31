<template>
  <div>
    <!-- Cal.com v7 Style Automated macOS Desktop Stage · 1320x825 Native Canvas Auto-Scaled (16:10 Locked · Click to Pause/Resume) -->
    <div
      ref="stageOuterRef"
      class="relative w-full aspect-[16/10] rounded-[12px] sm:rounded-[16px] lg:rounded-[18px] overflow-hidden select-none transition-colors cursor-pointer bg-[#DFE4EC] dark:bg-[#111214]"
      @click="togglePause"
    >
      <div
        :data-rendered-theme="isDark ? 'dark' : 'light'"
        class="dt-theme-sync absolute top-0 left-0 w-[1320px] h-[825px] origin-top-left transition-opacity duration-150"
        :style="{ transform: `scale(${stageScale})` }"
      >
    <!-- Soft Architectural Studio Desktop Wallpaper -->
    <div
      class="pointer-events-none absolute inset-0"
      :style="isDark
        ? 'background: radial-gradient(ellipse 72% 58% at 18% 15%, rgba(82,173,54,0.14), transparent 58%), radial-gradient(ellipse 68% 58% at 86% 85%, rgba(99,102,241,0.12), transparent 58%), linear-gradient(145deg, #17181D 0%, #101114 48%, #0B0B0D 100%);'
        : 'background: radial-gradient(ellipse 75% 60% at 18% 12%, rgba(132,197,106,0.20), transparent 58%), radial-gradient(ellipse 70% 60% at 86% 84%, rgba(133,172,255,0.22), transparent 58%), linear-gradient(145deg, #D9E0E9 0%, #EAEEF3 52%, #DCE2EA 100%);'"
    />

    <!-- Authentic macOS Top Menu Bar -->
    <div
      class="relative z-20 h-7 px-5 flex items-center justify-between text-[11px] font-medium backdrop-blur-md border-b"
      :class="isDark
        ? 'bg-black/45 border-white/[0.08] text-white/85'
        : 'bg-white/65 border-black/[0.06] text-[#1F2329]/85'"
    >
      <div class="flex items-center gap-3.5">
        <span class="inline-flex items-center justify-center w-3.5 h-3.5 rounded-[4px] bg-[#84C56A] text-white text-[8.5px] font-bold leading-none shrink-0">
          D
        </span>
        <span class="font-semibold">DooTask</span>
        <span class="inline opacity-70">{{ isEnDemo ? 'File' : '文件' }}</span>
        <span class="inline opacity-70">{{ isEnDemo ? 'Edit' : '编辑' }}</span>
        <span class="inline opacity-70">{{ isEnDemo ? 'View' : '视图' }}</span>
        <span class="inline opacity-70">{{ isEnDemo ? 'Projects' : '项目' }}</span>
        <span class="inline opacity-70">{{ isEnDemo ? 'Window' : '窗口' }}</span>
        <span class="inline opacity-70">{{ isEnDemo ? 'Help' : '帮助' }}</span>
      </div>

      <div class="flex items-center gap-3">
        <span class="inline-flex items-center gap-1.5 opacity-85">
          <span class="w-1.5 h-1.5 rounded-full bg-[#84C56A]" />
          <span>{{ isEnDemo ? `AI Brief · ${taskDone ? 1 : 2} due today` : `AI 简报 · 今日 ${taskDone ? 1 : 2} 项到期` }}</span>
        </span>
        <span class="inline-flex items-center gap-2 opacity-70">
          <Wifi class="w-3.5 h-3.5" />
          <Search class="w-3 h-3" />
        </span>
        <span class="opacity-80 dt-tabular">{{ isEnDemo ? 'Thu 09:55' : '周四 09:55' }}</span>
      </div>
    </div>

    <!-- Desktop Canvas Area -->
    <div ref="stageCanvasRef" class="relative z-10 h-[calc(100%-28px)] p-6 flex items-center justify-center">
      <!-- Centered 1:1 Pixel-Faithful DooTask Desktop Application Window -->
      <div
        class="relative w-full h-full max-w-[1220px] rounded-[14px] overflow-hidden flex transition-all duration-500"
        :class="isDark
          ? 'dt-app-window-dark bg-[#121214] text-[#F2F2F2]'
          : 'dt-app-window-light bg-[#FFFFFF] text-[#1F2329]'"
      >
        <!-- Subtle Focus Dim When Overlapping AI Assistant Opens -->
        <div
          class="pointer-events-none absolute inset-0 z-20 transition-opacity duration-500"
          :class="aiPopoverOpen
            ? (isDark ? 'bg-black/32 opacity-100' : 'bg-black/10 opacity-100')
            : 'opacity-0'"
        />

        <!-- ================================================================ -->
        <!-- 1:1 REAL DOOTASK LEFT SIDEBAR (Only shown in main app views!)    -->
        <!-- Hidden in full-window Online Doc & OnlyOffice PPT views!         -->
        <!-- ================================================================ -->
        <aside
          v-if="showSidebar"
          class="flex w-[208px] shrink-0 border-r flex-col justify-between px-3 py-3 min-h-0"
          :class="isDark ? 'bg-[#151518] border-white/[0.07]' : 'bg-[#F4F5F7] border-[#EAECEF]'"
        >
          <div class="min-h-0">
            <!-- macOS Traffic Lights -->
            <div class="flex items-center gap-[7px] px-1 mb-3">
              <span class="w-[11px] h-[11px] rounded-full bg-[#FF5F56]" />
              <span class="w-[11px] h-[11px] rounded-full bg-[#FFBD2E]" />
              <span class="w-[11px] h-[11px] rounded-full bg-[#27C93F]" />
            </div>

            <!-- Real User Profile Card -->
            <div
              class="flex items-center gap-2.5 px-2.5 py-2 rounded-[10px] mb-3.5"
              :class="isDark ? 'bg-[#1F2024]' : 'bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)]'"
            >
              <img
                src="/avatars/lin.png"
                alt=""
                class="w-7 h-7 rounded-full object-cover shrink-0"
              >
              <span class="text-[13px] font-semibold truncate flex-1">
                {{ isEnDemo ? 'Alex Lin' : '林舟' }}
              </span>
              <ChevronsUpDown class="w-3.5 h-3.5 opacity-40 shrink-0" />
            </div>

            <!-- Exact 5 Primary Nav Items -->
            <div class="space-y-1 mb-5">
              <div
                v-for="item in primaryNav"
                :key="item.key"
                :ref="el => { if (item.key === 'files') filesNavRef = el as HTMLElement | null }"
                class="flex items-center justify-between px-2.5 py-1.5 rounded-[8px] text-[12.5px] transition-colors"
                :class="isPrimaryActive(item.key)
                  ? (isDark ? 'bg-[#25262A] text-white font-medium' : 'bg-white text-[#1F2329] font-medium shadow-[0_1px_2px_rgba(0,0,0,0.04)]')
                  : (cursorHoverTarget === `nav-${item.key}`
                    ? (isDark ? 'bg-white/[0.06] text-white' : 'bg-black/[0.04] text-[#1F2329]')
                    : (isDark ? 'text-[#98989D]' : 'text-[#5C626B]'))"
              >
                <span class="flex items-center gap-2.5">
                  <component :is="item.icon" class="w-[15px] h-[15px] opacity-70" :stroke-width="1.75" />
                  <span>{{ isEnDemo ? item.en : item.zh }}</span>
                </span>
                <span
                  v-if="item.key === 'dashboard'"
                  class="min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold text-white flex items-center justify-center dt-tabular transition-colors"
                  :class="taskDone ? 'bg-[#73B85B]' : 'bg-[#2563EB]'"
                >
                  {{ taskDone ? 1 : 2 }}
                </span>
                <span
                  v-else-if="item.key === 'im'"
                  class="px-1.5 py-0.5 rounded-full text-[9.5px] font-semibold bg-[#EF4444] text-white leading-none"
                >
                  {{ isEnDemo ? '@1' : '@1·待办' }}
                </span>
              </div>
            </div>

            <!-- Exact Real DooTask Project List -->
            <div class="space-y-1">
              <div
                v-for="proj in projects"
                :key="proj.id"
                :ref="el => { if (proj.id === 'v2') projectItemRef = el as HTMLElement | null }"
                class="flex items-center justify-between px-2 py-1.5 rounded-[8px] text-[12px] transition-all duration-200"
                :class="activeView === 'project' && proj.id === 'v2'
                  ? (isDark ? 'bg-[#26272B] text-white font-medium' : 'bg-white text-[#1F2329] font-medium shadow-[0_1px_2px_rgba(0,0,0,0.04)]')
                  : (cursorHoverTarget === `proj-${proj.id}`
                    ? (isDark ? 'bg-white/[0.06] text-white' : 'bg-black/[0.04] text-[#1F2329]')
                    : (isDark ? 'text-[#B4B4BC]' : 'text-[#374151]'))"
              >
                <span class="flex items-center gap-1.5 min-w-0">
                  <span class="text-[8px] opacity-45 shrink-0">▸</span>
                  <span class="text-[12px] leading-none shrink-0">{{ proj.emoji }}</span>
                  <span class="truncate">{{ isEnDemo ? proj.en : proj.zh }}</span>
                </span>
                <span class="flex items-center gap-1 shrink-0 ml-1">
                  <Pin v-if="proj.pinned" class="w-2.5 h-2.5 text-[#73B85B] rotate-45" :stroke-width="2.4" />
                  <span v-if="proj.count" class="text-[10.5px] opacity-55 dt-tabular">{{ proj.count }}</span>
                </span>
              </div>
            </div>
          </div>

          <!-- Split Green "+ 新建任务 | ⌄" Button -->
          <div
            class="w-full h-9 rounded-[8px] flex items-center overflow-hidden text-white font-medium text-[12.5px] shadow-[0_2px_8px_rgba(115,184,91,0.28)]"
            :class="isDark ? 'bg-[#63A34D]' : 'bg-[#7AC060]'"
          >
            <div class="flex-1 h-full flex items-center justify-center gap-1.5">
              <Plus class="w-3.5 h-3.5" :stroke-width="2.4" />
              <span>{{ isEnDemo ? 'New Task' : '新建任务' }}</span>
            </div>
            <div class="w-8 h-full flex items-center justify-center border-l border-white/25">
              <ChevronDown class="w-3.5 h-3.5" />
            </div>
          </div>
        </aside>

        <!-- ================================================================ -->
        <!-- MAIN WORKSPACE AREA (Dashboard / Project Kanban / Files / Full-Window Doc / Full-Window OnlyOffice PPT) -->
        <!-- ================================================================ -->
        <main
          class="flex-1 min-w-0 relative overflow-hidden flex flex-col"
          :class="showSidebar ? 'px-7 py-5' : 'p-0'"
        >
          <!-- VIEW 1: 1:1 REAL DOOTASK DASHBOARD -->
          <div v-if="activeView === 'dashboard'" class="flex flex-col h-full min-h-0">
            <div class="flex items-start justify-between gap-3 mb-4">
              <div>
                <h3 class="text-[24px] font-bold tracking-[-0.02em] leading-tight">
                  {{ isEnDemo ? 'Good morning, Alex Lin' : '早上好，林舟' }}
                </h3>
                <p class="text-[12.5px] mt-1" :class="isDark ? 'text-[#8E8E93]' : 'text-[#646A73]'">
                  {{ isEnDemo
                    ? `Dec 3 Thu · ${taskDone ? '1 task' : '2 tasks'} due today`
                    : `12月3日 周四 · 有 ${taskDone ? 1 : 2} 项今日到期` }}
                </p>
              </div>
              <div class="flex items-center gap-2.5 pt-0.5">
                <div
                  class="flex items-center gap-2 px-3.5 py-1.5 rounded-[8px] text-[12px] min-w-[140px]"
                  :class="isDark ? 'bg-[#1D1E22] text-[#8E8E93]' : 'bg-[#F5F6F7] text-[#8F959E]'"
                >
                  <Search class="w-3.5 h-3.5 shrink-0" />
                  <span>{{ isEnDemo ? 'Search (⌘+F)' : '搜索 (⌘+F)' }}</span>
                </div>
                <div
                  class="inline-flex p-0.5 rounded-[8px] text-[12px]"
                  :class="isDark ? 'bg-[#1D1E22]' : 'bg-[#F5F6F7]'"
                >
                  <span class="px-2.5 py-1 rounded-[6px] font-medium" :class="isDark ? 'bg-[#2C2C30] text-white' : 'bg-white text-[#1F2329] shadow-[0_1px_2px_rgba(0,0,0,0.05)]'">
                    {{ isEnDemo ? 'List' : '列表' }}
                  </span>
                  <span class="px-2.5 py-1 opacity-60">{{ isEnDemo ? 'Matrix' : '四象限' }}</span>
                  <span class="px-2.5 py-1 opacity-60">{{ isEnDemo ? 'Overview' : '部门总览' }}</span>
                </div>
              </div>
            </div>

            <!-- Real Neutral-Gray AI 今日 Banner -->
            <div
              class="rounded-[12px] px-4 py-3 mb-4 flex items-center justify-between gap-3 relative"
              :class="isDark ? 'bg-[#1B1B1E]' : 'bg-[#F6F7F9]'"
            >
              <div class="flex items-center gap-3 min-w-0">
                <span
                  class="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                  :class="isDark ? 'bg-[#263522] text-[#84C56A]' : 'bg-[#E5F4DF] text-[#5E9E48]'"
                >
                  <Sparkles class="w-4 h-4" />
                </span>
                <div class="min-w-0">
                  <div class="text-[10.5px] opacity-55 mb-0.5">{{ isEnDemo ? 'AI Today' : 'AI 今日' }}</div>
                  <div class="text-[12.5px] font-medium truncate">
                    {{ isEnDemo
                      ? 'Today Focus: 🚀 Q4 Key Client Delivery is at 86% — 2 critical sign-offs due today before invoicing.'
                      : '今日聚焦：🚀 Q4 重点客户交付整体进度 86%，有 2 项关键验收今日到期，建议优先催办确认以确保准时回款。' }}
                  </div>
                  <div class="flex items-center gap-3 text-[11px] mt-1">
                    <span class="text-[#D97706] font-medium">{{ isEnDemo ? 'Due 14' : '今天到期14' }}</span>
                    <span class="text-[#5E9E48] font-medium">{{ isEnDemo ? '@Me 1' : '@我1' }}</span>
                    <span class="opacity-55">{{ isEnDemo ? 'To-do 4' : '待办4' }}</span>
                  </div>
                </div>
              </div>
              <div class="flex flex-col items-end justify-between self-stretch shrink-0">
                <span class="text-[12px] opacity-35 leading-none">×</span>
                <span
                  class="px-3 py-1 rounded-[6px] text-[11.5px] font-medium text-white"
                  :class="isDark ? 'bg-[#63A34D]' : 'bg-[#7AC060]'"
                >
                  {{ isEnDemo ? 'Review' : '去处理' }}
                </span>
              </div>
            </div>

            <!-- 4 Tall Stat Cards -->
            <div class="grid grid-cols-4 gap-3.5 mb-5">
              <div
                v-for="card in statCards"
                :key="card.key"
                class="rounded-[12px] px-4 py-3.5 h-[96px] text-white flex flex-col justify-between transition-transform duration-300"
                :class="card.pulse ? 'scale-[1.02]' : ''"
                :style="{ backgroundColor: isDark ? card.darkBg : card.lightBg }"
              >
                <div class="flex items-start justify-between">
                  <span class="text-[12px] font-medium opacity-95">{{ isEnDemo ? card.en : card.zh }}</span>
                  <div v-if="card.subNum" class="text-right leading-tight">
                    <div class="text-[13px] font-semibold dt-tabular">{{ card.subNum }}</div>
                    <div class="text-[9.5px] opacity-80">{{ isEnDemo ? card.subEn : card.subZh }}</div>
                  </div>
                </div>
                <div class="text-[32px] font-bold leading-none dt-tabular">{{ card.val }}</div>
              </div>
            </div>

            <!-- Floating-Card Task Groups -->
            <div class="space-y-4 flex-1 min-h-0 overflow-hidden">
              <div>
                <div class="flex items-center justify-between mb-2">
                  <div class="flex items-center gap-2 text-[13px] font-semibold text-[#3B82F6]">
                    <span class="w-[3px] h-3.5 rounded-full bg-[#3B82F6]" />
                    <span>{{ isEnDemo ? `Due Today (${taskDone ? 1 : 2})` : `今日到期 (${taskDone ? 1 : 2})` }}</span>
                  </div>
                  <ChevronDown class="w-3.5 h-3.5 opacity-40" />
                </div>

                <div
                  class="grid grid-cols-12 items-center px-3.5 py-2 rounded-[9px] text-[11px] mb-1.5"
                  :class="isDark ? 'bg-[#1A1B1E] text-[#8E8E93]' : 'bg-[#F5F6F8] text-[#8F959E]'"
                >
                  <span class="col-span-5 flex items-center gap-1.5"><span>☰</span><span>{{ isEnDemo ? 'Task' : '任务' }}</span></span>
                  <span class="col-span-2 flex items-center gap-1"><span>☷</span><span>{{ isEnDemo ? 'Subtasks' : '子任务' }}</span></span>
                  <span class="col-span-2 flex items-center gap-1"><span>📁</span><span>{{ isEnDemo ? 'Project' : '项目' }}</span></span>
                  <span class="col-span-1 block">{{ isEnDemo ? 'Priority' : '优先级' }}</span>
                  <span class="col-span-1 text-left">{{ isEnDemo ? 'Due' : '截止时间' }}</span>
                  <span class="col-span-1 text-right">{{ isEnDemo ? 'Status' : '状态' }}</span>
                </div>

                <div class="space-y-1.5">
                  <div
                    v-for="(task, idx) in dueTodayTasks"
                    :key="task.id"
                    class="grid grid-cols-12 items-center px-3.5 py-2.5 rounded-[9px] text-[12px] transition-colors duration-200"
                    :class="idx === 0 && cursorHoverTarget === 'task-0'
                      ? (isDark ? 'bg-[#212B1E]' : 'bg-[#EEF8EA]')
                      : (isDark ? 'bg-[#18191C]' : 'bg-[#F9FAFB]')"
                  >
                    <div class="col-span-5 flex items-center gap-2.5 min-w-0 pr-2">
                      <span
                        :ref="el => { if (idx === 0) taskCheckboxRef = el as HTMLElement | null }"
                        class="w-4 h-4 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300"
                        :class="(idx === 0 && taskDone)
                          ? 'bg-[#7AC060] border-[#7AC060] text-white scale-105'
                          : (isDark ? 'border-white/25' : 'border-[#D1D5DB] bg-white')"
                      >
                        <Check v-if="idx === 0 && taskDone" class="w-2.5 h-2.5" :stroke-width="3" />
                      </span>
                      <span
                        class="truncate transition-all duration-300"
                        :class="(idx === 0 && taskDone) ? 'line-through opacity-45' : 'font-medium'"
                      >
                        {{ isEnDemo ? task.en : task.zh }}
                      </span>
                    </div>
                    <div class="col-span-2 flex items-center gap-2 pr-2">
                      <span class="text-[10.5px] opacity-55 dt-tabular">{{ task.sub }}</span>
                      <div class="w-11 h-1.5 rounded-full overflow-hidden" :class="isDark ? 'bg-white/10' : 'bg-[#E5E7EB]'">
                        <div class="h-full rounded-full bg-[#60A5FA]" :style="{ width: `${task.pct}%` }" />
                      </div>
                    </div>
                    <div class="col-span-2 flex items-center gap-1 text-[11.5px] opacity-80 truncate pr-1">
                      <span>{{ task.projEmoji }}</span>
                      <span class="truncate">{{ isEnDemo ? task.projEn : task.proj }}</span>
                    </div>
                    <div class="col-span-1 flex items-center gap-1 text-[11px] truncate">
                      <span class="w-1.5 h-1.5 rounded-full shrink-0" :style="{ backgroundColor: task.priColor }" />
                      <span class="opacity-75 truncate">{{ isEnDemo ? task.priEn : task.priZh }}</span>
                    </div>
                    <div class="col-span-1 text-[11px] font-medium text-[#D97706] truncate text-left">
                      {{ isEnDemo ? task.dueEn : task.dueZh }}
                    </div>
                    <div class="col-span-1 text-right">
                      <span
                        class="inline-block px-2 py-0.5 rounded-[5px] text-[10.5px] font-medium transition-colors"
                        :class="(idx === 0 && taskDone)
                          ? (isDark ? 'bg-[#346019]/60 text-[#9AD682]' : 'bg-[#EAF6E5] text-[#347D1A]')
                          : (isDark ? 'bg-white/[0.07] text-[#A1A1AA]' : 'bg-[#EFEFF2] text-[#646A73]')"
                      >
                        {{ (idx === 0 && taskDone)
                          ? (isEnDemo ? 'Done' : '已完成')
                          : (isEnDemo ? 'Open' : '未完成') }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <div class="flex items-center justify-between mb-2">
                  <div class="flex items-center gap-2 text-[13px] font-semibold text-[#5E9E48]">
                    <span class="w-[3px] h-3.5 rounded-full bg-[#7AC060]" />
                    <span>{{ isEnDemo ? `To Do (${taskDone ? 2 : 3})` : `待完成 (${taskDone ? 2 : 3})` }}</span>
                  </div>
                  <ChevronDown class="w-3.5 h-3.5 opacity-40" />
                </div>

                <div class="space-y-1.5">
                  <div
                    v-for="task in todoTasks"
                    :key="task.id"
                    class="grid grid-cols-12 items-center px-3.5 py-2.5 rounded-[9px] text-[12px]"
                    :class="isDark ? 'bg-[#18191C]' : 'bg-[#F9FAFB]'"
                  >
                    <div class="col-span-5 flex items-center gap-2 min-w-0 pr-2">
                      <span class="w-4 h-4 rounded-full border shrink-0" :class="isDark ? 'border-white/25' : 'border-[#D1D5DB] bg-white'" />
                      <span
                        v-if="task.badge"
                        class="px-1 py-0.2 rounded text-[10px] font-semibold border shrink-0"
                        :class="isDark ? 'border-[#5E9E48]/60 text-[#9AD682]' : 'border-[#84C56A] text-[#347D1A] bg-[#F2FAF0]'"
                      >
                        {{ task.badge }}
                      </span>
                      <span class="truncate font-medium">{{ isEnDemo ? task.en : task.zh }}</span>
                    </div>
                    <div class="col-span-2 flex items-center gap-2 pr-2">
                      <span class="text-[10.5px] opacity-55 dt-tabular">{{ task.sub }}</span>
                      <div class="w-11 h-1.5 rounded-full overflow-hidden" :class="isDark ? 'bg-white/10' : 'bg-[#E5E7EB]'">
                        <div class="h-full rounded-full bg-[#60A5FA]" :style="{ width: `${task.pct}%` }" />
                      </div>
                    </div>
                    <div class="col-span-2 flex items-center gap-1 text-[11.5px] opacity-80 truncate pr-1">
                      <span>{{ task.projEmoji }}</span>
                      <span class="truncate">{{ isEnDemo ? task.projEn : task.proj }}</span>
                    </div>
                    <div class="col-span-1 flex items-center gap-1 text-[11px] truncate">
                      <span class="w-1.5 h-1.5 rounded-full shrink-0" :style="{ backgroundColor: task.priColor }" />
                      <span class="opacity-75 truncate">{{ isEnDemo ? task.priEn : task.priZh }}</span>
                    </div>
                    <div class="col-span-1 text-[11px] opacity-70 truncate text-left">
                      {{ isEnDemo ? task.dueEn : task.dueZh }}
                    </div>
                    <div class="col-span-1 text-right">
                      <span
                        class="inline-block px-2 py-0.5 rounded-[5px] text-[10.5px] font-medium"
                        :class="isDark ? 'bg-white/[0.07] text-[#A1A1AA]' : 'bg-[#EFEFF2] text-[#646A73]'"
                      >
                        {{ isEnDemo ? 'Open' : '未完成' }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- VIEW 2: 1:1 REAL DOOTASK PROJECT KANBAN -->
          <div v-else-if="activeView === 'project'" class="flex flex-col h-full min-h-0">
            <div class="flex items-center justify-between gap-3 mb-2">
              <div class="flex items-center gap-2.5 min-w-0">
                <span class="text-[20px] leading-none">🚀</span>
                <h3 class="text-[22px] font-bold tracking-[-0.02em] truncate">
                  {{ isEnDemo ? 'Q4 Key Client Delivery' : 'Q4 重点客户交付' }}
                </h3>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                <div class="flex -space-x-1.5">
                  <img
                    v-for="(src, i) in kanbanMemberAvatars"
                    :key="i"
                    :src="src"
                    alt=""
                    class="w-7 h-7 rounded-full object-cover ring-2"
                    :class="isDark ? 'ring-[#121214]' : 'ring-white'"
                  >
                </div>
                <span
                  v-for="icon in [Plus, Search, MessageSquare]"
                  :key="icon.name"
                  class="w-7 h-7 rounded-full flex items-center justify-center"
                  :class="isDark ? 'bg-[#1F2024] text-[#A1A1AA]' : 'bg-[#F3F4F6] text-[#5C626B]'"
                >
                  <component :is="icon" class="w-3.5 h-3.5" />
                </span>
              </div>
            </div>

            <div class="flex items-center justify-between gap-3 mb-4">
              <p class="text-[12px] truncate" :class="isDark ? 'text-[#8E8E93]' : 'text-[#646A73]'">
                {{ isEnDemo
                  ? 'Cross-team proposal review, on-site rollout, sign-off & quarterly executive review'
                  : '跨部门方案评审、客户现场交付、验收回款与季度经营复盘全流程协同' }}
              </p>
              <div class="flex items-center gap-2 shrink-0">
                <span
                  class="px-2.5 py-1 rounded-[7px] text-[11px] font-medium border"
                  :class="isDark ? 'bg-[#1B1C20] border-white/[0.08] text-[#D4D4D8]' : 'bg-white border-[#E5E7EB] text-[#4B5563]'"
                >
                  {{ isEnDemo ? 'All (16)' : '全部 (16)' }}
                </span>
                <div
                  class="inline-flex items-center p-0.5 rounded-[7px] border"
                  :class="isDark ? 'bg-[#1B1C20] border-white/[0.08]' : 'bg-[#F5F6F8] border-[#E5E7EB]'"
                >
                  <span class="w-6 h-6 rounded-[5px] flex items-center justify-center" :class="isDark ? 'bg-[#243620] text-[#84C56A]' : 'bg-[#E5F4DF] text-[#347D1A]'">
                    <LayoutGrid class="w-3.5 h-3.5" />
                  </span>
                  <span class="w-6 h-6 flex items-center justify-center opacity-45"><List class="w-3.5 h-3.5" /></span>
                </div>
              </div>
            </div>

            <div class="grid grid-cols-4 gap-3 flex-1 min-h-0 overflow-hidden">
              <div v-for="col in kanbanCols" :key="col.key" class="flex flex-col gap-2.5 min-h-0">
                <div
                  class="h-8 px-3 rounded-[8px] text-white flex items-center justify-between text-[12px] font-semibold shrink-0"
                  :style="{ backgroundColor: col.headerBg }"
                >
                  <span class="truncate">
                    {{ isEnDemo ? col.en : col.zh }}
                    <span class="opacity-80 font-normal ml-0.5">({{ col.count }})</span>
                  </span>
                  <span class="text-[12px] opacity-85 tracking-widest">··· +</span>
                </div>

                <div class="space-y-2.5 flex-1 min-h-0 overflow-hidden">
                  <div
                    v-for="card in col.cards"
                    :key="card.id"
                    class="rounded-[10px] p-3 border relative overflow-hidden"
                    :class="isDark
                      ? 'bg-[#1C1D21] border-white/[0.07]'
                      : 'bg-white border-[#EAECEF] shadow-[0_2px_8px_rgba(0,0,0,0.03)]'"
                  >
                    <span class="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full" :style="{ backgroundColor: card.edgeColor }" />
                    <div class="pl-1.5">
                      <div class="flex items-start justify-between gap-2 mb-2">
                        <span class="text-[12px] font-semibold leading-snug line-clamp-2">{{ isEnDemo ? card.en : card.zh }}</span>
                        <span class="text-[11px] opacity-40 shrink-0 leading-none">···</span>
                      </div>
                      <div class="flex flex-wrap items-center gap-1.5 mb-2.5">
                        <span
                          v-for="tag in card.tags"
                          :key="tag.zh"
                          class="px-2 py-0.5 rounded-full text-[9.5px] font-semibold text-white leading-tight"
                          :style="{ backgroundColor: tag.bg }"
                        >
                          {{ isEnDemo ? tag.en : tag.zh }}
                        </span>
                      </div>
                      <div class="flex items-center justify-between mb-2">
                        <div class="flex -space-x-1">
                          <img
                            v-for="(av, aIdx) in card.avatars"
                            :key="aIdx"
                            :src="avatarImg(av.txt)"
                            alt=""
                            class="w-5 h-5 rounded-full object-cover ring-1"
                            :class="isDark ? 'ring-[#1C1D21]' : 'ring-white'"
                          >
                        </div>
                        <div class="inline-flex items-center gap-2 text-[10.5px] opacity-55 dt-tabular">
                          <span v-if="card.files" class="inline-flex items-center gap-[2px] leading-none">
                            <span>{{ card.files }}</span>
                            <Paperclip class="w-[11px] h-[11px] shrink-0" :stroke-width="1.8" />
                          </span>
                          <span v-if="card.msgs" class="inline-flex items-center gap-[2px] leading-none">
                            <span>{{ card.msgs }}</span>
                            <MessageCircle class="w-[11px] h-[11px] shrink-0" :stroke-width="1.8" />
                          </span>
                        </div>
                      </div>
                      <div class="flex items-center justify-between gap-2 text-[10px]">
                        <div class="flex items-center gap-1.5 flex-1 min-w-0">
                          <span class="opacity-55 dt-tabular shrink-0">{{ card.ratio }}</span>
                          <div class="flex-1 h-[5px] rounded-full overflow-hidden" :class="isDark ? 'bg-white/10' : 'bg-[#ECEEF2]'">
                            <div class="h-full rounded-full bg-[#7AC060]" :style="{ width: `${card.pct}%` }" />
                          </div>
                          <span class="opacity-55 dt-tabular shrink-0">{{ card.pct }}%</span>
                        </div>
                        <span
                          class="px-1.5 py-0.5 rounded text-[9.5px] font-semibold dt-tabular shrink-0"
                          :class="card.urgent
                            ? 'bg-[#F59E0B] text-white'
                            : (isDark ? 'bg-white/[0.08] text-[#A1A1AA]' : 'bg-[#F3F4F6] text-[#6B7280]')"
                        >
                          {{ isEnDemo && card.due === '剩 4h' ? '4h left' : card.due }}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div
                    class="px-3 py-2 rounded-[8px] text-[11.5px] opacity-55"
                    :class="isDark ? 'bg-[#191A1E]' : 'bg-[#F7F8FA]'"
                  >
                    + {{ isEnDemo ? 'Add Task' : '添加任务' }}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- VIEW 2B: 1:1 REAL DOOTASK FILE MANAGER (Matches screenshots/files.png!) -->
          <div v-else-if="activeView === 'files'" class="flex flex-col h-full min-h-0">
            <!-- Header Row -->
            <div class="flex items-center justify-between gap-3 mb-3">
              <h3 class="text-[22px] font-bold tracking-[-0.02em]">
                {{ isEnDemo ? 'Files' : '文件' }}
              </h3>
              <div class="flex items-center gap-2">
                <div
                  class="flex items-center justify-between gap-2 px-3 py-1.5 rounded-[8px] text-[12px] w-[160px]"
                  :class="isDark ? 'bg-[#1D1E22] text-[#8E8E93]' : 'bg-[#F5F6F7] text-[#8F959E]'"
                >
                  <span>{{ isEnDemo ? 'Search name' : '搜索名称' }}</span>
                  <Search class="w-3.5 h-3.5 shrink-0" />
                </div>
                <span class="w-7 h-7 rounded-full flex items-center justify-center" :class="isDark ? 'bg-[#1F2024] text-[#D4D4D8]' : 'bg-[#F3F4F6] text-[#4B5563]'">
                  <Plus class="w-3.5 h-3.5" />
                </span>
              </div>
            </div>

            <!-- Tabs Row (我的文件 / 共享文件 / 协作文件) -->
            <div class="flex items-center justify-between border-b mb-6" :class="isDark ? 'border-white/[0.08]' : 'border-[#EAECEF]'">
              <div class="flex items-center gap-6 text-[13px]">
                <span class="pb-2.5 font-semibold border-b-2 border-[#7AC060]">
                  {{ isEnDemo ? 'My Files' : '我的文件' }}
                </span>
                <span class="pb-2.5 opacity-60">{{ isEnDemo ? 'Shared' : '共享文件' }}</span>
                <span class="pb-2.5 opacity-60">{{ isEnDemo ? 'Collaborative' : '协作文件' }}</span>
              </div>
              <div class="flex items-center gap-1 pb-2">
                <span class="w-6 h-6 rounded-[6px] flex items-center justify-center" :class="isDark ? 'bg-[#243620] text-[#84C56A]' : 'bg-[#E5F4DF] text-[#347D1A]'">
                  <LayoutGrid class="w-3.5 h-3.5" />
                </span>
                <span class="w-6 h-6 flex items-center justify-center opacity-45"><List class="w-3.5 h-3.5" /></span>
              </div>
            </div>

            <!-- 1:1 Real DooTask Dense File Grid (Matches screenshots/files.png 8-col density!) -->
            <div class="grid grid-cols-8 gap-x-2 gap-y-4">
              <div
                v-for="tile in fileTiles"
                :key="tile.id"
                :ref="el => { if (tile.id === 'plan-doc') docTileRef = el as HTMLElement | null }"
                class="flex flex-col items-center text-center px-1.5 py-2 rounded-[10px] transition-all duration-200"
                :class="cursorHoverTarget === `file-${tile.id}`
                  ? (isDark ? 'bg-[#222B20] ring-1 ring-[#7AC060]/50 scale-[1.03]' : 'bg-[#EFF9EB] ring-1 ring-[#7AC060]/50 scale-[1.03]')
                  : ''"
              >
                <!-- Folder or Document Icon -->
                <div class="relative w-11 h-11 flex items-center justify-center mb-1.5">
                  <div
                    v-if="tile.kind === 'folder'"
                    class="w-11 h-9 rounded-[6px] bg-[#F7C948] relative shadow-[0_2px_6px_rgba(245,158,11,0.20)]"
                  >
                    <span class="absolute -top-1.5 left-0 w-4.5 h-2 rounded-t-[4px] bg-[#F7C948]" />
                  </div>
                  <div
                    v-else
                    class="w-9 h-11 rounded-[6px] text-white font-bold text-[13px] flex items-center justify-center shadow-[0_2px_6px_rgba(0,0,0,0.12)] relative"
                    :style="{ backgroundColor: tile.color }"
                  >
                    <span>{{ tile.badge }}</span>
                  </div>
                  <!-- Real Collaborator Avatar Badge -->
                  <img
                    v-if="tile.shared && tile.owner"
                    :src="avatarImg(tile.owner)"
                    alt=""
                    class="absolute -right-1 -bottom-0.5 w-4 h-4 rounded-full object-cover ring-2"
                    :class="isDark ? 'ring-[#121214]' : 'ring-white'"
                  >
                </div>
                <span class="text-[11px] leading-[1.35] line-clamp-2 w-full" :class="isDark ? 'text-[#D4D4D8]' : 'text-[#374151]'">
                  {{ isEnDemo ? tile.en : tile.zh }}
                </span>
              </div>
            </div>
          </div>

          <!-- VIEW 3: 1:1 FULL-WINDOW REAL DOOTASK ONLINE DOCUMENT EDITOR (Matches screenshots/ai-doc-rich.png!) -->
          <div
            v-else-if="activeView === 'doc'"
            class="flex flex-col h-full min-h-0 relative"
            :class="isDark ? 'bg-[#141416]' : 'bg-[#FFFFFF]'"
          >
            <!-- Exact Real DooTask Full-Width Document Top Header (NO Left Sidebar!) -->
            <div
              class="h-11 px-4 border-b flex items-center justify-between gap-3 shrink-0"
              :class="isDark ? 'bg-[#18181B] border-white/[0.08]' : 'bg-[#FFFFFF] border-[#EAECEF]'"
            >
              <div class="flex items-center gap-3 min-w-0">
                <div class="flex items-center gap-[6px] shrink-0">
                  <span class="w-[10px] h-[10px] rounded-full bg-[#FF5F56]" />
                  <span class="w-[10px] h-[10px] rounded-full bg-[#FFBD2E]" />
                  <span class="w-[10px] h-[10px] rounded-full bg-[#27C93F]" />
                </div>
                <div class="text-[13px] font-medium truncate">
                  <span v-if="!docDiffApplied" class="text-[#D97706] mr-1">[{{ isEnDemo ? 'Unsaved*' : '未保存*' }}]</span>
                  <span>{{ isEnDemo ? 'Q4_Key_Client_Delivery_Plan.text' : 'Q4_重点客户交付方案与行动清单.text' }}</span>
                </div>
              </div>

              <!-- Exact Right Controls: MD编辑器 | 文本编辑器 + Link + History + 保存 -->
              <div class="flex items-center gap-2.5 shrink-0">
                <div class="inline-flex rounded-[7px] overflow-hidden text-[11.5px]" :class="isDark ? 'bg-[#25262A]' : 'bg-[#ECEEF2]'">
                  <span class="px-2.5 py-1 opacity-70">{{ isEnDemo ? 'Markdown' : 'MD编辑器' }}</span>
                  <span class="px-2.5 py-1 bg-[#7AC060] text-white font-medium">{{ isEnDemo ? 'Rich Text' : '文本编辑器' }}</span>
                </div>
                <span class="w-6 h-6 inline-flex items-center justify-center opacity-60">
                  <LinkIcon class="w-3.5 h-3.5" :stroke-width="1.8" />
                </span>
                <span class="w-6 h-6 inline-flex items-center justify-center opacity-60">
                  <Clock class="w-3.5 h-3.5" :stroke-width="1.8" />
                </span>
                <span
                  class="px-3.5 py-1 rounded-[7px] text-[12px] font-medium text-white"
                  :class="docDiffApplied ? 'bg-[#63A34D]' : 'bg-[#7AC060]'"
                >
                  {{ isEnDemo ? 'Save' : '保存' }}
                </span>
              </div>
            </div>

            <!-- Exact Full-Width Clean Tiptap 3 Formatting Toolbar (1:1 matches main DooTask RichToolbar.vue!) -->
            <div
              class="h-10 px-4 border-b flex items-center gap-0.5 text-[12px] shrink-0 overflow-hidden"
              :class="isDark ? 'bg-[#141416] border-white/[0.06] text-[#B8B8C0]' : 'bg-[#FFFFFF] border-[#F0F1F4] text-[#4B5563]'"
            >
              <span class="w-7 h-7 rounded inline-flex items-center justify-center shrink-0"><Undo2 class="w-3.5 h-3.5" :stroke-width="1.75" /></span>
              <span class="w-7 h-7 rounded inline-flex items-center justify-center shrink-0"><Redo2 class="w-3.5 h-3.5" :stroke-width="1.75" /></span>
              <span class="mx-1 h-3.5 w-px shrink-0" :class="isDark ? 'bg-white/[0.10]' : 'bg-[#E5E7EB]'" />
              <span class="h-7 px-2 rounded inline-flex items-center gap-1 leading-none whitespace-nowrap shrink-0">
                <span>{{ isEnDemo ? 'Quote' : '引用' }}</span>
                <ChevronDown class="w-3 h-3 opacity-60 shrink-0" :stroke-width="1.8" />
              </span>
              <span class="mx-1 h-3.5 w-px shrink-0" :class="isDark ? 'bg-white/[0.10]' : 'bg-[#E5E7EB]'" />
              <span class="h-7 px-1.5 rounded inline-flex items-center gap-0.5 shrink-0">
                <ImageIcon class="w-3.5 h-3.5" :stroke-width="1.75" />
                <ChevronDown class="w-3 h-3 opacity-60 shrink-0" :stroke-width="1.8" />
              </span>
              <span class="w-7 h-7 rounded inline-flex items-center justify-center shrink-0"><Paperclip class="w-3.5 h-3.5" :stroke-width="1.75" /></span>
              <span class="mx-1 h-3.5 w-px shrink-0" :class="isDark ? 'bg-white/[0.10]' : 'bg-[#E5E7EB]'" />
              <span class="w-7 h-7 rounded inline-flex items-center justify-center shrink-0"><Bold class="w-3.5 h-3.5" :stroke-width="2" /></span>
              <span class="w-7 h-7 rounded inline-flex items-center justify-center shrink-0"><Italic class="w-3.5 h-3.5" :stroke-width="1.75" /></span>
              <span class="w-7 h-7 rounded inline-flex items-center justify-center shrink-0"><Underline class="w-3.5 h-3.5" :stroke-width="1.75" /></span>
              <span class="h-7 px-1.5 rounded inline-flex items-center gap-0.5 shrink-0">
                <Palette class="w-3.5 h-3.5" :stroke-width="1.75" />
                <ChevronDown class="w-3 h-3 opacity-60 shrink-0" :stroke-width="1.8" />
              </span>
              <span class="h-7 px-1.5 rounded inline-flex items-center gap-0.5 shrink-0">
                <PaintBucket class="w-3.5 h-3.5" :stroke-width="1.75" />
                <ChevronDown class="w-3 h-3 opacity-60 shrink-0" :stroke-width="1.8" />
              </span>
              <span class="mx-1 h-3.5 w-px shrink-0" :class="isDark ? 'bg-white/[0.10]' : 'bg-[#E5E7EB]'" />
              <span class="w-7 h-7 rounded inline-flex items-center justify-center shrink-0"><AlignLeft class="w-3.5 h-3.5" :stroke-width="1.75" /></span>
              <span class="w-7 h-7 rounded inline-flex items-center justify-center shrink-0"><AlignCenter class="w-3.5 h-3.5" :stroke-width="1.75" /></span>
              <span class="w-7 h-7 rounded inline-flex items-center justify-center shrink-0"><AlignRight class="w-3.5 h-3.5" :stroke-width="1.75" /></span>
              <span class="mx-1 h-3.5 w-px shrink-0" :class="isDark ? 'bg-white/[0.10]' : 'bg-[#E5E7EB]'" />
              <span class="w-7 h-7 rounded inline-flex items-center justify-center shrink-0"><ListOrdered class="w-3.5 h-3.5" :stroke-width="1.75" /></span>
              <span class="w-7 h-7 rounded inline-flex items-center justify-center shrink-0"><List class="w-3.5 h-3.5" :stroke-width="1.75" /></span>
              <span class="w-7 h-7 rounded inline-flex items-center justify-center shrink-0"><IndentDecrease class="w-3.5 h-3.5" :stroke-width="1.75" /></span>
              <span class="w-7 h-7 rounded inline-flex items-center justify-center shrink-0"><IndentIncrease class="w-3.5 h-3.5" :stroke-width="1.75" /></span>
              <span class="mx-1 h-3.5 w-px shrink-0" :class="isDark ? 'bg-white/[0.10]' : 'bg-[#E5E7EB]'" />
              <span class="w-7 h-7 rounded inline-flex items-center justify-center shrink-0"><LinkIcon class="w-3.5 h-3.5" :stroke-width="1.75" /></span>
              <span class="w-7 h-7 rounded inline-flex items-center justify-center shrink-0"><Smile class="w-3.5 h-3.5" :stroke-width="1.75" /></span>
              <span class="w-7 h-7 rounded inline-flex items-center justify-center shrink-0"><Video class="w-3.5 h-3.5" :stroke-width="1.75" /></span>
              <span class="h-7 px-1.5 rounded inline-flex items-center gap-0.5 shrink-0">
                <Code class="w-3.5 h-3.5" :stroke-width="1.75" />
                <ChevronDown class="w-3 h-3 opacity-60 shrink-0" :stroke-width="1.8" />
              </span>
              <span class="h-7 px-1.5 rounded inline-flex items-center gap-0.5 shrink-0">
                <Table class="w-3.5 h-3.5" :stroke-width="1.75" />
                <ChevronDown class="w-3 h-3 opacity-60 shrink-0" :stroke-width="1.8" />
              </span>
              <span class="mx-1 h-3.5 w-px shrink-0" :class="isDark ? 'bg-white/[0.10]' : 'bg-[#E5E7EB]'" />
              <span class="w-7 h-7 rounded inline-flex items-center justify-center shrink-0"><Search class="w-3.5 h-3.5" :stroke-width="1.75" /></span>
              <span class="w-7 h-7 rounded inline-flex items-center justify-center shrink-0"><Eye class="w-3.5 h-3.5" :stroke-width="1.75" /></span>
              <span class="w-7 h-7 rounded inline-flex items-center justify-center shrink-0"><Maximize2 class="w-3.5 h-3.5" :stroke-width="1.75" /></span>
            </div>

            <!-- Exact Full-Width Clean Document Canvas (Matches ai-doc-rich.png Margins & Typography!) -->
            <div class="flex-1 min-h-0 overflow-hidden px-10 py-7">
              <div class="max-w-[740px] space-y-5">
                <h2 class="text-[26px] font-bold tracking-[-0.02em] leading-snug">
                  {{ isEnDemo ? 'Q4 Key Client Delivery & Action Plan' : 'Q4 重点客户交付方案与行动清单' }}
                </h2>
                <p class="text-[13.5px] leading-[1.85]" :class="isDark ? 'text-[#C4C4CC]' : 'text-[#374151]'">
                  {{ isEnDemo
                    ? 'Aligned across Sales, Delivery, and Finance to ensure zero-delay go-live, clear sign-off criteria, and on-time Q4 billing.'
                    : '本方案由商务、交付与财务三方联合确认，围绕关键里程碑验收、跨部门协同排期与回款节点三大目标制定执行清单。' }}
                </p>

                <div class="space-y-2.5">
                  <h4 class="text-[16px] font-bold">
                    {{ isEnDemo ? '1. Key Action Items (Auto-Extracted to Kanban)' : '一、本周重点行动项（可由 AI 直接拆成任务）' }}
                  </h4>
                  <ul class="space-y-2 text-[13px] leading-[1.8] pl-1" :class="isDark ? 'text-[#D4D4D8]' : 'text-[#374151]'">
                    <li>• <strong>{{ isEnDemo ? 'Action 1 (Alex Lin):' : '行动项 1（林舟负责）：' }}</strong>{{ isEnDemo ? 'Finalize East China client launch checklist & schedule executive sign-off by Friday.' : '完成华东大区客户上线核对清单，周五 18:00 前完成客户方签字确认。' }}</li>
                    <li>• <strong>{{ isEnDemo ? 'Action 2 (Ethan Chen):' : '行动项 2（陈默负责）：' }}</strong>{{ isEnDemo ? 'Complete contract archive & payment milestone approval inside DooTask Approvals.' : '在审批中心走完补充协议盖章与回款节点核验，同步财务归档。' }}</li>
                    <li>• <strong>{{ isEnDemo ? 'Action 3 (Maya Su):' : '行动项 3（苏敏负责）：' }}</strong>{{ isEnDemo ? 'Prepare executive training deck & on-site onboarding handbook for 120 client users.' : '整理客户方 120 名终端用户培训手册，并在群聊推送上线排期。' }}</li>
                  </ul>
                </div>

                <div class="space-y-2.5">
                  <h4 class="text-[16px] font-bold">
                    {{ isEnDemo ? '2. Executive Delivery Commitment' : '二、给客户方的核心交付结论' }}
                  </h4>
                  <blockquote
                    class="pl-3.5 py-1.5 border-l-[3px] text-[13.5px] leading-[1.85] transition-all duration-500"
                    :class="docDiffApplied
                      ? (isDark ? 'border-[#7AC060] bg-[#1C2A19]/70 text-[#E6F8DF] rounded-r-md pr-3' : 'border-[#7AC060] bg-[#F2FAF0] text-[#1F2329] rounded-r-md pr-3')
                      : (isDark ? 'border-white/20 text-[#A1A1AA]' : 'border-[#D1D5DB] text-[#6B7280]')"
                  >
                    {{ docDiffApplied
                      ? (isEnDemo
                        ? 'Committed to full rollout within 15 days — cutting handoff cycles by 35% with 96.4% on-time delivery and 100% private intranet data security.'
                        : '承诺 15 个工作日内完成全量上线验收：跨部门交接周期缩短 35%、按时交付率达 96.4%，全部客户资料 100% 留存企业内网零外泄。')
                      : (isEnDemo
                        ? 'We will try our best to finish delivery on time and make sure the client team can use it smoothly.'
                        : '我们会尽量按时完成本次项目交付，保证客户那边团队用起来比较顺手。') }}
                  </blockquote>
                </div>
              </div>
            </div>

            <!-- REAL DOOTASK Floating Bottom AI Update Banner (True Full-Window Horizontal Center!) -->
            <div
              v-if="docDiffApplied"
              class="pointer-events-none absolute inset-x-0 bottom-5 z-20 flex justify-center px-4"
            >
              <div
                class="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-[10px] border text-[12px] shadow-[0_8px_24px_rgba(0,0,0,0.14)]"
                :class="isDark ? 'bg-[#1E241C] border-[#5E9E48]/45 text-[#E4F7DC]' : 'bg-white border-[#84C56A]/50 text-[#1F2329]'"
              >
                <Sparkles class="w-3.5 h-3.5 text-[#7AC060] shrink-0" />
                <span>{{ isEnDemo ? 'AI polished conclusion & created 3 Kanban tasks' : 'AI 已润色结论并自动创建 3 条看板任务' }}</span>
                <span class="px-2 py-0.5 rounded bg-[#7AC060]/15 text-[#5E9E48] font-medium text-[11px]">
                  {{ isEnDemo ? 'Undo' : '一键回退' }}
                </span>
              </div>
            </div>
          </div>

          <!-- VIEW 4: 1:1 FULL-WINDOW REAL ONLYOFFICE 10.0 PRESENTATION EDITOR (Matches FileOffice.vue!) -->
          <div
            v-else
            class="flex flex-col h-full min-h-0 relative"
            :class="isDark ? 'bg-[#1E1E21]' : 'bg-[#ECEEF1]'"
          >
            <!-- Authentic OnlyOffice Coral-Orange Title & Ribbon Tab Header -->
            <div
              class="shrink-0"
              :class="isDark ? 'bg-[#262629] text-[#F2F2F2]' : 'bg-[#D8512B] text-white'"
            >
              <!-- Row 1: Traffic Lights + Coral P + File Name + Active Collaborators -->
              <div class="h-8 px-3.5 flex items-center justify-between text-[11.5px]">
                <div class="flex items-center gap-3 min-w-0">
                  <div class="flex items-center gap-[6px] shrink-0">
                    <span class="w-[10px] h-[10px] rounded-full bg-[#FF5F56]" />
                    <span class="w-[10px] h-[10px] rounded-full bg-[#FFBD2E]" />
                    <span class="w-[10px] h-[10px] rounded-full bg-[#27C93F]" />
                  </div>
                  <span class="w-4 h-4 rounded-[4px] bg-[#E05A34] border border-white/25 text-white text-[10px] font-bold flex items-center justify-center shrink-0">P</span>
                  <span class="font-medium truncate">
                    {{ isEnDemo ? 'Q4_Client_Delivery_Executive_Review.pptx' : 'Q4_重点客户交付与经营汇报.pptx' }}
                  </span>
                  <span class="inline-flex items-center gap-2 opacity-75 shrink-0">
                    <Undo2 class="w-3.5 h-3.5" :stroke-width="1.8" />
                    <Redo2 class="w-3.5 h-3.5" :stroke-width="1.8" />
                    <Save class="w-3.5 h-3.5" :stroke-width="1.8" />
                  </span>
                </div>
                <div class="flex items-center gap-2 text-[10.5px] opacity-90">
                  <span class="px-2 py-0.5 rounded bg-black/15">2 {{ isEnDemo ? 'editing' : '人协同中' }}</span>
                </div>
              </div>

              <!-- Row 2: Authentic OnlyOffice Ribbon Tabs -->
              <div class="h-7 px-4 flex items-center gap-1 text-[11px] overflow-hidden">
                <span
                  v-for="(tab, tIdx) in officeTabs"
                  :key="tab.zh"
                  class="px-2.5 py-1 rounded-t-[5px] whitespace-nowrap"
                  :class="tIdx === 1
                    ? (isDark ? 'bg-[#1C1C1F] text-[#FF7852] font-semibold' : 'bg-[#F7F8FA] text-[#C44522] font-semibold')
                    : 'opacity-85'"
                >
                  {{ isEnDemo ? tab.en : tab.zh }}
                </span>
              </div>
            </div>

            <!-- Row 3: Authentic OnlyOffice Compact Formatting & Design Toolbar -->
            <div
              class="h-9 px-4 border-b flex items-center justify-between gap-3 text-[11px] shrink-0"
              :class="isDark ? 'bg-[#1C1C1F] border-white/[0.08] text-[#C4C4CC]' : 'bg-[#F7F8FA] border-[#DCDFE4] text-[#374151]'"
            >
              <div class="flex items-center gap-2.5 overflow-hidden">
                <span class="h-6 px-2 rounded border whitespace-nowrap inline-flex items-center gap-1 leading-none" :class="isDark ? 'border-white/10 bg-[#25262A]' : 'border-[#D1D5DB] bg-white'">
                  <Plus class="w-3 h-3 shrink-0" :stroke-width="2" />
                  <span>{{ isEnDemo ? 'New Slide' : '新建幻灯片' }}</span>
                </span>
                <span class="inline-flex items-center gap-1 opacity-80 whitespace-nowrap leading-none">
                  <span>{{ isEnDemo ? 'Layout' : '版式' }}</span>
                  <ChevronDown class="w-3 h-3 opacity-70 shrink-0" :stroke-width="1.8" />
                </span>
                <span class="h-3.5 w-px shrink-0" :class="isDark ? 'bg-white/[0.12]' : 'bg-[#D1D5DB]'" />
                <span class="h-6 px-2 rounded border whitespace-nowrap inline-flex items-center gap-1.5 leading-none" :class="isDark ? 'border-white/10 bg-[#25262A]' : 'border-[#D1D5DB] bg-white'">
                  <span>PingFang SC</span>
                  <ChevronDown class="w-3 h-3 opacity-65 shrink-0" :stroke-width="1.8" />
                </span>
                <span class="h-6 px-1.5 rounded border whitespace-nowrap inline-flex items-center gap-1 leading-none dt-tabular" :class="isDark ? 'border-white/10 bg-[#25262A]' : 'border-[#D1D5DB] bg-white'">
                  <span>24</span>
                  <ChevronDown class="w-3 h-3 opacity-65 shrink-0" :stroke-width="1.8" />
                </span>
                <span class="inline-flex items-center gap-2.5 px-0.5">
                  <Bold class="w-3.5 h-3.5 shrink-0" :stroke-width="2.1" />
                  <Italic class="w-3.5 h-3.5 shrink-0" :stroke-width="1.8" />
                  <Underline class="w-3.5 h-3.5 shrink-0" :stroke-width="1.8" />
                </span>
                <span class="h-3.5 w-px shrink-0" :class="isDark ? 'bg-white/[0.12]' : 'bg-[#D1D5DB]'" />
                <span class="inline-flex items-center gap-1 opacity-80 whitespace-nowrap leading-none">
                  <BarChart3 class="w-3.5 h-3.5 shrink-0" :stroke-width="1.8" />
                  <span>{{ isEnDemo ? 'Chart' : '图表' }}</span>
                </span>
              </div>

              <!-- OnlyOffice Slide Theme Presets -->
              <div class="flex items-center gap-1.5 shrink-0">
                <span class="text-[10.5px] opacity-60 inline">{{ isEnDemo ? 'Theme:' : '主题：' }}</span>
                <span
                  v-for="th in pptThemes"
                  :key="th.key"
                  :ref="el => { if (th.key === 'obsidian') pptGoldThemeRef = el as HTMLElement | null }"
                  class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[5px] border text-[10.5px] font-medium transition-all"
                  :class="pptTheme === th.key
                    ? 'border-[#E05A34] ' + (isDark ? 'bg-[#2C2C30] text-white' : 'bg-white text-[#1F2329]')
                    : (isDark ? 'border-white/10 opacity-65' : 'border-[#D1D5DB] opacity-70')"
                >
                  <span class="w-2 h-2 rounded-full" :style="{ backgroundColor: th.swatch }" />
                  <span>{{ isEnDemo ? th.en : th.zh }}</span>
                </span>
              </div>
            </div>

            <!-- OnlyOffice 3-Zone Main Workspace: Left Slide Thumbnails + Center Slide Canvas -->
            <div class="flex flex-1 min-h-0 overflow-hidden">
              <!-- Left Vertical Slide Thumbnails Pane (Exact OnlyOffice Style) -->
              <div
                class="flex w-[166px] shrink-0 border-r p-2.5 flex-col gap-2.5 overflow-hidden"
                :class="isDark ? 'bg-[#222226] border-white/[0.08]' : 'bg-[#F3F4F6] border-[#DCDFE4]'"
              >
                <div
                  v-for="(s, sIdx) in pptSlides"
                  :key="s.num"
                  class="flex items-start gap-2"
                >
                  <span class="text-[10px] font-medium dt-tabular opacity-60 pt-1 w-3 text-right shrink-0">{{ sIdx + 1 }}</span>
                  <div
                    class="flex-1 aspect-[16/9] rounded-[4px] p-2 flex flex-col justify-between transition-all duration-500"
                    :class="sIdx === 1 ? 'ring-2 ring-[#E05A34]' : 'ring-1 ring-black/15'"
                    :style="{ background: currentPptStyle.canvas, color: currentPptStyle.ink }"
                  >
                    <div class="text-[8.5px] font-bold leading-tight truncate">{{ isEnDemo ? s.en : s.zh }}</div>
                    <div class="flex gap-1">
                      <span class="h-1 w-6 rounded-full" :style="{ backgroundColor: currentPptStyle.accent }" />
                      <span class="h-1 w-3 rounded-full opacity-35 bg-current" />
                    </div>
                  </div>
                </div>
              </div>

              <!-- Center OnlyOffice Neutral Canvas Holding Sharp 16:9 Executive Slide -->
              <div
                class="flex-1 min-w-0 p-7 flex items-center justify-center relative overflow-hidden"
                :class="isDark ? 'bg-[#161618]' : 'bg-[#E3E5E9]'"
              >
                <div
                  class="w-full max-w-[760px] aspect-[16/9] rounded-[6px] p-7 flex flex-col justify-between relative overflow-hidden border transition-all duration-500 shadow-[0_14px_38px_rgba(0,0,0,0.32)]"
                  :style="{ background: currentPptStyle.canvas, color: currentPptStyle.ink, borderColor: currentPptStyle.border }"
                >
                  <div
                    class="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full blur-3xl opacity-30 transition-colors duration-500"
                    :style="{ backgroundColor: currentPptStyle.accent }"
                  />
                  <div class="relative z-10 flex items-center justify-between text-[10px] opacity-70">
                    <span class="font-semibold tracking-wider uppercase">DOOTASK · Q4 EXECUTIVE REVIEW</span>
                    <span class="dt-tabular">02 / 06</span>
                  </div>
                  <div class="relative z-10 my-auto">
                    <h3 class="text-[22px] font-bold tracking-tight mb-3.5">
                      {{ isEnDemo ? 'Q4 Client Delivery & Revenue Outcomes' : 'Q4 重点客户交付与经营效能成果' }}
                    </h3>
                    <div class="grid grid-cols-3 gap-3 mb-3.5">
                      <div
                        v-for="m in pptKpis"
                        :key="m.val"
                        class="rounded-[8px] p-3 border"
                        :style="{ backgroundColor: currentPptStyle.cardBg, borderColor: currentPptStyle.border }"
                      >
                        <div class="text-[25px] font-bold dt-tabular leading-none mb-1 transition-colors duration-500" :style="{ color: currentPptStyle.accent }">
                          {{ m.val }}
                        </div>
                        <div class="text-[10.5px] opacity-75">{{ isEnDemo ? m.en : m.zh }}</div>
                      </div>
                    </div>
                    <div
                      class="rounded-[8px] px-4 py-2.5 border flex items-end justify-between gap-3"
                      :style="{ backgroundColor: currentPptStyle.cardBg, borderColor: currentPptStyle.border }"
                    >
                      <div v-for="(h, i) in [20, 32, 44, 58]" :key="i" class="flex-1 flex flex-col items-center justify-end gap-1">
                        <div class="w-full h-[60px] flex items-end justify-center">
                          <div
                            class="w-full max-w-[38px] rounded-t-[4px] transition-all duration-500"
                            :style="{ height: `${h}px`, backgroundColor: i === 3 ? currentPptStyle.accent : currentPptStyle.barMuted }"
                          />
                        </div>
                        <span class="text-[9.5px] opacity-75 dt-tabular">Q{{ i + 1 }}</span>
                      </div>
                    </div>
                  </div>
                  <div class="relative z-10 flex items-center justify-between text-[9.5px] opacity-55 pt-1.5 border-t" :style="{ borderColor: currentPptStyle.border }">
                    <span>DooTask AI Center</span>
                    <span>{{ isEnDemo ? 'Generated via OnlyOffice 10.0' : 'OnlyOffice 10.0 在线协作' }}</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Authentic OnlyOffice Bottom Status Bar -->
            <div
              class="h-6 px-4 border-t flex items-center justify-between text-[10px] shrink-0"
              :class="isDark ? 'bg-[#222226] border-white/[0.08] text-[#98989D]' : 'bg-[#F3F4F6] border-[#DCDFE4] text-[#6B7280]'"
            >
              <div class="flex items-center gap-3">
                <span>{{ isEnDemo ? 'Slide 2 of 6' : '幻灯片 2 / 6' }}</span>
                <span>{{ isEnDemo ? 'English (US)' : '中文 (中国)' }}</span>
              </div>
              <div class="flex items-center gap-3">
                <span>{{ isEnDemo ? 'Notes' : '备注' }}</span>
                <span class="dt-tabular">85%</span>
              </div>
            </div>
          </div>

          <!-- REAL DOOTASK ICONIC FLOATING GREEN AI SPARKLE FAB (Bottom-Right!) -->
          <div
            ref="aiFabRef"
            class="absolute right-5 bottom-5 z-20 w-10 h-10 rounded-full bg-[#7AC060] text-white flex items-center justify-center transition-all duration-300 shadow-[0_6px_18px_rgba(115,184,91,0.45)]"
            :class="aiPopoverOpen
              ? 'opacity-0 scale-75 pointer-events-none'
              : (cursorHoverTarget === 'ai-fab' ? 'scale-110 ring-4 ring-[#84C56A]/35' : '')"
          >
            <Sparkles class="w-4.5 h-4.5" />
          </div>
        </main>

        <!-- ================================================================== -->
        <!-- 1:1 DOOTASK FLOATING AI ASSISTANT POPOVER (EXACT 352x470 RATIO)    -->
        <!-- Positioned cleanly inside the DooTask App Window (16px inset)      -->
        <!-- ================================================================== -->
        <Transition
          enter-active-class="transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          enter-from-class="opacity-0 translate-y-6 scale-95"
          enter-to-class="opacity-100 translate-y-0 scale-100"
          leave-active-class="transition duration-300 ease-in"
          leave-from-class="opacity-100 translate-y-0 scale-100"
          leave-to-class="opacity-0 translate-y-4 scale-95"
        >
          <div
            v-if="aiPopoverOpen"
            class="absolute right-4 bottom-4 z-30 w-[352px] h-[470px] rounded-[16px] overflow-hidden ring-1 flex flex-col"
            :class="isDark
              ? 'bg-[#1B1C1F] ring-white/10 text-[#F2F2F2] shadow-[0_24px_56px_-14px_rgba(0,0,0,0.72)]'
              : 'bg-[#FFFFFF] ring-black/10 text-[#1F2329] shadow-[0_18px_48px_-14px_rgba(0,0,0,0.18)]'"
          >
          <!-- Exact DooTask AI Assistant Top Bar (seamless like main app, SVG icons) -->
          <div class="px-4 pt-3.5 pb-2 flex items-center justify-between shrink-0">
            <div class="flex items-center gap-2 text-[13.5px] font-semibold">
              <Sparkles class="w-4 h-4 text-[#7AC060]" />
              <span>{{ isEnDemo ? 'AI Assistant' : 'AI 助手' }}</span>
            </div>
            <div
              class="flex items-center gap-0.5"
              :class="isDark ? 'text-[#A1A1AA]' : 'text-[#646A73]'"
            >
              <span class="w-6 h-6 rounded-md inline-flex items-center justify-center">
                <Clock class="w-[13.5px] h-[13.5px]" :stroke-width="1.8" />
              </span>
              <span class="w-6 h-6 rounded-md inline-flex items-center justify-center">
                <Maximize class="w-[12.5px] h-[12.5px]" :stroke-width="1.8" />
              </span>
              <span class="w-6 h-6 rounded-md inline-flex items-center justify-center">
                <X class="w-[14.5px] h-[14.5px]" :stroke-width="1.75" />
              </span>
            </div>
          </div>

          <!-- Balanced Chat Thread Area -->
          <div class="px-4 pt-4 pb-3 flex-1 min-h-0 flex flex-col justify-between overflow-hidden">
            <!-- Stage 1: Welcome Screen Before Prompt Is Sent -->
            <div v-if="aiStage === 1" class="my-auto flex flex-col items-center text-center px-1">
              <div class="w-11 h-11 rounded-full bg-[#7AC060] text-white flex items-center justify-center shadow-[0_6px_20px_rgba(122,192,96,0.38)] mb-3">
                <Sparkles class="w-5 h-5" />
              </div>
              <div class="text-[14.5px] font-semibold mb-4">
                {{ isEnDemo ? 'Welcome to AI Assistant' : '欢迎使用 AI 助手' }}
              </div>
              <div class="grid grid-cols-2 gap-2 w-full text-[11px]">
                <div
                  v-for="chip in quickPrompts"
                  :key="chip.zh"
                  class="px-2.5 py-2 rounded-[9px] border text-left truncate"
                  :class="isDark ? 'bg-[#222327] border-white/[0.07] text-[#C8C8D0]' : 'bg-[#F7F8FA] border-[#E8EAED] text-[#4B5563]'"
                >
                  {{ isEnDemo ? chip.en : chip.zh }}
                </div>
              </div>
            </div>

            <!-- Stages 2 & 3: Active Scene-Specific Conversation -->
            <div v-else class="space-y-3">
              <!-- Sent User Prompt Bubble -->
              <div
                class="ml-auto max-w-[90%] rounded-[12px] rounded-tr-[4px] px-3.5 py-2.5 text-[12.5px] leading-relaxed"
                :class="isDark ? 'bg-[#2B2C30] text-white' : 'bg-[#18181B] text-white'"
              >
                {{ isEnDemo ? currentAiCopy.promptEn : currentAiCopy.promptZh }}
              </div>

              <!-- Live Thinking Step -->
              <div
                v-if="aiStage === 2"
                class="flex items-center gap-2 text-[12px] pt-1"
                :class="isDark ? 'text-[#A1A1AA]' : 'text-[#646A73]'"
              >
                <span class="w-3.5 h-3.5 rounded-full border-2 border-[#7AC060] border-t-transparent animate-spin shrink-0" />
                <span>{{ isEnDemo ? currentAiCopy.thinkingEn : currentAiCopy.thinkingZh }}</span>
              </div>

              <!-- Scene-Specific Completed Answer -->
              <div v-if="aiStage >= 3" class="space-y-2.5">
                <div class="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#63A34D]">
                  <Check class="w-3.5 h-3.5" :stroke-width="2.6" />
                  <span>{{ isEnDemo ? currentAiCopy.stepsEn : currentAiCopy.stepsZh }}</span>
                </div>

                <!-- SCENE 1 CARD: Project Kanban Proactive Risk & Follow-up -->
                <template v-if="aiScene === 'kanban'">
                  <p class="text-[12px] leading-[1.6]" :class="isDark ? 'text-[#E4E4E7]' : 'text-[#374151]'">
                    {{ isEnDemo
                      ? 'Found 2 high-priority tasks at risk — Client Sign-off & Billing has been stalled for 18h.'
                      : '发现 2 项即将逾期的高优任务，其中「客户现场验收清单确认」已卡点超 18 小时。' }}
                  </p>
                  <div
                    class="rounded-[10px] p-2.5 border space-y-1.5"
                    :class="isDark ? 'bg-[#222327] border-white/[0.08]' : 'bg-[#F8F9FB] border-[#EAECEF]'"
                  >
                    <div class="flex items-center justify-between gap-2 text-[11.5px] font-semibold">
                      <span class="truncate">{{ isEnDemo ? 'Client Sign-off & Billing Approval' : '客户现场验收清单确认与回款审批' }}</span>
                      <span class="px-1.5 py-0.5 rounded bg-[#EF4444] text-white text-[9.5px] shrink-0">{{ isEnDemo ? '4h left' : '剩 4 小时' }}</span>
                    </div>
                    <div class="flex items-center justify-between text-[10.5px] opacity-70">
                      <span>{{ isEnDemo ? 'Blocker: Finance sign-off pending' : '卡点：财务回款节点待确认' }}</span>
                      <span>{{ isEnDemo ? '80%' : '进度 80%' }}</span>
                    </div>
                    <div
                      class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[6px] text-[10.5px] font-medium border"
                      :class="isDark ? 'bg-[#263820] border-[#5E9E48]/45 text-[#9AD682]' : 'bg-[#F0F9EC] border-[#84C56A]/45 text-[#347D1A]'"
                    >
                      <Check class="w-3 h-3" :stroke-width="2.5" />
                      <span>{{ isEnDemo ? 'Nudged @Alex & @Ethan in group chat' : '已在项目群 @林舟、陈默 催办预警' }}</span>
                    </div>
                  </div>
                </template>

                <!-- SCENE 2 CARD: Online Document Inline Diff + Auto-Create Tasks! -->
                <template v-else-if="aiScene === 'doc'">
                  <div
                    class="rounded-[10px] p-2.5 border space-y-2"
                    :class="isDark ? 'bg-[#222327] border-white/[0.08]' : 'bg-[#F8F9FB] border-[#EAECEF]'"
                  >
                    <div class="flex items-center justify-between gap-2">
                      <span class="text-[11px] font-semibold text-[#63A34D]">
                        {{ isEnDemo ? 'Inline Rewrite Diff' : 'AI 改稿对比（标红/标绿）' }}
                      </span>
                      <span
                        ref="aiApplyDiffRef"
                        class="px-2 py-0.5 rounded-[6px] text-[10.5px] font-semibold transition-all"
                        :class="docDiffApplied
                          ? (isDark ? 'bg-[#263820] text-[#9AD682]' : 'bg-[#EAF6E5] text-[#347D1A]')
                          : 'bg-[#7AC060] text-white shadow-[0_2px_8px_rgba(122,192,96,0.4)]'"
                      >
                        {{ docDiffApplied
                          ? (isEnDemo ? 'Applied ✓' : '已采纳 ✓')
                          : (isEnDemo ? 'Apply' : '采纳修改') }}
                      </span>
                    </div>
                    <div class="text-[11px] leading-relaxed">
                      <span class="line-through text-[#EF4444] bg-[#EF4444]/12 px-1 rounded">
                        {{ isEnDemo ? 'try our best to finish on time' : '尽量按时完成交付，用得顺手' }}
                      </span>
                      <span class="ml-1 text-[#5E9E48] bg-[#84C56A]/15 px-1 rounded font-medium">
                        {{ isEnDemo ? '15-day rollout · 96.4% on-time · 100% private' : '15 日全量上线 · 按时交付 96.4% · 内网留存' }}
                      </span>
                    </div>
                  </div>

                  <!-- Killer Differentiator: Auto-Extracted Kanban Tasks Receipt -->
                  <div
                    class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[7px] text-[10.5px] font-medium border w-full"
                    :class="isDark ? 'bg-[#263820] border-[#5E9E48]/45 text-[#9AD682]' : 'bg-[#F0F9EC] border-[#84C56A]/45 text-[#347D1A]'"
                  >
                    <Check class="w-3 h-3 shrink-0" :stroke-width="2.5" />
                    <span class="truncate">{{ isEnDemo ? 'Auto-created 3 Kanban tasks & notified owners' : '已自动拆解 3 条看板任务并通知责任人' }}</span>
                  </div>
                </template>

                <!-- SCENE 3 CARD: One-Click Executive PPT From Live Project Progress -->
                <template v-else>
                  <p class="text-[12px] leading-[1.6]" :class="isDark ? 'text-[#E4E4E7]' : 'text-[#374151]'">
                    {{ isEnDemo
                      ? 'Built a 6-slide executive deck from real Kanban metrics. 100% of business data stays inside your private server.'
                      : '已汇总看板真实完成率与季度趋势，生成 6 页老板汇报 PPTX，全流程数据 100% 留存内网零外泄。' }}
                  </p>
                  <div
                    class="rounded-[10px] p-2.5 border flex items-center justify-between gap-2"
                    :class="isDark ? 'bg-[#222327] border-white/[0.08]' : 'bg-[#F8F9FB] border-[#EAECEF]'"
                  >
                    <div class="min-w-0">
                      <div class="text-[11.5px] font-semibold truncate">Q4_重点客户交付与经营汇报.pptx</div>
                      <div class="text-[10.5px] opacity-65">
                        {{ pptTheme === 'obsidian'
                          ? (isEnDemo ? 'Switched to Obsidian Gold executive theme' : '已切换「黑金」高管汇报主题 · 可原地微调')
                          : (isEnDemo ? '6 slides · Emerald theme ready' : '6 页深翠商务风 · 支持 OnlyOffice 原地编辑') }}
                      </div>
                    </div>
                    <span class="px-2 py-0.5 rounded-[6px] bg-[#7AC060]/18 text-[#5E9E48] text-[10.5px] font-semibold shrink-0">
                      PPTX
                    </span>
                  </div>
                </template>
              </div>
            </div>

            <!-- Context Chip -->
            <div class="pt-2">
              <span
                class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[7px] text-[11px] border max-w-full"
                :class="isDark ? 'bg-[#25262A] border-white/[0.08] text-[#9AD682]' : 'bg-[#F3FAF0] border-[#84C56A]/35 text-[#347D1A]'"
              >
                <span>{{ currentAiCopy.chipEmoji }}</span>
                <span class="truncate">{{ isEnDemo ? currentAiCopy.chipEn : currentAiCopy.chipZh }}</span>
                <X class="w-3 h-3 opacity-60 shrink-0" :stroke-width="2" />
              </span>
            </div>
          </div>

          <!-- Exact DooTask AI Input & Model Bar Footer (bg-surface-2 distinct fill, no border-t divider) -->
          <div
            class="px-3.5 py-3 space-y-2.5 shrink-0"
            :class="isDark ? 'bg-[#222328]' : 'bg-[#F5F6F8]'"
          >
            <div
              class="px-0.5 text-[12px] truncate"
              :class="aiStage === 1
                ? (isDark ? 'text-white' : 'text-[#1F2329]')
                : (isDark ? 'text-[#71717A]' : 'text-[#9CA3AF]')"
            >
              {{ aiStage === 1
                ? (isEnDemo ? currentAiCopy.promptEn : currentAiCopy.promptZh)
                : (isEnDemo ? 'How can I help you?' : '有什么可以帮你的？') }}
            </div>
            <div class="flex items-center justify-between">
              <span
                class="inline-flex items-center gap-1 h-6.5 px-2.5 rounded-full text-[11px] leading-none"
                :class="isDark ? 'bg-white/[0.07] text-[#C4C4CC]' : 'bg-black/[0.05] text-[#4E5969]'"
              >
                <span>DeepSeek Flash · {{ isEnDemo ? 'Auto' : '自动' }}</span>
                <ChevronDown class="w-3 h-3 opacity-70 shrink-0" :stroke-width="2" />
              </span>
              <span
                ref="aiSendRef"
                class="w-7 h-7 rounded-full flex items-center justify-center transition-transform duration-200"
                :class="aiStage === 1
                  ? 'bg-[#7AC060] text-white scale-105 shadow-[0_2px_10px_rgba(122,192,96,0.45)]'
                  : (isDark ? 'bg-[#2B2C30] text-[#71717A]' : 'bg-[#E5E7EB] text-[#9CA3AF]')"
              >
                <ArrowUp class="w-3.5 h-3.5" :stroke-width="2.4" />
              </span>
            </div>
          </div>
          </div>
        </Transition>
      </div>

      <!-- ================================================================== -->
      <!-- REAL ANIMATED macOS POINTER CURSOR (SUB-PIXEL DOM TARGETING)       -->
      <!-- ================================================================== -->
      <div
        class="pointer-events-none block absolute z-40"
        :style="{
          left: `${cursorPos.x}%`,
          top: `${cursorPos.y}%`,
          transition: 'left 0.72s cubic-bezier(0.22, 1, 0.36, 1), top 0.72s cubic-bezier(0.22, 1, 0.36, 1)',
        }"
      >
        <span
          v-if="cursorClicking"
          class="absolute -left-2.5 -top-2.5 w-6 h-6 rounded-full border-2 border-[#84C56A] animate-ping"
        />
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          class="drop-shadow-[0_4px_10px_rgba(0,0,0,0.42)] transition-transform duration-150"
          :class="cursorClicking ? 'scale-90' : 'scale-100'"
        >
          <path
            d="M4.5 3.2L4.5 19.6L8.9 15.6L12.1 21.8L14.7 20.5L11.5 14.3L17.4 14.3L4.5 3.2Z"
            fill="#111113"
            stroke="#FFFFFF"
            stroke-width="1.6"
            stroke-linejoin="round"
          />
        </svg>
      </div>

      </div>
      </div>
    </div>

    <!-- Centered External Playback & Scene Switcher Pill (Clean Below Hero Stage · 36px Fixed Slot) -->
    <div class="mt-4 h-9 flex items-center justify-center">
      <div
        class="inline-flex items-center gap-1.5 h-[34px] px-2 max-w-full rounded-full bg-bg-subtle border border-line text-[12px] font-medium leading-none"
      >
        <button
          type="button"
          class="inline-flex items-center justify-center w-6 h-6 rounded-full cursor-pointer text-ink-2 hover:text-ink transition-colors shrink-0"
          :aria-label="isPaused ? 'Resume walkthrough' : 'Pause walkthrough'"
          @click="togglePause"
        >
          <Play v-if="isPaused" class="w-3.5 h-3.5 fill-current block" />
          <Pause v-else class="w-3.5 h-3.5 fill-current block" />
        </button>

        <span class="w-px h-3.5 bg-line shrink-0" />

        <div class="inline-flex items-center gap-1 min-w-0">
          <button
            v-for="sc in scenePills"
            :key="sc.id"
            type="button"
            class="h-[24px] px-2 sm:px-2.5 rounded-full inline-flex items-center justify-center gap-1.5 text-[11.5px] leading-none whitespace-nowrap transition-all cursor-pointer shrink-0"
            :class="activeSceneIdx === sc.idx
              ? 'bg-surface dark:bg-[#27272B] text-ink dark:text-white font-semibold shadow-[0_1px_3px_rgba(0,0,0,0.08)] dark:shadow-none'
              : 'text-ink-2 hover:text-ink'"
            @click="jumpToScene(sc.startBeat)"
          >
            <span
              class="w-1.5 h-1.5 rounded-full shrink-0"
              :class="activeSceneIdx === sc.idx ? 'bg-[#7AC060]' : 'bg-current opacity-35'"
            />
            <span class="leading-none sm:hidden">{{ isEnDemo ? sc.shortEn : sc.shortZh }}</span>
            <span class="leading-none hidden sm:inline">{{ isEnDemo ? sc.en : sc.zh }}</span>
          </button>
        </div>

        <span v-if="isPaused" class="text-[11px] text-[#5E9E48] font-semibold leading-none whitespace-nowrap pr-1.5 shrink-0">
          {{ isEnDemo ? 'Paused' : '已暂停' }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowUp,
  BarChart3,
  Bold,
  Calendar,
  Check,
  ChevronDown,
  ChevronsUpDown,
  Clock,
  Code,
  Eye,
  FolderOpen,
  Gauge,
  Image as ImageIcon,
  IndentDecrease,
  IndentIncrease,
  Italic,
  LayoutGrid,
  Link as LinkIcon,
  List,
  ListOrdered,
  Maximize,
  Maximize2,
  MessageCircle,
  MessageSquare,
  PaintBucket,
  Palette,
  Paperclip,
  Pause,
  Pin,
  Play,
  Plus,
  Redo2,
  Save,
  Search,
  Smile,
  Sparkles,
  Table,
  Underline,
  Undo2,
  Video,
  Wifi,
  X,
} from 'lucide-vue-next'

import { isZhLocale } from '~/utils/locales'

const { locale } = useI18n()
const isEnDemo = computed(() => !isZhLocale(locale.value))
const { isDark } = useThemeMode()

const stageOuterRef = ref<HTMLElement | null>(null)
const stageCanvasRef = ref<HTMLElement | null>(null)
const STAGE_BASE_W = 1320
const stageScale = ref(1)
let resizeObserver: ResizeObserver | null = null

function updateStageScale() {
  const el = stageOuterRef.value
  if (!el) return
  const w = el.clientWidth
  if (w > 0) {
    stageScale.value = Math.min(1, w / STAGE_BASE_W)
  }
}
const taskCheckboxRef = ref<HTMLElement | null>(null)
const projectItemRef = ref<HTMLElement | null>(null)
const filesNavRef = ref<HTMLElement | null>(null)
const docTileRef = ref<HTMLElement | null>(null)
const aiFabRef = ref<HTMLElement | null>(null)
const aiSendRef = ref<HTMLElement | null>(null)
const aiApplyDiffRef = ref<HTMLElement | null>(null)
const pptGoldThemeRef = ref<HTMLElement | null>(null)

const isPaused = ref(false)
const activeView = ref<'dashboard' | 'project' | 'files' | 'doc' | 'ppt'>('dashboard')
const aiScene = ref<'kanban' | 'doc' | 'ppt'>('kanban')
const taskDone = ref(false)
const docDiffApplied = ref(false)
const pptTheme = ref<'emerald' | 'obsidian'>('emerald')
const aiPopoverOpen = ref(false)
const aiStage = ref<0 | 1 | 2 | 3>(0)
const cursorPos = ref({ x: 64, y: 42 })
const cursorClicking = ref(false)
const cursorHoverTarget = ref('')
const stepIndex = ref(0)

const showSidebar = computed(() => activeView.value === 'dashboard' || activeView.value === 'project' || activeView.value === 'files')

function isPrimaryActive(key: string) {
  if (activeView.value === 'dashboard') return key === 'dashboard'
  if (activeView.value === 'files') return key === 'files'
  return false
}

const activeSceneIdx = computed(() => {
  if (activeView.value === 'files' || activeView.value === 'doc') return 1
  if (activeView.value === 'ppt') return 2
  return 0
})

const avatarImgMap: Record<string, string> = {
  林: '/avatars/lin.png',
  苏: '/avatars/su.png',
  陈: '/avatars/chen.png',
  周: '/avatars/zhou.png',
  赵: '/avatars/zhao.png',
  吴: '/avatars/wu.png',
}

const kanbanMemberAvatars = [
  '/avatars/lin.png',
  '/avatars/su.png',
  '/avatars/chen.png',
  '/avatars/zhou.png',
  '/avatars/zhao.png',
  '/avatars/wu.png',
]

function avatarImg(txt: string) {
  return avatarImgMap[txt] || '/avatars/lin.png'
}

const scenePills = [
  { id: 'kanban', idx: 0, startBeat: 0, zh: '工作台与看板', shortZh: '工作台', en: 'Board & AI', shortEn: 'Board' },
  { id: 'doc', idx: 1, startBeat: 10, zh: '云盘与 AI 文档', shortZh: 'AI 文档', en: 'Drive & Docs', shortEn: 'Docs' },
  { id: 'ppt', idx: 2, startBeat: 18, zh: '演示文稿 PPT', shortZh: 'PPT', en: 'AI Slides', shortEn: 'Slides' },
]

const fileTiles = [
  { id: 'f1', kind: 'folder', zh: '大客户交付资料', en: 'Client Rollouts', color: '#F7C948', badge: '', shared: true, owner: '林' },
  { id: 'f2', kind: 'folder', zh: '会议纪要归档', en: 'Meeting Notes', color: '#F7C948', badge: '', shared: false, owner: '' },
  { id: 'f3', kind: 'folder', zh: '客户成功方案库', en: 'Customer Hub', color: '#F7C948', badge: '', shared: true, owner: '苏' },
  { id: 'f4', kind: 'folder', zh: '商务合同与审批', en: 'Contracts', color: '#F7C948', badge: '', shared: true, owner: '陈' },
  { id: 'f5', kind: 'file', zh: '跨部门交付流程图.drawio', en: 'Delivery_Flow.drawio', color: '#27272A', badge: '☍', shared: true, owner: '周' },
  { id: 'f6', kind: 'file', zh: 'Q4_重点客户交付与经营汇报.pptx', en: 'Q4_Review.pptx', color: '#EB6A54', badge: 'P', shared: true, owner: '林' },
  { id: 'f7', kind: 'file', zh: 'Q4 项目回款与预算表.xlsx', en: 'Q4_Budget.xlsx', color: '#22A861', badge: 'X', shared: true, owner: '赵' },
  { id: 'plan-doc', kind: 'file', zh: 'Q4_重点客户交付方案与行动清单.text', en: 'Q4_Client_Plan.text', color: '#3B6EF6', badge: '≡', shared: true, owner: '林' },
  { id: 'f9', kind: 'file', zh: '客户培训日程排期.xlsx', en: 'Training.xlsx', color: '#22A861', badge: 'X', shared: false, owner: '' },
  { id: 'f10', kind: 'file', zh: '年度增长策略思维导图.mind', en: 'Growth.mind', color: '#8B5CF6', badge: '❖', shared: true, owner: '苏' },
  { id: 'f11', kind: 'file', zh: '企业安全与合规白皮书.pdf', en: 'Security.pdf', color: '#E11D48', badge: 'PDF', shared: true, owner: '吴' },
  { id: 'f12', kind: 'file', zh: '大客户验收签字确认单.docx', en: 'SignOff.docx', color: '#3B82F6', badge: 'W', shared: true, owner: '陈' },
  { id: 'f13', kind: 'file', zh: '项目上线核对清单.md', en: 'Checklist.md', color: '#4F46E5', badge: 'MD', shared: true, owner: '周' },
  { id: 'f14', kind: 'file', zh: '华东渠道合作架构图.drawio', en: 'Channel.drawio', color: '#27272A', badge: '☍', shared: false, owner: '' },
]

const officeTabs = [
  { zh: '文件', en: 'File' },
  { zh: '主页', en: 'Home' },
  { zh: '插入', en: 'Insert' },
  { zh: '绘制', en: 'Draw' },
  { zh: '布局', en: 'Layout' },
  { zh: '切换', en: 'Transitions' },
  { zh: '动画', en: 'Animation' },
  { zh: '幻灯片放映', en: 'Slide Show' },
  { zh: '协作', en: 'Collaboration' },
  { zh: '插件', en: 'Plugins' },
]

function moveCursorToEl(el: HTMLElement | null, fallback: { x: number; y: number }) {
  const stage = stageCanvasRef.value
  if (!stage || !el) {
    cursorPos.value = fallback
    return
  }
  const s = stage.getBoundingClientRect()
  const r = el.getBoundingClientRect()
  if (s.width <= 0 || s.height <= 0 || r.width <= 0) {
    cursorPos.value = fallback
    return
  }
  cursorPos.value = {
    x: ((r.left + r.width * 0.5 - s.left) / s.width) * 100,
    y: ((r.top + r.height * 0.5 - s.top) / s.height) * 100,
  }
}

const aiCopyMap = {
  kanban: {
    promptZh: '检查本周有延期风险的任务，并帮我催办责任人',
    promptEn: 'Check tasks at risk this week and nudge the owners in chat.',
    thinkingZh: '正在扫描项目看板、卡点子任务与成员进度...',
    thinkingEn: 'Scanning Kanban cards, blockers & owner updates...',
    stepsZh: '已完成 3 个步骤 ›',
    stepsEn: 'Completed 3 steps ›',
    chipEmoji: '🚀',
    chipZh: 'Q4 重点客户交付',
    chipEn: 'Q4 Key Client Delivery',
  },
  doc: {
    promptZh: '润色客户方案结论，并把文档里的行动项自动拆成看板任务',
    promptEn: 'Polish client conclusion & auto-create Kanban tasks from actions.',
    thinkingZh: '正在润色正文并提取行动项与对应负责人...',
    thinkingEn: 'Polishing prose & extracting assigned tasks...',
    stepsZh: '已完成 2 个步骤 ›',
    stepsEn: 'Completed 2 steps ›',
    chipEmoji: '📄',
    chipZh: 'Q4_重点客户交付方案与行动清单.text',
    chipEn: 'Q4_Key_Client_Delivery_Plan.text',
  },
  ppt: {
    promptZh: '汇总本项目真实进度，一键生成 6 页老板季度汇报 PPT',
    promptEn: 'Summarize live project progress into a 6-slide executive PPT.',
    thinkingZh: '正在汇总看板真实进度与季度趋势并排版 PPTX...',
    thinkingEn: 'Aggregating real Kanban KPIs into 6 executive slides...',
    stepsZh: '已完成 3 个步骤 ›',
    stepsEn: 'Completed 3 steps ›',
    chipEmoji: '📊',
    chipZh: 'Q4_重点客户交付与经营汇报.pptx',
    chipEn: 'Q4_Client_Delivery_Review.pptx',
  },
} as const

const currentAiCopy = computed(() => aiCopyMap[aiScene.value])

const quickPrompts = [
  { zh: '排查本周延期风险', en: 'Check weekly risks' },
  { zh: '生成项目阶段周报', en: 'Draft sprint report' },
  { zh: '润色当前规划文档', en: 'Polish active doc' },
  { zh: '一键生成汇报 PPT', en: 'Generate PPT deck' },
]

const primaryNav = [
  { key: 'dashboard', zh: '仪表盘', en: 'Dashboard', icon: Gauge },
  { key: 'calendar', zh: '日历', en: 'Calendar', icon: Calendar },
  { key: 'im', zh: '消息', en: 'Messages', icon: MessageSquare },
  { key: 'files', zh: '文件', en: 'Files', icon: FolderOpen },
  { key: 'apps', zh: '应用', en: 'Apps', icon: LayoutGrid },
]

const projects = [
  { id: 'v2', emoji: '🚀', zh: 'Q4 重点客户交付', en: 'Q4 Client Delivery', pinned: true, count: 3 },
  { id: 'ai', emoji: '✨', zh: '年度新品上市计划', en: 'Annual Launch', pinned: false, count: 1 },
  { id: 'brand', emoji: '🎨', zh: '品牌升级与市场投放', en: 'Brand Campaign', pinned: false, count: 1 },
  { id: 'apps', emoji: '🧩', zh: '华东大区渠道拓展', en: 'Channel Growth', pinned: false, count: 0 },
  { id: 'q4', emoji: '📈', zh: '客户续约与增长复盘', en: 'Renewals & CS', pinned: false, count: 1 },
]

const statCards = computed(() => [
  { key: 'overdue', zh: '已超期', en: 'Overdue', val: 0, subNum: '', subZh: '', subEn: '', lightBg: '#FFA19C', darkBg: '#9A4A45', pulse: false },
  { key: 'today', zh: '今日到期', en: 'Due Today', val: taskDone.value ? 1 : 2, subNum: '', subZh: '', subEn: '', lightBg: '#85ACFF', darkBg: '#3F63AB', pulse: taskDone.value },
  { key: 'todo', zh: '待完成', en: 'To Do', val: taskDone.value ? 2 : 3, subNum: '6', subZh: '待开始', subEn: 'Queued', lightBg: '#8BCF70', darkBg: '#346019', pulse: taskDone.value },
  { key: 'assist', zh: '我协助的', en: 'Assisting', val: 4, subNum: '', subZh: '', subEn: '', lightBg: '#BBC2DB', darkBg: '#474D66', pulse: false },
])

const dueTodayTasks = [
  {
    id: 1,
    zh: '华东大区客户上线方案终审与签字',
    en: 'East China client launch plan sign-off',
    sub: '6/6',
    pct: 100,
    projEmoji: '🚀',
    proj: 'Q4 重点客户...',
    projEn: 'Q4 Client...',
    priColor: '#F59E0B',
    priZh: '重要不紧急',
    priEn: 'High',
    dueZh: '今天 18:00',
    dueEn: 'Today 18:00',
  },
  {
    id: 2,
    zh: 'Q4 核心客户季度复盘与回款数据核对',
    en: 'Q4 key account billing & review audit',
    sub: '10/10',
    pct: 100,
    projEmoji: '🚀',
    proj: 'Q4 重点客户...',
    projEn: 'Q4 Client...',
    priColor: '#F59E0B',
    priZh: '重要不紧急',
    priEn: 'High',
    dueZh: '今天 18:00',
    dueEn: 'Today 18:00',
  },
]

const todoTasks = [
  {
    id: 3,
    badge: '+1',
    zh: '客户现场验收清单确认与回款审批',
    en: 'Client on-site sign-off & billing approval',
    sub: '3/4',
    pct: 75,
    projEmoji: '🚀',
    proj: 'Q4 重点客户...',
    projEn: 'Q4 Client...',
    priColor: '#EF4444',
    priZh: '重要且紧急',
    priEn: 'Urgent',
    dueZh: '明天 18:00',
    dueEn: 'Tmrw 18:00',
  },
  {
    id: 4,
    badge: '',
    zh: '渠道合作伙伴 Q1 联合推广排期确认',
    en: 'Confirm Q1 partner joint launch calendar',
    sub: '2/3',
    pct: 66,
    projEmoji: '✨',
    proj: '年度新品上市...',
    projEn: 'Annual Launch...',
    priColor: '#F59E0B',
    priZh: '重要不紧急',
    priEn: 'High',
    dueZh: '12-06',
    dueEn: '12-06',
  },
]

const kanbanCols = [
  {
    key: 'plan',
    zh: '需求规划',
    en: 'Planning',
    count: 3,
    headerBg: '#64748B',
    cards: [
      {
        id: 'c1',
        zh: '大客户定制交付需求与报价确认',
        en: 'Key account scope & pricing review',
        edgeColor: '#3B82F6',
        tags: [{ zh: '商务方案', en: 'Proposal', bg: '#EC4899' }],
        avatars: [{ txt: '林', bg: '#DBEAFE' }],
        files: 0,
        msgs: 3,
        ratio: '1/6',
        pct: 15,
        due: '5d,07h',
        urgent: false,
      },
      {
        id: 'c2',
        zh: '多部门资源排期与里程碑对齐',
        en: 'Cross-team milestone alignment',
        edgeColor: '#F59E0B',
        tags: [{ zh: '排期协调', en: 'Schedule', bg: '#3B82F6' }],
        avatars: [{ txt: '陈', bg: '#FEF3C7' }],
        files: 1,
        msgs: 0,
        ratio: '0/4',
        pct: 0,
        due: '12-10',
        urgent: false,
      },
      {
        id: 'c2b',
        zh: '客户方 120 人上线培训手册定稿',
        en: 'Client onboarding handbook sign-off',
        edgeColor: '#10B981',
        tags: [
          { zh: '客户培训', en: 'Training', bg: '#10B981' },
          { zh: '交付资产', en: 'Assets', bg: '#F59E0B' },
        ],
        avatars: [{ txt: '周', bg: '#DCFCE7' }],
        files: 0,
        msgs: 2,
        ratio: '0/3',
        pct: 0,
        due: '12-11',
        urgent: false,
      },
    ],
  },
  {
    key: 'design',
    zh: '方案评审',
    en: 'Review',
    count: 3,
    headerBg: '#8B5CF6',
    cards: [
      {
        id: 'c3',
        zh: '商务补充协议审批与电子盖章归档',
        en: 'Contract addendum approval & seal',
        edgeColor: '#F59E0B',
        tags: [{ zh: '合同审批', en: 'Approval', bg: '#EC4899' }],
        avatars: [{ txt: '苏', bg: '#FCE7F3' }],
        files: 3,
        msgs: 8,
        ratio: '3/4',
        pct: 75,
        due: '1d,07h',
        urgent: true,
      },
      {
        id: 'c4',
        zh: '华东大区上线应急预案与值班排表',
        en: 'Go-live contingency & on-call roster',
        edgeColor: '#F59E0B',
        tags: [
          { zh: '风险管控', en: 'Risk', bg: '#EC4899' },
          { zh: '区域交付', en: 'Region', bg: '#F59E0B' },
        ],
        avatars: [{ txt: '苏', bg: '#FCE7F3' }, { txt: '周', bg: '#DCFCE7' }],
        files: 2,
        msgs: 5,
        ratio: '2/3',
        pct: 65,
        due: '2d,07h',
        urgent: false,
      },
      {
        id: 'c4b',
        zh: 'Q4 关键交付节点甘特图复核',
        en: 'Q4 critical milestone Gantt review',
        edgeColor: '#3B82F6',
        tags: [
          { zh: '进度对齐', en: 'Sync', bg: '#EC4899' },
          { zh: '里程碑', en: 'Milestone', bg: '#10B981' },
        ],
        avatars: [{ txt: '苏', bg: '#FCE7F3' }],
        files: 1,
        msgs: 2,
        ratio: '1/3',
        pct: 40,
        due: '4d,07h',
        urgent: false,
      },
    ],
  },
  {
    key: 'dev',
    zh: '交付执行中',
    en: 'In Execution',
    count: 3,
    headerBg: '#3B82F6',
    cards: [
      {
        id: 'c5',
        zh: '客户现场验收清单确认与回款审批',
        en: 'Client on-site sign-off & billing',
        edgeColor: '#EF4444',
        tags: [
          { zh: '高优卡点', en: 'At Risk', bg: '#EF4444' },
          { zh: '回款节点', en: 'Billing', bg: '#06B6D4' },
        ],
        avatars: [{ txt: '林', bg: '#DBEAFE' }, { txt: '陈', bg: '#FEF3C7' }],
        files: 2,
        msgs: 12,
        ratio: '3/4',
        pct: 80,
        due: '剩 4h',
        urgent: true,
      },
      {
        id: 'c6',
        zh: '客户私有服务器部署与组织架构同步',
        en: 'Private server rollout & directory sync',
        edgeColor: '#EF4444',
        tags: [
          { zh: '现场实施', en: 'On-Site', bg: '#3B82F6' },
          { zh: '私有化', en: 'On-Prem', bg: '#10B981' },
        ],
        avatars: [{ txt: '陈', bg: '#FEF3C7' }, { txt: '赵', bg: '#CCFBF1' }],
        files: 2,
        msgs: 9,
        ratio: '4/5',
        pct: 85,
        due: '2d,07h',
        urgent: true,
      },
      {
        id: 'c6b',
        zh: '管理层看板数据大屏与周报模板配置',
        en: 'Executive dashboard & weekly digest setup',
        edgeColor: '#F59E0B',
        tags: [{ zh: '客户成功', en: 'CS', bg: '#10B981' }],
        avatars: [{ txt: '周', bg: '#DCFCE7' }],
        files: 0,
        msgs: 6,
        ratio: '2/3',
        pct: 70,
        due: '3d,07h',
        urgent: true,
      },
    ],
  },
  {
    key: 'done',
    zh: '验收回款',
    en: 'Sign-off',
    count: 3,
    headerBg: '#10B981',
    cards: [
      {
        id: 'c7',
        zh: '华东大区客户上线方案终审与签字',
        en: 'East China client launch sign-off',
        edgeColor: '#F59E0B',
        tags: [
          { zh: '已签字', en: 'Signed', bg: '#10B981' },
          { zh: '里程碑', en: 'Milestone', bg: '#06B6D4' },
        ],
        avatars: [{ txt: '林', bg: '#DBEAFE' }, { txt: '周', bg: '#DCFCE7' }],
        files: 2,
        msgs: 14,
        ratio: '6/6',
        pct: 100,
        due: '今日 18:00',
        urgent: true,
      },
      {
        id: 'c8',
        zh: '阶段交付文档归档与权限移交',
        en: 'Delivery archive & permission handover',
        edgeColor: '#3B82F6',
        tags: [{ zh: '已归档', en: 'Archived', bg: '#3B82F6' }],
        avatars: [{ txt: '陈', bg: '#FEF3C7' }],
        files: 1,
        msgs: 3,
        ratio: '3/3',
        pct: 95,
        due: '已完成',
        urgent: false,
      },
      {
        id: 'c8b',
        zh: 'Q4 核心客户季度复盘数据核对',
        en: 'Q4 key account metrics audit',
        edgeColor: '#F59E0B',
        tags: [{ zh: '财务核验', en: 'Verified', bg: '#06B6D4' }],
        avatars: [{ txt: '林', bg: '#DBEAFE' }, { txt: '陈', bg: '#FEF3C7' }],
        files: 1,
        msgs: 7,
        ratio: '10/10',
        pct: 100,
        due: '已完成',
        urgent: false,
      },
    ],
  },
]

const pptThemes = [
  { key: 'emerald' as const, zh: '深翠', en: 'Emerald', swatch: '#34D399' },
  { key: 'obsidian' as const, zh: '黑金', en: 'Obsidian', swatch: '#FBBF24' },
]

const pptStyles = {
  emerald: {
    canvas: 'linear-gradient(135deg, #072820 0%, #0D3E31 60%, #114A3B 100%)',
    ink: '#F8FAFC',
    accent: '#6EE7B7',
    cardBg: 'rgba(255, 255, 255, 0.06)',
    barMuted: 'rgba(255, 255, 255, 0.22)',
    border: 'rgba(255, 255, 255, 0.12)',
  },
  obsidian: {
    canvas: 'linear-gradient(135deg, #090A0D 0%, #181B24 100%)',
    ink: '#FAFAFA',
    accent: '#FBBF24',
    cardBg: 'rgba(255, 255, 255, 0.05)',
    barMuted: 'rgba(255, 255, 255, 0.2)',
    border: 'rgba(255, 255, 255, 0.12)',
  },
}

const currentPptStyle = computed(() => pptStyles[pptTheme.value])

const pptSlides = [
  { num: '01', zh: '封面 · Q4 交付复盘', en: 'Cover · Q4 Review' },
  { num: '02', zh: '核心交付与效能指标', en: 'Delivery KPIs' },
  { num: '03', zh: '下季度 AI 落地路线', en: 'AI Rollout Plan' },
  { num: '04', zh: '私有化安全与买断方案', en: 'Security & Licensing' },
]

const pptKpis = [
  { val: '96.4%', zh: '按时交付率', en: 'On-Time' },
  { val: '+42%', zh: '流转提速', en: 'Faster' },
  { val: '100%', zh: '数据内网留存', en: 'On-Prem' },
]

interface Beat {
  ms: number
  run: () => void
}

const beats: Beat[] = [
  // ============ SCENE 1: Dashboard -> Project Kanban -> AI Risk Follow-up (~14.8s) ============
  {
    ms: 1500,
    run: () => {
      activeView.value = 'dashboard'
      aiScene.value = 'kanban'
      taskDone.value = false
      docDiffApplied.value = false
      pptTheme.value = 'emerald'
      aiPopoverOpen.value = false
      aiStage.value = 0
      cursorHoverTarget.value = ''
      cursorPos.value = { x: 64, y: 42 }
    },
  },
  {
    ms: 850,
    run: () => {
      cursorHoverTarget.value = 'task-0'
      nextTick(() => moveCursorToEl(taskCheckboxRef.value, { x: 24, y: 58 }))
    },
  },
  {
    ms: 1500,
    run: () => {
      triggerClick()
      taskDone.value = true
    },
  },
  {
    ms: 850,
    run: () => {
      cursorHoverTarget.value = 'proj-v2'
      nextTick(() => moveCursorToEl(projectItemRef.value, { x: 11, y: 46 }))
    },
  },
  {
    ms: 1600,
    run: () => {
      triggerClick()
      activeView.value = 'project'
      cursorHoverTarget.value = ''
    },
  },
  {
    ms: 850,
    run: () => {
      cursorHoverTarget.value = 'ai-fab'
      nextTick(() => moveCursorToEl(aiFabRef.value, { x: 93, y: 89 }))
    },
  },
  {
    ms: 1500,
    run: () => {
      triggerClick()
      aiPopoverOpen.value = true
      aiStage.value = 1
      cursorHoverTarget.value = ''
    },
  },
  {
    ms: 850,
    run: () => {
      nextTick(() => moveCursorToEl(aiSendRef.value, { x: 92, y: 89 }))
    },
  },
  {
    ms: 1450,
    run: () => {
      triggerClick()
      aiStage.value = 2
    },
  },
  {
    ms: 3800,
    run: () => {
      aiStage.value = 3
      cursorPos.value = { x: 82, y: 72 }
    },
  },

  // ============ SCENE 2: Cloud Drive -> Online Doc AI Diff + Auto Tasks (~12.4s) ============
  {
    ms: 850,
    run: () => {
      aiPopoverOpen.value = false
      activeView.value = 'project'
      cursorHoverTarget.value = 'nav-files'
      nextTick(() => moveCursorToEl(filesNavRef.value, { x: 11, y: 31 }))
    },
  },
  {
    ms: 1200,
    run: () => {
      triggerClick()
      activeView.value = 'files'
      cursorHoverTarget.value = ''
    },
  },
  {
    ms: 900,
    run: () => {
      cursorHoverTarget.value = 'file-plan-doc'
      nextTick(() => moveCursorToEl(docTileRef.value, { x: 86, y: 28 }))
    },
  },
  {
    ms: 1400,
    run: () => {
      triggerClick()
      activeView.value = 'doc'
      aiScene.value = 'doc'
      docDiffApplied.value = false
      cursorHoverTarget.value = ''
    },
  },
  {
    ms: 1500,
    run: () => {
      aiPopoverOpen.value = true
      aiStage.value = 1
      nextTick(() => moveCursorToEl(aiSendRef.value, { x: 92, y: 89 }))
    },
  },
  {
    ms: 1350,
    run: () => {
      triggerClick()
      aiStage.value = 2
    },
  },
  {
    ms: 1500,
    run: () => {
      aiStage.value = 3
      nextTick(() => moveCursorToEl(aiApplyDiffRef.value, { x: 89, y: 58 }))
    },
  },
  {
    ms: 3800,
    run: () => {
      triggerClick()
      docDiffApplied.value = true
    },
  },

  // ============ SCENE 3: Live-Data Executive PPT Generation + Theme Switch (~8.7s) ============
  {
    ms: 1450,
    run: () => {
      activeView.value = 'doc'
      docDiffApplied.value = true
      aiScene.value = 'ppt'
      aiPopoverOpen.value = true
      aiStage.value = 1
      pptTheme.value = 'emerald'
      nextTick(() => moveCursorToEl(aiSendRef.value, { x: 92, y: 89 }))
    },
  },
  {
    ms: 1450,
    run: () => {
      triggerClick()
      aiStage.value = 2
    },
  },
  {
    ms: 1800,
    run: () => {
      activeView.value = 'ppt'
      aiStage.value = 3
      nextTick(() => moveCursorToEl(pptGoldThemeRef.value, { x: 92, y: 14 }))
    },
  },
  {
    ms: 4000,
    run: () => {
      triggerClick()
      pptTheme.value = 'obsidian'
    },
  },
]

let beatTimer: ReturnType<typeof setTimeout> | null = null
let clickTimer: ReturnType<typeof setTimeout> | null = null
let intersectionObserver: IntersectionObserver | null = null

const isInViewport = ref(false)
const isTabVisible = ref(true)
const hasStartedPlayback = ref(false)

function canAutoPlay() {
  return !isPaused.value && isInViewport.value && isTabVisible.value
}

function stopBeatTimer() {
  if (beatTimer) {
    clearTimeout(beatTimer)
    beatTimer = null
  }
}

function triggerClick() {
  cursorClicking.value = true
  if (clickTimer) clearTimeout(clickTimer)
  clickTimer = setTimeout(() => {
    cursorClicking.value = false
  }, 240)
}

function waitAndAdvance(delayMs: number) {
  stopBeatTimer()
  if (!canAutoPlay()) return
  beatTimer = setTimeout(() => {
    beatTimer = null
    if (!canAutoPlay()) return
    stepIndex.value = (stepIndex.value + 1) % beats.length
    scheduleNextBeat()
  }, delayMs)
}

function scheduleNextBeat() {
  const current = beats[stepIndex.value]
  current.run()
  waitAndAdvance(current.ms)
}

function syncPlayback(resumeDelayMs = 500) {
  if (!canAutoPlay()) {
    stopBeatTimer()
    return
  }
  if (beatTimer) return
  if (!hasStartedPlayback.value) {
    hasStartedPlayback.value = true
    waitAndAdvance(900)
    return
  }
  waitAndAdvance(resumeDelayMs)
}

function handleVisibilityChange() {
  isTabVisible.value = !document.hidden
  syncPlayback(500)
}

function togglePause() {
  isPaused.value = !isPaused.value
  if (isPaused.value) {
    stopBeatTimer()
  } else {
    syncPlayback(500)
  }
}

function jumpToScene(startBeat: number) {
  isPaused.value = false
  stopBeatTimer()
  stepIndex.value = startBeat
  hasStartedPlayback.value = true
  scheduleNextBeat()
}

onMounted(() => {
  updateStageScale()
  if (typeof ResizeObserver !== 'undefined' && stageOuterRef.value) {
    resizeObserver = new ResizeObserver(updateStageScale)
    resizeObserver.observe(stageOuterRef.value)
  }
  window.addEventListener('resize', updateStageScale, { passive: true })

  // Render initial frame statically; only begin auto-advancing once >= 20% visible in viewport
  beats[stepIndex.value].run()
  isTabVisible.value = !document.hidden
  document.addEventListener('visibilitychange', handleVisibilityChange)

  if (typeof IntersectionObserver !== 'undefined' && stageOuterRef.value) {
    intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1]
        if (!entry) return
        if (entry.isIntersecting && entry.intersectionRatio >= 0.2) {
          if (!isInViewport.value) {
            isInViewport.value = true
            syncPlayback(500)
          }
        } else if (!entry.isIntersecting || entry.intersectionRatio < 0.1) {
          if (isInViewport.value) {
            isInViewport.value = false
            stopBeatTimer()
          }
        }
      },
      { threshold: [0, 0.1, 0.2] },
    )
    intersectionObserver.observe(stageOuterRef.value)
  } else {
    isInViewport.value = true
    syncPlayback(900)
  }
})

onUnmounted(() => {
  if (resizeObserver) resizeObserver.disconnect()
  if (intersectionObserver) intersectionObserver.disconnect()
  window.removeEventListener('resize', updateStageScale)
  document.removeEventListener('visibilitychange', handleVisibilityChange)
  stopBeatTimer()
  if (clickTimer) clearTimeout(clickTimer)
})
</script>
