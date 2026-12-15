/**
 * Shapes of the library data the build writes to /_library (see build/library).
 * Pages fetch these files one at a time, so a chapter page only downloads the
 * text of that chapter.
 */

export interface LibraryMaterials {
  video?: string
  audio?: string
  slide?: string
  infographic?: string
  /** The matching course lesson has review questions. */
  quiz?: boolean
}

export interface LibraryChapterRef {
  slug: string
  title: string
  minutes: number
  /** Word count; gives each chapter its share of the whole-book progress bar. */
  words: number
}

export type LibraryTocEntry =
  | { type: 'heading', title: string }
  | ({ type: 'chapter' } & LibraryChapterRef)

export interface LibraryPart {
  title: string
  entries: LibraryTocEntry[]
}

export interface LibraryBookSummary {
  slug: string
  title: string
  series?: string
  volume?: string
  author?: string
  description: string
  cover?: string
  chapterCount: number
  words: number
  minutes: number
  firstChapter: string
  updatedAt: string
  /** Course page for the same text, with video, audio, slides and quizzes. Omitted for reading-only books hidden from Pháp tập. */
  coursePath?: string
}

export interface LibraryBook extends LibraryBookSummary {
  parts: LibraryPart[]
  /** All chapters in reading order. */
  chapters: LibraryChapterRef[]
}

export interface LibraryChapterLink {
  slug: string
  title: string
}

export interface LibraryChapter {
  book: string
  bookTitle: string
  slug: string
  title: string
  part: string
  /** 0-based position in the book's reading order. */
  index: number
  total: number
  /** Where the chapter starts in the book, 0–1, counted in words. */
  bookStart: number
  /** Part of the book this chapter makes up, 0–1, counted in words. */
  bookShare: number
  html: string
  words: number
  minutes: number
  excerpt: string
  prev: LibraryChapterLink | null
  next: LibraryChapterLink | null
  materials: LibraryMaterials
  /** The course lesson this chapter comes from. Omitted for reading-only books hidden from Pháp tập. */
  lessonPath?: string
  updatedAt: string
}

export interface LibraryIndex {
  generatedAt: string
  books: LibraryBookSummary[]
}

/** Plain text of every chapter, loaded only when a reader searches the book. */
export interface LibrarySearchData {
  book: string
  chapters: { slug: string, title: string, text: string }[]
}

export const LIBRARY_BASE_PATH = '/thu-vien'
export const LIBRARY_DATA_PATH = '/_library'

export function libraryBookPath(book: string): string {
  return `${LIBRARY_BASE_PATH}/${book}`
}

export function libraryChapterPath(book: string, chapter: string): string {
  return `${LIBRARY_BASE_PATH}/${book}/${chapter}`
}

export function libraryIndexDataUrl(): string {
  return `${LIBRARY_DATA_PATH}/index.json`
}

export function libraryBookDataUrl(book: string): string {
  return `${LIBRARY_DATA_PATH}/books/${book}.json`
}

export function libraryChapterDataUrl(book: string, chapter: string): string {
  return `${LIBRARY_DATA_PATH}/books/${book}/${chapter}.json`
}

export function librarySearchDataUrl(book: string): string {
  return `${LIBRARY_DATA_PATH}/search/${book}.json`
}
