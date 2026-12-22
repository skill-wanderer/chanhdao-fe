/**
 * Composable for optional Keycloak authentication.
 *
 * When the three env variables (NUXT_PUBLIC_KEYCLOAK_URL, _REALM, _CLIENT_ID)
 * are set, Login / Register buttons appear in the navigation and redirect the
 * user to the Keycloak hosted pages.  When they are absent, the LMS works as a
 * fully anonymous, open-access platform — no auth UI is shown.
 *
 * Staying signed in: the sign-in is kept in cookies for one year after it was
 * last renewed. The access token itself only lives minutes, so it is renewed
 * with the refresh token: before it runs out while the site is open, and as
 * soon as someone comes back (plugins/token-refresh.client.ts). A sign-in ends
 * when the reader signs out, or when Keycloak no longer accepts the refresh
 * token; the realm's session settings decide how long that can be.
 */
import type { Ref } from 'vue'

export interface KeycloakUser {
  /** Keycloak's id for the account. Missing in cookies kept before it was. */
  sub?: string
  name: string
  email: string
  preferred_username: string
}

/** What Keycloak's token endpoint answers. */
export interface KeycloakTokens {
  access_token: string
  refresh_token?: string
  expires_in: number
}

interface KeycloakTokenPayload {
  sub?: string
  exp?: number
  name?: string
  email?: string
  preferred_username?: string
  realm_access?: { roles?: string[] }
  resource_access?: Record<string, { roles?: string[] }>
  roles?: string[]
}

/**
 * How long the sign-in cookies are kept after the sign-in was last renewed:
 * one year, to match the Keycloak realm. They hold no sensitive data, only what
 * keeps a reader signed in to their reading and lessons. Browsers keep a cookie
 * for at most 400 days.
 */
const SESSION_MAX_AGE = 60 * 60 * 24 * 365
/** The access token is renewed when it has less than this left. */
const RENEW_BEFORE_MS = 60_000
/** A token with less than this left is not sent any more. */
const USABLE_FOR_MS = 15_000
/** How long to wait for Keycloak before trying again later. */
const KEYCLOAK_TIMEOUT_MS = 15_000
/** Tabs of the site take turns renewing, so one refresh token is never used twice. */
const RENEWAL_LOCK = 'chanhdao-keycloak-renewal'

const COOKIES = {
  user: 'kc_user',
  accessToken: 'kc_access_token',
  refreshToken: 'kc_refresh_token',
  expiresAt: 'kc_token_expires_at',
} as const

interface KeycloakSession {
  user: Ref<KeycloakUser | null>
  accessToken: Ref<string | null>
  refreshToken: Ref<string | null>
  /** When the access token runs out (ms since epoch, by this device's clock). */
  tokenExpiresAt: Ref<number | null>
  /** True while the sign-in is being renewed. */
  renewing: Ref<boolean>
  renewal: Promise<boolean> | null
}

function decodeBase64Url(value: string): string {
  const base64 = value.replace(/-/g, '+').replace(/_/g, '/')
  const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, '=')

  if (typeof atob === 'function') {
    // Names in the token are UTF-8 (Vietnamese).
    return new TextDecoder().decode(Uint8Array.from(atob(padded), char => char.charCodeAt(0)))
  }

  return Buffer.from(padded, 'base64').toString('utf8')
}

function decodeTokenPayload(token: string | null | undefined): KeycloakTokenPayload | null {
  if (!token) return null

  try {
    const payload = token.split('.')[1]
    if (!payload) return null

    return JSON.parse(decodeBase64Url(payload)) as KeycloakTokenPayload
  }
  catch {
    return null
  }
}

/** The account a token was issued to. Keycloak's refresh tokens say it too. */
function tokenSubject(token: string | null | undefined): string | null {
  const sub = decodeTokenPayload(token)?.sub
  return typeof sub === 'string' && sub ? sub : null
}

function uniqueRoles(roles: Array<string | undefined>): string[] {
  return Array.from(new Set(roles.filter((role): role is string => Boolean(role))))
}

/** The reader's name and email as a new token gives them, keeping what it leaves out. */
function userFromToken(token: string, previous: KeycloakUser | null): KeycloakUser | null {
  const claims = decodeTokenPayload(token)
  const sub = claims?.sub ?? previous?.sub
  // Never mix two accounts.
  const before = previous && (!previous.sub || !sub || previous.sub === sub) ? previous : null
  const username = claims?.preferred_username ?? before?.preferred_username
  if (!username && !claims?.name && !before) return null

  return {
    ...(sub ? { sub } : {}),
    name: claims?.name || before?.name || username || '',
    email: claims?.email ?? before?.email ?? '',
    preferred_username: username ?? '',
  }
}

function readDocumentCookie(name: string): string | null {
  for (const part of document.cookie.split(';')) {
    const separator = part.indexOf('=')
    if (separator === -1 || part.slice(0, separator).trim() !== name) continue
    try {
      return decodeURIComponent(part.slice(separator + 1).trim())
    }
    catch {
      return null
    }
  }
  return null
}

function createSession(): KeycloakSession {
  const cookie = { maxAge: SESSION_MAX_AGE, sameSite: 'lax' } as const
  return {
    user: useCookie<KeycloakUser | null>(COOKIES.user, { ...cookie, default: () => null }),
    accessToken: useCookie<string | null>(COOKIES.accessToken, { ...cookie, default: () => null }),
    refreshToken: useCookie<string | null>(COOKIES.refreshToken, { ...cookie, default: () => null }),
    tokenExpiresAt: useCookie<number | null>(COOKIES.expiresAt, { ...cookie, default: () => null }),
    renewing: ref(false),
    renewal: null,
  }
}

const sessions = new WeakMap<object, KeycloakSession>()

/**
 * One set of sign-in cookies for the whole app (or, on the server, for the
 * request), so that a renewed token is seen everywhere at once.
 */
function useSession(): KeycloakSession {
  const nuxtApp = useNuxtApp()
  let session = sessions.get(nuxtApp)
  if (!session) {
    // In the browser they live in a scope of their own: a component that goes
    // away must not take the cookie writers with it.
    session = import.meta.client ? effectScope(true).run(createSession)! : createSession()
    sessions.set(nuxtApp, session)
  }
  return session
}

export function useKeycloak() {
  const config = useRuntimeConfig()
  const { keycloakRealm, keycloakClientId } = config.public
  // Strip trailing slash to avoid double-slash in URLs
  const keycloakUrl = (config.public.keycloakUrl as string || '').replace(/\/+$/, '')

  /** Auth is only enabled when all three Keycloak env vars are provided */
  const isAuthEnabled = computed(
    () => Boolean(keycloakUrl && keycloakRealm && keycloakClientId),
  )

  const session = useSession()
  const { user, accessToken, refreshToken, tokenExpiresAt } = session

  const isAuthenticated = computed(() => Boolean(accessToken.value && user.value))
  /** True while the sign-in is being renewed. */
  const isRenewing = computed(() => session.renewing.value)

  /**
   * The account signed in on this device. Known before an access token that
   * ran out is renewed, and while offline. Null when nobody is signed in.
   */
  const accountId = computed(() => {
    if (!isAuthEnabled.value || (!accessToken.value && !refreshToken.value)) return null
    return user.value?.sub
      || tokenSubject(accessToken.value)
      || tokenSubject(refreshToken.value)
      || (accessToken.value ? user.value?.preferred_username : '')
      || null
  })

  const tokenPayload = computed(() => decodeTokenPayload(accessToken.value))
  const tokenRoles = computed(() => {
    const payload = tokenPayload.value
    if (!payload) return []

    const clientRoles = Object.values(payload.resource_access || {})
      .flatMap(resource => resource.roles || [])

    return uniqueRoles([
      ...(payload.roles || []),
      ...(payload.realm_access?.roles || []),
      ...(payload.resource_access?.[keycloakClientId as string]?.roles || []),
      ...clientRoles,
    ])
  })

  function hasRole(role: string): boolean {
    return tokenRoles.value.includes(role)
  }

  // ---- URL builders ----------------------------------------------------------

  const baseAuthUrl = computed(() =>
    `${keycloakUrl}/realms/${keycloakRealm}/protocol/openid-connect`,
  )

  const redirectUri = computed(() => {
    const origin = import.meta.client
      ? window.location.origin
      : (config.public.siteUrl as string || useRequestURL().origin).replace(/\/+$/, '')
    return `${origin}/auth/callback`
  })

  function buildAuthUrl(action: 'login' | 'register', returnTo?: string) {
    const params = new URLSearchParams({
      client_id: keycloakClientId as string,
      redirect_uri: redirectUri.value,
      response_type: 'code',
      scope: 'openid profile email',
    })

    // Encode the return path in the OAuth state parameter so the callback
    // page can redirect the user back to where they were.
    if (returnTo) {
      params.set('state', returnTo)
    }

    if (action === 'register') {
      // Keycloak supports a dedicated registration endpoint
      return `${baseAuthUrl.value}/registrations?${params.toString()}`
    }
    return `${baseAuthUrl.value}/auth?${params.toString()}`
  }

  function loginUrl(returnTo?: string) {
    return buildAuthUrl('login', returnTo)
  }

  function registerUrl(returnTo?: string) {
    return buildAuthUrl('register', returnTo)
  }

  function accountUrl() {
    return `${keycloakUrl}/realms/${keycloakRealm}/account`
  }

  function logoutUrl() {
    if (import.meta.server) return ''
    const params = new URLSearchParams({
      client_id: keycloakClientId as string,
      post_logout_redirect_uri: window.location.origin,
    })
    return `${baseAuthUrl.value}/logout?${params.toString()}`
  }

  // ---- Keeping the sign-in ---------------------------------------------------

  function clearSignIn() {
    user.value = null
    accessToken.value = null
    refreshToken.value = null
    tokenExpiresAt.value = null
  }

  function keepTokens(tokens: KeycloakTokens, profile?: KeycloakUser) {
    accessToken.value = tokens.access_token
    if (tokens.refresh_token) refreshToken.value = tokens.refresh_token
    tokenExpiresAt.value = Date.now() + tokens.expires_in * 1000
    const next = profile ?? userFromToken(tokens.access_token, user.value)
    if (next) user.value = next
  }

  /** Keeps a new sign-in, after Keycloak sent the reader back with a code. */
  function completeSignIn(tokens: KeycloakTokens, profile: KeycloakUser) {
    keepTokens(tokens, { ...profile, sub: profile.sub ?? tokenSubject(tokens.access_token) ?? undefined })
  }

  function logout() {
    const url = logoutUrl()
    clearSignIn()
    if (url) navigateTo(url, { external: true })
  }

  /** When the access token runs out (ms since epoch), if that is known. */
  function accessTokenExpiresAt(): number | null {
    const stored = Number(tokenExpiresAt.value)
    if (stored > 0) return stored
    const exp = tokenPayload.value?.exp
    return typeof exp === 'number' ? exp * 1000 : null
  }

  function expiresWithin(ms: number): boolean {
    if (!accessToken.value) return true
    const expiresAt = accessTokenExpiresAt()
    return expiresAt !== null && expiresAt - Date.now() < ms
  }

  /** True when the sign-in should be renewed now: its token is missing or about to run out. */
  function needsRenewal(): boolean {
    return isAuthEnabled.value && Boolean(refreshToken.value) && (!user.value || expiresWithin(RENEW_BEFORE_MS))
  }

  /** Takes over a sign-in that another tab renewed, or ended, meanwhile. */
  function followOtherTabs() {
    const refresh = readDocumentCookie(COOKIES.refreshToken)
    if (refresh === refreshToken.value) return
    refreshToken.value = refresh
    accessToken.value = readDocumentCookie(COOKIES.accessToken)
    const expiresAt = Number(readDocumentCookie(COOKIES.expiresAt))
    tokenExpiresAt.value = expiresAt > 0 ? expiresAt : null
    try {
      user.value = JSON.parse(readDocumentCookie(COOKIES.user) ?? 'null') as KeycloakUser | null
    }
    catch {
      user.value = null
    }
  }

  /**
   * Swaps the refresh token for a new access token. `replacing` is the token an
   * API turned down: it is replaced even if it looks fresh. Without it, the
   * sign-in is only renewed if it needs to be.
   */
  async function exchange(replacing?: string | null): Promise<boolean> {
    // Cookie writes still queued here go out first, then see what other tabs did.
    await nextTick()
    followOtherTabs()
    const refresh = refreshToken.value
    if (!refresh) return false
    const current = accessToken.value
    if (current && user.value && (replacing === undefined || current !== replacing) && !expiresWithin(RENEW_BEFORE_MS)) return true

    try {
      const tokens = await $fetch<KeycloakTokens>(`${baseAuthUrl.value}/token`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          grant_type: 'refresh_token',
          client_id: keycloakClientId as string,
          refresh_token: refresh,
        }).toString(),
        timeout: KEYCLOAK_TIMEOUT_MS,
        retry: 0,
      })
      keepTokens(tokens)
      if (!user.value) {
        const info = await $fetch<{ sub?: string, name?: string, email?: string, preferred_username: string }>(`${baseAuthUrl.value}/userinfo`, {
          headers: { Authorization: `Bearer ${tokens.access_token}` },
          timeout: KEYCLOAK_TIMEOUT_MS,
        }).catch(() => null)
        if (info) {
          user.value = {
            sub: info.sub ?? tokenSubject(tokens.access_token) ?? undefined,
            name: info.name || info.preferred_username,
            email: info.email ?? '',
            preferred_username: info.preferred_username,
          }
        }
      }
      // Other tabs read the cookies once this tab lets go of the lock.
      await nextTick()
      return true
    }
    catch (error) {
      const status = (error as { response?: { status?: number } })?.response?.status
      if (status === 400 || status === 401) {
        // Keycloak no longer accepts it: the session is over.
        console.warn('Sign-in ended by Keycloak', error)
        clearSignIn()
        await nextTick()
        return false
      }
      // No connection, or Keycloak is having trouble: keep the sign-in and try again later.
      console.warn('Could not renew the sign-in, will try again later', error)
      return false
    }
  }

  /** One renewal at a time: callers that come while it runs wait for it. */
  function renew(replacing?: string | null): Promise<boolean> {
    if (import.meta.server || !isAuthEnabled.value || !refreshToken.value) return Promise.resolve(false)
    if (!session.renewal) {
      session.renewing.value = true
      const run = () => exchange(replacing)
      const locks = typeof navigator !== 'undefined' ? navigator.locks : undefined
      session.renewal = (locks ? locks.request(RENEWAL_LOCK, run) as Promise<boolean> : run())
        .catch(() => false)
        .finally(() => {
          session.renewal = null
          session.renewing.value = false
        })
    }
    return session.renewal
  }

  /** Renews the sign-in if it needs it. False if it could not be renewed now. */
  function renewIfNeeded(): Promise<boolean> {
    return needsRenewal() ? renew() : Promise.resolve(true)
  }

  /**
   * Renews the access token now, e.g. after an API turned it down.
   * Returns true when there is a new one.
   */
  async function refreshAccessToken(): Promise<boolean> {
    const turnedDown = accessToken.value
    if (session.renewal) await session.renewal
    if (accessToken.value && accessToken.value !== turnedDown) return true
    return renew(turnedDown)
  }

  /** Waits for a renewal under way, so that `isAuthenticated` can be trusted. */
  async function waitForSignIn(): Promise<void> {
    if (session.renewal) await session.renewal
  }

  /**
   * An access token to send, renewed first if it ran out or is about to. Null
   * when nobody is signed in, or the sign-in cannot be renewed right now.
   */
  async function getAccessToken(): Promise<string | null> {
    if (!isAuthEnabled.value) return null
    if (session.renewal) await session.renewal
    if (accessToken.value && !expiresWithin(USABLE_FOR_MS)) return accessToken.value
    if (!refreshToken.value) return accessToken.value
    return await renew() ? accessToken.value : null
  }

  return {
    isAuthEnabled,
    isAuthenticated,
    isRenewing,
    accountId,
    user,
    accessToken,
    refreshToken,
    tokenExpiresAt,
    tokenRoles,
    hasRole,
    loginUrl,
    registerUrl,
    accountUrl,
    logoutUrl,
    logout,
    completeSignIn,
    accessTokenExpiresAt,
    needsRenewal,
    renewIfNeeded,
    refreshAccessToken,
    waitForSignIn,
    getAccessToken,
  }
}
