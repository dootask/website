export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('reveal', {
    getSSRProps() {
      return {}
    },
    mounted(el: HTMLElement) {
      if (typeof IntersectionObserver === 'undefined') return
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight + 80) {
        return
      }
      el.classList.add('dt-reveal')
      const reveal = () => {
        el.classList.add('is-visible')
        io.unobserve(el)
        window.removeEventListener('scroll', onScroll)
      }
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight + 120) {
              reveal()
            }
          }
        },
        { threshold: 0, rootMargin: '160px 0px 160px 0px' },
      )
      io.observe(el)
      // Safety fallback: never leave a section permanently hidden on fast scroll or lazy-image height shifts
      const onScroll = () => {
        if (el.getBoundingClientRect().top < window.innerHeight + 160) {
          reveal()
        }
      }
      window.addEventListener('scroll', onScroll, { passive: true })
      window.setTimeout(() => {
        if (el.getBoundingClientRect().top < window.innerHeight + 200) {
          reveal()
        }
      }, 600)
    },
  })
})
