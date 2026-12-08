export function useShortcutHint() {
  const isMac = useState<boolean>('dootask-is-mac', () => true)

  if (import.meta.client) {
    onMounted(() => {
      const nav = navigator as Navigator & { userAgentData?: { platform?: string } }
      const platform = nav.userAgentData?.platform || navigator.platform || ''
      const ua = navigator.userAgent || ''
      isMac.value = /mac|iphone|ipad|ipod/i.test(platform) || /mac os x|macintosh/i.test(ua)
    })
  }

  function shortcutLabel(key: string) {
    const k = key.toUpperCase()
    return isMac.value ? `⌘${k}` : `Ctrl+${k}`
  }

  return {
    isMac,
    shortcutLabel,
  }
}
