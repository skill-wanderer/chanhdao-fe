/**
 * Offline reading for the Thư viện reader.
 *
 * A service worker (public/thu-vien-sw.js, scope /thu-vien) keeps every
 * library page the reader opens so it still opens without a connection.
 * downloadBook() saves a whole book ahead of time: every chapter page, its
 * data and the app files those pages need.
 *
 * Cache names must match the service worker.
 */
import type { LibraryBook } from '~/types/library'
import {
  LIBRARY_BASE_PATH,
  libraryBookDataUrl,
  libraryBookPath,
  libraryChapterDataUrl,
  libraryChapterPath,
  libraryIndexDataUrl,
  librarySearchDataUrl,
} from '~/types/library'

const SERVICE_WORKER_URL = '/thu-vien-sw.js'
const SERVICE_WORKER_SCOPE = LIBRARY_BASE_PATH
const CACHE_PAGES = 'cd-lib-pages-v1'
const CACHE_DATA = 'cd-lib-data-v1'
const CACHE_ASSETS = 'cd-lib-assets-v1'
const DOWNLOADS_KEY = 'cd-library-downloads'
const CONCURRENCY = 4

export interface DownloadedBook {
  at: number
  chapters: number
}

export function registerLibraryServiceWorker(): void {
  if (import.meta.dev || !import.meta.client || !('serviceWorker' in navigator)) return
  navigator.serviceWorker.register(SERVICE_WORKER_URL, { scope: SERVICE_WORKER_SCOPE }).catch((error) => {
    console.warn('Thư viện: service worker registration failed', error)
  })
}

async function cacheUrl(cache: Cache, url: string): Promise<boolean> {
  try {
    const response = await fetch(url, { cache: 'no-cache', credentials: 'same-origin' })
    if (!response.ok) return false
    await cache.put(url, response)
    return true
  }
  catch {
    return false
  }
}

/** App files (JS, CSS, fonts) a library page loads, read from its HTML. */
function assetUrls(html: string): string[] {
  const urls = new Set<string>()
  for (const match of html.matchAll(/(?:src|href)="(\/_nuxt\/[^"]+)"/g)) urls.add(match[1]!)
  return [...urls]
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
  const downloads = useLocalStorage<Record<string, DownloadedBook>>(DOWNLOADS_KEY, {}, { initOnMounted: true })
  const job = ref<{ book: string, done: number, total: number } | null>(null)
  const error = ref('')

  onMounted(() => {
    supported.value = !import.meta.dev && 'caches' in window && 'serviceWorker' in navigator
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
      const [pages, data, assets] = await Promise.all([caches.open(CACHE_PAGES), caches.open(CACHE_DATA), caches.open(CACHE_ASSETS)])

      await Promise.all([
        cacheUrl(pages, LIBRARY_BASE_PATH),
        cacheUrl(pages, libraryBookPath(book.slug)),
        cacheUrl(data, libraryIndexDataUrl()),
        cacheUrl(data, libraryBookDataUrl(book.slug)),
        cacheUrl(data, librarySearchDataUrl(book.slug)),
      ])

      // Every chapter page uses the same app files: read them from the first one.
      const first = chapters[0]
      if (first) {
        const response = await fetch(libraryChapterPath(book.slug, first.slug), { cache: 'no-cache' })
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        const buildId = (config.app as { buildId?: string }).buildId
        const files = [
          ...assetUrls(await response.text()),
          ...(buildId ? [`/_nuxt/builds/meta/${buildId}.json`, '/_nuxt/builds/latest.json'] : []),
        ]
        await Promise.all(files.map(url => cacheUrl(assets, url)))
      }

      let failed = 0
      await runPool(chapters, CONCURRENCY, async (chapter) => {
        const path = libraryChapterPath(book.slug, chapter.slug)
        const [page] = await Promise.all([
          cacheUrl(pages, path),
          cacheUrl(data, libraryChapterDataUrl(book.slug, chapter.slug)),
          cacheUrl(data, `${path}/_payload.json`),
        ])
        if (!page) failed++
        if (job.value) job.value.done++
      })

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

  return { supported, downloads, job, error, isDownloaded, downloadBook, removeBook }
}
