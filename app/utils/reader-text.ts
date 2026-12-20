/**
 * Places in a chapter, as character offsets in its text.
 *
 * An offset counts the characters of the chapter's text nodes, so it does not
 * depend on the screen, the font or the layout: the same offset is the same
 * word on a phone and on a laptop. Progress, bookmarks and highlights are all
 * kept this way.
 */

export interface TextMap {
  root: HTMLElement
  nodes: Text[]
  /** Offset of the first character of each node. */
  starts: number[]
  length: number
}

export interface TextSpan {
  start: number
  end: number
}

const BLOCKS = 'p,li,h1,h2,h3,h4,h5,h6,blockquote,td,th,dt,dd,pre,figcaption,div,aside,section,header,footer'
const SPACE = /\s/

export function createTextMap(root: HTMLElement): TextMap {
  const nodes: Text[] = []
  const starts: number[] = []
  let length = 0
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) {
    const node = walker.currentNode as Text
    if (!node.data.length) continue
    nodes.push(node)
    starts.push(length)
    length += node.data.length
  }
  return { root, nodes, starts, length }
}

/** Index of the node that holds the character at `offset`. */
function nodeAt(map: TextMap, offset: number): number {
  let low = 0
  let high = map.nodes.length - 1
  while (low < high) {
    const middle = (low + high + 1) >> 1
    if (map.starts[middle]! <= offset) low = middle
    else high = middle - 1
  }
  return low
}

export function spanToRange(map: TextMap, span: TextSpan): Range | null {
  const start = Math.max(0, span.start)
  const end = Math.min(map.length, span.end)
  if (!map.nodes.length || end <= start) return null
  const first = nodeAt(map, start)
  const last = nodeAt(map, end - 1)
  const range = document.createRange()
  range.setStart(map.nodes[first]!, start - map.starts[first]!)
  range.setEnd(map.nodes[last]!, end - map.starts[last]!)
  return range
}

/** Offset of a DOM boundary point, such as one end of a selection. */
function offsetOfPoint(map: TextMap, container: Node, containerOffset: number): number {
  const point = document.createRange()
  point.setStart(container, containerOffset)
  point.collapse(true)

  // First text node that starts at or after the point.
  let low = 0
  let high = map.nodes.length
  while (low < high) {
    const middle = (low + high) >> 1
    if (point.comparePoint(map.nodes[middle]!, 0) >= 0) high = middle
    else low = middle + 1
  }
  const before = map.nodes[low - 1]
  if (before && before === container) return map.starts[low - 1]! + containerOffset
  return low < map.nodes.length ? map.starts[low]! : map.length
}

function charAt(map: TextMap, offset: number): string {
  const index = nodeAt(map, offset)
  return map.nodes[index]?.data[offset - map.starts[index]!] ?? ''
}

/** The part of a selection inside the chapter, without spaces at either end. */
export function rangeToSpan(map: TextMap, range: Range): TextSpan | null {
  if (range.collapsed || !range.intersectsNode(map.root)) return null
  const inside = document.createRange()
  inside.selectNodeContents(map.root)
  const startsInside = inside.comparePoint(range.startContainer, range.startOffset) >= 0
  const endsInside = inside.comparePoint(range.endContainer, range.endOffset) <= 0
  let start = startsInside ? offsetOfPoint(map, range.startContainer, range.startOffset) : 0
  let end = endsInside ? offsetOfPoint(map, range.endContainer, range.endOffset) : map.length
  while (start < end && SPACE.test(charAt(map, start))) start++
  while (end > start && SPACE.test(charAt(map, end - 1))) end--
  return end > start ? { start, end } : null
}

interface CaretDocument {
  caretPositionFromPoint?: (x: number, y: number) => { offsetNode: Node, offset: number } | null
  caretRangeFromPoint?: (x: number, y: number) => Range | null
}

/** Offset of the character under a point of the screen. */
export function offsetFromPoint(map: TextMap, x: number, y: number): number | null {
  const source = document as unknown as CaretDocument
  const position = source.caretPositionFromPoint?.(x, y)
  const range = position ? null : source.caretRangeFromPoint?.(x, y)
  const node = position?.offsetNode ?? range?.startContainer
  if (!node || !map.root.contains(node)) return null
  return offsetOfPoint(map, node, position?.offset ?? range?.startOffset ?? 0)
}

/** The first character drawn on screen at or after `offset`, and where it is. */
export function drawnCharacter(map: TextMap, offset: number): { offset: number, rect: DOMRect } | null {
  if (offset >= map.length || !map.nodes.length) return null
  const range = document.createRange()
  let index = nodeAt(map, offset)
  let local = offset - map.starts[index]!
  for (; index < map.nodes.length; index++, local = 0) {
    const node = map.nodes[index]!
    for (; local < node.data.length; local++) {
      if (SPACE.test(node.data[local]!)) continue
      range.setStart(node, local)
      range.setEnd(node, local + 1)
      const rect = range.getClientRects()[0]
      if (rect && rect.height) return { offset: map.starts[index]! + local, rect }
    }
  }
  return null
}

/**
 * Offset of the first character that passes a test on where it is drawn.
 * Characters are drawn in reading order, so this only looks at a few of them.
 */
export function firstDrawnWhere(map: TextMap, test: (rect: DOMRect) => boolean): number {
  let low = 0
  let high = map.length
  while (low < high) {
    const middle = (low + high) >> 1
    const found = drawnCharacter(map, middle)
    if (!found || test(found.rect)) high = middle
    else low = found.offset + 1
  }
  return drawnCharacter(map, low)?.offset ?? map.length
}

/** Text of a span for people: one line per paragraph, single spaces. */
export function readableText(map: TextMap, span: TextSpan): string {
  const lines: string[] = []
  let block: Element | null = null
  for (let index = nodeAt(map, span.start); index < map.nodes.length && map.starts[index]! < span.end; index++) {
    const node = map.nodes[index]!
    const start = Math.max(0, span.start - map.starts[index]!)
    const text = node.data.slice(start, span.end - map.starts[index]!)
    const parent = node.parentElement?.closest(BLOCKS) ?? null
    if (parent !== block || !lines.length) lines.push(text)
    else lines[lines.length - 1] += text
    block = parent
  }
  return lines.map(line => line.replace(/\s+/g, ' ').trim()).filter(Boolean).join('\n')
}

// ---- Finding saved passages again ----

function withoutSpaces(source: string): { text: string, offsets: number[] } {
  let text = ''
  const offsets: number[] = []
  for (let index = 0; index < source.length; index++) {
    const char = source[index]!
    if (SPACE.test(char)) continue
    text += char
    offsets.push(index)
  }
  return { text, offsets }
}

function wholeText(map: TextMap): string {
  return map.nodes.map(node => node.data).join('')
}

/**
 * Where a saved passage is now. If the chapter was edited since (a corrected
 * typo moves everything after it), the same words nearest to the old place are
 * used. Returns null when the passage is no longer in the chapter.
 */
export function locatePassage(map: TextMap, saved: TextSpan & { text: string }): TextSpan | null {
  const wanted = withoutSpaces(saved.text).text
  if (!wanted) return null
  const source = wholeText(map)
  if (withoutSpaces(source.slice(saved.start, saved.end)).text.startsWith(wanted)) {
    return { start: saved.start, end: Math.min(saved.end, map.length) }
  }

  const chapter = withoutSpaces(source)
  let best: TextSpan | null = null
  for (let at = chapter.text.indexOf(wanted); at !== -1; at = chapter.text.indexOf(wanted, at + 1)) {
    const start = chapter.offsets[at]!
    if (best && Math.abs(best.start - saved.start) <= Math.abs(start - saved.start)) continue
    best = { start, end: chapter.offsets[at + wanted.length - 1]! + 1 }
  }
  return best
}

// ---- Search ----

export interface SearchableText {
  raw: string
  /** Lowercase, without accents, with single spaces. */
  folded: string
  /** For each folded character, its offset in `raw`. */
  offsets: number[]
}

const COMBINING = /[̀-ͯ]/g
const TONES = /[̣̀́̃̉]/g
const foldedCharacters = new Map<string, string>()

/** "Ð" (eth) is common in older digitised texts where "Đ" is meant. */
function foldCharacter(char: string): string {
  let folded = foldedCharacters.get(char)
  if (folded === undefined) {
    folded = char.normalize('NFD').replace(COMBINING, '').toLowerCase()
      .replace(/[đð]/g, 'd').replace(/[“”„«»]/g, '"').replace(/[‘’]/g, '\'').replace(/[–—]/g, '-')
    foldedCharacters.set(char, folded)
  }
  return folded
}

export function createSearchableText(raw: string): SearchableText {
  let folded = ''
  const offsets: number[] = []
  let afterSpace = true
  for (let index = 0; index < raw.length; index++) {
    const char = raw[index]!
    if (SPACE.test(char)) {
      if (!afterSpace) {
        folded += ' '
        offsets.push(index)
        afterSpace = true
      }
      continue
    }
    for (const unit of foldCharacter(char)) {
      folded += unit
      offsets.push(index)
      afterSpace = false
    }
  }
  return { raw, folded, offsets }
}

/** Text as search compares it: lowercase, without accents, single spaces. "Đạo Phật" gives "dao phat". */
export function foldSearchText(value: string): string {
  return createSearchableText(value).folded.trim()
}

/** Spelling with accents; "hòa" and "hoà" count as the same word. */
function spelling(value: string): string {
  return value.normalize('NFD').toLowerCase().replace(/ð/g, 'đ').trim().split(/\s+/)
    .map(word => word.replace(TONES, '') + (word.match(TONES)?.join('') ?? ''))
    .join(' ')
}

/**
 * Places where the words of `query` occur, as spans of `source.raw`. Accents
 * are optional: "dao phat" finds "Đạo Phật". When the reader does type accents
 * and that spelling occurs, only that spelling is returned.
 */
export function searchIn(source: SearchableText, query: string): TextSpan[] {
  const needle = createSearchableText(query).folded.trim()
  if (needle.length < 2) return []

  const found: TextSpan[] = []
  for (let at = source.folded.indexOf(needle); at !== -1; at = source.folded.indexOf(needle, at + needle.length)) {
    // Only whole words or their beginnings: "an" should not match "chân".
    if (at > 0 && /[\p{L}\p{N}]/u.test(source.folded[at - 1]!)) continue
    let end = source.offsets[at + needle.length - 1]! + 1
    while (end < source.raw.length && /[̀-ͯ]/.test(source.raw[end]!)) end++
    found.push({ start: source.offsets[at]!, end })
  }

  const typed = spelling(query)
  if (typed === needle) return found
  const exact = found.filter(span => spelling(source.raw.slice(span.start, span.end)) === typed)
  return exact.length ? exact : found
}

/** Finds `query` in the chapter on screen, as offsets in the chapter's text. */
export function searchChapter(map: TextMap, query: string): TextSpan[] {
  let raw = ''
  const offsets: number[] = []
  let block: Element | null = null
  map.nodes.forEach((node, index) => {
    const parent = node.parentElement?.closest(BLOCKS) ?? null
    // Paragraphs can touch in the HTML; they are still separate words.
    if (raw && parent !== block) {
      raw += ' '
      offsets.push(map.starts[index]!)
    }
    block = parent
    for (let local = 0; local < node.data.length; local++) offsets.push(map.starts[index]! + local)
    raw += node.data
  })
  return searchIn(createSearchableText(raw), query)
    .map(span => ({ start: offsets[span.start]!, end: offsets[span.end - 1]! + 1 }))
}
