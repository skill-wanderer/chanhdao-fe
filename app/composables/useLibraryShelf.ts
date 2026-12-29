/**
 * Search, category, author, "Có bản nghe" and sort of the Thư viện shelf.
 *
 * They are kept in the address (/thu-vien?q=…&the-loai=…&tac-gia=…&nghe=1&sap-xep=…)
 * so a filtered shelf can be shared, and Back from a book returns to it.
 * The shelf page is prerendered without a filter, so the address is read
 * only once the page is mounted: filtering while hydrating would not match
 * the prerendered HTML.
 */
import type { Ref } from 'vue'
import type { LibraryBookSummary, LibraryCategory } from '~/types/library'
import type { LibraryShelfFilter } from '~/utils/library-shelf'
import {
  EMPTY_LIBRARY_SHELF_FILTER,
  LIBRARY_SHELF_PARAMS,
  libraryShelfAuthors,
  libraryShelfCategories,
  libraryShelfCounts,
  libraryShelfQuery,
  libraryShelfWorks,
  parseLibraryShelfQuery,
} from '~/utils/library-shelf'

/** How long typing has to pause before the search goes into the address. */
const SEARCH_TO_ADDRESS_DELAY = 400

export function useLibraryShelf(books: Ref<LibraryBookSummary[]>, knownCategories: Ref<LibraryCategory[] | undefined>) {
  const route = useRoute()
  const router = useRouter()

  const filter = reactive<LibraryShelfFilter>({ ...EMPTY_LIBRARY_SHELF_FILTER })
  const categories = computed(() => libraryShelfCategories(books.value, knownCategories.value))
  const authors = computed(() => libraryShelfAuthors(books.value))

  const works = computed(() => libraryShelfWorks(books.value, filter))
  const counts = computed(() => libraryShelfCounts(books.value, filter))
  const isFiltered = computed(() => Boolean(filter.query.trim() || filter.category || filter.author || filter.listen))
  /**
   * The list on phones goes by teacher in the suggested order. Not for a
   * search, which puts the best matches first, nor for one person's works.
   */
  const byTeacher = computed(() => filter.sort === EMPTY_LIBRARY_SHELF_FILTER.sort && !filter.query.trim() && !filter.author)

  const categoryOptions = computed(() => categories.value.map(category => ({
    ...category,
    count: counts.value.categories.get(category.slug) ?? 0,
  })))
  /** People with works under the rest of the filter, and whoever is picked. */
  const authorOptions = computed(() => authors.value
    .map(person => ({ ...person, count: counts.value.authors.get(person.slug) ?? 0 }))
    .filter(person => person.count || person.slug === filter.author))

  /** The filter as the address holds it, last read or written: tells the shelf's own changes from links. */
  let inAddress = ''
  let searchTimer: ReturnType<typeof setTimeout> | undefined
  const addressKey = (value: Partial<LibraryShelfFilter>) => JSON.stringify(libraryShelfQuery(value))

  function readAddress(): void {
    const wanted = parseLibraryShelfQuery(route.query)
    inAddress = addressKey(wanted)
    // A link to a category or person with no book on the shelf (any more) shows the whole shelf.
    if (!categories.value.some(category => category.slug === wanted.category)) wanted.category = ''
    if (!authors.value.some(person => person.slug === wanted.author)) wanted.author = ''
    if (!books.value.some(book => book.listenMinutes)) wanted.listen = false
    Object.assign(filter, wanted)
  }

  function writeAddress(): void {
    clearTimeout(searchTimer)
    // Only while the shelf is on screen: once a book opens, the address is the book's.
    if (router.currentRoute.value.path !== route.path) return
    const key = addressKey(filter)
    if (key === inAddress) return
    inAddress = key
    const others = Object.fromEntries(Object.entries(route.query).filter(([name]) => !LIBRARY_SHELF_PARAMS.includes(name)))
    // Same page and the same hash, so the router keeps the scroll position.
    void router.replace({ query: { ...others, ...libraryShelfQuery(filter) }, hash: route.hash })
  }

  function writeSearchSoon(): void {
    clearTimeout(searchTimer)
    searchTimer = setTimeout(writeAddress, SEARCH_TO_ADDRESS_DELAY)
  }

  watch([() => filter.category, () => filter.author, () => filter.listen, () => filter.sort], writeAddress)
  watch(() => filter.query, writeSearchSoon)
  // A link to the shelf from the shelf itself, such as the menu's "Thư viện", sets the filter it carries.
  watch(() => route.query, (query) => {
    if (addressKey(parseLibraryShelfQuery(query)) !== inAddress) readAddress()
  })

  onMounted(readAddress)
  onBeforeUnmount(() => clearTimeout(searchTimer))

  /** Clears everything but the sort order. */
  function clear(): void {
    Object.assign(filter, { query: '', category: '', author: '', listen: false })
  }

  return {
    filter,
    works,
    counts,
    categoryOptions,
    authorOptions,
    isFiltered,
    byTeacher,
    clear,
    /**
     * Puts the search in the address now rather than after the typing pause,
     * e.g. when the search box loses focus as a book is opened, so Back
     * returns to the search.
     */
    commitSearch: writeAddress,
  }
}
