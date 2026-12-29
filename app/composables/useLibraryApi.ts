/**
 * Calls to the chanhdao-be library API (reading progress, bookmarks and
 * highlights) for signed-in readers. See chanhdao-be docs/library-api.md.
 *
 * Finished chapters are kept as finished lessons (chanhdao-be /api/courses): a
 * library book is a course, and its chapters are lessons with the same slugs.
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

export interface RemoteCompletions {
  courseSlug: string
  completedLessons: { lessonSlug: string, completedAt: string }[]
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

type Method = 'GET' | 'POST' | 'PUT' | 'DELETE'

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
      return await $fetch<T>(`${apiBaseUrl}/api${path}`, {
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

  const completionPath = (bookSlug: string, chapterSlug: string) =>
    `/courses/${encodeURIComponent(bookSlug)}/lessons/${encodeURIComponent(chapterSlug)}/complete`

  return {
    isConfigured,
    isAvailable,
    listProgress: () => request<RemoteReadingProgress[]>('/library/progress'),
    saveProgress: (bookSlug: string, body: SaveProgressBody) =>
      request<RemoteReadingProgress>(`/library/progress/${encodeURIComponent(bookSlug)}`, 'PUT', body),
    deleteProgress: (bookSlug: string) =>
      request<void>(`/library/progress/${encodeURIComponent(bookSlug)}`, 'DELETE'),
    listBookmarks: () => request<RemoteBookmark[]>('/library/bookmarks'),
    saveBookmark: (id: string, body: SaveBookmarkBody) =>
      request<RemoteBookmark>(`/library/bookmarks/${encodeURIComponent(id)}`, 'PUT', body),
    deleteBookmark: (id: string) =>
      request<void>(`/library/bookmarks/${encodeURIComponent(id)}`, 'DELETE'),
    listHighlights: () => request<RemoteHighlight[]>('/library/highlights'),
    saveHighlight: (id: string, body: SaveHighlightBody) =>
      request<RemoteHighlight>(`/library/highlights/${encodeURIComponent(id)}`, 'PUT', body),
    deleteHighlight: (id: string) =>
      request<void>(`/library/highlights/${encodeURIComponent(id)}`, 'DELETE'),
    listCompletions: (bookSlug: string) =>
      request<RemoteCompletions>(`/courses/${encodeURIComponent(bookSlug)}/completions`),
    saveCompletion: (bookSlug: string, chapterSlug: string) =>
      request<unknown>(completionPath(bookSlug, chapterSlug), 'POST'),
    deleteCompletion: (bookSlug: string, chapterSlug: string) =>
      request<void>(completionPath(bookSlug, chapterSlug), 'DELETE'),
  }
}
