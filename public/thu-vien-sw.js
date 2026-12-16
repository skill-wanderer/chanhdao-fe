/*
 * Service worker for the Thư viện reader (registered at scope / by
 * app/composables/useLibraryOffline.ts and app/plugins/pwa-install.client.ts).
 *
 * Page navigation caching only intercepts /thu-vien and /thu-vien/* so the
 * rest of chanhdao.vn keeps normal network navigation, while registering at /
 * ensures users who enter on / and click into Thư viện via SPA navigation are
 * already controlled by the service worker.
 *
 * Cache names must match useLibraryOffline.ts. Bump the -v2 suffix to drop
 * old caches.
 */
const PAGES = 'cd-lib-pages-v2'
const DATA = 'cd-lib-data-v2'
const ASSETS = 'cd-lib-assets-v2'
const FONTS = 'cd-lib-fonts-v2'
const CURRENT = [PAGES, DATA, ASSETS, FONTS]
const MAX_ASSETS = 600

const OFFLINE_PAGE = `<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Đang ngoại tuyến | Thư viện Chánh Đạo</title>
<style>
body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#FCF8ED;color:#3E2F1B;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;padding:24px;box-sizing:border-box}
main{max-width:28rem;text-align:center}h1{font-size:1.5rem;margin:0 0 .75rem}p{line-height:1.7;color:#6B5B3E;margin:0 0 1.5rem}
a{display:inline-block;padding:.75rem 1.5rem;border-radius:999px;background:#B8860B;color:#fff;text-decoration:none;font-weight:600}
</style></head><body><main>
<h1>Bạn đang ngoại tuyến</h1>
<p>Trang này chưa được lưu trên máy để đọc khi không có mạng. Hãy mở lại khi có kết nối, hoặc vào Thư viện để đọc những sách đã tải về.</p>
<a href="/thu-vien">Về Thư viện</a>
</main></body></html>`

function isLibraryPath(pathname) {
  return pathname === '/thu-vien' || pathname.startsWith('/thu-vien/')
}

function normalizePageUrl(urlString) {
  const url = new URL(urlString, self.location.origin)
  const pathname = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, '') : url.pathname
  return `${url.origin}${pathname}`
}

function normalizeDataUrl(urlString) {
  const url = new URL(urlString, self.location.origin)
  return `${url.origin}${url.pathname}`
}

function extractAssetUrls(html) {
  const urls = new Set()
  for (const match of html.matchAll(/(?:src|href)="(\/_nuxt\/[^"]+)"/g)) {
    urls.add(match[1])
  }
  return [...urls]
}

/** Browsers refuse redirected responses for page loads; copy them first. */
function withoutRedirect(response) {
  if (!response || !response.redirected) return response
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers,
  })
}

async function precacheShell() {
  const [pages, data, assets] = await Promise.all([
    caches.open(PAGES),
    caches.open(DATA),
    caches.open(ASSETS),
  ])

  const assetSet = new Set([
    '/manifest.webmanifest',
    '/favicon.svg',
    '/icons/app-192.png',
    '/icons/app-512.png',
    '/icons/apple-touch-icon.png',
  ])

  const tasks = [
    fetch('/thu-vien', { cache: 'no-cache', credentials: 'same-origin' })
      .then(async (res) => {
        if (!res.ok) return
        const clean = withoutRedirect(res)
        const html = await clean.clone().text()
        await pages.put(normalizePageUrl('/thu-vien'), clean)
        for (const asset of extractAssetUrls(html)) assetSet.add(asset)
      })
      .catch(() => undefined),
    fetch('/thu-vien/_payload.json', { cache: 'no-cache', credentials: 'same-origin' })
      .then((res) => {
        if (res.ok) return data.put(normalizeDataUrl('/thu-vien/_payload.json'), res)
      })
      .catch(() => undefined),
    fetch('/_library/index.json', { cache: 'no-cache', credentials: 'same-origin' })
      .then((res) => {
        if (res.ok) return data.put(normalizeDataUrl('/_library/index.json'), res)
      })
      .catch(() => undefined),
    fetch('/_nuxt/builds/latest.json', { cache: 'no-cache', credentials: 'same-origin' })
      .then(async (res) => {
        if (!res.ok) return
        const clone = res.clone()
        await assets.put(normalizeDataUrl('/_nuxt/builds/latest.json'), res)
        const meta = await clone.json().catch(() => null)
        if (meta && meta.id) {
          const metaUrl = `/_nuxt/builds/meta/${meta.id}.json`
          const metaRes = await fetch(metaUrl, { cache: 'no-cache', credentials: 'same-origin' }).catch(() => null)
          if (metaRes && metaRes.ok) await assets.put(normalizeDataUrl(metaUrl), metaRes)
        }
      })
      .catch(() => undefined),
  ]

  await Promise.allSettled(tasks)
  await Promise.allSettled([...assetSet].map(async (url) => {
    const res = await fetch(url, { credentials: 'same-origin' }).catch(() => null)
    if (res && res.ok) await assets.put(url, res)
  }))
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    precacheShell().then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys()
    await Promise.all(names
      .filter(name => name.startsWith('cd-lib-') && !CURRENT.includes(name))
      .map(name => caches.delete(name)))
    await self.clients.claim()
  })())
})

async function trim(cacheName, max) {
  const cache = await caches.open(cacheName)
  const keys = await cache.keys()
  for (let i = 0; i < keys.length - max; i++) await cache.delete(keys[i])
}

async function matchFallback(cacheName, cacheKey, request) {
  const cache = await caches.open(cacheName)
  if (cacheKey) {
    const exact = await cache.match(cacheKey)
    if (exact) return exact
  }
  const byRequest = await cache.match(request, { ignoreSearch: true })
  if (byRequest) return byRequest
  return caches.match(request, { ignoreSearch: true })
}

async function networkFirst(request, cacheName, { isPage = false, cacheKey = '' } = {}) {
  try {
    const response = await fetch(request)
    if (response.ok && response.type === 'basic') {
      const cache = await caches.open(cacheName)
      const clean = withoutRedirect(response.clone())
      await cache.put(cacheKey || request, clean)
      return response
    }
    const cached = await matchFallback(cacheName, cacheKey, request)
    if (cached) return withoutRedirect(cached)
    return response
  }
  catch (error) {
    const cached = await matchFallback(cacheName, cacheKey, request)
    if (cached) return withoutRedirect(cached)
    if (isPage) {
      return new Response(OFFLINE_PAGE, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } })
    }
    throw error
  }
}

async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName)
  const cached = await cache.match(request) || await caches.match(request)
  if (cached && !(cached.type === 'opaque' && request.mode === 'cors')) return cached
  const response = await fetch(request)
  if (response.ok || response.type === 'opaque') {
    await cache.put(request, response.clone())
    if (cacheName === ASSETS && Math.random() < 0.05) trim(ASSETS, MAX_ASSETS)
  }
  return response
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return
  const url = new URL(request.url)

  if (url.origin === self.location.origin) {
    const path = url.pathname

    if (request.mode === 'navigate') {
      if (!isLibraryPath(path)) return
      const normalized = normalizePageUrl(request.url)
      const target = path.length > 1 && path.endsWith('/')
        ? new Request(normalized, { mode: 'same-origin', credentials: 'same-origin' })
        : request
      event.respondWith(networkFirst(target, PAGES, { isPage: true, cacheKey: normalized }))
      return
    }

    if (path.startsWith('/_library/') || (isLibraryPath(path) && path.endsWith('/_payload.json'))) {
      event.respondWith(networkFirst(request, DATA, { isPage: false, cacheKey: normalizeDataUrl(request.url) }))
      return
    }

    if (path.startsWith('/_nuxt/builds/')) {
      event.respondWith(networkFirst(request, ASSETS, { isPage: false, cacheKey: normalizeDataUrl(request.url) }))
      return
    }

    if (
      path.startsWith('/_nuxt/')
      || path.startsWith('/_ipx/')
      || path.startsWith('/images/')
      || path.startsWith('/icons/')
      || path.startsWith('/api/_nuxt_icon/')
      || path === '/favicon.svg'
      || path === '/favicon.ico'
      || path === '/manifest.webmanifest'
    ) {
      event.respondWith(cacheFirst(request, ASSETS))
    }
    return
  }

  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(cacheFirst(request, FONTS))
    return
  }

  if (url.hostname === 'raw.githubusercontent.com' || url.hostname === 'api.iconify.design') {
    event.respondWith(cacheFirst(request, ASSETS))
  }
})
