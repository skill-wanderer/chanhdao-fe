/**
 * Calls to the chanhdao-be library API (reading progress, bookmarks and
 * highlights) for signed-in readers. See chanhdao-be docs/library-api.md.
 */
import type { HighlightColor } from './useReaderHighlights'

export interface RemoteReadingProgress {
  bookSlug: string
  chapterSlug: string
  chapterTitle: string | null
  position: number
  percent: number
  readAt: string
  updatedAt: string
}

export interface RemoteBookmark {
  id: string
  bookSlug: string
  chapterSlug: string
  chapterTitle: string | null
  position: number
  excerpt: string | null
  createdAt: string
}

export interface RemoteHighlight {
  id: string
  bookSlug: string
  chapterSlug: string
  chapterTitle: string | null
  position: number
  startOffset: number
  endOffset: number
  text: string
  color: HighlightColor
  note: string | null
  createdAt: string
  editedAt: string
}

export interface SaveProgressBody {
  chapterSlug: string
  chapterTitle?: string
  position: number
  percent: number
  readAt: string
}

export interface SaveBookmarkBody {
  bookSlug: string
  chapterSlug: string
  chapterTitle?: string
  position: number
  excerpt?: string
  createdAt: string
}

export interface SaveHighlightBody {
  bookSlug: string
  chapterSlug: string
  chapterTitle?: string
  position: number
  startOffset: number
  endOffset: number
  text: string
  color: HighlightColor
  note?: string
  createdAt: string
  editedAt: string
}

type Method = 'GET' | 'PUT' | 'DELETE'

export function useLibraryApi() {
  const config = useRuntimeConfig()
  const apiBaseUrl = ((config.public.apiBaseUrl as string) || '').replace(/\/+$/, '')
  const { isAuthenticated, getAccessToken, refreshAccessToken } = useKeycloak()

  /** There is an API to sync with. */
  const isConfigured = Boolean(apiBaseUrl)
  /** Sync needs both a configured API and a signed-in reader. */
  const isAvailable = computed(() => isConfigured && isAuthenticated.value)

  async function request<T>(path: string, method: Method = 'GET', body?: object, retry = true): Promise<T> {
    // Renewed first if it ran out, e.g. when the reader comes back after a while.
    const token = isConfigured ? await getAccessToken() : null
    if (!token) {
      throw new Error('Library sync is not available')
    }

    try {
      // External API: Nitro's typed routes do not apply, so the type is ours.
      return await $fetch<T>(`${apiBaseUrl}/api/library${path}`, {
        method,
        body,
        headers: { Authorization: `Bearer ${token}` },
      }) as T
    }
    catch (error) {
      const status = (error as { response?: { status?: number } })?.response?.status
      if (retry && status === 401 && await refreshAccessToken()) {
        return request<T>(path, method, body, false)
      }
      throw error
    }
  }

  return {
    isConfigured,
    isAvailable,
    listProgress: () => request<RemoteReadingProgress[]>('/progress'),
    saveProgress: (bookSlug: string, body: SaveProgressBody) =>
      request<RemoteReadingProgress>(`/progress/${encodeURIComponent(bookSlug)}`, 'PUT', body),
    deleteProgress: (bookSlug: string) =>
      request<void>(`/progress/${encodeURIComponent(bookSlug)}`, 'DELETE'),
    listBookmarks: () => request<RemoteBookmark[]>('/bookmarks'),
    saveBookmark: (id: string, body: SaveBookmarkBody) =>
      request<RemoteBookmark>(`/bookmarks/${encodeURIComponent(id)}`, 'PUT', body),
    deleteBookmark: (id: string) =>
      request<void>(`/bookmarks/${encodeURIComponent(id)}`, 'DELETE'),
    listHighlights: () => request<RemoteHighlight[]>('/highlights'),
    saveHighlight: (id: string, body: SaveHighlightBody) =>
      request<RemoteHighlight>(`/highlights/${encodeURIComponent(id)}`, 'PUT', body),
    deleteHighlight: (id: string) =>
      request<void>(`/highlights/${encodeURIComponent(id)}`, 'DELETE'),
  }
}
