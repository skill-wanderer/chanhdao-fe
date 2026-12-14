/*
 * Service worker for the Thư viện reader (registered with scope /thu-vien by
 * app/composables/useLibraryOffline.ts). It only controls library pages, so
 * the rest of chanhdao.vn is unaffected.
 *
 * - Library pages and their data: network first, saved copy when offline.
 * - App files (/_nuxt), images and fonts: saved copy first.
 * - Pages never opened or downloaded: a short offline page.
 *
 * Cache names must match useLibraryOffline.ts. Bump the -v1 suffix to drop
 * old caches.
 */
const PAGES = 'cd-lib-pages-v1'
const DATA = 'cd-lib-data-v1'
const ASSETS = 'cd-lib-assets-v1'
const FONTS = 'cd-lib-fonts-v1'
const CURRENT = [PAGES, DATA, ASSETS, FONTS]
const MAX_ASSETS = 400

const OFFLINE_PAGE = `<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Đang ngoại tuyến | Thư viện Chánh Đạo</title>
<style>
body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#FCF8ED;color:#3E2F1B;font-family:Georgia,'Times New Roman',serif;padding:24px;box-sizing:border-box}
main{max-width:28rem;text-align:center}h1{font-size:1.5rem;margin:0 0 .75rem}p{line-height:1.7;color:#6B5B3E;margin:0 0 1.5rem}
a{display:inline-block;padding:.75rem 1.5rem;border-radius:999px;background:#B8860B;color:#fff;text-decoration:none;font-family:system-ui,sans-serif;font-weight:600}
</style></head><body><main>
<h1>Bạn đang ngoại tuyến</h1>
<p>Trang này chưa được lưu trên máy để đọc khi không có mạng. Hãy mở lại khi có kết nối, hoặc vào Thư viện để đọc những sách đã tải về.</p>
<a href="/thu-vien">Về Thư viện</a>
</main></body></html>`

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(PAGES)
      .then(cache => cache.add('/thu-vien').catch(() => undefined))
      .then(() => self.skipWaiting()),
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

/** Browsers refuse redirected responses for page loads; copy them first. */
function withoutRedirect(response) {
  if (!response || !response.redirected) return response
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers,
  })
}

async function trim(cacheName, max) {
  const cache = await caches.open(cacheName)
  const keys = await cache.keys()
  for (let i = 0; i < keys.length - max; i++) await cache.delete(keys[i])
}

async function networkFirst(request, cacheName, isPage) {
  try {
    const response = await fetch(request)
    if (response.ok && response.type === 'basic') {
      const cache = await caches.open(cacheName)
      await cache.put(request, response.clone())
    }
    return response
  }
  catch (error) {
    const cached = await caches.match(request, { ignoreSearch: true })
    if (cached) return withoutRedirect(cached)
    if (isPage) {
      return new Response(OFFLINE_PAGE, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } })
    }
    throw error
  }
}

async function cacheFirst(request, cacheName) {
  const cached = await caches.match(request)
  if (cached) return cached
  const response = await fetch(request)
  if (response.ok || response.type === 'opaque') {
    const cache = await caches.open(cacheName)
    await cache.put(request, response.clone())
    if (cacheName === ASSETS && Math.random() < 0.05) trim(ASSETS, MAX_ASSETS)
  }
  return response
}

function isLibraryPath(pathname) {
  return pathname === '/thu-vien' || pathname.startsWith('/thu-vien/')
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return
  const url = new URL(request.url)

  if (url.origin === self.location.origin) {
    const path = url.pathname

    if (request.mode === 'navigate') {
      if (isLibraryPath(path)) event.respondWith(networkFirst(request, PAGES, true))
      return
    }
    if (path.startsWith('/_library/') || (isLibraryPath(path) && path.endsWith('/_payload.json'))) {
      event.respondWith(networkFirst(request, DATA, false))
      return
    }
    if (path.startsWith('/_nuxt/builds/')) {
      event.respondWith(networkFirst(request, ASSETS, false))
      return
    }
    if (path.startsWith('/_nuxt/') || path.startsWith('/_ipx/') || path.startsWith('/images/') || path.startsWith('/icons/')
      || path === '/favicon.svg' || path === '/favicon.ico' || path === '/manifest.webmanifest') {
      event.respondWith(cacheFirst(request, ASSETS))
    }
    return
  }

  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(cacheFirst(request, FONTS))
  }
})
