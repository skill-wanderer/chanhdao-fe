/**
 * Keeps the Keycloak sign-in going, so that people stay signed in between visits.
 * - When the site opens with an access token that ran out (or is about to),
 *   it is renewed right away with the refresh token.
 * - While the site is open, it is renewed a minute before it runs out.
 * - After the computer slept or the connection dropped, it is renewed as soon
 *   as the page is looked at again or the connection is back.
 * If Keycloak cannot be reached, the sign-in is kept and tried again later. It
 * only ends on signing out, or when Keycloak says the session is over.
 */
const RETRY_AFTER_MS = [15_000, 60_000, 5 * 60_000]
const LONGEST_TIMER_MS = 2 ** 31 - 1

export default defineNuxtPlugin(() => {
  const { isAuthEnabled, refreshToken, tokenExpiresAt, accessTokenExpiresAt, needsRenewal, renewIfNeeded } = useKeycloak()
  if (!isAuthEnabled.value) return

  let timer: ReturnType<typeof setTimeout> | undefined
  let failures = 0

  function schedule() {
    clearTimeout(timer)
    if (!refreshToken.value) return
    const expiresAt = accessTokenExpiresAt()
    const delay = failures
      ? RETRY_AFTER_MS[Math.min(failures, RETRY_AFTER_MS.length) - 1]!
      : expiresAt === null ? null : Math.max(expiresAt - Date.now() - 60_000, 5_000)
    if (delay !== null) timer = setTimeout(renew, Math.min(delay, LONGEST_TIMER_MS))
  }

  async function renew() {
    clearTimeout(timer)
    // Offline: the 'online' event brings it back here.
    if (!navigator.onLine) return
    const renewed = await renewIfNeeded()
    failures = renewed || !refreshToken.value ? 0 : failures + 1
    schedule()
  }

  // Started before the page is drawn, so that what is shown waits for it.
  if (needsRenewal()) void renew()
  else schedule()

  // Renewed here or in another tab, signed in or out.
  watch([refreshToken, tokenExpiresAt], schedule)
  window.addEventListener('online', () => { void renew() })
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && needsRenewal()) void renew()
  })
})
