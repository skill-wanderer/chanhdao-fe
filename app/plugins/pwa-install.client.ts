/**
 * Catches the browser's install prompt as early as possible; it can fire
 * before any component has mounted. Only library pages link the app manifest,
 * so elsewhere on the site the prompt never fires.
 */
export default defineNuxtPlugin(() => {
  window.addEventListener('beforeinstallprompt', rememberInstallPrompt)
  window.addEventListener('appinstalled', markAppInstalled)
})
