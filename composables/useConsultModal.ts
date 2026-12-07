export type ConsultReason = 'contact' | 'buy' | 'custom' | 'welfare'
export type ConsultTab = 'qr' | 'form'

export interface ConsultPrefill {
  name?: string
  contact?: string
  message?: string
  source?: 'modal' | 'ai'
}

export interface OpenConsultOptions {
  tab?: ConsultTab
  prefill?: ConsultPrefill
}

export function useConsultModal() {
  const isOpen = useState<boolean>('dootask-consult-open', () => false)
  const reason = useState<ConsultReason>('dootask-consult-reason', () => 'contact')
  const requestedTab = useState<ConsultTab | null>('dootask-consult-tab', () => null)
  const prefill = useState<ConsultPrefill | null>('dootask-consult-prefill', () => null)

  function openConsult(nextReason: ConsultReason = 'contact', options?: OpenConsultOptions) {
    reason.value = nextReason
    requestedTab.value = options?.tab ?? (options?.prefill ? 'form' : null)
    prefill.value = options?.prefill ?? null
    isOpen.value = true
  }

  function closeConsult() {
    isOpen.value = false
  }

  return {
    isOpen,
    reason,
    requestedTab,
    prefill,
    openConsult,
    closeConsult,
  }
}
