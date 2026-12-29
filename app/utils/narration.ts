/**
 * Where a recording is in the text it reads aloud.
 *
 * Each recording comes with its sentences and their times, written by
 * scripts/publish-audiobooks.py. The voice reads the chapter in order, but not
 * every character of it: Chinese characters and the numbers of footnotes are
 * left out, and "HT." is read as "Hòa thượng". So sentences are found in the
 * chapter by their letters and digits, one after the other, and one that is
 * worded differently is whatever stands between its neighbours.
 *
 * Plain functions, so tests can run them without a browser. Places in the text
 * are offsets as in ./reader-text.
 */

/** A sentence: when it starts and ends, in seconds, and its words. */
export type NarrationCue = [start: number, end: number, text: string]

export interface NarrationTimes {
  duration: number
  cues: NarrationCue[]
}

/** A piece of the chapter's text, in order. */
export interface NarrationPiece {
  text: string
  /** It is on the page, but not read aloud. */
  skip?: boolean
}

export interface NarrationSentence {
  /** Seconds. */
  start: number
  end: number
  /** Offsets in the chapter's text. */
  from: number
  to: number
}

export interface NarrationTimeline {
  duration: number
  /** Characters in the chapter's text. */
  length: number
  sentences: NarrationSentence[]
}

const SPOKEN = /[\p{L}\p{N}]/u
/** The same characters scripts/audiobook_text.py leaves out. */
const CHINESE = /[\u3000-\u303F\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF]/
const CLOSING = /[.,;:!?…)\]}”’»]/
const OPENING = /[([{“‘«]/

/** The sentences of a recording as published, or null when the file is not what it should be. */
export function parseNarrationTimes(data: unknown): NarrationTimes | null {
  const { duration, cues } = (data ?? {}) as Partial<NarrationTimes>
  if (typeof duration !== 'number' || !(duration > 0) || !Array.isArray(cues) || !cues.length) return null
  const fine = cues.every(cue => Array.isArray(cue)
    && Number.isFinite(cue[0]) && Number.isFinite(cue[1]) && cue[1] >= cue[0] && typeof cue[2] === 'string')
  return fine ? { duration, cues } : null
}

/** The letters and digits that are read aloud, and where each one is. */
function lettersOf(pieces: NarrationPiece[]): { text: string, offsets: number[], raw: string } {
  let text = ''
  let raw = ''
  const offsets: number[] = []
  for (const piece of pieces) {
    if (!piece.skip) {
      let offset = raw.length
      for (const char of piece.text) {
        if (SPOKEN.test(char) && !CHINESE.test(char)) {
          text += char
          for (let unit = 0; unit < char.length; unit++) offsets.push(offset + unit)
        }
        offset += char.length
      }
    }
    raw += piece.text
  }
  return { text, offsets, raw }
}

/** Finds every sentence of a recording in the chapter's text. */
export function alignNarration(times: NarrationTimes, pieces: NarrationPiece[]): NarrationTimeline {
  const page = lettersOf(pieces)
  /** Letters of the page each sentence takes, from `first` up to `last`. */
  const spans: { first: number, last: number }[] = []
  /** Sentences not found since the last one that was, with how many letters each has. */
  let missed: number[] = []
  let cursor = 0

  /** Shares the letters up to `end` among the sentences that were not found. */
  const fillUpTo = (end: number) => {
    const total = missed.reduce((sum, letters) => sum + letters, 0) || 1
    let first = cursor
    let before = 0
    for (const letters of missed) {
      before += letters
      const last = cursor + Math.round((end - cursor) * before / total)
      spans.push({ first, last })
      first = last
    }
    missed = []
  }

  for (const [, , words] of times.cues) {
    const wanted = lettersOf([{ text: words }]).text
    const skipped = missed.reduce((sum, letters) => sum + letters, 0)
    // Not far ahead, or a short sentence would be taken for the same words further on.
    const reach = cursor + skipped + wanted.length + Math.min(400, 10 + 4 * wanted.length)
    const found = wanted ? page.text.slice(cursor, reach).indexOf(wanted) : -1
    if (found === -1) {
      missed.push(wanted.length)
      continue
    }
    const first = cursor + found
    fillUpTo(first)
    cursor = first + wanted.length
    spans.push({ first, last: cursor })
  }
  // Nothing follows them: they go on for about as long as they are.
  if (missed.length) fillUpTo(Math.min(page.text.length, cursor + missed.reduce((sum, letters) => sum + letters, 0)))

  let previous = 0
  const sentences = spans.map(({ first, last }, index): NarrationSentence => {
    const [start, end] = times.cues[index]!
    if (last <= first) return { start, end, from: previous, to: previous }
    let from = page.offsets[first]!
    let to = page.offsets[last - 1]! + 1
    // With the quotes and stops around the words.
    while (from > previous && OPENING.test(page.raw[from - 1]!)) from--
    while (to < page.raw.length && CLOSING.test(page.raw[to]!)) to++
    from = Math.max(from, previous)
    previous = Math.max(to, from)
    return { start, end, from, to: previous }
  })
  return { duration: times.duration, length: page.raw.length, sentences }
}

/** Index of the last item that passes a test the items pass up to some point, or -1. */
function lastWhere<T>(items: T[], test: (item: T) => boolean): number {
  let low = -1
  let high = items.length - 1
  while (low < high) {
    const middle = (low + high + 1) >> 1
    if (test(items[middle]!)) low = middle
    else high = middle - 1
  }
  return low
}

/** The sentence being read at a time. In the pause after a sentence it is still that one. */
export function sentenceAtTime(timeline: NarrationTimeline, time: number): number {
  return Math.max(0, lastWhere(timeline.sentences, sentence => sentence.start <= time))
}

/** The word being read at a time, give or take one: words of a sentence are taken to be equally long. */
export function offsetAtTime(timeline: NarrationTimeline, time: number): number {
  const sentence = timeline.sentences[sentenceAtTime(timeline, time)]
  if (!sentence) return 0
  const share = sentence.end > sentence.start ? (time - sentence.start) / (sentence.end - sentence.start) : 1
  return Math.round(sentence.from + (sentence.to - sentence.from) * Math.min(1, Math.max(0, share)))
}

/** When the sentence that holds a place starts, so that listening from there begins with a whole sentence. */
export function timeAtOffset(timeline: NarrationTimeline, offset: number): number {
  const { sentences } = timeline
  const index = lastWhere(sentences, sentence => sentence.to <= offset) + 1
  return (sentences[index] ?? sentences[sentences.length - 1])?.start ?? 0
}

/** "7:20", "1:03:05". */
export function formatPlayTime(seconds: number): string {
  const whole = Math.max(0, Math.floor(seconds))
  const hours = Math.floor(whole / 3600)
  const minutes = Math.floor(whole / 60) % 60
  const rest = String(whole % 60).padStart(2, '0')
  return hours ? `${hours}:${String(minutes).padStart(2, '0')}:${rest}` : `${minutes}:${rest}`
}
