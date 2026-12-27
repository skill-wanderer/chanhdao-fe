/**
 * Offline reading for the Thư viện reader.
 *
 * A service worker (public/thu-vien-sw.js, scope /) keeps every library page
 * the reader opens so it still opens without a connection. downloadBook()
 * saves a whole book ahead of time: the library index and book pages, every
 * chapter page and its data/payload, app JS/CSS bundles, cover art, and fonts.
 *
 * Cache names must match public/thu-vien-sw.js.
 */
import type { LibraryBook, LibraryIndex } from '~/types/library'
import {
  LIBRARY_BASE_PATH,
  libraryBookDataUrl,
  libraryBookPath,
  libraryChapterDataUrl,
  libraryChapterPath,
  libraryIndexDataUrl,
  librarySearchDataUrl,
} from '~/types/library'
import { READER_SETTINGS_KEY } from '~/composables/useReaderSettings'

const SERVICE_WORKER_URL = '/thu-vien-sw.js'
const SERVICE_WORKER_SCOPE = '/'
const CACHE_PAGES = 'cd-lib-pages-v2'
const CACHE_DATA = 'cd-lib-data-v2'
const CACHE_ASSETS = 'cd-lib-assets-v2'
const CACHE_FONTS = 'cd-lib-fonts-v2'
const DOWNLOADS_KEY = 'cd-library-downloads'
const CONCURRENCY = 4

const BASE_GOOGLE_FONTS = [
  'https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;0,600;0,700&family=Inter:wght@300;400;500;600;700;800;900&display=swap',
  'https://fonts.googleapis.com/css2?family=Literata:ital,opsz,wght@0,7..72,400;0,7..72,700;1,7..72,400&display=swap',
  'https://fonts.googleapis.com/css2?family=Noto+Serif:ital,wght@0,400;0,700;1,400&display=swap',
]

export interface DownloadedBook {
  at: number
  chapters: number
}

let swRegistrationPromise: Promise<ServiceWorkerRegistration | null> | null = null

export function registerLibraryServiceWorker(): Promise<ServiceWorkerRegistration | null> {
  if (import.meta.dev || !import.meta.client || !('serviceWorker' in navigator)) {
    return Promise.resolve(null)
  }
  if (!swRegistrationPromise) {
    swRegistrationPromise = (async () => {
      try {
        // Remove legacy /thu-vien-scoped SW so it never shadows the root-scoped SW.
        const registrations = await navigator.serviceWorker.getRegistrations()
        await Promise.all(
          registrations
            .filter((reg) => {
              const path = new URL(reg.scope).pathname
              return path === '/thu-vien' || path === '/thu-vien/'
            })
            .map(reg => reg.unregister().catch(() => false)),
        )
        return await navigator.serviceWorker.register(SERVICE_WORKER_URL, { scope: SERVICE_WORKER_SCOPE })
      }
      catch (error) {
        console.warn('Thư viện: service worker registration failed', error)
        return null
      }
    })()
  }
  return swRegistrationPromise
}

function withoutRedirect(response: Response): Response {
  if (!response.redirected) return response
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers,
  })
}

async function cacheUrl(cache: Cache, url: string, { stripRedirect = false }: { stripRedirect?: boolean } = {}): Promise<boolean> {
  try {
    const response = await fetch(url, { cache: 'no-cache', credentials: 'same-origin' })
    if (!response.ok) return false
    await cache.put(url, stripRedirect ? withoutRedirect(response) : response)
    return true
  }
  catch {
    return false
  }
}

async function fetchAndCacheHtml(cache: Cache, url: string): Promise<string | null> {
  try {
    const response = await fetch(url, { cache: 'no-cache', credentials: 'same-origin' })
    if (!response.ok) return null
    const clean = withoutRedirect(response)
    const html = await clean.clone().text()
    await cache.put(url, clean)
    return html
  }
  catch {
    return null
  }
}

async function cacheExternalImage(cache: Cache, url: string): Promise<boolean> {
  if (!url) return false
  if (url.startsWith('/') && !url.startsWith('//')) {
    return cacheUrl(cache, url)
  }
  try {
    const response = await fetch(url, { mode: 'cors' })
    if (response.ok) {
      await cache.put(url, response)
      return true
    }
  }
  catch {
    // Fall back to opaque no-cors response if CORS headers are absent.
  }
  try {
    const opaque = await fetch(url, { mode: 'no-cors' })
    if (opaque.type === 'opaque' || opaque.ok) {
      await cache.put(url, opaque)
      return true
    }
  }
  catch {
    // Ignore unreachable third-party artwork.
  }
  return false
}

/** App files (JS, CSS, fonts) a library page loads, read from its HTML. */
function assetUrls(html: string): string[] {
  const urls = new Set<string>()
  for (const match of html.matchAll(/(?:src|href)="(\/_nuxt\/[^"]+)"/g)) urls.add(match[1]!)
  return [...urls]
}

function imageUrlsFromHtml(html: string): string[] {
  const urls = new Set<string>()
  for (const match of html.matchAll(/<img[^>]+src="([^"]+)"/g)) urls.add(match[1]!)
  return [...urls]
}

function fontUrlsFromCss(css: string): string[] {
  const urls = new Set<string>()
  // Prioritize Vietnamese and Latin font subsets so offline typography works without bloating cache.
  const blocks = css.split(/\/\*\s*([a-z-]+)\s*\*\//i)
  if (blocks.length > 2) {
    for (let i = 1; i < blocks.length; i += 2) {
      const subset = blocks[i]?.toLowerCase() ?? ''
      const body = blocks[i + 1] ?? ''
      if (subset === 'vietnamese' || subset === 'latin' || subset === 'latin-ext') {
        for (const match of body.matchAll(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/g)) {
          urls.add(match[1]!)
        }
      }
    }
  }
  if (!urls.size) {
    for (const match of css.matchAll(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/g)) {
      urls.add(match[1]!)
    }
  }
  return [...urls]
}

async function cacheGoogleFonts(fontCache: Cache): Promise<void> {
  const urls = new Set<string>([BASE_GOOGLE_FONTS[0]!])
  try {
    const saved = JSON.parse(localStorage.getItem(READER_SETTINGS_KEY) || '{}') as { font?: string }
    if (saved.font === 'literata') urls.add(BASE_GOOGLE_FONTS[1]!)
    if (saved.font === 'noto') urls.add(BASE_GOOGLE_FONTS[2]!)
  }
  catch {
    // ignore
  }
  // Also pre-cache Literata & Noto Serif stylesheets/subsets so font switching works offline.
  for (const fontUrl of BASE_GOOGLE_FONTS) urls.add(fontUrl)

  const fontFiles = new Set<string>()
  await Promise.allSettled([...urls].map(async (cssUrl) => {
    const response = await fetch(cssUrl).catch(() => null)
    if (!response || !response.ok) return
    const css = await response.clone().text()
    await fontCache.put(cssUrl, response)
    for (const fontFile of fontUrlsFromCss(css)) fontFiles.add(fontFile)
  }))

  await runPool([...fontFiles], CONCURRENCY, async (fontFile) => {
    const res = await fetch(fontFile).catch(() => null)
    if (res && res.ok) await fontCache.put(fontFile, res)
  })
}

async function runPool<T>(items: T[], limit: number, task: (item: T) => Promise<void>): Promise<void> {
  let next = 0
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) {
      const item = items[next++]!
      await task(item)
    }
  })
  await Promise.all(workers)
}

export function useLibraryOffline() {
  const config = useRuntimeConfig()
  const supported = ref(false)
  const isOnline = ref(true)
  const downloads = useLocalStorage<Record<string, DownloadedBook>>(DOWNLOADS_KEY, {}, { initOnMounted: true })
  const job = ref<{ book: string, done: number, total: number } | null>(null)
  const error = ref('')

  async function verifyDownloads(): Promise<void> {
    if (import.meta.dev || !('caches' in window)) return
    const slugs = Object.keys(downloads.value)
    if (!slugs.length) return
    try {
      const dataCache = await caches.open(CACHE_DATA)
      const valid: Record<string, DownloadedBook> = {}
      let changed = false
      for (const slug of slugs) {
        const hit = await dataCache.match(libraryBookDataUrl(slug))
        if (hit) valid[slug] = downloads.value[slug]!
        else changed = true
      }
      if (changed) downloads.value = valid
    }
    catch {
      // ignore
    }
  }

  onMounted(() => {
    supported.value = !import.meta.dev && 'caches' in window && 'serviceWorker' in navigator
    isOnline.value = navigator.onLine
    window.addEventListener('online', () => { isOnline.value = true })
    window.addEventListener('offline', () => { isOnline.value = false })
    void verifyDownloads()
  })

  function isDownloaded(bookSlug: string): boolean {
    return Boolean(downloads.value[bookSlug])
  }

  async function downloadBook(book: LibraryBook): Promise<boolean> {
    if (!supported.value || job.value) return false
    error.value = ''
    const chapters = book.chapters
    job.value = { book: book.slug, done: 0, total: chapters.length }

    try {
      await registerLibraryServiceWorker()
      await Promise.race([
        navigator.serviceWorker.ready.catch(() => undefined),
        new Promise(resolve => setTimeout(resolve, 2000)),
      ])

      const [pages, data, assets, fonts] = await Promise.all([
        caches.open(CACHE_PAGES),
        caches.open(CACHE_DATA),
        caches.open(CACHE_ASSETS),
        caches.open(CACHE_FONTS),
      ])

      const bookPagePath = libraryBookPath(book.slug)
      const firstChapter = chapters[0]
      const firstChapterPath = firstChapter ? libraryChapterPath(book.slug, firstChapter.slug) : ''

      // Fetch shell pages once and gather JS/CSS chunks for both default and reader layouts.
      const [indexHtml, bookHtml, firstChapterHtml] = await Promise.all([
        fetchAndCacheHtml(pages, LIBRARY_BASE_PATH),
        fetchAndCacheHtml(pages, bookPagePath),
        firstChapterPath ? fetchAndCacheHtml(pages, firstChapterPath) : Promise.resolve(null),
      ])

      if (!bookHtml || (firstChapter && !firstChapterHtml)) {
        throw new Error('Could not cache shell pages')
      }

      const [indexJsonRes, bookJsonOk, searchJsonOk, indexPayloadOk, bookPayloadOk] = await Promise.all([
        fetch(libraryIndexDataUrl(), { cache: 'no-cache', credentials: 'same-origin' }).catch(() => null),
        cacheUrl(data, libraryBookDataUrl(book.slug)),
        cacheUrl(data, librarySearchDataUrl(book.slug)),
        cacheUrl(data, `${LIBRARY_BASE_PATH}/_payload.json`),
        cacheUrl(data, `${bookPagePath}/_payload.json`),
      ])

      let indexData: LibraryIndex | null = null
      if (indexJsonRes && indexJsonRes.ok) {
        indexData = await indexJsonRes.clone().json().catch(() => null)
        await data.put(libraryIndexDataUrl(), indexJsonRes)
      }

      if (!bookJsonOk || !searchJsonOk || !indexPayloadOk || !bookPayloadOk) {
        throw new Error('Could not cache book metadata')
      }

      const buildId = (config.app as { buildId?: string }).buildId
      const collectedAssets = new Set<string>([
        ...(indexHtml ? assetUrls(indexHtml) : []),
        ...assetUrls(bookHtml),
        ...(firstChapterHtml ? assetUrls(firstChapterHtml) : []),
        '/manifest.webmanifest',
        '/favicon.svg',
        '/icons/app-192.png',
        '/icons/app-512.png',
        '/icons/apple-touch-icon.png',
        '/_nuxt/builds/latest.json',
        ...(buildId ? [`/_nuxt/builds/meta/${buildId}.json`] : []),
      ])

      const assetResults = await Promise.all(
        [...collectedAssets].map(url => cacheUrl(assets, url)),
      )
      if (assetResults.some(ok => !ok)) {
        throw new Error('Could not cache app bundles')
      }

      // Best-effort cover artwork & fonts (never block offline reading if third-party host fails).
      const coverSet = new Set<string>()
      if (book.cover) coverSet.add(book.cover)
      for (const summary of indexData?.books ?? []) {
        if (summary.cover) coverSet.add(summary.cover)
        if (summary.thumb) coverSet.add(summary.thumb)
      }
      await Promise.allSettled([
        ...[...coverSet].map(url => cacheExternalImage(assets, url)),
        cacheGoogleFonts(fonts),
      ])

      let failed = 0
      const chapterImages = new Set<string>()
      await runPool(chapters, CONCURRENCY, async (chapter, ) => {
        const path = libraryChapterPath(book.slug, chapter.slug)
        const dataUrl = libraryChapterDataUrl(book.slug, chapter.slug)
        const payloadUrl = `${path}/_payload.json`

        const pagePromise = chapter.slug === firstChapter?.slug
          ? Promise.resolve(true)
          : cacheUrl(pages, path, { stripRedirect: true })

        const dataPromise = fetch(dataUrl, { cache: 'no-cache', credentials: 'same-origin' })
          .then(async (res) => {
            if (!res.ok) return false
            const json = await res.clone().json().catch(() => null) as { html?: string } | null
            if (json?.html) {
              for (const img of imageUrlsFromHtml(json.html)) chapterImages.add(img)
            }
            await data.put(dataUrl, res)
            return true
          })
          .catch(() => false)

        const payloadPromise = cacheUrl(data, payloadUrl)

        const [pageOk, dataOk, payloadOk] = await Promise.all([pagePromise, dataPromise, payloadPromise])
        if (!pageOk || !dataOk || !payloadOk) failed++
        if (job.value) job.value.done++
      })

      if (chapterImages.size) {
        await runPool([...chapterImages], CONCURRENCY, async (imgUrl) => {
          await cacheExternalImage(assets, imgUrl)
        })
      }

      if (failed) {
        error.value = `Chưa tải được ${failed} chương. Hãy thử lại khi mạng ổn định.`
        return false
      }

      downloads.value = { ...downloads.value, [book.slug]: { at: Date.now(), chapters: chapters.length } }
      return true
    }
    catch {
      error.value = 'Không tải được sách. Hãy kiểm tra kết nối mạng rồi thử lại.'
      return false
    }
    finally {
      job.value = null
    }
  }

  async function removeBook(bookSlug: string): Promise<void> {
    if (!('caches' in window)) return
    const prefixes = [libraryBookPath(bookSlug), `/_library/books/${bookSlug}`, `/_library/search/${bookSlug}`]
    for (const name of [CACHE_PAGES, CACHE_DATA]) {
      const cache = await caches.open(name)
      for (const request of await cache.keys()) {
        const path = new URL(request.url).pathname
        if (prefixes.some(prefix => path === prefix || path.startsWith(`${prefix}/`) || path.startsWith(`${prefix}.`))) {
          await cache.delete(request)
        }
      }
    }
    const { [bookSlug]: _removed, ...rest } = downloads.value
    downloads.value = rest
  }

  return { supported, isOnline, downloads, job, error, isDownloaded, downloadBook, removeBook }
}
