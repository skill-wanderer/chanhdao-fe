/**
 * Search, category, author, translator and sort of the Thư viện shelf.
 *
 * They are kept in the address (/thu-vien?q=…&the-loai=…&tac-gia=…&dich-gia=…&sap-xep=…)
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
  filterLibraryShelf,
  LIBRARY_SHELF_PARAMS,
  libraryShelfAuthors,
  libraryShelfCategories,
  libraryShelfCounts,
  libraryShelfQuery,
  parseLibraryShelfQuery,
} from '~/utils/library-shelf'

/** How long typing has to pause before the search goes into the address. */
const SEARCH_TO_ADDRESS_DELAY = 400

export function useLibraryShelf(books: Ref<LibraryBookSummary[]>, knownCategories: Ref<LibraryCategory[] | undefined>) {
  const route = useRoute()
  const router = useRouter()

  const filter = reactive<LibraryShelfFilter>({ ...EMPTY_LIBRARY_SHELF_FILTER })
  const categories = computed(() => libraryShelfCategories(books.value, knownCategories.value))
  const authors = computed(() => libraryShelfAuthors(books.value, 'author'))
  const translators = computed(() => libraryShelfAuthors(books.value, 'translator'))

  const results = computed(() => filterLibraryShelf(books.value, filter))
  const counts = computed(() => libraryShelfCounts(books.value, filter))
  const isFiltered = computed(() => Boolean(filter.query.trim() || filter.category || filter.author || filter.translator))

  const categoryOptions = computed(() => categories.value.map(category => ({
    ...category,
    count: counts.value.categories.get(category.slug) ?? 0,
  })))
  /** People with books under the rest of the filter, and whoever is picked. */
  const authorOptions = computed(() => authors.value
    .map(person => ({ ...person, count: counts.value.authors.get(person.slug) ?? 0 }))
    .filter(person => person.count || person.slug === filter.author))
  const translatorOptions = computed(() => translators.value
    .map(person => ({ ...person, count: counts.value.translators.get(person.slug) ?? 0 }))
    .filter(person => person.count || person.slug === filter.translator))

  /** The filter as the address holds it, last read or written: tells the shelf's own changes from links. */
  let inAddress = ''
  let searchTimer: ReturnType<typeof setTimeout> | undefined
  const addressKey = (value: Partial<LibraryShelfFilter>) => JSON.stringify(libraryShelfQuery(value))

  function readAddress(): void {
    const wanted = parseLibraryShelfQuery(route.query)
    inAddress = addressKey(wanted)
    // Before translators had a filter of their own, ?tac-gia= named them too: such a link filters by translator.
    const isAuthor = (slug: string) => authors.value.some(person => person.slug === slug)
    const isTranslator = (slug: string) => translators.value.some(person => person.slug === slug)
    if (wanted.author && !wanted.translator && !isAuthor(wanted.author) && isTranslator(wanted.author)) {
      wanted.translator = wanted.author
      wanted.author = ''
    }
    // A link to a category or person with no book on the shelf (any more) shows the whole shelf.
    if (!categories.value.some(category => category.slug === wanted.category)) wanted.category = ''
    if (!isAuthor(wanted.author)) wanted.author = ''
    if (!isTranslator(wanted.translator)) wanted.translator = ''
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

  watch([() => filter.category, () => filter.author, () => filter.translator, () => filter.sort], writeAddress)
  watch(() => filter.query, writeSearchSoon)
  // A link to the shelf from the shelf itself, such as the menu's "Thư viện", sets the filter it carries.
  watch(() => route.query, (query) => {
    if (addressKey(parseLibraryShelfQuery(query)) !== inAddress) readAddress()
  })

  onMounted(readAddress)
  onBeforeUnmount(() => clearTimeout(searchTimer))

  /** Clears the search, category, author and translator; the sort order stays. */
  function clear(): void {
    Object.assign(filter, { query: '', category: '', author: '', translator: '' })
  }

  return {
    filter,
    results,
    counts,
    categoryOptions,
    authorOptions,
    translatorOptions,
    isFiltered,
    clear,
    /**
     * Puts the search in the address now rather than after the typing pause,
     * e.g. when the search box loses focus as a book is opened, so Back
     * returns to the search.
     */
    commitSearch: writeAddress,
  }
}
