/**
 * Search in a whole book. The book's text is one file, loaded the first time
 * the reader searches and kept for the rest of the visit.
 */
import type { LibrarySearchData } from '~/types/library'
import type { SearchableText } from '~/utils/reader-text'
import { librarySearchDataUrl } from '~/types/library'
import { createSearchableText, searchIn } from '~/utils/reader-text'

export interface BookSearchResult {
  chapterSlug: string
  /** This is the nth place the words occur in the chapter, from 0. */
  nth: number
  before: string
  match: string
  after: string
}

export interface BookSearchGroup {
  chapterSlug: string
  chapterTitle: string
  total: number
  results: BookSearchResult[]
}

interface IndexedChapter {
  slug: string
  title: string
  text: SearchableText
}

const RESULTS_PER_CHAPTER = 30
const CONTEXT = 48

const books = new Map<string, Promise<IndexedChapter[]>>()

function loadBook(bookSlug: string): Promise<IndexedChapter[]> {
  let book = books.get(bookSlug)
  if (!book) {
    book = $fetch<LibrarySearchData>(librarySearchDataUrl(bookSlug)).then(data =>
      data.chapters.map(chapter => ({ slug: chapter.slug, title: chapter.title, text: createSearchableText(chapter.text) })))
    // Do not remember a failure: the reader may be back online next time.
    book.catch(() => books.delete(bookSlug))
    books.set(bookSlug, book)
  }
  return book
}

/** Text around a result, cut between words. */
function excerpt(raw: string, start: number, end: number) {
  const before = raw.slice(Math.max(0, start - CONTEXT), start)
  const after = raw.slice(end, end + CONTEXT * 2)
  return {
    before: start > CONTEXT ? `…${before.slice(before.indexOf(' ') + 1)}` : before,
    match: raw.slice(start, end),
    after: end + CONTEXT * 2 < raw.length ? `${after.slice(0, Math.max(after.lastIndexOf(' '), 0))}…` : after,
  }
}

export function useBookSearch(bookSlug: string) {
  const groups = ref<BookSearchGroup[]>([])
  const total = computed(() => groups.value.reduce((sum, group) => sum + group.total, 0))
  const status = ref<'idle' | 'loading' | 'done' | 'error'>('idle')
  let latest = 0

  async function search(query: string): Promise<void> {
    const run = ++latest
    if (query.trim().length < 2) {
      groups.value = []
      status.value = 'idle'
      return
    }

    status.value = 'loading'
    try {
      const chapters = await loadBook(bookSlug)
      if (run !== latest) return
      groups.value = chapters.flatMap((chapter) => {
        const spans = searchIn(chapter.text, query)
        if (!spans.length) return []
        return [{
          chapterSlug: chapter.slug,
          chapterTitle: chapter.title,
          total: spans.length,
          results: spans.slice(0, RESULTS_PER_CHAPTER).map((span, nth) => ({
            chapterSlug: chapter.slug,
            nth,
            ...excerpt(chapter.text.raw, span.start, span.end),
          })),
        }]
      })
      status.value = 'done'
    }
    catch {
      if (run === latest) status.value = 'error'
    }
  }

  return { groups, total, status, search }
}
