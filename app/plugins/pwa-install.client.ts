/**
 * Catches the browser's install prompt as early as possible; it can fire
 * before any component has mounted. Only library pages link the app manifest,
 * so elsewhere on the site the prompt never fires.
 *
 * Also registers the Thư viện service worker at root scope so visitors who
 * enter at "/" and navigate into /thu-vien via SPA transitions are already
 * controlled by the service worker if they go offline.
 */
export default defineNuxtPlugin(() => {
  window.addEventListener('beforeinstallprompt', rememberInstallPrompt)
  window.addEventListener('appinstalled', markAppInstalled)
  void registerLibraryServiceWorker()
})
