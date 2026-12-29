<script setup lang="ts">
import '~/assets/css/reader.css'
import type { NotebookItem } from '~/components/library/Notebook.vue'
import type { ReaderPanelTab } from '~/components/library/ReaderPanel.vue'
import type { BookSearchResult } from '~/composables/useBookSearch'
import type { HighlightColor } from '~/composables/useReaderHighlights'
import type { ReaderPlace } from '~/composables/useReaderLayout'
import type { ReadingHighlight } from '~/composables/useReadingState'
import type { LibraryBook } from '~/types/library'
import type { TextSpan } from '~/utils/reader-text'
import { narrationTrack, PLAYER_HEIGHT } from '~/composables/useNarration'
import { clearPaint, paintHighlights, paintPending, paintSearch, paintSpoken } from '~/composables/useReaderHighlights'
import { applyReaderSettings, clearReaderSettings, READER_SETTINGS_BOOT_SCRIPT, showReader } from '~/composables/useReaderSettings'
import { libraryBookDataUrl, libraryBookPath, libraryChapterPath } from '~/types/library'
import { createTextMap, locatePassage, offsetFromPoint, rangeToSpan, readableText, searchChapter, spanToRange } from '~/utils/reader-text'
import { ALMOST_FINISHED, PAGE_REST_MS, REACH_SLACK, restAtTheEnd } from '~/utils/reading-progress'

definePageMeta({
  layout: 'reader',
  // The reader shows the right place itself.
  scrollToTop: false,
  // One reader per book: going to another chapter keeps the toolbar, the side
  // panel and full screen as they are.
  key: route => `reader:${String(route.params.book)}`,
})

/** What to show when a chapter opens. */
type Target =
  | { at: 'start' | 'end' }
  | { position: number }
  | { highlight: string }
  | { search: string, nth: number }

const WORDS_PER_MINUTE = 200
const DOCK_WIDTH = 344

const route = useRoute()
const router = useRouter()
const nuxtApp = useNuxtApp()
const readerRoute = route.name
const bookSlug = String(route.params.book)
const chapterSlug = ref(String(route.params.chapter))

const { data: loadedChapter, error, refresh: reloadChapter } = await useLibraryChapter(bookSlug, chapterSlug)
if (error.value || !loadedChapter.value) {
  throw createError({ statusCode: 404, statusMessage: 'Không tìm thấy chương sách', fatal: true })
}

/** The chapter on screen. Stays until the next one has loaded. */
const chapter = shallowRef(loadedChapter.value)

// Only the panel and the progress bar need the contents; load them after the text.
const { data: book } = useFetch<LibraryBook>(libraryBookDataUrl(bookSlug), {
  key: `library-book-toc:${bookSlug}`,
  server: false,
  lazy: true,
})

useLibraryApp()

const reading = useReadingState()
const narration = useNarration()
const { settings, increaseFont, decreaseFont } = useReaderSettings()

const FONT_FILES: Partial<Record<typeof settings.value.font, string>> = {
  literata: 'https://fonts.googleapis.com/css2?family=Literata:ital,opsz,wght@0,7..72,400;0,7..72,700;1,7..72,400&display=swap',
  noto: 'https://fonts.googleapis.com/css2?family=Noto+Serif:ital,wght@0,400;0,700;1,400&display=swap',
}
useHead(() => {
  const font = FONT_FILES[settings.value.font]
  return {
    script: [{ key: 'reader-settings', innerHTML: READER_SETTINGS_BOOT_SCRIPT, tagPosition: 'head' }],
    link: font ? [{ key: 'reader-font', rel: 'stylesheet', href: font }] : [],
  }
})

// ---- Layout ----

const viewportEl = ref<HTMLElement | null>(null)
const flowEl = ref<HTMLElement | null>(null)
const contentEl = ref<HTMLElement | null>(null)
const endingEl = ref<HTMLElement | null>(null)

const isLarge = useMediaQuery('(min-width: 1024px)')
const panelOpen = ref(false)
const panelTab = ref<ReaderPanelTab>('toc')
const panel = ref<{ focusSearch: () => void } | null>(null)
/** The panel stands beside the text instead of covering it. */
const docked = computed(() => panelOpen.value && isLarge.value)
const dockWidth = computed(() => docked.value ? DOCK_WIDTH : 0)
const playerHeight = computed(() => narration.track.value ? PLAYER_HEIGHT : 0)

const layout = useReaderLayout({ viewport: viewportEl, flow: flowEl, ending: endingEl }, settings, dockWidth, playerHeight)
const { paged, columns, page, pageCount, position, finished } = layout

const ready = ref(false)
const busy = ref(false)
const barsHidden = ref(false)
const settingsOpen = ref(false)
const helpOpen = ref(false)
const { isFullscreen, isSupported: canFullscreen, toggle: toggleFullscreen } = useFullscreen()

const bookPlace = computed(() => chapter.value.bookStart + chapter.value.bookShare * (finished.value ? 1 : position.value))
const bookPercent = computed(() => Math.min(100, Math.round(bookPlace.value * 100)))
/** How much of the book they have read, wherever they are in it now. */
const readPercent = computed(() => reading.progressFor(bookSlug)?.percent ?? 0)
const minutesLeft = computed(() => finished.value
  ? 0
  : Math.max(1, Math.ceil((1 - position.value) * chapter.value.words / WORDS_PER_MINUTE)))

// ---- Messages ----

const toast = ref<{ message: string, action?: { label: string, run: () => void } } | null>(null)
let toastTimer: ReturnType<typeof setTimeout> | undefined

function showToast(message: string, action?: { label: string, run: () => void }) {
  toast.value = { message, action }
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => { toast.value = null }, action ? 7000 : 2500)
}

// A sheet covers what the message was about.
watch(() => settingsOpen.value || helpOpen.value || (panelOpen.value && !isLarge.value), (covered) => {
  if (covered) toast.value = null
})

// ---- The voice ----

/** This book is in the player, playing or paused. */
const listening = computed(() => narration.track.value?.book === bookSlug)
/** This book is being read aloud. The player then keeps their place, not the page. */
const voiceReads = computed(() => listening.value && narration.playing.value)
/** The voice is in the chapter on screen. */
const voiceHere = computed(() => listening.value && narration.track.value?.chapter === chapter.value.slug)
/** The words being read, when they are in this chapter. */
const spoken = computed(() => voiceHere.value ? narration.place.value : null)
/** The reader left the words being read, to look at something else. The page then stays where they are. */
const away = ref(false)

// ---- Saving the place ----
// Only reading counts: a page that is just opened, looked at or closed must not
// undo what was read, here or elsewhere, nor count as having read up to it.

/** The reader moved, and that is not saved yet. */
let unsaved = false
/** They came straight to this place, and have not read on from it yet. */
let jumped = true
/** They chose this chapter on a page that showed their latest place. */
const chosen = import.meta.client && !nuxtApp.isHydrating && reading.settled.value

function saveNow() {
  if (!ready.value) return
  unsaved = false
  if (voiceReads.value) return
  // Looking something up further back does not lose the place.
  if (jumped && readPercent.value > bookPercent.value) return
  reading.recordProgress({
    bookSlug,
    chapterSlug: chapter.value.slug,
    chapterTitle: chapter.value.title,
    position: position.value,
    ...(jumped ? {} : { percent: bookPercent.value }),
  })
}
function saveMoves() {
  if (unsaved) saveNow()
}
const saveSoon = useDebounceFn(saveMoves, 800)

/** After the reader moved: save the place and put away what was about the old one. */
function moved(by: 'reading' | 'jump') {
  jumped = by === 'jump'
  unsaved = true
  footnote.value = null
  closeMenu()
  saveSoon()
  readSoon()
  if (spoken.value) away.value = !layout.isShowing(spoken.value.offset)
}

/** Offers the latest place in the book when it is not the one on screen. */
function offerLatest() {
  const latest = reading.progressFor(bookSlug)
  if (!ready.value || busy.value || unsaved || !latest || listening.value) return
  if (latest.chapterSlug === chapter.value.slug && layout.isShowing(Math.round(latest.position * layout.length.value))) return
  showToast(`Chỗ đọc gần nhất: ${latest.chapterTitle || 'chương khác'}`, {
    label: 'Đến đó',
    run: () => { goTo(latest.chapterSlug, { position: latest.position }) },
  })
}
// Another device read on while this page was open.
watch(() => reading.progressFor(bookSlug)?.readAt, offerLatest)

/** A book opened for the first time starts here. */
function saveFirstPlace() {
  if (ready.value && reading.settled.value && !reading.progressFor(bookSlug)) saveNow()
}
watch(reading.settled, saveFirstPlace)

// ---- Finished chapters ----
// A chapter is finished once they have read, or listened to, all of it. A page
// counts as read after it has been on screen for a moment, not when it flies by.
// The last words need longer, or going on to the next chapter.

const finishedChapters = computed(() => reading.loaded.value ? reading.completedChapters(bookSlug) : [])
const chapterDone = computed(() => finishedChapters.value.includes(chapter.value.slug))
let readTimer: ReturnType<typeof setTimeout> | undefined
let openedAt = 0

/** The words on screen have been read, up to the last ones of the chapter or with them. */
function readPage(last = true) {
  const length = layout.length.value
  if (!ready.value || !length || voiceReads.value || document.visibilityState !== 'visible') return
  const from = layout.start.value / length
  const to = layout.end.value / length
  // They may have turned one page too quickly to notice.
  reading.readThrough(bookSlug, chapter.value.slug, from, last ? to : Math.min(to, ALMOST_FINISHED), Math.max(REACH_SLACK, to - from))
}

function readSoon() {
  clearTimeout(readTimer)
  readTimer = setTimeout(() => {
    readPage(false)
    const length = layout.length.value
    if (!length || layout.end.value < length) return
    const words = (1 - layout.start.value / length) * chapter.value.words
    readTimer = setTimeout(readPage, restAtTheEnd(words) - PAGE_REST_MS)
  }, PAGE_REST_MS)
}
// Reading on by themselves.
watch(voiceReads, (reads) => { if (!reads) readSoon() })

/** They go on to the next chapter from the end of this one, and did not just leaf through it. */
function readOn() {
  const quickest = chapter.value.words / WORDS_PER_MINUTE * 60_000 * 0.1
  if (layout.end.value >= layout.length.value && performance.now() - openedAt > quickest) readPage()
}

function toggleDone() {
  reading.setCompleted(bookSlug, chapter.value.slug, !chapterDone.value)
}

// ---- Headings of this chapter ----

const headings = shallowRef<{ title: string, level: number, offset: number }[]>([])
const pickedHeading = ref<number | null>(null)
const currentHeading = computed(() => {
  const picked = pickedHeading.value
  if (picked !== null && layout.isShowing(picked)) return headings.value.findIndex(heading => heading.offset === picked)
  const passed = headings.value.findLastIndex(heading => heading.offset <= layout.start.value)
  return passed === -1 ? headings.value.findIndex(heading => heading.offset < layout.end.value) : passed
})

function offsetOfElement(element: Element): number {
  const text = layout.map.value
  const index = text?.nodes.findIndex(node => element.contains(node)) ?? -1
  return index === -1 ? 0 : text!.starts[index]!
}

// ---- Highlights ----

const chapterHighlights = computed(() => reading.loaded.value
  ? reading.highlightsFor(bookSlug).filter(item => item.chapterSlug === chapter.value.slug)
  : [])
/** Highlights of this chapter, where their words are now. */
let anchored: (TextSpan & { highlight: ReadingHighlight })[] = []
/** The chapter whose text is in the page. */
let mappedChapter = ''

function repaint() {
  const text = layout.map.value
  if (!text || mappedChapter !== chapter.value.slug) return
  anchored = chapterHighlights.value.flatMap((highlight) => {
    const span = locatePassage(text, highlight)
    return span ? [{ ...span, highlight }] : []
  })
  layout.map.value = paintHighlights(text, anchored.map(item => ({
    start: item.start,
    end: item.end,
    color: item.highlight.color,
    noted: Boolean(item.highlight.note),
  })))
}
watch(chapterHighlights, repaint, { deep: true })

// ---- Search ----

const query = ref('')
const shownResult = ref<{ query: string, nth: number } | null>(null)

/** Marks the words being searched for; returns where the chosen result is. */
function paintResults(): number | null {
  const text = layout.map.value
  if (!text) return null
  const result = shownResult.value
  const spans = result ? searchChapter(text, result.query) : []
  const current = result && result.nth >= 0 ? spans[Math.min(result.nth, spans.length - 1)] ?? null : null
  paintSearch(text, spans, current)
  return current?.start ?? null
}

watch(query, (value) => {
  if (shownResult.value && value !== shownResult.value.query) {
    shownResult.value = null
    paintResults()
  }
})

// ---- Going places ----

let pending: { chapter: string, target: Target, turn: -1 | 0 | 1 } | null = null
let fromHistory = false
/** Where each chapter was left during this visit, for the Back button. */
const leftAt = new Map<string, number>()

function placeOf(target: Target): ReaderPlace {
  const length = layout.length.value
  if ('at' in target) return target.at
  if ('position' in target) return target.position >= 1 ? 'end' : Math.round(target.position * length)
  if ('highlight' in target) {
    const item = anchored.find(entry => entry.highlight.id === target.highlight)
    if (item) return item.start
    const saved = chapterHighlights.value.find(entry => entry.id === target.highlight)
    return saved ? Math.round(saved.position * length) : 'start'
  }
  shownResult.value = { query: target.search, nth: target.nth }
  return paintResults() ?? 'start'
}

async function goTo(slug: string, target: Target, turn: -1 | 0 | 1 = 0) {
  if (busy.value) return
  if (slug === chapter.value.slug) {
    layout.show(placeOf(target))
    moved('jump')
    return
  }
  pending = { chapter: slug, target, turn }
  busy.value = true
  saveNow()
  // Its address is already open, but the text did not load: try again.
  if (slug === chapterSlug.value) {
    await reloadChapter()
    return
  }
  // Turning pages should not fill the browser's history: Back leaves the book.
  const failure = await navigateTo(libraryChapterPath(bookSlug, slug), { replace: turn !== 0 })
  if (failure) busy.value = false
}

/** Goes somewhere else in the book, and offers the way back. */
function jumpTo(slug: string, target: Target, message = '') {
  const back = { slug: chapter.value.slug, position: finished.value ? 1 : position.value }
  if (!docked.value) panelOpen.value = false
  goTo(slug, target)
  showToast(message || 'Đã chuyển đến chỗ khác trong sách', {
    label: 'Quay lại chỗ cũ',
    run: () => { goTo(back.slug, { position: back.position }) },
  })
}

function turn(direction: -1 | 1) {
  if (busy.value) return
  pickedHeading.value = null
  if (layout.turn(direction)) {
    moved('reading')
    return
  }
  const next = direction === 1 ? chapter.value.next : chapter.value.prev
  if (next) goTo(next.slug, { at: direction === 1 || !paged.value ? 'start' : 'end' }, direction)
  else showToast(direction === 1 ? 'Bạn đã đọc đến cuối sách' : 'Đây là đầu sách')
}

// Follow the address: links, Back and Forward, and goTo() above.
watch(() => router.currentRoute.value, (to) => {
  if (to.name !== readerRoute || String(to.params.book) !== bookSlug) return
  const slug = String(to.params.chapter)
  const asked = typeof to.query.pos === 'string' ? Number(to.query.pos) : Number.NaN
  if (slug !== chapterSlug.value) {
    leftAt.set(chapter.value.slug, finished.value ? 1 : position.value)
    if (slug === chapter.value.next?.slug) readOn()
    if (pending?.chapter !== slug) {
      const left = fromHistory ? leftAt.get(slug) : undefined
      pending = { chapter: slug, target: Number.isFinite(asked) ? { position: asked } : left !== undefined ? { position: left } : { at: 'start' }, turn: 0 }
    }
    busy.value = true
    chapterSlug.value = slug
  }
  else if (Number.isFinite(asked)) {
    goTo(slug, { position: asked })
  }
  fromHistory = false
  if (Number.isFinite(asked)) router.replace({ query: {} })
})

watch(loadedChapter, (loaded) => {
  if (loaded && loaded.slug !== chapter.value.slug) chapter.value = loaded
})
watch(error, (problem) => {
  if (!problem) return
  // Not to be sent after the voice again and again.
  away.value = listening.value
  busy.value = false
  showToast('Chưa mở được chương này. Hãy kiểm tra mạng.', { label: 'Thử lại', run: () => { busy.value = true; reloadChapter() } })
})

// The new chapter is in the page: lay it out and show the right place.
watch(() => chapter.value.slug, (slug, previous) => {
  // Going on to the next chapter is reading; going to any other is a jump.
  jumped = previous !== chapter.value.prev?.slug
  reading.resumeChapter(chapter.value)
  if (listening.value) away.value = !voiceHere.value
  openText(pending?.chapter === slug ? pending.target : { at: 'start' }, pending?.turn ?? 0)
  pending = null
  busy.value = false
  saveNow()
}, { flush: 'post' })

function openText(target: Target, animate: -1 | 0 | 1) {
  const content = contentEl.value
  if (!content) return
  clearPaint()
  footnote.value = null
  closeMenu()
  pickedHeading.value = null
  layout.map.value = createTextMap(content)
  mappedChapter = chapter.value.slug
  headings.value = [...content.querySelectorAll('h2, h3')].map(heading => ({
    title: (heading.textContent ?? '').replace(/\s+/g, ' ').trim(),
    level: Number(heading.tagName[1]),
    offset: offsetOfElement(heading),
  })).filter(heading => heading.title)
  repaint()
  // While the search panel is open, keep marking the words in other chapters.
  if (!('search' in target)) shownResult.value = searching.value && shownResult.value ? { ...shownResult.value, nth: -1 } : null
  const place = placeOf(target)
  if (!('search' in target)) paintResults()
  layout.open(layout.map.value, place, animate)
  paintVoice()
  openedAt = performance.now()
  readSoon()
  if (paged.value) viewportEl.value?.focus({ preventScroll: true })
  prefetchNeighbours()
}

/** Has the chapters on either side ready, so turning into them is instant. */
function prefetchNeighbours() {
  const neighbours = [chapter.value.next, chapter.value.prev]
  const run = () => {
    for (const neighbour of neighbours) if (neighbour) nuxtApp.callHook('link:prefetch', libraryChapterPath(bookSlug, neighbour.slug))
  }
  if ('requestIdleCallback' in window) window.requestIdleCallback(run, { timeout: 3000 })
  else setTimeout(run, 1200)
}

// ---- Listening ----
// The page follows the voice until the reader looks at something else.

function paintVoice() {
  const text = layout.map.value
  if (text && mappedChapter === chapter.value.slug) paintSpoken(text, spoken.value?.sentence ?? null)
}
watch([() => spoken.value?.sentence.start, () => spoken.value?.sentence.end], paintVoice)

let followedAt = 0

/** Keeps the words being read on screen. */
function follow() {
  const words = spoken.value
  if (!words || !ready.value || busy.value || performance.now() - followedAt < 800) return
  const { start, end } = words.sentence
  if (layout.isShowing(words.offset)) {
    away.value = false
    // When scrolling, the whole sentence.
    if (paged.value || !voiceReads.value || end <= layout.end.value || start <= layout.start.value) return
    followedAt = performance.now()
    layout.show(start, { glide: true })
    return
  }
  if (away.value || !voiceReads.value) return
  const back = words.offset < layout.start.value
  // A sentence that began on the page before is read from its beginning. The page stays.
  if (back && end > layout.start.value) return
  followedAt = performance.now()
  layout.show(words.offset, { animate: back ? -1 : 1, glide: true })
}
watch(spoken, follow)

// The voice went on to another chapter: go along.
watch([() => narration.track.value?.chapter, busy], () => {
  const slug = narration.track.value?.chapter
  if (!slug || !listening.value || voiceHere.value || away.value || busy.value || !ready.value) return
  goTo(slug, { at: 'start' }, slug === chapter.value.prev?.slug ? -1 : 1)
})

/** Reads this chapter aloud from a place in its text. Call it in the click. */
function listenFrom(offset: number) {
  const track = narrationTrack(chapter.value)
  if (!track) {
    showToast('Chương này chưa có bản nghe')
    return
  }
  away.value = false
  followedAt = 0
  narration.start(track, layout.length.value ? offset / layout.length.value : 0, chapter.value)
}

function goToVoice() {
  const slug = narration.track.value?.chapter
  if (!slug || !listening.value) return
  away.value = false
  if (!voiceHere.value) goTo(slug, { position: narration.position.value })
  else if (spoken.value) layout.show(spoken.value.offset)
  else layout.show(Math.round(narration.position.value * layout.length.value))
}

/** Pauses the voice, or has it read on: from where it was if that is on this page, else from the top of the page. */
function toggleListening() {
  if (voiceReads.value) narration.pause()
  else if (spoken.value && layout.isShowing(spoken.value.offset)) narration.resume()
  else listenFrom(layout.start.value)
}

/** The button under the title of the chapter. */
function listenToChapter() {
  if (!voiceHere.value) listenFrom(0)
  else if (voiceReads.value) narration.pause()
  else {
    narration.resume()
    goToVoice()
  }
}

function listenToChoice() {
  const start = choice.value?.span.start
  document.getSelection()?.removeAllRanges()
  closeMenu()
  if (start !== undefined) listenFrom(start)
}

// ---- Choosing words ----

interface Choice {
  span: TextSpan
  box: { top: number, bottom: number, left: number, right: number }
  touch: boolean
  highlight?: ReadingHighlight
}

const choice = ref<Choice | null>(null)
const writing = ref(false)
const lastColor = useLocalStorage<HighlightColor>('cd-reader-color', 'yellow', { initOnMounted: true })
let touching = false

function boxOf(span: TextSpan): Choice['box'] | null {
  const text = layout.map.value
  const range = text && spanToRange(text, span)
  const view = viewportEl.value?.getBoundingClientRect()
  if (!range || !view) return null
  const top = 56
  const bottom = window.innerHeight - 52 - playerHeight.value
  const boxes = [...range.getClientRects()].filter(rect =>
    rect.width > 0 && rect.right > view.left && rect.left < view.right && rect.bottom > top && rect.top < bottom)
  if (!boxes.length) return null
  return {
    top: Math.max(top, Math.min(...boxes.map(rect => rect.top))),
    bottom: Math.min(bottom, Math.max(...boxes.map(rect => rect.bottom))),
    left: Math.min(...boxes.map(rect => rect.left)),
    right: Math.max(...boxes.map(rect => rect.right)),
  }
}

function closeMenu() {
  if (writing.value && layout.map.value) paintPending(layout.map.value, null)
  choice.value = null
  writing.value = false
}

/** Opens the menu on the words the reader selected, if any. */
function readSelection(touch: boolean) {
  if (writing.value) return
  const selection = document.getSelection()
  const text = layout.map.value
  const span = selection?.rangeCount && !selection.isCollapsed && text ? rangeToSpan(text, selection.getRangeAt(0)) : null
  const box = span && boxOf(span)
  if (span && box) choice.value = { span, box, touch }
  // Clicking a highlight also ends here, with nothing selected.
  else if (!choice.value?.highlight) choice.value = null
}
const readTouchSelection = useDebounceFn(() => readSelection(true), 350)

function highlightAt(x: number, y: number): (typeof anchored)[number] | undefined {
  const text = layout.map.value
  const offset = text && offsetFromPoint(text, x, y)
  if (!text || offset === null) return undefined
  return anchored.find((item) => {
    if (offset < item.start || offset > item.end) return false
    const boxes = spanToRange(text, item)?.getClientRects() ?? []
    return [...boxes].some(rect => x >= rect.left - 1 && x <= rect.right + 1 && y >= rect.top - 6 && y <= rect.bottom + 6)
  })
}

/** Colours the chosen words. Highlights they overlap become one with them. */
function highlightChoice(color: HighlightColor, note = '') {
  const chosen = choice.value
  const text = layout.map.value
  if (!chosen || !text) return
  if (chosen.highlight) {
    reading.updateHighlight(chosen.highlight.id, { color })
    choice.value = { ...chosen, highlight: { ...chosen.highlight, color } }
    lastColor.value = color
    return
  }
  const merged = anchored.filter(item => item.start < chosen.span.end && item.end > chosen.span.start)
  const span = {
    start: Math.min(chosen.span.start, ...merged.map(item => item.start)),
    end: Math.max(chosen.span.end, ...merged.map(item => item.end)),
  }
  const notes = [...merged.map(item => item.highlight.note), note.trim()].filter(Boolean)
  for (const item of merged) reading.removeHighlight(item.highlight.id)
  reading.addHighlight({
    bookSlug,
    chapterSlug: chapter.value.slug,
    chapterTitle: chapter.value.title,
    position: span.start / text.length,
    ...span,
    text: readableText(text, span),
    color,
    ...(notes.length ? { note: notes.join('\n') } : {}),
  })
  lastColor.value = color
  document.getSelection()?.removeAllRanges()
  closeMenu()
}

function writeNote() {
  if (!choice.value || !layout.map.value) return
  // The text box takes the selection away; keep showing what the note is about.
  if (!choice.value.highlight) paintPending(layout.map.value, choice.value.span)
  writing.value = true
}

function saveNote(note: string) {
  const chosen = choice.value
  if (!chosen) return
  if (chosen.highlight) reading.updateHighlight(chosen.highlight.id, { note })
  else if (note.trim()) highlightChoice(lastColor.value, note)
  document.getSelection()?.removeAllRanges()
  closeMenu()
  if (note.trim()) showToast('Đã lưu ghi chú', { label: 'Mở sổ tay', run: () => openPanel('notes') })
}

async function copyChoice() {
  const text = layout.map.value
  if (!choice.value || !text) return
  try {
    await navigator.clipboard.writeText(readableText(text, choice.value.span))
    showToast('Đã chép')
  }
  catch {
    showToast('Trình duyệt không cho chép. Hãy dùng Ctrl + C.')
  }
  closeMenu()
}

function searchChoice() {
  const text = layout.map.value
  if (!choice.value || !text) return
  query.value = readableText(text, choice.value.span).replace(/\s+/g, ' ').slice(0, 80).trim()
  document.getSelection()?.removeAllRanges()
  closeMenu()
  openPanel('search')
}

function removeChoice() {
  if (choice.value?.highlight) reading.removeHighlight(choice.value.highlight.id)
  closeMenu()
}

// ---- Bookmarks ----

const bookBookmarks = computed(() => reading.loaded.value ? reading.bookmarksFor(bookSlug) : [])
const currentBookmark = computed(() => bookBookmarks.value.find(bookmark =>
  bookmark.chapterSlug === chapter.value.slug && layout.isShowing(Math.round(bookmark.position * layout.length.value))))

function toggleBookmark() {
  const text = layout.map.value
  if (!text) return
  if (currentBookmark.value) {
    reading.removeBookmark(currentBookmark.value.id)
    showToast('Đã bỏ dấu trang')
    return
  }
  const start = layout.start.value
  const words = readableText(text, { start, end: Math.min(text.length, start + 240) }).replace(/\s+/g, ' ')
  reading.addBookmark({
    bookSlug,
    chapterSlug: chapter.value.slug,
    chapterTitle: chapter.value.title,
    position: position.value,
    excerpt: words.length > 160 ? `${words.slice(0, words.lastIndexOf(' ', 158))}…` : words,
  })
  showToast('Đã đánh dấu trang')
}

// ---- Footnotes ----

const noteEl = ref<HTMLElement | null>(null)
const footnote = ref<{ html: string, style: Record<string, string> } | null>(null)

function openFootnote(link: HTMLElement, noteId: string) {
  const note = contentEl.value?.querySelector<HTMLElement>(`#${CSS.escape(noteId)}`)
  if (!note) return
  const copy = note.cloneNode(true) as HTMLElement
  copy.querySelectorAll('.r-fnback').forEach(node => node.remove())

  const rect = link.getBoundingClientRect()
  const width = Math.min(384, window.innerWidth - 32)
  const left = Math.min(Math.max(16, rect.left - 24), window.innerWidth - width - 16)
  const top = rect.bottom + 230 > window.innerHeight ? Math.max(72, rect.top - 238) : rect.bottom + 8
  footnote.value = { html: copy.innerHTML, style: { '--note-top': `${top}px`, '--note-left': `${left}px` } }
}
onClickOutside(noteEl, () => { footnote.value = null })

// ---- Panel ----

function openPanel(tab: ReaderPanelTab) {
  settingsOpen.value = false
  closeMenu()
  panelTab.value = tab
  panelOpen.value = true
  if (tab === 'search') nextTick(() => panel.value?.focusSearch())
}

function togglePanel(tab: ReaderPanelTab) {
  if (panelOpen.value && panelTab.value === tab) panelOpen.value = false
  else openPanel(tab)
}

function openItem(item: NotebookItem) {
  jumpTo(item.chapterSlug, item.kind === 'highlight' ? { highlight: item.id } : { position: item.position })
}

function openResult(result: BookSearchResult, words: string) {
  const same = result.chapterSlug === chapter.value.slug
  jumpTo(result.chapterSlug, { search: words, nth: result.nth }, same ? 'Đã đến kết quả trong chương này' : 'Đã mở chương có kết quả')
}

function openHeading(offset: number) {
  layout.show(offset)
  moved('jump')
  pickedHeading.value = offset
  if (!docked.value) panelOpen.value = false
}

/** The search panel stands open beside the text. */
const searching = computed(() => docked.value && panelTab.value === 'search')
watch(searching, (now) => {
  if (now || !shownResult.value) return
  shownResult.value = null
  paintResults()
})
// Crossing between large and small windows changes what the panel is.
watch(isLarge, () => { panelOpen.value = false })

const panelProps = computed(() => ({
  tab: panelTab.value,
  query: query.value,
  book: book.value ?? null,
  chapter: chapter.value,
  headings: headings.value,
  currentHeading: currentHeading.value,
  percent: readPercent.value,
  completed: finishedChapters.value,
  playing: voiceReads.value ? narration.track.value?.chapter : undefined,
}))
const panelEvents = {
  'update:tab': (tab: ReaderPanelTab) => { panelTab.value = tab },
  'update:query': (value: string) => { query.value = value },
  'chapter': (slug: string) => {
    if (slug === chapter.value.slug) openHeading(0)
    else jumpTo(slug, { at: 'start' }, 'Đã chuyển chương')
  },
  'heading': openHeading,
  'item': openItem,
  'result': openResult,
}

// ---- Mouse, wheel and touch ----

function onClick(event: MouseEvent) {
  const target = event.target as HTMLElement
  const link = target.closest('a')
  if (link && contentEl.value?.contains(link)) {
    const href = link.getAttribute('href') ?? ''
    const noteId = link.getAttribute('data-footnote')
    if (noteId) {
      event.preventDefault()
      openFootnote(link, noteId)
    }
    else if (href.startsWith('#')) {
      event.preventDefault()
      const place = document.getElementById(decodeURIComponent(href.slice(1)))
      if (place) openHeading(offsetOfElement(place))
    }
    else if (href.startsWith('/') && !link.target) {
      event.preventDefault()
      navigateTo(href)
    }
    return
  }
  if (target.closest('a, button, input, textarea')) return
  if (!document.getSelection()?.isCollapsed) return

  const item = highlightAt(event.clientX, event.clientY)
  const box = item && boxOf(item)
  if (item && box) {
    choice.value = { span: { start: item.start, end: item.end }, box, touch: false, highlight: { ...item.highlight } }
    writing.value = false
    return
  }

  if (dismissed || !touching) return
  if (paged.value && event.clientX < window.innerWidth * 0.25) turnByTouch(-1)
  else if (paged.value && event.clientX > window.innerWidth * 0.75) turnByTouch(1)
  else barsHidden.value = !barsHidden.value
}

function turnByTouch(direction: -1 | 1) {
  barsHidden.value = true
  turn(direction)
}

let touchStart: { x: number, y: number } | null = null
/** This press closed a menu, so it should not also turn the page. */
let dismissed = false

function onPointerDown(event: PointerEvent) {
  touching = event.pointerType !== 'mouse'
  touchStart = touching && event.isPrimary ? { x: event.clientX, y: event.clientY } : null
}

function onPointerUp(event: PointerEvent) {
  const from = touchStart
  touchStart = null
  if (!from || !paged.value || !document.getSelection()?.isCollapsed) return
  const across = event.clientX - from.x
  const down = event.clientY - from.y
  if (Math.abs(across) > 45 && Math.abs(across) > Math.abs(down) * 1.4) turnByTouch(across < 0 ? 1 : -1)
}

// One page per notch of a mouse wheel and per swipe on a trackpad. A trackpad
// keeps sending smaller and smaller steps after the fingers have left it; a
// spinning mouse wheel keeps sending equal, large ones.
let wheelAt = 0
let wheelStep = 0
let wheelSum = 0
let wheelTurnedAt = 0
let wheelDone = false

function onWheel(event: WheelEvent) {
  if (!paged.value || event.ctrlKey) return
  event.preventDefault()
  const delta = (Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY) * (event.deltaMode === 0 ? 1 : 40)
  const size = Math.abs(delta)
  const now = performance.now()
  if (now - wheelAt > 160) {
    wheelSum = 0
    wheelDone = false
  }
  const notch = size >= 90 && Math.abs(size - wheelStep) < 1 && now - wheelTurnedAt > 180
  wheelAt = now
  wheelStep = size
  wheelSum += delta
  if ((wheelDone && !notch) || Math.abs(wheelSum) < 30) return
  wheelDone = true
  wheelTurnedAt = now
  const direction = wheelSum > 0 ? 1 : -1
  wheelSum = 0
  turn(direction)
}

useEventListener(document, 'pointerdown', (event) => {
  dismissed = Boolean(choice.value) && !writing.value && !(event.target as HTMLElement | null)?.closest?.('.reader-menu')
  if (dismissed) closeMenu()
})
useEventListener(viewportEl, 'pointerdown', onPointerDown)
useEventListener(viewportEl, 'pointerup', onPointerUp)
useEventListener(document, 'mouseup', (event) => {
  if (touching || event.button !== 0 || (event.target as HTMLElement | null)?.closest?.('.reader-menu')) return
  setTimeout(() => readSelection(false))
})
useEventListener(document, 'selectionchange', () => {
  if (touching) readTouchSelection()
})

// A link or button on another page got the keyboard focus: show its page.
function onFocus(event: FocusEvent) {
  const target = event.target as HTMLElement
  if (!paged.value || !flowEl.value?.contains(target) || target === flowEl.value) return
  const at = layout.pageOf(target.getBoundingClientRect())
  if (at !== page.value) layout.show(contentEl.value?.contains(target) ? offsetOfElement(target) : 'end')
}

// ---- Keyboard ----

function onKey(event: KeyboardEvent) {
  const target = event.target as HTMLElement | null
  const typing = Boolean(target?.isContentEditable || (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)))
  const key = event.key.length === 1 ? event.key.toLowerCase() : event.key

  if ((event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey && key === 'f') {
    // Pressed again in the search box, it opens the browser's own search.
    if (typing && panelOpen.value && panelTab.value === 'search') return
    event.preventDefault()
    openPanel('search')
    return
  }
  // Sheets and dialogs handle their own keys.
  if (settingsOpen.value || helpOpen.value || (panelOpen.value && !docked.value) || target?.closest('.lib-sheet')) return
  if (event.key === 'Escape') {
    if (footnote.value) footnote.value = null
    else if (choice.value) closeMenu()
    else if (shownResult.value) {
      shownResult.value = null
      paintResults()
    }
    else if (docked.value) panelOpen.value = false
    return
  }
  if (typing || event.ctrlKey || event.metaKey || event.altKey) return

  const onControl = Boolean(target?.closest('button, a'))
  const actions: Record<string, () => void> = {
    'ArrowRight': () => turn(1),
    'ArrowLeft': () => turn(-1),
    ...(paged.value
      ? {
          'PageDown': () => turn(1),
          'ArrowDown': () => turn(1),
          'PageUp': () => turn(-1),
          'ArrowUp': () => turn(-1),
          'Home': () => { layout.show('start'); moved('jump') },
          'End': () => { layout.show('end'); moved('jump') },
          ...(onControl ? {} : { ' ': () => turn(event.shiftKey ? -1 : 1) }),
        }
      : {}),
    'n': () => chapter.value.next && goTo(chapter.value.next.slug, { at: 'start' }, 1),
    'p': () => chapter.value.prev && goTo(chapter.value.prev.slug, { at: 'start' }, -1),
    'm': () => togglePanel('toc'),
    's': () => togglePanel('notes'),
    '/': () => openPanel('search'),
    'b': toggleBookmark,
    'l': toggleListening,
    'f': () => { if (canFullscreen.value) toggleFullscreen() },
    '+': increaseFont,
    '=': increaseFont,
    '-': decreaseFont,
    '?': () => { helpOpen.value = true },
  }
  const action = actions[key]
  if (!action || (event.shiftKey && !['?', '+', ' '].includes(key))) return
  event.preventDefault()
  action()
}
useEventListener(document, 'keydown', onKey)

// ---- Scrolling, window size and full screen ----

let lastScrollY = 0
let frame = 0

useEventListener(window, 'scroll', () => {
  if (frame || paged.value) return
  frame = requestAnimationFrame(() => {
    frame = 0
    const y = window.scrollY
    const step = y - lastScrollY
    lastScrollY = y
    if (!layout.scrolled()) return
    if (Math.abs(step) > 6 && (!isLarge.value || isFullscreen.value)) barsHidden.value = step > 0 && y > 160
    if (y + window.innerHeight >= document.documentElement.scrollHeight - 4) barsHidden.value = false
    moved('reading')
  })
}, { passive: true })

let lastWidth = 0
let gone = false
const relayout = useThrottleFn(() => {
  if (gone) return
  closeMenu()
  footnote.value = null
  layout.refresh()
}, 60, true)
useEventListener(window, 'resize', () => {
  // Phones resize the window when their address bar comes and goes.
  if (!paged.value && window.innerWidth === lastWidth) return
  lastWidth = window.innerWidth
  relayout()
})
watch([dockWidth, playerHeight], () => { layout.refresh() }, { flush: 'post' })
watch(settings, (value) => {
  applyReaderSettings(value)
  layout.refresh()
}, { deep: true })

// In full screen the bars step aside until the mouse comes near them.
let idleTimer: ReturnType<typeof setTimeout> | undefined
watch(isFullscreen, (full) => {
  clearTimeout(idleTimer)
  barsHidden.value = false
  if (full) idleTimer = setTimeout(() => { barsHidden.value = true }, 1800)
})
useEventListener(document, 'mousemove', (event) => {
  if (!isFullscreen.value) return
  const near = event.clientY < 80 || event.clientY > window.innerHeight - 70 || settingsOpen.value
  clearTimeout(idleTimer)
  if (near) barsHidden.value = false
  else idleTimer = setTimeout(() => { barsHidden.value = true }, 700)
})

// ---- Page life cycle ----

useEventListener(window, 'popstate', () => { fromHistory = true })
useEventListener(window, 'pagehide', saveMoves)
useEventListener(document, 'visibilitychange', () => {
  if (document.visibilityState === 'hidden') saveMoves()
  else readSoon()
})
onBeforeRouteLeave(() => { saveMoves() })

onMounted(() => {
  applyReaderSettings(settings.value)
  reading.ensureLoaded()
  reading.loadCompletions(bookSlug)
  lastWidth = window.innerWidth

  if (reading.loaded.value) openBook()
  else {
    // An old sign-in is being renewed, and whose saved place this is will be
    // known in a moment: wait for it, so the book opens at the right page.
    const start = () => {
      stop()
      clearTimeout(timeout)
      if (!gone && !ready.value) openBook()
    }
    const stop = watch(reading.loaded, (loaded) => {
      if (loaded) start()
    })
    const timeout = setTimeout(start, 3000)
  }

  // Web fonts change where the pages break.
  document.fonts?.ready.then(relayout)
  document.fonts?.addEventListener('loadingdone', relayout)
})

/** Shows the chapter where the reader asked for, or where they left it. */
function openBook() {
  const asked = typeof route.query.pos === 'string' ? Number(route.query.pos) : Number.NaN
  const saved = reading.progressFor(bookSlug)
  // It is being read aloud already: open at those words.
  const along = !Number.isFinite(asked) && voiceHere.value
  const resuming = !Number.isFinite(asked) && !along && saved?.chapterSlug === chapter.value.slug && saved.position > 0
  reading.resumeChapter(chapter.value)
  away.value = listening.value && !along
  openText(Number.isFinite(asked) ? { position: asked } : along ? { position: narration.position.value } : resuming ? { position: saved.position } : { at: 'start' }, 0)
  showReader()
  lastScrollY = window.scrollY
  ready.value = true
  readSoon()
  if (chosen || Number.isFinite(asked)) saveNow()
  else saveFirstPlace()

  if (resuming) showToast('Đã mở lại chỗ bạn đọc dở', { label: 'Về đầu chương', run: () => openHeading(0) })
  else offerLatest()
  if (Number.isFinite(asked)) router.replace({ query: {} })
}

onBeforeUnmount(() => {
  gone = true
  clearTimeout(toastTimer)
  clearTimeout(idleTimer)
  clearTimeout(readTimer)
  cancelAnimationFrame(frame)
  document.fonts?.removeEventListener('loadingdone', relayout)
  clearPaint()
  const next = router.currentRoute.value
  if (next.name !== readerRoute) {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => undefined)
    clearReaderSettings()
  }
})

// ---- Materials from the course lesson ----

const materials = computed(() => {
  const { materials: found, lessonPath } = chapter.value
  if (!lessonPath) return []
  const items: { label: string, icon: string, to: { path: string, query?: Record<string, string> } }[] = []
  if (found.video) items.push({ label: 'Xem video', icon: 'mdi:play-circle-outline', to: { path: lessonPath, query: { tab: 'video' } } })
  if (found.audio) items.push({ label: 'Nghe audio', icon: 'mdi:headphones', to: { path: lessonPath, query: { tab: 'audio' } } })
  if (found.slide) items.push({ label: 'Xem slide', icon: 'mdi:presentation', to: { path: lessonPath, query: { tab: 'slide' } } })
  if (found.infographic) items.push({ label: 'Xem infographic', icon: 'mdi:image-outline', to: { path: lessonPath } })
  if (found.quiz) items.push({ label: 'Câu hỏi ôn tập', icon: 'mdi:help-circle-outline', to: { path: lessonPath, query: { tab: 'quiz' } } })
  return items
})

// ---- SEO ----
// The same text is also a course lesson; the lesson page stays the canonical copy.

useSeo({
  title: () => `${chapter.value.title} – ${chapter.value.bookTitle} | Thư viện Chánh Đạo`,
  description: () => chapter.value.excerpt,
  url: () => chapter.value.lessonPath ?? libraryChapterPath(bookSlug, chapter.value.slug),
  pageType: 'Article',
  section: () => chapter.value.part,
  dateModified: () => chapter.value.updatedAt,
  keywords: () => [chapter.value.title, chapter.value.bookTitle, chapter.value.part, 'đọc sách Phật giáo'],
  breadcrumbs: () => [
    { name: 'Trang chủ', url: '/' },
    { name: 'Thư viện', url: '/thu-vien' },
    { name: chapter.value.bookTitle, url: libraryBookPath(bookSlug) },
    { name: chapter.value.title, url: libraryChapterPath(bookSlug, chapter.value.slug) },
  ],
})
</script>

<template>
  <div class="reader" :class="{ 'is-bars-hidden': barsHidden && !settingsOpen }">
    <header class="reader-bar" :class="{ 'is-busy': busy }">
      <NuxtLink :to="libraryBookPath(bookSlug)" class="reader-icon-btn" aria-label="Về trang sách" title="Về trang sách">
        <Icon name="mdi:arrow-left" aria-hidden="true" />
      </NuxtLink>
      <button
        type="button"
        class="reader-icon-btn reader-only-large"
        aria-label="Mục lục"
        title="Mục lục (M)"
        :aria-expanded="docked && panelTab === 'toc'"
        @click="togglePanel('toc')"
      >
        <Icon name="mdi:format-list-bulleted" aria-hidden="true" />
      </button>
      <button
        type="button"
        class="reader-icon-btn reader-only-large"
        aria-label="Tìm trong sách"
        title="Tìm trong sách (Ctrl + F)"
        :aria-expanded="docked && panelTab === 'search'"
        @click="togglePanel('search')"
      >
        <Icon name="mdi:magnify" aria-hidden="true" />
      </button>

      <div class="reader-bar__titles">
        <span class="reader-bar__book">{{ chapter.bookTitle }}</span>
        <span class="reader-bar__chapter">{{ chapter.title }}</span>
      </div>
      <span class="reader-bar__space reader-only-large" aria-hidden="true" />

      <button
        type="button"
        class="reader-icon-btn reader-only-small"
        aria-label="Mục lục, sổ tay và tìm trong sách"
        @click="openPanel(panelTab)"
      >
        <Icon name="mdi:format-list-bulleted" aria-hidden="true" />
      </button>
      <button
        v-if="chapter.narration"
        type="button"
        class="reader-icon-btn reader-voice"
        :aria-pressed="voiceReads"
        :aria-label="voiceReads ? 'Tạm dừng nghe' : 'Nghe từ trang này'"
        :title="voiceReads ? 'Tạm dừng nghe (L)' : 'Nghe từ trang này (L)'"
        @click="toggleListening"
      >
        <Icon :name="voiceReads ? 'mdi:pause' : 'mdi:headphones'" aria-hidden="true" />
        <span class="reader-voice__label" aria-hidden="true">Nghe</span>
      </button>
      <button
        type="button"
        class="reader-icon-btn reader-only-large"
        aria-label="Sổ tay"
        title="Sổ tay: tô sáng, ghi chú, dấu trang (S)"
        :aria-expanded="docked && panelTab === 'notes'"
        @click="togglePanel('notes')"
      >
        <Icon name="mdi:notebook-outline" aria-hidden="true" />
      </button>
      <button
        type="button"
        class="reader-icon-btn"
        title="Đánh dấu trang (B)"
        :aria-pressed="Boolean(currentBookmark)"
        :aria-label="currentBookmark ? 'Bỏ dấu trang ở đây' : 'Đánh dấu trang ở đây'"
        @click="toggleBookmark"
      >
        <Icon :name="currentBookmark ? 'mdi:bookmark' : 'mdi:bookmark-outline'" aria-hidden="true" />
      </button>
      <button
        type="button"
        class="reader-icon-btn"
        aria-label="Nền, cỡ chữ và cách đọc"
        title="Nền, cỡ chữ và cách đọc"
        :aria-expanded="settingsOpen"
        @click="settingsOpen = !settingsOpen"
      >
        <Icon name="mdi:format-size" aria-hidden="true" />
      </button>
      <button
        v-if="canFullscreen || !ready"
        type="button"
        class="reader-icon-btn reader-only-large"
        :aria-label="isFullscreen ? 'Thoát toàn màn hình' : 'Toàn màn hình'"
        title="Toàn màn hình (F)"
        @click="toggleFullscreen()"
      >
        <Icon :name="isFullscreen ? 'mdi:fullscreen-exit' : 'mdi:fullscreen'" aria-hidden="true" />
      </button>
      <div class="reader-progress" aria-hidden="true">
        <span :style="{ transform: `scaleX(${finished ? 1 : position})` }" />
      </div>
    </header>

    <aside v-if="docked" class="reader-dock" aria-label="Mục lục, sổ tay và tìm trong sách">
      <div class="reader-dock__body" data-panel-scroll>
        <LibraryReaderPanel ref="panel" v-bind="panelProps" v-on="panelEvents" />
      </div>
    </aside>

    <main class="reader-main" @wheel="onWheel">
      <button type="button" class="reader-turn" aria-label="Trang trước" tabindex="-1" :disabled="ready && page === 0 && !chapter.prev" @click="($event.currentTarget as HTMLElement)?.blur(); turn(-1)">
        <Icon name="mdi:chevron-left" aria-hidden="true" />
      </button>

      <div ref="viewportEl" class="reader-viewport" tabindex="-1" style="outline: none" @click="onClick" @focusin="onFocus">
        <article ref="flowEl" class="reader-article" lang="vi">
          <header class="reader-head">
            <p class="reader-head__part">
              {{ chapter.part }}
            </p>
            <h1 class="reader-head__title">
              {{ chapter.title }}
            </h1>
            <p class="reader-head__meta">
              Chương {{ chapter.index + 1 }}/{{ chapter.total }} · Khoảng {{ chapter.minutes }} phút đọc
            </p>
            <p v-if="chapter.narration" class="reader-listen">
              <button type="button" class="reader-chip reader-listen__button" @click="listenToChapter">
                <Icon :name="voiceHere && voiceReads ? 'mdi:pause' : 'mdi:headphones'" aria-hidden="true" />
                {{ !voiceHere ? 'Nghe chương này' : voiceReads ? 'Tạm dừng' : 'Nghe tiếp' }}
              </button>
              <span>{{ Math.max(1, Math.round(chapter.narration.seconds / 60)) }} phút · giọng đọc AI</span>
            </p>
          </header>

          <!-- eslint-disable-next-line vue/no-v-html -- built and cleaned at build time (build/library/html.ts) -->
          <div ref="contentEl" class="reader-content" v-html="chapter.html" />

          <footer ref="endingEl" class="reader-end">
            <button type="button" class="reader-chip reader-done" :aria-pressed="chapterDone" @click="toggleDone">
              <Icon :name="chapterDone ? 'mdi:check-circle' : 'mdi:check-circle-outline'" aria-hidden="true" />
              {{ chapterDone ? 'Đã xong chương này' : 'Đánh dấu đã xong chương này' }}
            </button>

            <section v-if="materials.length" class="reader-materials" aria-labelledby="hoc-them">
              <h2 id="hoc-them" class="reader-materials__title">
                Học thêm bài này
              </h2>
              <p class="reader-materials__text">
                Bài này có trong pháp tập, kèm tài liệu và câu hỏi ôn tập:
              </p>
              <ul class="reader-materials__list">
                <li v-for="item in materials" :key="item.label">
                  <NuxtLink :to="item.to" prefetch-on="interaction" class="reader-chip">
                    <Icon :name="item.icon" aria-hidden="true" /> {{ item.label }}
                  </NuxtLink>
                </li>
              </ul>
            </section>

            <nav class="reader-pager" aria-label="Chuyển chương">
              <NuxtLink v-if="chapter.prev" :to="libraryChapterPath(bookSlug, chapter.prev.slug)" :prefetch="false" class="reader-pager__link reader-pager__link--prev">
                <span class="reader-pager__dir">← Chương trước</span>
                <span class="reader-pager__title">{{ chapter.prev.title }}</span>
              </NuxtLink>
              <NuxtLink v-if="chapter.next" :to="libraryChapterPath(bookSlug, chapter.next.slug)" :prefetch="false" class="reader-pager__link reader-pager__link--next">
                <span class="reader-pager__dir">Chương sau →</span>
                <span class="reader-pager__title">{{ chapter.next.title }}</span>
              </NuxtLink>
              <NuxtLink v-else :to="libraryBookPath(bookSlug)" class="reader-pager__link reader-pager__link--next">
                <span class="reader-pager__dir">Hết sách</span>
                <span class="reader-pager__title">Về trang sách</span>
              </NuxtLink>
            </nav>
          </footer>
        </article>
        <span v-if="currentBookmark && !settingsOpen" class="reader-ribbon" aria-hidden="true" />
      </div>

      <button type="button" class="reader-turn" aria-label="Trang sau" tabindex="-1" :disabled="ready && page >= pageCount - 1 && !chapter.next" @click="($event.currentTarget as HTMLElement)?.blur(); turn(1)">
        <Icon name="mdi:chevron-right" aria-hidden="true" />
      </button>
    </main>

    <LibraryReaderFooter
      :class="{ 'is-waiting': !ready }"
      :book="book ?? null"
      :chapter="chapter"
      :place="bookPlace"
      :percent="bookPercent"
      :minutes-left="minutesLeft"
      :page="page + 1"
      :page-count="pageCount"
      @seek="(slug, at) => jumpTo(slug, { position: at })"
    />
    <LibraryPlayer v-if="playerHeight" in-reader :here="listening" :away="away || !voiceHere" @return="goToVoice" />

    <LibrarySheet :open="panelOpen && !isLarge" title="Trong sách này" side="left" @update:open="panelOpen = $event">
      <LibraryReaderPanel ref="panel" v-bind="panelProps" v-on="panelEvents" />
    </LibrarySheet>

    <LibrarySheet v-model:open="settingsOpen" title="Hiển thị" :side="isLarge ? 'popover' : 'bottom'">
      <LibraryReaderSettings :paged="paged" :columns="columns" @help="settingsOpen = false; helpOpen = true" />
    </LibrarySheet>

    <LibrarySheet v-model:open="helpOpen" title="Phím tắt khi đọc" side="center">
      <LibraryReaderHelp />
    </LibrarySheet>

    <LibrarySelectionMenu
      v-if="choice"
      :key="choice.highlight?.id ?? 'selection'"
      :box="choice.box"
      :touch="choice.touch"
      :existing="Boolean(choice.highlight)"
      :color="choice.highlight?.color"
      :note="choice.highlight?.note"
      :writing="writing"
      :listenable="Boolean(chapter.narration)"
      @listen="listenToChoice"
      @color="highlightChoice"
      @write="writeNote"
      @save="saveNote"
      @cancel="closeMenu"
      @copy="copyChoice"
      @search="searchChoice"
      @remove="removeChoice"
    />

    <Transition name="reader-fade">
      <div v-if="footnote" ref="noteEl" class="reader-note" role="dialog" aria-label="Chú thích" :style="footnote.style">
        <button type="button" class="reader-icon-btn reader-note__close" aria-label="Đóng chú thích" @click="footnote = null">
          <Icon name="mdi:close" aria-hidden="true" />
        </button>
        <!-- eslint-disable-next-line vue/no-v-html -- a footnote copied from the cleaned chapter text -->
        <div v-html="footnote.html" />
      </div>
    </Transition>

    <Transition name="reader-fade">
      <div v-if="toast" class="reader-toast" role="status">
        <span>{{ toast.message }}</span>
        <button v-if="toast.action" type="button" class="reader-toast__action" @click="toast.action.run(); toast = null">
          {{ toast.action.label }}
        </button>
      </div>
    </Transition>
  </div>
</template>
