/**
 * Finding books on the Thư viện shelf: search, category and author filters,
 * sort orders, and the shelf's address (/thu-vien?q=…&the-loai=…&tac-gia=…&sap-xep=…).
 *
 * Plain functions, so the shelf, the author and category pages and the site
 * search find books the same way, and tests can run them without Nuxt.
 */
import type { LibraryBookSummary, LibraryCategory } from '~/types/library'
import { foldSearchText } from './reader-text'

export type LibrarySortKey = 'de-xuat' | 'moi-them' | 'ten' | 'ngan' | 'dai'

export const LIBRARY_SORTS: readonly { value: LibrarySortKey, label: string }[] = [
  { value: 'de-xuat', label: 'Đề xuất' },
  { value: 'moi-them', label: 'Mới thêm gần đây' },
  { value: 'ten', label: 'Tên sách A – Z' },
  { value: 'ngan', label: 'Sách ngắn trước' },
  { value: 'dai', label: 'Sách dài trước' },
]

export interface LibraryShelfFilter {
  /** What the reader typed in the search box. */
  query: string
  /** Category slug; '' for every category. */
  category: string
  /** Author slug; '' for everyone. */
  author: string
  sort: LibrarySortKey
}

export const EMPTY_LIBRARY_SHELF_FILTER: Readonly<LibraryShelfFilter> = { query: '', category: '', author: '', sort: 'de-xuat' }

export interface LibraryShelfAuthor {
  slug: string
  name: string
  /** Books that credit them. */
  count: number
}

export interface LibraryShelfCounts {
  /** Books that pass the search and author filter, whatever their category: the "Tất cả" count. */
  all: number
  /** Per category slug: books that pass the search and author filter. */
  categories: Map<string, number>
  /** Per author slug: books that pass the search and category filter. */
  authors: Map<string, number>
}

// ---- The shelf's address ----

const PARAMS = { query: 'q', category: 'the-loai', author: 'tac-gia', sort: 'sap-xep' } as const

/** Query parameters the shelf owns; any others in its address are left alone. */
export const LIBRARY_SHELF_PARAMS: readonly string[] = Object.values(PARAMS)

function firstValue(value: unknown): string {
  const item = Array.isArray(value) ? value[0] : value
  return typeof item === 'string' ? item.trim() : ''
}

function isSortKey(value: string): value is LibrarySortKey {
  return LIBRARY_SORTS.some(sort => sort.value === value)
}

/** The filter a shelf address asks for. An unknown sort order falls back to the default. */
export function parseLibraryShelfQuery(query: Record<string, unknown>): LibraryShelfFilter {
  const sort = firstValue(query[PARAMS.sort])
  return {
    query: firstValue(query[PARAMS.query]),
    category: firstValue(query[PARAMS.category]),
    author: firstValue(query[PARAMS.author]),
    sort: isSortKey(sort) ? sort : EMPTY_LIBRARY_SHELF_FILTER.sort,
  }
}

/** Query parameters for a filter. Defaults are left out, so the whole shelf is plain /thu-vien. */
export function libraryShelfQuery(filter: Partial<LibraryShelfFilter>): Record<string, string> {
  const query: Record<string, string> = {}
  const text = filter.query?.trim()
  if (text) query[PARAMS.query] = text
  if (filter.category) query[PARAMS.category] = filter.category
  if (filter.author) query[PARAMS.author] = filter.author
  if (filter.sort && filter.sort !== EMPTY_LIBRARY_SHELF_FILTER.sort) query[PARAMS.sort] = filter.sort
  return query
}

// ---- Search ----

const LETTER_OR_DIGIT = /[\p{L}\p{N}]/u

/** The words of a search, folded: "Thủ-Lăng  Nghiêm" gives ['thu', 'lang', 'nghiem']. */
export function librarySearchWords(query: string): string[] {
  return foldSearchText(query).split(/[^\p{L}\p{N}]+/u).filter(Boolean)
}

/** Whether `text` has a word that starts with `word`: "an" is in "an lac" but not in "chan". */
function hasWordStart(text: string, word: string): boolean {
  for (let at = text.indexOf(word); at !== -1; at = text.indexOf(word, at + 1)) {
    if (at === 0 || !LETTER_OR_DIGIT.test(text[at - 1]!)) return true
  }
  return false
}

interface SearchFields {
  title: string
  people: string
  rest: string
}

const searchFieldsCache = new WeakMap<LibraryBookSummary, SearchFields>()

function searchFields(book: LibraryBookSummary): SearchFields {
  let fields = searchFieldsCache.get(book)
  if (!fields) {
    const fold = (parts: (string | undefined)[]) => foldSearchText(parts.filter(Boolean).join(' '))
    fields = {
      title: fold([book.title, book.volume]),
      people: fold([book.author, ...(book.authors ?? []).map(person => person.name)]),
      rest: fold([book.series, ...(book.categories ?? []).map(category => category.name), book.description]),
    }
    searchFieldsCache.set(book, fields)
  }
  return fields
}

/**
 * How well a book matches search words, accents optional ("tinh do" finds
 * "Tịnh Độ"). 0 when a word is not at the start of a word in the book's
 * title, credits, series, categories or description; more when the words are
 * in the title, then in the credits. No words: every book scores 1.
 */
export function libraryBookScore(book: LibraryBookSummary, words: string[]): number {
  if (!words.length) return 1
  const { title, people, rest } = searchFields(book)
  let score = 0
  for (const word of words) {
    if (hasWordStart(title, word)) score += 3
    else if (hasWordStart(people, word)) score += 2
    else if (hasWordStart(rest, word)) score += 1
    else return 0
  }
  // The words together, in order, in the title.
  return words.length > 1 && hasWordStart(title, words.join(' ')) ? score + words.length : score
}

// ---- Filters and sort ----

export function hasLibraryCategory(book: LibraryBookSummary, category: string): boolean {
  return Boolean(book.categories?.some(item => item.slug === category))
}

export function hasLibraryAuthor(book: LibraryBookSummary, author: string): boolean {
  return Boolean(book.authors?.some(person => person.slug === author))
}

let collator: Intl.Collator | undefined

/** Vietnamese alphabetical order, numbers by value: "Quyển 2" before "Quyển 10". */
function compareNames(a: string, b: string): number {
  collator ??= new Intl.Collator('vi', { numeric: true, sensitivity: 'base' })
  return collator.compare(a, b)
}

interface RankedBook {
  book: LibraryBookSummary
  /** Place on the shelf as app/data/library.ts orders it. */
  order: number
  score: number
}

const ORDERS: Record<LibrarySortKey, (a: RankedBook, b: RankedBook) => number> = {
  // Best search matches first; without a search, the shelf's own order.
  'de-xuat': (a, b) => b.score - a.score,
  'moi-them': (a, b) => (b.book.addedAt ?? '').localeCompare(a.book.addedAt ?? ''),
  'ten': (a, b) => compareNames(a.book.title, b.book.title),
  'ngan': (a, b) => a.book.minutes - b.book.minutes,
  'dai': (a, b) => b.book.minutes - a.book.minutes,
}

/** The books that pass a filter, in its sort order. Ties keep the shelf's order. */
export function filterLibraryShelf(books: LibraryBookSummary[], filter: Partial<LibraryShelfFilter>): LibraryBookSummary[] {
  const words = librarySearchWords(filter.query ?? '')
  const ranked: RankedBook[] = []
  books.forEach((book, order) => {
    if (filter.category && !hasLibraryCategory(book, filter.category)) return
    if (filter.author && !hasLibraryAuthor(book, filter.author)) return
    const score = libraryBookScore(book, words)
    if (score) ranked.push({ book, order, score })
  })
  const compare = ORDERS[filter.sort ?? EMPTY_LIBRARY_SHELF_FILTER.sort] ?? ORDERS['de-xuat']
  return ranked.sort((a, b) => compare(a, b) || a.order - b.order).map(item => item.book)
}

/** How many books each category and each author would show, given the rest of the filter. */
export function libraryShelfCounts(books: LibraryBookSummary[], filter: Partial<LibraryShelfFilter>): LibraryShelfCounts {
  const words = librarySearchWords(filter.query ?? '')
  const found = books.filter(book => libraryBookScore(book, words) > 0)
  const byAuthor = filter.author ? found.filter(book => hasLibraryAuthor(book, filter.author!)) : found
  const byCategory = filter.category ? found.filter(book => hasLibraryCategory(book, filter.category!)) : found

  const categories = new Map<string, number>()
  for (const book of byAuthor) {
    for (const category of book.categories ?? []) categories.set(category.slug, (categories.get(category.slug) ?? 0) + 1)
  }
  const authors = new Map<string, number>()
  for (const book of byCategory) {
    for (const slug of new Set((book.authors ?? []).map(person => person.slug))) authors.set(slug, (authors.get(slug) ?? 0) + 1)
  }
  return { all: byAuthor.length, categories, authors }
}

/** Everyone credited on the books, those with the most books first, then by name. */
export function libraryShelfAuthors(books: LibraryBookSummary[]): LibraryShelfAuthor[] {
  const authors = new Map<string, LibraryShelfAuthor>()
  for (const book of books) {
    const seen = new Set<string>()
    for (const person of book.authors ?? []) {
      if (seen.has(person.slug)) continue
      seen.add(person.slug)
      const entry = authors.get(person.slug)
      if (entry) entry.count++
      else authors.set(person.slug, { slug: person.slug, name: person.name, count: 1 })
    }
  }
  return [...authors.values()].sort((a, b) => b.count - a.count || compareNames(a.name, b.name))
}

/** The categories books are in, in the order of `known` (the library index), then any others. */
export function libraryShelfCategories(books: LibraryBookSummary[], known: LibraryCategory[] = []): LibraryCategory[] {
  const categories = new Map(known.map(category => [category.slug, category]))
  for (const book of books) {
    for (const category of book.categories ?? []) {
      if (!categories.has(category.slug)) categories.set(category.slug, category)
    }
  }
  const used = new Set(books.flatMap(book => book.categories?.map(category => category.slug) ?? []))
  return [...categories.values()].filter(category => used.has(category.slug))
}

/** What someone did across books, in credit order; a credit without a role counts as "Tác giả". */
export function libraryAuthorRoles(books: LibraryBookSummary[], author: string): string[] {
  const roles = new Set<string>()
  for (const book of books) {
    for (const person of book.authors ?? []) {
      if (person.slug === author) roles.add(person.role || 'Tác giả')
    }
  }
  return [...roles]
}
