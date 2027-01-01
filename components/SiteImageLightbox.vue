<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition-opacity duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="isOpen"
        class="fixed inset-0 z-[75] flex flex-col select-none"
        role="dialog"
        aria-modal="true"
        :aria-label="state.alt || (isZh ? '图片放大预览' : 'Image preview')"
        @click="onBackdropClick"
      >
        <!-- Dynamic Fading Backdrop -->
        <div
          class="pointer-events-none absolute inset-0 bg-black/92 backdrop-blur-md"
          :class="isInteracting ? '' : 'transition-opacity duration-200 ease-out'"
          :style="{ opacity: backdropOpacity }"
        />

        <!-- Top Frosted Controls Bar -->
        <div
          class="relative z-20 flex shrink-0 items-center justify-between gap-2 px-3 pt-[max(12px,env(safe-area-inset-top))] pb-2"
          :class="isInteracting ? '' : 'transition-opacity duration-200 ease-out'"
          :style="{ opacity: controlsOpacity }"
          @click.stop
        >
          <div class="inline-flex items-center gap-1 rounded-full bg-white/10 p-1 backdrop-blur-md border border-white/12">
            <button
              type="button"
              class="flex h-8 w-8 items-center justify-center rounded-full text-white/90 hover:bg-white/15 active:bg-white/20 disabled:opacity-35 transition-colors cursor-pointer"
              :disabled="scale <= 1"
              :aria-label="isZh ? '缩小' : 'Zoom out'"
              @click="stepZoom(-0.6)"
            >
              <ZoomOut class="w-4 h-4" />
            </button>
            <button
              type="button"
              class="min-w-[46px] h-8 px-1.5 rounded-full text-[12px] font-medium tabular-nums text-white/90 hover:bg-white/15 transition-colors cursor-pointer"
              :aria-label="isZh ? '重置缩放' : 'Reset zoom'"
              @click="resetTransform"
            >
              {{ Math.round(scale * 100) }}%
            </button>
            <button
              type="button"
              class="flex h-8 w-8 items-center justify-center rounded-full text-white/90 hover:bg-white/15 active:bg-white/20 disabled:opacity-35 transition-colors cursor-pointer"
              :disabled="scale >= MAX_SCALE"
              :aria-label="isZh ? '放大' : 'Zoom in'"
              @click="stepZoom(0.6)"
            >
              <ZoomIn class="w-4 h-4" />
            </button>
            <span class="mx-0.5 h-4 w-px bg-white/18" />
            <button
              type="button"
              class="flex h-8 w-8 items-center justify-center rounded-full text-white/90 hover:bg-white/15 active:bg-white/20 transition-colors cursor-pointer"
              :class="rotated ? 'bg-white/20 text-white' : ''"
              :aria-label="isZh ? '旋转 90 度横屏查看' : 'Rotate 90 degrees'"
              @click="toggleRotate"
            >
              <RotateCw class="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            class="flex h-10 w-10 items-center justify-center rounded-full bg-white/12 hover:bg-white/22 active:bg-white/28 border border-white/12 text-white transition-colors cursor-pointer"
            :aria-label="isZh ? '关闭预览' : 'Close preview'"
            @click="closeLightbox"
          >
            <X class="w-5 h-5" />
          </button>
        </div>

        <!-- Zoomable / Pannable / Pull-Down-to-Dismiss Image Stage -->
        <div
          class="relative z-10 flex-1 min-h-0 flex items-center justify-center overflow-hidden px-3 touch-none"
          @touchstart="onTouchStart"
          @touchmove="onTouchMove"
          @touchend="onTouchEnd"
          @touchcancel="onTouchCancel"
          @wheel.prevent="onWheel"
        >
          <img
            :src="state.src"
            :alt="state.alt"
            draggable="false"
            class="rounded-lg shadow-2xl border border-white/12 object-contain will-change-transform"
            :class="[
              rotated ? 'max-w-[76dvh] max-h-[92vw]' : 'max-w-[94vw] max-h-[76dvh]',
              isInteracting ? '' : 'transition-[transform,opacity] duration-200 ease-out',
              scale > 1 ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in',
            ]"
            :style="{
              transform: `translate3d(${tx + pullX}px, ${ty + pullY}px, 0) scale(${effectiveScale}) rotate(${rotated ? 90 : 0}deg)`,
              opacity: dismissing ? 0 : 1,
            }"
            @click.stop="onImageClick"
            @dblclick.stop="toggleDoubleZoom"
          >
        </div>

        <!-- Bottom Caption & Gesture Hint -->
        <div
          class="relative z-20 shrink-0 px-4 pt-2 pb-[max(14px,env(safe-area-inset-bottom))] text-center"
          :class="isInteracting ? '' : 'transition-opacity duration-200 ease-out'"
          :style="{ opacity: controlsOpacity }"
          @click.stop
        >
          <p v-if="state.alt" class="text-[13px] leading-snug text-white/88 line-clamp-2 max-w-xl mx-auto">
            {{ state.alt }}
          </p>
          <p class="mt-1 text-[11px] text-white/50">
            {{ isZh ? '下拉关闭 · 双指缩放 · 双击放大 · 左上角可横屏' : 'Swipe down to close · Pinch or double-tap to zoom' }}
          </p>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { RotateCw, X, ZoomIn, ZoomOut } from 'lucide-vue-next'
import { isZhLocale } from '~/utils/locales'

const MIN_SCALE = 1
const MAX_SCALE = 3.5
const DISMISS_DISTANCE = 110
const DISMISS_VELOCITY = 0.55

const { locale } = useI18n()
const { state, isOpen, closeLightbox } = useImageLightbox()
const isZh = computed(() => isZhLocale(locale.value))

const scale = ref(1)
const tx = ref(0)
const ty = ref(0)
const pullX = ref(0)
const pullY = ref(0)
const dismissing = ref(false)
const rotated = ref(false)
const isInteracting = ref(false)

let prevOverflow = ''
let pinchStartDist = 0
let pinchStartScale = 1
let dragStartX = 0
let dragStartY = 0
let dragStartTime = 0
let dragOriginX = 0
let dragOriginY = 0
let pullCandidate = false
let pullActive = false
let movedDuringTouch = false
let lastTapTime = 0
let dismissTimer: ReturnType<typeof setTimeout> | null = null

const effectiveScale = computed(() => {
  if (pullY.value <= 0) return scale.value
  const shrink = Math.max(0.74, 1 - pullY.value / 720)
  return Number((scale.value * shrink).toFixed(3))
})

const backdropOpacity = computed(() => {
  if (dismissing.value) return 0
  if (pullY.value <= 0) return 1
  return Math.max(0.12, Number((1 - pullY.value / 340).toFixed(3)))
})

const controlsOpacity = computed(() => {
  if (dismissing.value) return 0
  if (pullY.value <= 0) return 1
  return Math.max(0, Number((1 - pullY.value / 110).toFixed(3)))
})

function clamp(val: number, min: number, max: number) {
  return Math.min(max, Math.max(min, val))
}

function clampPan(nextX: number, nextY: number, currentScale = scale.value) {
  if (!import.meta.client || currentScale <= 1) return { x: 0, y: 0 }
  const maxX = (window.innerWidth * (currentScale - 1)) * 0.65
  const maxY = (window.innerHeight * (currentScale - 1)) * 0.65
  return {
    x: clamp(nextX, -maxX, maxX),
    y: clamp(nextY, -maxY, maxY),
  }
}

function resetPull() {
  pullX.value = 0
  pullY.value = 0
  pullCandidate = false
  pullActive = false
}

function resetTransform() {
  scale.value = 1
  tx.value = 0
  ty.value = 0
  dismissing.value = false
  resetPull()
}

function stepZoom(delta: number) {
  const next = clamp(Number((scale.value + delta).toFixed(2)), MIN_SCALE, MAX_SCALE)
  scale.value = next
  const clamped = clampPan(tx.value, ty.value, next)
  tx.value = clamped.x
  ty.value = clamped.y
}

function toggleDoubleZoom() {
  if (scale.value > 1.15) {
    resetTransform()
  }
  else {
    scale.value = 2.2
  }
}

function toggleRotate() {
  rotated.value = !rotated.value
  resetTransform()
}

function onImageClick() {
  if (movedDuringTouch || dismissing.value) return
  const now = Date.now()
  if (now - lastTapTime < 300) {
    lastTapTime = 0
    toggleDoubleZoom()
  }
  else {
    lastTapTime = now
  }
}

function onBackdropClick() {
  if (movedDuringTouch || dismissing.value) return
  closeLightbox()
}

function touchDistance(touches: TouchList) {
  const dx = touches[0].clientX - touches[1].clientX
  const dy = touches[0].clientY - touches[1].clientY
  return Math.hypot(dx, dy)
}

function onTouchStart(e: TouchEvent) {
  if (dismissing.value) return
  movedDuringTouch = false
  if (e.touches.length === 2) {
    resetPull()
    isInteracting.value = true
    pinchStartDist = touchDistance(e.touches)
    pinchStartScale = scale.value
  }
  else if (e.touches.length === 1) {
    dragStartX = e.touches[0].clientX
    dragStartY = e.touches[0].clientY
    dragStartTime = Date.now()
    if (scale.value > 1) {
      isInteracting.value = true
      dragOriginX = tx.value
      dragOriginY = ty.value
    }
    else {
      pullCandidate = true
      pullActive = false
    }
  }
}

function onTouchMove(e: TouchEvent) {
  if (dismissing.value) return
  if (e.touches.length === 2 && pinchStartDist > 0) {
    e.preventDefault()
    movedDuringTouch = true
    const dist = touchDistance(e.touches)
    const next = clamp(pinchStartScale * (dist / pinchStartDist), MIN_SCALE, MAX_SCALE)
    scale.value = next
    const clamped = clampPan(tx.value, ty.value, next)
    tx.value = clamped.x
    ty.value = clamped.y
  }
  else if (e.touches.length === 1 && scale.value > 1 && isInteracting.value) {
    const dx = e.touches[0].clientX - dragStartX
    const dy = e.touches[0].clientY - dragStartY
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) movedDuringTouch = true
    const clamped = clampPan(dragOriginX + dx, dragOriginY + dy)
    tx.value = clamped.x
    ty.value = clamped.y
  }
  else if (e.touches.length === 1 && pullCandidate && scale.value <= 1) {
    const dx = e.touches[0].clientX - dragStartX
    const dy = e.touches[0].clientY - dragStartY
    if (!pullActive) {
      if (dy > 8 && dy > Math.abs(dx) * 0.8) {
        pullActive = true
        isInteracting.value = true
        movedDuringTouch = true
      }
      else if (Math.abs(dx) > 16 || dy < -12) {
        pullCandidate = false
        return
      }
      else {
        return
      }
    }
    e.preventDefault()
    pullX.value = Number((dx * 0.35).toFixed(1))
    pullY.value = Math.max(0, Number(dy.toFixed(1)))
  }
}

function finishPullGesture() {
  if (!pullActive) {
    resetPull()
    return
  }
  const elapsed = Math.max(16, Date.now() - dragStartTime)
  const velocity = pullY.value / elapsed
  const shouldDismiss = pullY.value >= DISMISS_DISTANCE || (pullY.value >= 36 && velocity >= DISMISS_VELOCITY)
  isInteracting.value = false
  if (shouldDismiss) {
    dismissing.value = true
    pullY.value = Math.max(pullY.value + 140, 260)
    if (dismissTimer) clearTimeout(dismissTimer)
    dismissTimer = setTimeout(() => {
      dismissTimer = null
      closeLightbox()
    }, 170)
  }
  else {
    resetPull()
  }
}

function onTouchEnd(e: TouchEvent) {
  if (e.touches.length < 2) {
    pinchStartDist = 0
  }
  if (e.touches.length === 0) {
    if (pullActive || pullCandidate) {
      finishPullGesture()
    }
    else {
      isInteracting.value = false
      if (scale.value <= 1.02) {
        resetTransform()
      }
    }
    setTimeout(() => {
      movedDuringTouch = false
    }, 80)
  }
}

function onTouchCancel() {
  isInteracting.value = false
  resetPull()
  movedDuringTouch = false
}

function onWheel(e: WheelEvent) {
  const delta = e.deltaY < 0 ? 0.25 : -0.25
  stepZoom(delta)
}

function onKeydown(e: KeyboardEvent) {
  if (!isOpen.value) return
  if (e.key === 'Escape') {
    e.stopImmediatePropagation()
    closeLightbox()
  }
  else if (e.key === '+' || e.key === '=') {
    stepZoom(0.4)
  }
  else if (e.key === '-') {
    stepZoom(-0.4)
  }
}

watch(isOpen, (open) => {
  if (!import.meta.client) return
  if (dismissTimer) {
    clearTimeout(dismissTimer)
    dismissTimer = null
  }
  if (open) {
    rotated.value = false
    resetTransform()
    prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
  }
  else {
    dismissing.value = false
    resetPull()
    document.body.style.overflow = prevOverflow
  }
})

watch(() => state.value.src, () => {
  rotated.value = false
  resetTransform()
})

onMounted(() => {
  window.addEventListener('keydown', onKeydown, true)
})

onBeforeUnmount(() => {
  if (dismissTimer) clearTimeout(dismissTimer)
  window.removeEventListener('keydown', onKeydown, true)
  if (import.meta.client && isOpen.value) {
    document.body.style.overflow = prevOverflow
  }
})
</script>
