<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="isOpen"
        class="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-5 bg-black/55 backdrop-blur-md"
        @click.self="closeConsult"
      >
        <div
          role="dialog"
          aria-modal="true"
          :aria-label="modalTitle"
          class="w-full max-w-[440px] rounded-3xl bg-surface ring-1 ring-ink/10 p-6 sm:p-7 dt-window-shadow relative max-h-[92vh] overflow-y-auto"
        >
          <button
            type="button"
            class="absolute top-5 right-5 w-8 h-8 rounded-full flex items-center justify-center text-ink-3 hover:text-ink hover:bg-bg-subtle transition-colors cursor-pointer"
            :aria-label="$t('consult.close')"
            @click="closeConsult"
          >
            <X class="w-4 h-4" />
          </button>

          <div class="text-center pr-6 pl-6 sm:px-4 mb-5">
            <h3 class="text-[19px] sm:text-[20px] font-bold tracking-tight text-ink mb-1.5">
              {{ modalTitle }}
            </h3>
            <p class="text-[13.5px] text-ink-2 leading-relaxed">
              {{ activeTab === 'form' ? $t('consult.formDesc') : $t('consult.desc') }}
            </p>
          </div>

          <!-- Clean Single-Border Segmented Dual Tabs (QR / Online Message) -->
          <div class="grid grid-cols-2 gap-1 p-1 rounded-xl bg-bg-subtle border border-line mb-5">
            <button
              type="button"
              class="h-9 rounded-lg inline-flex items-center justify-center gap-1.5 text-[13px] font-medium transition-all cursor-pointer"
              :class="activeTab === 'qr'
                ? 'bg-surface dark:bg-[#27272B] text-ink dark:text-white shadow-[0_1px_3px_rgba(0,0,0,0.08)] dark:shadow-none'
                : 'text-ink-2 hover:text-ink'"
              @click="activeTab = 'qr'"
            >
              <QrCode class="w-3.5 h-3.5 shrink-0" :stroke-width="1.8" />
              <span>{{ $t('consult.tabQr') }}</span>
            </button>
            <button
              type="button"
              class="h-9 rounded-lg inline-flex items-center justify-center gap-1.5 text-[13px] font-medium transition-all cursor-pointer"
              :class="activeTab === 'form'
                ? 'bg-surface dark:bg-[#27272B] text-ink dark:text-white shadow-[0_1px_3px_rgba(0,0,0,0.08)] dark:shadow-none'
                : 'text-ink-2 hover:text-ink'"
              @click="activeTab = 'form'"
            >
              <MessageSquareText class="w-3.5 h-3.5 shrink-0" :stroke-width="1.8" />
              <span>{{ $t('consult.tabForm') }}</span>
            </button>
          </div>

          <!-- TAB 1: WeChat QR & Direct Channels -->
          <div v-if="activeTab === 'qr'" class="text-center">
            <div class="rounded-2xl bg-bg-subtle border border-line p-5 mb-5">
              <img
                src="/brand/wechat-qr.png"
                :alt="$t('consult.wechatLabel')"
                class="w-44 h-44 mx-auto rounded-xl object-contain bg-white p-2 mb-3.5"
              >
              <p class="text-[13.5px] font-semibold text-ink mb-2">
                {{ $t('consult.wechatLabel') }}
              </p>
              <div class="text-[12.5px] text-ink-2 space-y-1">
                <p>{{ $t('consult.emailLabel') }}</p>
                <p v-if="isZhLocale(locale)">
                  {{ $t('consult.qqLabel') }}
                </p>
              </div>
            </div>

            <button
              type="button"
              class="dt-btn-primary w-full h-11 text-[14px] font-medium cursor-pointer"
              @click="closeConsult"
            >
              {{ $t('consult.close') }}
            </button>
          </div>

          <!-- TAB 2: Online Message Form -->
          <div v-else>
            <!-- Success State -->
            <div
              v-if="submitted"
              class="rounded-2xl bg-brand/8 border border-brand/25 px-5 py-8 text-center"
            >
              <div class="w-11 h-11 rounded-full bg-brand text-white mx-auto mb-3.5 flex items-center justify-center shadow-[0_6px_18px_rgba(82,173,54,0.32)]">
                <Check class="w-5 h-5" :stroke-width="2.5" />
              </div>
              <h4 class="text-[16px] font-semibold text-ink mb-1.5">
                {{ $t('consult.successTitle') }}
              </h4>
              <p class="text-[13px] text-ink-2 leading-relaxed mb-5">
                {{ $t('consult.successDesc') }}
              </p>
              <div class="flex items-center justify-center gap-2.5">
                <button
                  type="button"
                  class="px-4 h-10 rounded-xl bg-bg-subtle hover:bg-bg-card border border-line text-[13px] font-medium text-ink transition-colors cursor-pointer"
                  @click="resetForm"
                >
                  {{ $t('consult.sendAnother') }}
                </button>
                <button
                  type="button"
                  class="dt-btn-primary px-6 h-10 text-[13.5px] font-medium cursor-pointer"
                  @click="closeConsult"
                >
                  {{ $t('consult.close') }}
                </button>
              </div>
            </div>

            <!-- Editable Form -->
            <form v-else class="space-y-3.5" @submit.prevent="submitForm">
              <!-- Hidden honeypot field -->
              <input
                v-model="form.website"
                type="text"
                tabindex="-1"
                autocomplete="off"
                class="sr-only"
                aria-hidden="true"
              >

              <div>
                <label class="block text-[12.5px] font-medium text-ink-2 mb-1.5">
                  {{ $t('consult.fieldName') }}
                </label>
                <input
                  v-model="form.name"
                  type="text"
                  maxlength="60"
                  :placeholder="$t('consult.fieldNamePlaceholder')"
                  class="w-full h-10 px-3.5 rounded-xl bg-bg-subtle dark:bg-[#222227] border border-line focus:border-line-strong text-[16px] sm:text-[13.5px] text-ink placeholder:text-ink-3 outline-none transition-colors"
                >
              </div>

              <div>
                <label class="block text-[12.5px] font-medium text-ink-2 mb-1.5">
                  {{ $t('consult.fieldContact') }}
                  <span class="text-red-500 ml-0.5">*</span>
                </label>
                <input
                  v-model="form.contact"
                  type="text"
                  maxlength="120"
                  required
                  :placeholder="$t('consult.fieldContactPlaceholder')"
                  class="w-full h-10 px-3.5 rounded-xl bg-bg-subtle dark:bg-[#222227] border border-line focus:border-line-strong text-[16px] sm:text-[13.5px] text-ink placeholder:text-ink-3 outline-none transition-colors"
                >
              </div>

              <div>
                <div class="flex items-center justify-between mb-1.5">
                  <label class="text-[12.5px] font-medium text-ink-2">
                    {{ $t('consult.fieldMessage') }}
                    <span class="text-red-500 ml-0.5">*</span>
                  </label>
                  <span class="text-[11px] text-ink-3 dt-tabular">
                    {{ form.message.length }}/800
                  </span>
                </div>
                <textarea
                  v-model="form.message"
                  rows="4"
                  maxlength="800"
                  required
                  :placeholder="$t('consult.fieldMessagePlaceholder')"
                  class="w-full px-3.5 py-2.5 rounded-xl bg-bg-subtle dark:bg-[#222227] border border-line focus:border-line-strong text-[16px] sm:text-[13.5px] text-ink placeholder:text-ink-3 outline-none resize-none leading-relaxed transition-colors"
                />
              </div>

              <p
                v-if="errorMsg"
                class="text-[12.5px] text-red-500 leading-snug"
              >
                {{ errorMsg }}
              </p>

              <button
                type="submit"
                :disabled="isSubmitting"
                class="dt-btn-primary w-full h-11 text-[14px] font-medium inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed"
              >
                <Loader2 v-if="isSubmitting" class="w-4 h-4 animate-spin" />
                <span>{{ isSubmitting ? $t('consult.submitting') : $t('consult.submitBtn') }}</span>
              </button>

              <p class="text-[11.5px] text-ink-3 text-center leading-relaxed">
                {{ $t('consult.formPrivacyHint') }}
              </p>
            </form>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { Check, Loader2, MessageSquareText, QrCode, X } from 'lucide-vue-next'
import type { ConsultTab } from '~/composables/useConsultModal'
import { isZhLocale } from '~/utils/locales'

const route = useRoute()
const { t, locale } = useI18n()
const { isOpen, reason, requestedTab, prefill, closeConsult } = useConsultModal()
const { markSessionLeadSubmitted } = useAiAssistant()

const activeTab = ref<ConsultTab>('qr')
const isSubmitting = ref(false)
const submitted = ref(false)
const errorMsg = ref('')

const form = reactive({
  name: '',
  contact: '',
  message: '',
  website: '',
  source: 'modal' as 'modal' | 'ai',
})

const modalTitle = computed(() => {
  if (reason.value === 'buy') return t('consult.titleBuy')
  if (reason.value === 'custom') return t('consult.titleCustom')
  if (reason.value === 'welfare') return t('consult.titleWelfare')
  return t('consult.titleContact')
})

function resetForm() {
  submitted.value = false
  errorMsg.value = ''
  form.message = ''
  form.website = ''
}

watch(isOpen, (open) => {
  if (!open) return
  submitted.value = false
  errorMsg.value = ''
  activeTab.value = requestedTab.value ?? (isZhLocale(locale.value) ? 'qr' : 'form')
  if (prefill.value) {
    form.name = prefill.value.name || ''
    form.contact = prefill.value.contact || ''
    form.message = prefill.value.message || ''
    form.source = prefill.value.source || 'modal'
  }
  else {
    form.source = 'modal'
  }
})

async function submitForm() {
  errorMsg.value = ''
  if (form.contact.trim().length < 3) {
    errorMsg.value = t('consult.errorContact')
    return
  }
  if (form.message.trim().length < 2) {
    errorMsg.value = t('consult.errorMessage')
    return
  }

  isSubmitting.value = true
  try {
    await $fetch('/api/lead', {
      method: 'POST',
      body: {
        name: form.name.trim(),
        contact: form.contact.trim(),
        message: form.message.trim(),
        reason: reason.value,
        source: form.source,
        locale: locale.value,
        routePath: route.path,
        website: form.website,
      },
    })
    submitted.value = true
    if (form.source === 'ai') {
      markSessionLeadSubmitted()
    }
    form.message = ''
  }
  catch (err) {
    const fetchErr = err as { statusCode?: number, data?: { statusMessage?: string, message?: string } }
    if (fetchErr?.statusCode === 429) {
      errorMsg.value = t('consult.errorRateLimit')
    }
    else {
      errorMsg.value = fetchErr?.data?.statusMessage || fetchErr?.data?.message || t('consult.errorFailed')
    }
  }
  finally {
    isSubmitting.value = false
  }
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && isOpen.value) {
    e.preventDefault()
    e.stopImmediatePropagation()
    closeConsult()
  }
}

onMounted(() => window.addEventListener('keydown', onKeydown, true))
onUnmounted(() => window.removeEventListener('keydown', onKeydown, true))
</script>
