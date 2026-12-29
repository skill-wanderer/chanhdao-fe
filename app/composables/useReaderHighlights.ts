/**
 * Draws highlights and search results over the chapter text.
 *
 * Uses the CSS Custom Highlight API, which colours ranges without changing the
 * page (styles in reader.css). Browsers without it (Safari before 17.2, so
 * iPhones that stopped at iOS 16) get <mark> elements instead.
 */
import type { TextMap, TextSpan } from '~/utils/reader-text'
import { createTextMap, spanToRange } from '~/utils/reader-text'

export const HIGHLIGHT_COLORS = [
  { value: 'yellow', label: 'Vàng' },
  { value: 'blue', label: 'Xanh' },
  { value: 'pink', label: 'Hồng' },
  { value: 'orange', label: 'Cam' },
] as const

export type HighlightColor = typeof HIGHLIGHT_COLORS[number]['value']

/** One coloured passage. `noted` underlines passages that carry a note. */
export interface PaintedSpan extends TextSpan {
  color: HighlightColor
  noted?: boolean
}

const PREFIX = 'reader-'
const NAMES = [...HIGHLIGHT_COLORS.map(color => color.value), 'noted', 'search', 'found', 'pending', 'spoken'] as const
type HighlightName = typeof NAMES[number]

function canPaint(): boolean {
  return typeof Highlight === 'function' && typeof CSS !== 'undefined' && Boolean(CSS.highlights)
}

function paint(name: HighlightName, map: TextMap, spans: TextSpan[]): void {
  if (!canPaint()) return
  const ranges = spans.map(span => spanToRange(map, span)).filter((range): range is Range => Boolean(range))
  if (ranges.length) CSS.highlights.set(PREFIX + name, new Highlight(...ranges))
  else CSS.highlights.delete(PREFIX + name)
}

function removeMarks(root: HTMLElement): void {
  for (const mark of root.querySelectorAll('mark[data-reader-mark]')) {
    const parent = mark.parentNode
    mark.replaceWith(...mark.childNodes)
    parent?.normalize()
  }
}

/** Wraps the passages in <mark>. Splits text nodes, so the map must be rebuilt. */
function paintWithMarks(map: TextMap, spans: PaintedSpan[]): TextMap {
  removeMarks(map.root)
  for (const span of spans) {
    const fresh = createTextMap(map.root)
    for (let index = 0; index < fresh.nodes.length; index++) {
      const from = Math.max(0, span.start - fresh.starts[index]!)
      const to = Math.min(fresh.nodes[index]!.data.length, span.end - fresh.starts[index]!)
      if (to <= from) continue
      const node = fresh.nodes[index]!
      if (!node.data.slice(from, to).trim()) continue
      const part = from > 0 ? node.splitText(from) : node
      if (to - from < part.data.length) part.splitText(to - from)
      const mark = document.createElement('mark')
      mark.dataset.readerMark = span.color
      if (span.noted) mark.dataset.noted = ''
      part.replaceWith(mark)
      mark.append(part)
    }
  }
  return createTextMap(map.root)
}

/**
 * Draws the reader's highlights. Returns the text map to use from now on: the
 * fallback changes the text nodes.
 */
export function paintHighlights(map: TextMap, spans: PaintedSpan[]): TextMap {
  if (!canPaint()) return paintWithMarks(map, spans)
  for (const color of HIGHLIGHT_COLORS) {
    paint(color.value, map, spans.filter(span => span.color === color.value))
  }
  paint('noted', map, spans.filter(span => span.noted))
  return map
}

/** Marks search results in the chapter; `current` is the one being shown. */
export function paintSearch(map: TextMap, spans: TextSpan[], current: TextSpan | null): void {
  paint('search', map, spans.filter(span => span.start !== current?.start))
  paint('found', map, current ? [current] : [])
}

/** Keeps the chosen words marked while a note about them is being written. */
export function paintPending(map: TextMap, span: TextSpan | null): void {
  paint('pending', map, span ? [span] : [])
}

/** Marks the sentence being read aloud. */
export function paintSpoken(map: TextMap, span: TextSpan | null): void {
  paint('spoken', map, span ? [span] : [])
}

export function clearPaint(): void {
  if (canPaint()) for (const name of NAMES) CSS.highlights.delete(PREFIX + name)
}
