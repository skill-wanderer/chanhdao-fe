/**
 * Lays a chapter out as pages to turn or as one page to scroll, and knows
 * which words are on screen.
 *
 * Pages are CSS columns: the article flows into columns as tall as the window
 * and is shifted sideways one page at a time. The reader's place is the offset
 * of a character (see utils/reader-text), so it survives a new window size,
 * font size or side panel: the page that holds that character is shown again.
 */
import type { Ref } from 'vue'
import type { ReaderSettings } from './useReaderSettings'
import type { TextMap } from '~/utils/reader-text'
import { applyPageBox, READER_COLUMN_GAP, readerPageBox } from './useReaderSettings'
import { drawnCharacter, firstDrawnWhere } from '~/utils/reader-text'

/** Where to open a chapter: an edge, or the offset of a character. */
export type ReaderPlace = 'start' | 'end' | number

/** Heights covered by the toolbar and the footer. Match reader.css. The player stands above the footer. */
const TOOLBAR = 56
const FOOTER = 52
/** Distance from the top of the window to the line being read when scrolling. */
const READING_LINE = TOOLBAR + 14

interface ReaderLayoutElements {
  /** Shows one page; clips the others. */
  viewport: Ref<HTMLElement | null>
  /** The article: title, text and end of chapter. */
  flow: Ref<HTMLElement | null>
  /** Last part of the article; tells how many pages there are. */
  ending: Ref<HTMLElement | null>
}

export function useReaderLayout(
  elements: ReaderLayoutElements,
  settings: Ref<ReaderSettings>,
  dock: Ref<number>,
  /** Height of the player, or 0. */
  player: Ref<number>,
) {
  const map = shallowRef<TextMap | null>(null)
  const paged = ref(false)
  const columns = ref<1 | 2>(1)
  const page = ref(0)
  const pageCount = ref(1)
  /** Offsets of the words on screen: from `start` up to `end`. */
  const start = ref(0)
  const end = ref(0)
  const length = computed(() => map.value?.length ?? 0)
  /** The last words of the chapter are on screen (or on the final page in paged mode). */
  const finished = computed(() => paged.value
    ? page.value >= pageCount.value - 1
    : (length.value > 0 && end.value >= length.value))

  /**
   * The place to hold on to when the layout changes. Only the reader's own
   * moves change it, so resizing, switching between pages and scrolling, or
   * reopening the book never drifts.
   */
  const anchor = ref<ReaderPlace>('start')
  /** That place in the chapter, 0–1. */
  const position = computed(() => {
    if (!length.value || anchor.value === 'start') return 0
    return anchor.value === 'end' ? 1 : Math.min(1, anchor.value / length.value)
  })
  let step = 1
  /** When the layout last scrolled by itself; that is not the reader moving. */
  let scrolledItselfAt = 0

  function applyBox() {
    const box = readerPageBox(window.innerWidth, window.innerHeight, dock.value, settings.value)
    applyPageBox(box, dock.value, player.value)
    paged.value = box.paged
    columns.value = box.columns
    step = box.page + READER_COLUMN_GAP
  }

  function pageOf(rect: DOMRect): number {
    const left = elements.flow.value?.getBoundingClientRect().left ?? 0
    return Math.max(0, Math.floor((rect.left - left + 2) / step))
  }

  function measure() {
    if (!paged.value) {
      pageCount.value = 1
      return
    }
    const boxes = elements.ending.value?.getClientRects()
    const last = boxes?.[boxes.length - 1]
    pageCount.value = last ? pageOf(last) + 1 : 1
  }

  function readVisible() {
    const text = map.value
    if (!text) return
    if (paged.value) {
      start.value = page.value === 0 ? 0 : firstDrawnWhere(text, rect => pageOf(rect) >= page.value)
      end.value = page.value >= pageCount.value - 1 ? text.length : firstDrawnWhere(text, rect => pageOf(rect) > page.value)
    }
    else {
      const bottom = window.innerHeight - FOOTER - player.value
      start.value = window.scrollY < 4 ? 0 : firstDrawnWhere(text, rect => rect.bottom > READING_LINE - 4)
      end.value = firstDrawnWhere(text, rect => rect.top > bottom)
    }
  }

  function shift(animate: -1 | 0 | 1) {
    const flow = elements.flow.value
    if (!flow) return
    const to = `translateX(${-page.value * step}px)`
    flow.style.transform = paged.value ? to : ''
    if (!paged.value || !animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    flow.animate(
      [{ transform: `translateX(${-page.value * step + animate * 36}px)`, opacity: 0.25 }, { transform: to, opacity: 1 }],
      { duration: 170, easing: 'ease-out' },
    )
  }

  /** Shows a place. `move` is false when only the layout changed; `glide` scrolls there instead of jumping. */
  function show(place: ReaderPlace, options: { animate?: -1 | 0 | 1, move?: boolean, glide?: boolean } = {}) {
    const { animate = 0, move = true } = options
    const glide = options.glide && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (paged.value) {
      if (window.scrollY) window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      const found = typeof place === 'number' && map.value ? drawnCharacter(map.value, place) : null
      if (place === 'start' || place === 0) page.value = 0
      else page.value = Math.min(pageCount.value - 1, found ? pageOf(found.rect) : pageCount.value - 1)
      shift(animate)
    }
    else {
      shift(0)
      const found = typeof place === 'number' && place > 0 && map.value ? drawnCharacter(map.value, place) : null
      let top = 0
      if (found) top = found.rect.top + window.scrollY - READING_LINE
      else if (place !== 'start' && place !== 0) top = document.documentElement.scrollHeight
      // Gliding there takes the browser about half a second.
      scrolledItselfAt = performance.now() + (glide ? 700 : 0)
      window.scrollTo({ top: Math.max(0, top), behavior: glide ? 'smooth' : 'instant' })
    }
    readVisible()
    if (move) anchor.value = place
  }

  /** Turns to another page. Returns false at either end of the chapter. */
  function turn(direction: -1 | 1): boolean {
    const target = page.value + direction
    if (!paged.value || target < 0 || target >= pageCount.value) return false
    page.value = target
    shift(direction)
    readVisible()
    anchor.value = page.value >= pageCount.value - 1 && start.value >= length.value ? 'end' : start.value
    return true
  }

  /** Call on scroll events. Returns false when the reader did not scroll. */
  function scrolled(): boolean {
    if (paged.value) return false
    readVisible()
    if (performance.now() - scrolledItselfAt < 120) return false
    anchor.value = start.value
    return true
  }

  /** Measures again after anything that moves the text, keeping the place. */
  function refresh() {
    applyBox()
    if (!map.value) return
    // Positions are measured from page one.
    if (elements.flow.value) elements.flow.value.style.transform = ''
    measure()
    show(anchor.value, { move: false })
  }

  /** Sets the text of a newly opened chapter and shows a place in it. */
  function open(text: TextMap, place: ReaderPlace, animate: -1 | 0 | 1 = 0) {
    map.value = text
    anchor.value = place
    applyBox()
    if (elements.flow.value) elements.flow.value.style.transform = ''
    measure()
    show(place, { animate })
  }

  /** The words at `offset` are on the page being shown. */
  function isShowing(offset: number): boolean {
    return offset >= start.value && (offset < end.value || (finished.value && offset >= end.value))
  }

  return {
    map, paged, columns, page, pageCount, start, end, length, finished, position,
    open, show, turn, scrolled, refresh, isShowing, pageOf,
  }
}
