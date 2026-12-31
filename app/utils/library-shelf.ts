/**
 * Finding books on the Thư viện shelf: search, category and author filters,
 * books to listen to, sort orders, the works a list shows (the volumes of a
 * series are one work), and the shelf's address
 * (/thu-vien?q=…&the-loai=…&tac-gia=…&nghe=1&sap-xep=…).
 *
 * Plain functions, so the shelf, the author and category pages and the site
 * search find books the same way, and tests can run them without Nuxt.
 */
import type { LibraryBookMarks, LibraryBookSummary, LibraryCategory } from '~/types/library'
import { LIBRARY_BASE_PATH } from '../types/library'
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
  /** Slug of someone on the credit line, whatever they did: author, translator, editor…; '' for everyone. */
  author: string
  /** Only books that can be listened to. */
  listen: boolean
  sort: LibrarySortKey
}

export const EMPTY_LIBRARY_SHELF_FILTER: Readonly<LibraryShelfFilter> = { query: '', category: '', author: '', listen: false, sort: 'de-xuat' }

/**
 * One entry in a list of books: a book, or all the volumes of a series
 * together. Books with the same `series` and a `volume` each are volumes of one
 * work, whoever translated each of them. Only when two people each have a
 * volume of the same number are they two translations, and each person's
 * volumes a work of their own. A series without volumes, such as the
 * translations of Kinh Kim Cang, is several works.
 */
export interface LibraryWork {
  /** The same for a work whatever the filter. */
  key: string
  /** The series when there are several volumes, else the book's own title. */
  title: string
  /** Its books that pass the filter, in shelf order. */
  books: LibraryBookSummary[]
  /** Its books on the shelf: more than `books` when the filter leaves some out. */
  total: number
}

export interface LibraryWorkGroup {
  /** Who the works are filed under: the first person on their credit line. */
  slug: string
  name: string
  works: LibraryWork[]
}

export interface LibraryShelfAuthor {
  slug: string
  name: string
  /** Works that credit them. */
  count: number
}

export interface LibraryShelfCounts {
  /** Works that pass the search and author filter, whatever their category: the "Tất cả" count. */
  all: number
  /** Per category slug: works that pass the search and author filter. */
  categories: Map<string, number>
  /** Per author slug: works that credit them and pass the search and category filter. */
  authors: Map<string, number>
  /** Works that can be listened to and pass the search, category and author filter. */
  listen: number
}

/** Whether a credit names a translation: "Việt dịch", "Biên dịch", "Cẩn dịch". */
export function isLibraryTranslatorRole(role: string | undefined): boolean {
  return Boolean(role && /dịch/i.test(role.normalize('NFC')))
}

/** What someone did for the books: taught or wrote them, translated them, or compiled, edited and wrote them down. */
export type LibraryPersonKind = 'teacher' | 'translator' | 'editor'

/** "Biên tập", "Biên soạn", "Kết tập", "Hội tập", "Ghi chép", "Bút ký", "Chủ biên, hiệu đính", "Giảo chánh". */
const EDITOR_ROLE = /biên|tập|ghi chép|bút ký|giảo|hiệu đính/iu

/** The kind to list someone under, from their roles: teaching comes before translating, and translating before editing. */
export function libraryPersonKind(roles: string[]): LibraryPersonKind {
  const others = roles.filter(role => !isLibraryTranslatorRole(role))
  if (others.some(role => !EDITOR_ROLE.test(role.normalize('NFC')))) return 'teacher'
  return others.length < roles.length ? 'translator' : 'editor'
}

// ---- The shelf's address ----

const PARAMS = { query: 'q', category: 'the-loai', author: 'tac-gia', listen: 'nghe', sort: 'sap-xep' } as const

/** The shelf with only the books that can be listened to, for links from other pages. */
export const LIBRARY_LISTEN_PATH = `${LIBRARY_BASE_PATH}?${PARAMS.listen}=1#tu-sach`

/** For a few days in December 2026 translators had a filter of their own. Links from then still work. */
const OLD_TRANSLATOR_PARAM = 'dich-gia'

/** Query parameters the shelf owns; any others in its address are left alone. */
export const LIBRARY_SHELF_PARAMS: readonly string[] = [...Object.values(PARAMS), OLD_TRANSLATOR_PARAM]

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
    author: firstValue(query[PARAMS.author]) || firstValue(query[OLD_TRANSLATOR_PARAM]),
    listen: firstValue(query[PARAMS.listen]) === '1',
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
  if (filter.listen) query[PARAMS.listen] = '1'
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

// ---- Filters ----

export function hasLibraryCategory(book: LibraryBookSummary, category: string): boolean {
  return categorySlugs(book).includes(category)
}

/** Whether a book credits someone, in any role. */
export function hasLibraryAuthor(book: LibraryBookSummary, author: string): boolean {
  return authorSlugs(book).includes(author)
}

function categorySlugs(book: LibraryBookSummary): string[] {
  return book.categories?.map(category => category.slug) ?? []
}

function authorSlugs(book: LibraryBookSummary): string[] {
  return book.authors?.map(person => person.slug) ?? []
}

/** Whether a book passes the filters other than the search, leaving out `skip`. */
function passesFacets(book: LibraryBookSummary, filter: Partial<LibraryShelfFilter>, skip?: 'category' | 'author'): boolean {
  if (skip !== 'category' && filter.category && !hasLibraryCategory(book, filter.category)) return false
  if (skip !== 'author' && filter.author && !hasLibraryAuthor(book, filter.author)) return false
  if (filter.listen && !book.listenMinutes) return false
  return true
}

// ---- Works ----

/** Who a book is filed under. Data saved offline by an older version has a credit line but no people. */
function leadOf(book: LibraryBookSummary): { slug: string, name: string } {
  const person = book.authors?.[0]
  return person ?? { slug: '', name: book.author || 'Khác' }
}

/** The series that hold two translations: two people each have a volume of the same number. */
function splitSeries(books: LibraryBookSummary[]): Set<string> {
  const leads = new Map<string, string>()
  const split = new Set<string>()
  for (const book of books) {
    if (!book.series || !book.volume) continue
    const volume = `${book.series}|${book.volume.normalize('NFC')}`
    const lead = leads.get(volume)
    if (lead === undefined) leads.set(volume, leadOf(book).slug)
    else if (lead !== leadOf(book).slug) split.add(book.series)
  }
  return split
}

/** `split` comes from the whole shelf, so that a work has the same key whatever the filter. */
function workKey(book: LibraryBookSummary, split: Set<string>): string {
  if (!book.series || !book.volume) return book.slug
  return `${book.series}|${split.has(book.series) ? leadOf(book).slug : ''}`
}

let collator: Intl.Collator | undefined

/** Vietnamese alphabetical order, numbers by value: "Quyển 2" before "Quyển 10". */
function compareNames(a: string, b: string): number {
  collator ??= new Intl.Collator('vi', { numeric: true, sensitivity: 'base' })
  return collator.compare(a, b)
}

interface RankedWork extends LibraryWork {
  /** Place of its first book on the shelf, as app/data/library.ts orders it. */
  order: number
  /** Its best match with the search. */
  score: number
}

function minutesOf(work: LibraryWork): number {
  return work.books.reduce((sum, book) => sum + book.minutes, 0)
}

/** When its newest book was added. */
function addedAtOf(work: LibraryWork): string {
  return work.books.reduce((latest, { addedAt = '' }) => (addedAt > latest ? addedAt : latest), '')
}

const ORDERS: Record<LibrarySortKey, (a: RankedWork, b: RankedWork) => number> = {
  // Best search matches first; without a search, the shelf's own order.
  'de-xuat': (a, b) => b.score - a.score,
  'moi-them': (a, b) => addedAtOf(b).localeCompare(addedAtOf(a)),
  'ten': (a, b) => compareNames(a.title, b.title),
  'ngan': (a, b) => minutesOf(a) - minutesOf(b),
  'dai': (a, b) => minutesOf(b) - minutesOf(a),
}

/**
 * The works with books that pass a filter, in its sort order. Ties keep the
 * shelf's order. `books` is the whole shelf, so that a work knows how many of
 * its volumes the filter leaves out.
 */
export function libraryShelfWorks(books: LibraryBookSummary[], filter: Partial<LibraryShelfFilter> = {}): LibraryWork[] {
  const words = librarySearchWords(filter.query ?? '')
  const totals = new Map<string, number>()
  const found = new Map<string, RankedWork>()
  const split = splitSeries(books)

  books.forEach((book, order) => {
    const key = workKey(book, split)
    totals.set(key, (totals.get(key) ?? 0) + 1)
    const score = passesFacets(book, filter) ? libraryBookScore(book, words) : 0
    if (!score) return

    const work = found.get(key)
    if (work) {
      work.books.push(book)
      work.title = book.series ?? work.title
      work.score = Math.max(work.score, score)
    }
    else {
      found.set(key, { key, title: book.title, books: [book], total: 1, order, score })
    }
  })

  const compare = ORDERS[filter.sort ?? EMPTY_LIBRARY_SHELF_FILTER.sort] ?? ORDERS['de-xuat']
  return [...found.values()]
    .sort((a, b) => compare(a, b) || a.order - b.order)
    .map(({ key, title, books: volumes }) => ({ key, title, books: volumes, total: totals.get(key)! }))
}

/** Works under the first person each one credits, in the order those people come up. */
export function groupLibraryWorks(works: LibraryWork[]): LibraryWorkGroup[] {
  const groups = new Map<string, LibraryWorkGroup>()
  for (const work of works) {
    const { slug, name } = leadOf(work.books[0]!)
    const group = groups.get(slug || name)
    if (group) group.works.push(work)
    else groups.set(slug || name, { slug, name, works: [work] })
  }
  return [...groups.values()]
}

/** The volume of a work this reader had open last, if any. */
export function lastReadBook(work: LibraryWork, marks: Record<string, LibraryBookMarks>): LibraryBookSummary | undefined {
  const readAt = (book: LibraryBookSummary) => marks[book.slug]?.readAt ?? 0
  const last = work.books.reduce((latest, book) => (readAt(book) > readAt(latest) ? book : latest))
  return readAt(last) ? last : undefined
}

/**
 * The credit line of a work, in its parts. A set whose volumes are led by
 * different people, as when someone else translates the later ones, names
 * everyone; any other work has the credits of its first book.
 */
export function workCredits(work: LibraryWork): string[] {
  const oneLead = new Set(work.books.map(book => leadOf(book).slug)).size === 1
  const books = oneLead ? work.books.slice(0, 1) : work.books
  return [...new Set(books.flatMap(book => book.author?.split(' · ') ?? []))]
}

/** What the volumes of a work are called: "quyển" when they are Quyển 1, Quyển 2…, "tập" when they are Tập 1, Tập 2… */
export function volumeUnit(work: LibraryWork): string {
  const [unit = 'quyển'] = /^\p{L}+/u.exec(work.books[0]?.volume?.normalize('NFC') ?? '') ?? []
  return unit.toLocaleLowerCase('vi')
}

/** "Bộ 19 quyển", or "2 trong 19 quyển" when the filter leaves some out. */
export function formatVolumeCount(work: LibraryWork): string {
  const found = work.books.length < work.total ? `${work.books.length} trong` : 'Bộ'
  return `${found} ${work.total} ${volumeUnit(work)}`
}

/** "Có bản nghe", or "Có bản nghe 3 quyển" when only some volumes are read aloud. '' without any. */
export function formatListening(work: LibraryWork): string {
  const heard = work.books.filter(book => book.listenMinutes).length
  if (!heard) return ''
  return heard < work.books.length ? `Có bản nghe ${heard} ${volumeUnit(work)}` : 'Có bản nghe'
}

/** "32 đầu sách · 68 cuốn"; without the second number when every work is one book. */
export function formatShelfSize(works: LibraryWork[]): string {
  const books = works.reduce((sum, work) => sum + work.books.length, 0)
  return books > works.length ? `${works.length} đầu sách · ${books} cuốn` : `${works.length} đầu sách`
}

// ---- What the filters offer ----

/** How many works of `books` each slug belongs to. */
function countWorks(books: LibraryBookSummary[], slugsOf: (book: LibraryBookSummary) => string[], split: Set<string>): Map<string, number> {
  const works = new Map<string, Set<string>>()
  for (const book of books) {
    for (const slug of slugsOf(book)) works.set(slug, (works.get(slug) ?? new Set()).add(workKey(book, split)))
  }
  return new Map([...works].map(([slug, keys]) => [slug, keys.size]))
}

/** How many works each category and author would show, given the rest of the filter. */
export function libraryShelfCounts(books: LibraryBookSummary[], filter: Partial<LibraryShelfFilter>): LibraryShelfCounts {
  const words = librarySearchWords(filter.query ?? '')
  const found = books.filter(book => libraryBookScore(book, words))
  const inAnyCategory = found.filter(book => passesFacets(book, filter, 'category'))
  const byAnyone = found.filter(book => passesFacets(book, filter, 'author'))
  const split = splitSeries(books)
  return {
    all: new Set(inAnyCategory.map(book => workKey(book, split))).size,
    categories: countWorks(inAnyCategory, categorySlugs, split),
    authors: countWorks(byAnyone, authorSlugs, split),
    listen: libraryShelfWorks(books, { ...filter, listen: true }).length,
  }
}

/** Everyone credited on the books, those with the most works first, then by name. */
export function libraryShelfAuthors(books: LibraryBookSummary[]): LibraryShelfAuthor[] {
  const counts = countWorks(books, authorSlugs, splitSeries(books))
  const names = new Map(books.flatMap(book => book.authors ?? []).map(person => [person.slug, person.name]))
  return [...names]
    .map(([slug, name]) => ({ slug, name, count: counts.get(slug)! }))
    .sort((a, b) => b.count - a.count || compareNames(a.name, b.name))
}

/** The categories books are in, in the order of `known` (the library index), then any others. */
export function libraryShelfCategories(books: LibraryBookSummary[], known: LibraryCategory[] = []): LibraryCategory[] {
  const categories = new Map(known.map(category => [category.slug, category]))
  for (const book of books) {
    for (const category of book.categories ?? []) {
      if (!categories.has(category.slug)) categories.set(category.slug, category)
    }
  }
  const used = new Set(books.flatMap(categorySlugs))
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
