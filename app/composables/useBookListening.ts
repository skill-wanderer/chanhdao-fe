/**
 * Listening to a book from outside its reader: what a "Nghe sách" button does,
 * on the book's own page and wherever books are listed. It starts in place, and
 * the player at the bottom of the page leads to the words being read.
 */
import type { MaybeRefOrGetter } from 'vue'
import type { LibraryBook, LibraryBookSummary, LibraryChapterRef } from '~/types/library'
import { libraryBookDataUrl, libraryBookPath } from '~/types/library'

export function useBookListening(source: MaybeRefOrGetter<LibraryBook | LibraryBookSummary>) {
  const reading = useReadingState()
  const { track, playing, start, toggle } = useNarration()

  const book = computed(() => toValue(source))
  /** This book is in the player. */
  const listening = computed(() => track.value?.book === book.value.slug)
  /** It is being read aloud now. */
  const speaking = computed(() => listening.value && playing.value)
  const saved = computed(() => (reading.loaded.value && book.value.listenMinutes ? reading.progressFor(book.value.slug) : undefined))

  // ---- Its chapters ----
  // A list of books only knows where each one starts. To go on where someone stopped, its
  // chapters are loaded ahead: browsers want the sound to start in the click itself.

  const loaded = shallowRef<LibraryBook>()
  const chapters = computed((): LibraryChapterRef[] | undefined => {
    if ('chapters' in book.value) return book.value.chapters
    return loaded.value?.slug === book.value.slug ? loaded.value.chapters : undefined
  })
  watch(() => Boolean(saved.value && !chapters.value && !listening.value), async (needed) => {
    if (!needed || import.meta.server) return
    // Without them, the button opens the book instead.
    loaded.value = await $fetch<LibraryBook>(libraryBookDataUrl(book.value.slug)).catch(() => undefined)
  }, { immediate: true })

  /** Where to listen from: the place they left, or the next chapter once they were through that one. */
  const from = computed((): { chapter: Pick<LibraryChapterRef, 'slug' | 'title' | 'narration'>, position: number } | undefined => {
    const first = book.value.listenFirst
    if (!saved.value && first) return { chapter: first, position: 0 }
    if (!chapters.value) return undefined
    const here = chapters.value.findIndex(chapter => chapter.slug === saved.value?.chapterSlug)
    const current = chapters.value[here]
    if (saved.value && saved.value.position < 0.99 && current?.narration) return { chapter: current, position: saved.value.position }
    const next = chapters.value.slice(here + 1).find(chapter => chapter.narration) ?? chapters.value.find(chapter => chapter.narration)
    return next && { chapter: next, position: 0 }
  })
  /** The button goes on with the book rather than starting it. */
  const goesOn = computed(() => listening.value || Boolean(saved.value))

  function begin({ slug, title, narration }: Pick<LibraryChapterRef, 'slug' | 'title' | 'narration'>, position: number): void {
    if (narration) start({ book: book.value.slug, bookTitle: book.value.title, chapter: slug, title, narration }, position)
  }

  /** Starts, goes on or pauses. Call it in the click. */
  function listen(): void {
    if (listening.value) toggle()
    else if (from.value) begin(from.value.chapter, from.value.position)
    else void navigateTo(libraryBookPath(book.value.slug))
  }

  /** The same for one chapter, from its start or from the place they left in it. */
  function listenTo(slug: string): void {
    if (listening.value && track.value?.chapter === slug) {
      toggle()
      return
    }
    const chapter = chapters.value?.find(item => item.slug === slug)
    const { chapterSlug, position = 0 } = saved.value ?? {}
    if (chapter) begin(chapter, chapterSlug === slug && position < 0.99 ? position : 0)
  }

  return { listening, speaking, goesOn, listen, listenTo, track }
}
