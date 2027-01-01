interface ImageLightboxState {
  src: string
  alt: string
}

const MOBILE_MAX_WIDTH = 640

export function useImageLightbox() {
  const state = useState<ImageLightboxState>('site-image-lightbox', () => ({
    src: '',
    alt: '',
  }))

  const isOpen = computed(() => Boolean(state.value.src))

  function openLightbox(src: string, alt = '', options?: { mobileOnly?: boolean }) {
    if (!import.meta.client || !src) return
    if (options?.mobileOnly !== false && window.innerWidth >= MOBILE_MAX_WIDTH) {
      return
    }
    state.value = { src, alt }
  }

  function closeLightbox() {
    state.value = { src: '', alt: '' }
  }

  return {
    state,
    isOpen,
    openLightbox,
    closeLightbox,
  }
}
