/**
 * Finding books on the Thư viện shelf: search, category, author and translator
 * filters, sort orders, and the shelf's address
 * (/thu-vien?q=…&the-loai=…&tac-gia=…&dich-gia=…&sap-xep=…).
 *
 * Plain functions, so the shelf, the author and category pages and the site
 * search find books the same way, and tests can run them without Nuxt.
 */
import type { LibraryBookSummary, LibraryCategory, LibraryContributor } from '~/types/library'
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
  /** Slug of someone credited as an author (see LibraryCreditKind); '' for everyone. */
  author: string
  /** Slug of someone credited as a translator; '' for everyone. */
  translator: string
  sort: LibrarySortKey
}

export const EMPTY_LIBRARY_SHELF_FILTER: Readonly<LibraryShelfFilter> = { query: '', category: '', author: '', translator: '', sort: 'de-xuat' }

/**
 * How the shelf files a credit: "translator" for a role that names a
 * translation ("Việt dịch", "Biên dịch", "Cẩn dịch"), "author" for everything
 * else: the author (no role), and compilers and editors ("Hội tập", "Biên tập").
 */
export type LibraryCreditKind = 'author' | 'translator'

export function isLibraryTranslatorRole(role: string | undefined): boolean {
  return Boolean(role && /dịch/i.test(role.normalize('NFC')))
}

export function libraryCreditKind(person: LibraryContributor): LibraryCreditKind {
  return isLibraryTranslatorRole(person.role) ? 'translator' : 'author'
}

export interface LibraryShelfAuthor {
  slug: string
  name: string
  /** Books that credit them. */
  count: number
}

export interface LibraryShelfCounts {
  /** Books that pass the search, author and translator filters, whatever their category: the "Tất cả" count. */
  all: number
  /** Per category slug: books that pass the search, author and translator filters. */
  categories: Map<string, number>
  /** Per author slug: books that credit them as an author and pass the search, category and translator filters. */
  authors: Map<string, number>
  /** Per translator slug: books that credit them as a translator and pass the search, category and author filters. */
  translators: Map<string, number>
}

// ---- The shelf's address ----

const PARAMS = { query: 'q', category: 'the-loai', author: 'tac-gia', translator: 'dich-gia', sort: 'sap-xep' } as const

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
    translator: firstValue(query[PARAMS.translator]),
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
  if (filter.translator) query[PARAMS.translator] = filter.translator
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

/** Whether a book credits someone: in any role, or with `kind`, only as an author or only as a translator. */
export function hasLibraryAuthor(book: LibraryBookSummary, author: string, kind?: LibraryCreditKind): boolean {
  return Boolean(book.authors?.some(person => person.slug === author && (!kind || libraryCreditKind(person) === kind)))
}

/** The slugs a book credits as `kind`, each once. */
function creditedSlugs(book: LibraryBookSummary, kind: LibraryCreditKind): Set<string> {
  return new Set((book.authors ?? []).filter(person => libraryCreditKind(person) === kind).map(person => person.slug))
}

type ShelfFacet = 'category' | 'author' | 'translator'

/** Whether a book passes the category, author and translator filters, leaving out `skip`. */
function passesFacets(book: LibraryBookSummary, filter: Partial<LibraryShelfFilter>, skip?: ShelfFacet): boolean {
  if (skip !== 'category' && filter.category && !hasLibraryCategory(book, filter.category)) return false
  if (skip !== 'author' && filter.author && !hasLibraryAuthor(book, filter.author, 'author')) return false
  if (skip !== 'translator' && filter.translator && !hasLibraryAuthor(book, filter.translator, 'translator')) return false
  return true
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
    if (!passesFacets(book, filter)) return
    const score = libraryBookScore(book, words)
    if (score) ranked.push({ book, order, score })
  })
  const compare = ORDERS[filter.sort ?? EMPTY_LIBRARY_SHELF_FILTER.sort] ?? ORDERS['de-xuat']
  return ranked.sort((a, b) => compare(a, b) || a.order - b.order).map(item => item.book)
}

/** How many books each category, author and translator would show, given the rest of the filter. */
export function libraryShelfCounts(books: LibraryBookSummary[], filter: Partial<LibraryShelfFilter>): LibraryShelfCounts {
  const words = librarySearchWords(filter.query ?? '')
  const add = (counts: Map<string, number>, slug: string) => counts.set(slug, (counts.get(slug) ?? 0) + 1)

  let all = 0
  const categories = new Map<string, number>()
  const authors = new Map<string, number>()
  const translators = new Map<string, number>()
  for (const book of books) {
    if (!libraryBookScore(book, words)) continue
    if (passesFacets(book, filter, 'category')) {
      all++
      for (const category of book.categories ?? []) add(categories, category.slug)
    }
    if (passesFacets(book, filter, 'author')) {
      for (const slug of creditedSlugs(book, 'author')) add(authors, slug)
    }
    if (passesFacets(book, filter, 'translator')) {
      for (const slug of creditedSlugs(book, 'translator')) add(translators, slug)
    }
  }
  return { all, categories, authors, translators }
}

/**
 * People credited on the books, those with the most books first, then by name:
 * everyone, or with `kind`, only the authors or only the translators, each
 * counted by the books that credit them that way.
 */
export function libraryShelfAuthors(books: LibraryBookSummary[], kind?: LibraryCreditKind): LibraryShelfAuthor[] {
  const authors = new Map<string, LibraryShelfAuthor>()
  for (const book of books) {
    const seen = new Set<string>()
    for (const person of book.authors ?? []) {
      if (seen.has(person.slug) || (kind && libraryCreditKind(person) !== kind)) continue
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
