export function useThemeMode() {
  const themeCookie = useCookie<'light' | 'dark' | null>('dootask-theme', {
    path: '/',
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
    default: () => null,
  })
  const isDark = useState<boolean>('dootask-dark-mode', () => themeCookie.value === 'dark')

  function applyTheme(dark: boolean) {
    isDark.value = dark
    const next = dark ? 'dark' : 'light'
    themeCookie.value = next
    if (import.meta.client) {
      document.documentElement.classList.toggle('dark', dark)
      document.documentElement.setAttribute('data-theme', next)
      try {
        localStorage.setItem('dootask-theme', next)
      } catch {
        // ignore storage errors
      }
    }
  }

  function initTheme() {
    if (!import.meta.client) return
    const dark = document.documentElement.classList.contains('dark')
    isDark.value = dark
    const next = dark ? 'dark' : 'light'
    if (themeCookie.value !== next) {
      themeCookie.value = next
    }
  }

  function toggleTheme() {
    applyTheme(!isDark.value)
  }

  return {
    isDark,
    initTheme,
    toggleTheme,
    applyTheme,
  }
}
