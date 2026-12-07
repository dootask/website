export function useLocalizedScreenshot() {
  const { locale } = useI18n()
  const { isDark } = useThemeMode()

  function localizePath(src: string): string {
    if (!src) return src
    if (locale.value === 'en' && src.startsWith('/screenshots/') && !src.startsWith('/screenshots/en/')) {
      return src.replace(/^\/screenshots\//, '/screenshots/en/')
    }
    return src
  }

  function resolveScreenshot(lightSrc: string, darkSrc?: string, forceDark = false): string {
    const picked = (forceDark || isDark.value) && darkSrc ? darkSrc : lightSrc
    return localizePath(picked)
  }

  return {
    localizePath,
    resolveScreenshot,
  }
}
