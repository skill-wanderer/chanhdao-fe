/**
 * Which chapters can be listened to.
 *
 * The audio itself is far too big for git and for a site build. It is hosted on
 * Cloudflare R2; scripts/publish-audiobooks.py uploads a book and lists its
 * chapters in app/data/library-audio.json, which the library build reads here.
 * See docs/audiobooks-workflow.md.
 */
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import type { LibraryListenStart, LibraryNarration } from '../../app/types/library'

/** Per book slug, then per chapter slug. */
export type NarrationList = Record<string, Record<string, LibraryNarration>>

export const NARRATION_LIST_FILE = join('data', 'library-audio.json')

const HOW_TO_FIX = 'scripts/publish-audiobooks.py writes this file: do not edit it by hand, publish the book again.'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/** Checks the list, so that a broken one stops the build instead of reaching readers. */
export function parseNarrationList(json: string): NarrationList {
  let list: unknown
  try {
    list = JSON.parse(json)
  }
  catch (error) {
    throw new Error(`Thư viện: app/${NARRATION_LIST_FILE.replace('\\', '/')} is not valid JSON (${(error as Error).message}). ${HOW_TO_FIX}`)
  }
  if (!isRecord(list)) throw new Error(`Thư viện: the list of audio must be an object. ${HOW_TO_FIX}`)

  for (const [book, chapters] of Object.entries(list)) {
    if (!isRecord(chapters)) throw new Error(`Thư viện: the audio of "${book}" must be a list of chapters. ${HOW_TO_FIX}`)
    for (const [chapter, entry] of Object.entries(chapters)) {
      const { file, seconds } = isRecord(entry) ? entry : {}
      if (typeof file !== 'string' || !/^[0-9a-f]{8}$/.test(file) || typeof seconds !== 'number' || !(seconds > 0)) {
        throw new Error(`Thư viện: the audio of "${book}/${chapter}" is listed wrongly: ${JSON.stringify(entry)}. ${HOW_TO_FIX}`)
      }
    }
  }
  return list as NarrationList
}

/** The published list. Before the first book is published there is none. */
export async function readNarrationList(srcDir: string): Promise<NarrationList> {
  const json = await readFile(join(srcDir, NARRATION_LIST_FILE), 'utf8').catch((error: NodeJS.ErrnoException) => {
    if (error.code === 'ENOENT') return '{}'
    throw error
  })
  return parseNarrationList(json)
}

/** What a warning says about audio that no longer has a chapter, such as after a chapter was renamed. */
export function unusedNarration(list: NarrationList, book: string, chapters: Iterable<string>): string | null {
  const known = new Set(chapters)
  const unused = Object.keys(list[book] ?? {}).filter(chapter => !known.has(chapter))
  if (!unused.length) return null
  return `Thư viện: "${book}" has audio for ${unused.length} chapter(s) it does not have: ${unused.join(', ')}. Publish the book's audio again.`
}

/** The first chapter of a book that can be listened to, if any. */
export function listenFirst(chapters: { slug: string, title: string, narration?: LibraryNarration }[]): LibraryListenStart | undefined {
  for (const { slug, title, narration } of chapters) {
    if (narration) return { slug, title, narration }
  }
}

/** Minutes of audio in a book, or 0 when it has none. */
export function listenMinutes(chapters: { narration?: LibraryNarration }[]): number {
  const seconds = chapters.reduce((sum, chapter) => sum + (chapter.narration?.seconds ?? 0), 0)
  return seconds ? Math.max(1, Math.round(seconds / 60)) : 0
}
