<template>
  <div class="min-h-screen flex flex-col bg-[#0D0D0D] text-ink">
    <div class="dt-page-curtain flex-1 flex flex-col">
      <SiteHeader />
      <main class="flex-1">
        <slot />
      </main>
    </div>
    <SiteFooter />
    <ConsultModal />
    <CookieBanner />
    <SiteAiAssistant />
  </div>
</template>
