export interface AiCitation {
  id: string
  title: string
  url: string
  source: 'site' | 'docs' | 'ai-kb' | 'appstore'
}

export interface AiLeadDraft {
  reason: 'contact' | 'buy' | 'custom' | 'welfare'
  summary: string
  contact?: string
  name?: string
}

export interface AiChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  sources?: AiCitation[]
  actions?: Array<'consult' | 'demo'>
  leadDraft?: AiLeadDraft
  leadSubmitted?: boolean
  streaming?: boolean
  error?: boolean
}

export function useAiAssistant() {
  const isOpen = useState<boolean>('dootask-ai-open', () => false)
  const isExpanded = useState<boolean>('dootask-ai-expanded', () => false)
  const messages = useState<AiChatMessage[]>('dootask-ai-messages', () => [])
  const sessionLeadDraft = useState<AiLeadDraft | null>('dootask-ai-lead-draft', () => null)
  const sessionLeadSubmitted = useState<boolean>('dootask-ai-lead-submitted', () => false)
  const pendingPrompt = useState<string>('dootask-ai-pending-prompt', () => '')

  function openAssistant() {
    isOpen.value = true
  }

  function askAssistant(prompt: string) {
    isOpen.value = true
    pendingPrompt.value = prompt
  }

  function closeAssistant() {
    isOpen.value = false
  }

  function toggleAssistant() {
    isOpen.value = !isOpen.value
  }

  function toggleExpanded() {
    isExpanded.value = !isExpanded.value
  }

  function markSessionLeadSubmitted() {
    sessionLeadSubmitted.value = true
    for (const msg of messages.value) {
      if (msg.leadDraft) {
        msg.leadSubmitted = true
      }
    }
    if (import.meta.client) {
      try {
        sessionStorage.setItem('dootask-ai-lead', JSON.stringify({
          draft: sessionLeadDraft.value,
          submitted: true,
        }))
        sessionStorage.setItem('dootask-ai-history', JSON.stringify(
          messages.value.filter(m => !m.streaming).slice(-16),
        ))
      }
      catch {
        // ignore
      }
    }
  }

  function resetMessages() {
    messages.value = []
    sessionLeadDraft.value = null
    sessionLeadSubmitted.value = false
    if (import.meta.client) {
      try {
        sessionStorage.removeItem('dootask-ai-history')
        sessionStorage.removeItem('dootask-ai-lead')
      }
      catch {
        // ignore
      }
    }
  }

  return {
    isOpen,
    isExpanded,
    messages,
    sessionLeadDraft,
    sessionLeadSubmitted,
    pendingPrompt,
    openAssistant,
    askAssistant,
    closeAssistant,
    toggleAssistant,
    toggleExpanded,
    markSessionLeadSubmitted,
    resetMessages,
  }
}
