/**
 * "Install the app" support for the Thư viện.
 *
 * Chrome, Edge and Android fire `beforeinstallprompt` when the page can be
 * installed; the event is kept (see plugins/pwa-install.client.ts) so a button
 * can show the install dialog later. iPhone and iPad have no such event: there
 * the reader is shown how to use Share → Add to Home Screen.
 */
interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

const deferredPrompt = shallowRef<BeforeInstallPromptEvent | null>(null)
const installed = ref(false)

export function rememberInstallPrompt(event: Event): void {
  event.preventDefault()
  deferredPrompt.value = event as BeforeInstallPromptEvent
}

export function markAppInstalled(): void {
  installed.value = true
  deferredPrompt.value = null
}

export function usePwaInstall() {
  const isStandalone = ref(false)
  const isIos = ref(false)

  onMounted(() => {
    isStandalone.value = window.matchMedia('(display-mode: standalone)').matches
      || (navigator as Navigator & { standalone?: boolean }).standalone === true
    isIos.value = /iphone|ipad|ipod/i.test(navigator.userAgent)
      || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  })

  const canPrompt = computed(() => Boolean(deferredPrompt.value) && !isStandalone.value && !installed.value)
  const showIosHint = computed(() => isIos.value && !isStandalone.value)

  async function install(): Promise<boolean> {
    const event = deferredPrompt.value
    if (!event) return false
    await event.prompt()
    const { outcome } = await event.userChoice
    deferredPrompt.value = null
    if (outcome === 'accepted') installed.value = true
    return outcome === 'accepted'
  }

  return { canPrompt, showIosHint, isStandalone, installed, install }
}
