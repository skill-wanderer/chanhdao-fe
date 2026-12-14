/**
 * Data loading and page setup shared by the Thư viện pages.
 *
 * Library data comes from small JSON files under /_library (built by
 * build/library), never from the course bundle, so a library page only
 * downloads the book or chapter it shows.
 */
import type { MaybeRefOrGetter } from 'vue'
import type { LibraryBook, LibraryChapter, LibraryIndex } from '~/types/library'
import { libraryBookDataUrl, libraryChapterDataUrl, libraryIndexDataUrl } from '~/types/library'

export function useLibraryIndex() {
  return useFetch<LibraryIndex>(libraryIndexDataUrl(), { key: 'library-index' })
}

export function useLibraryBook(bookSlug: string) {
  return useFetch<LibraryBook>(libraryBookDataUrl(bookSlug), { key: `library-book:${bookSlug}` })
}

/** Loads a chapter, and the next one whenever `chapterSlug` changes. */
export function useLibraryChapter(bookSlug: string, chapterSlug: MaybeRefOrGetter<string>) {
  return useFetch<LibraryChapter>(() => libraryChapterDataUrl(bookSlug, toValue(chapterSlug)), {
    key: () => `library-chapter:${bookSlug}:${toValue(chapterSlug)}`,
  })
}

/** Makes library pages installable as an app and readable offline. */
export function useLibraryApp() {
  useHead({
    link: [
      { rel: 'manifest', href: '/manifest.webmanifest', key: 'manifest' },
      { rel: 'apple-touch-icon', href: '/icons/apple-touch-icon.png', key: 'apple-touch-icon' },
    ],
    meta: [
      { name: 'mobile-web-app-capable', content: 'yes', key: 'mobile-web-app-capable' },
      { name: 'apple-mobile-web-app-capable', content: 'yes', key: 'apple-mobile-web-app-capable' },
      { name: 'apple-mobile-web-app-title', content: 'Chánh Đạo', key: 'apple-mobile-web-app-title' },
      { name: 'apple-mobile-web-app-status-bar-style', content: 'default', key: 'apple-mobile-web-app-status-bar-style' },
    ],
  })

  onMounted(registerLibraryServiceWorker)
}

export function formatReadingTime(minutes: number): string {
  if (minutes < 60) return `${minutes} phút`
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  return rest ? `${hours} giờ ${rest} phút` : `${hours} giờ`
}

export function formatRelativeDate(timestamp: number): string {
  const diff = Date.now() - timestamp
  const minute = 60_000
  const hour = 60 * minute
  const day = 24 * hour
  if (diff < minute) return 'vừa xong'
  if (diff < hour) return `${Math.floor(diff / minute)} phút trước`
  if (diff < day) return `${Math.floor(diff / hour)} giờ trước`
  if (diff < 7 * day) return `${Math.floor(diff / day)} ngày trước`
  return new Date(timestamp).toLocaleDateString('vi-VN')
}
