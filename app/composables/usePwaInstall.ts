/**
 * "Install the app" support for the Thư viện.
 *
 * Chrome, Edge and Android fire `beforeinstallprompt` when the page can be
 * installed; the event is kept (see plugins/pwa-install.client.ts) so a button
 * can show the install dialog later. On iOS, in-app browsers, or browsers where
 * `beforeinstallprompt` does not fire, the reader is shown tailored step-by-step
 * instructions to add the app to their Home Screen / Dock.
 */
interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

export type InstallPlatform = 'ios-safari' | 'ios-other' | 'android' | 'desktop'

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
  const platform = ref<InstallPlatform>('desktop')
  const isInAppBrowser = ref(false)
  const ready = ref(false)

  onMounted(() => {
    const ua = navigator.userAgent
    isStandalone.value = window.matchMedia('(display-mode: standalone)').matches
      || (navigator as Navigator & { standalone?: boolean }).standalone === true

    isInAppBrowser.value = /FBAN|FBAV|Instagram|Zalo|Line|MicroMessenger/i.test(ua)
    const isIos = /iphone|ipad|ipod/i.test(ua)
      || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)

    if (isIos) {
      const isSafari = /Safari/i.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo/i.test(ua) && !isInAppBrowser.value
      platform.value = isSafari ? 'ios-safari' : 'ios-other'
    }
    else if (/android/i.test(ua)) {
      platform.value = 'android'
    }
    else {
      platform.value = 'desktop'
    }

    ready.value = true
  })

  const canPrompt = computed(() => Boolean(deferredPrompt.value) && !isStandalone.value && !installed.value)
  const canShowInstall = computed(() => ready.value && !isStandalone.value && !installed.value)

  async function install(): Promise<boolean> {
    const event = deferredPrompt.value
    if (!event) return false
    await event.prompt()
    const { outcome } = await event.userChoice
    deferredPrompt.value = null
    if (outcome === 'accepted') installed.value = true
    return outcome === 'accepted'
  }

  return {
    ready,
    canPrompt,
    canShowInstall,
    isStandalone,
    installed,
    platform,
    isInAppBrowser,
    install,
  }
}
