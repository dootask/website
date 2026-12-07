export function useThemeMode() {
  const isDark = useState<boolean>('dootask-dark-mode', () => false)

  function applyTheme(dark: boolean) {
    isDark.value = dark
    if (import.meta.client) {
      document.documentElement.classList.toggle('dark', dark)
      document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
      try {
        localStorage.setItem('dootask-theme', dark ? 'dark' : 'light')
      } catch {
        // ignore storage errors
      }
    }
  }

  function initTheme() {
    if (!import.meta.client) return
    const dark = document.documentElement.classList.contains('dark')
    isDark.value = dark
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
