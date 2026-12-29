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

/** A chapter read aloud (see build/library/narration.ts and docs/audiobooks-workflow.md). */
export interface LibraryNarration {
  /** Says which version of the audio it is, in its address: new audio gets a new address. */
  file: string
  seconds: number
}

/** Where listening to a book starts. */
export interface LibraryListenStart {
  slug: string
  title: string
  narration: LibraryNarration
}

export interface LibraryChapterRef {
  slug: string
  title: string
  minutes: number
  /** Word count; gives each chapter its share of the whole-book progress bar. */
  words: number
  /** Only in the book's `chapters`, not in its table of contents. Omitted when there is no audio. */
  narration?: LibraryNarration
}

export type LibraryTocEntry =
  | { type: 'heading', title: string }
  | ({ type: 'chapter' } & LibraryChapterRef)

export interface LibraryPart {
  title: string
  entries: LibraryTocEntry[]
}

/** A category as books carry it. */
export interface LibraryCategoryRef {
  slug: string
  name: string
}

export interface LibraryCategory extends LibraryCategoryRef {
  description?: string
}

/** Someone on a book's credit line. */
export interface LibraryContributor {
  slug: string
  name: string
  /** What they did for this book, e.g. "Việt dịch". Omitted for the author. */
  role?: string
}

/*
 * `authors`, `categories` and `addedAt` are optional because data saved for
 * offline reading by an older version of the site does not have them.
 */
export interface LibraryBookSummary {
  slug: string
  title: string
  series?: string
  volume?: string
  /** Credit line, e.g. "Ngẫu Ích Đại Sư · Việt dịch: Thích Tuệ Nhuận". */
  author?: string
  /** The people on the credit line, in its order. */
  authors?: LibraryContributor[]
  /** The book's categories, its main one first. */
  categories?: LibraryCategoryRef[]
  description: string
  cover?: string
  /** Small copy of the cover, for lists (see build/library/covers.ts). Omitted when there is none: use the cover. */
  thumb?: string
  chapterCount: number
  words: number
  minutes: number
  /** Minutes of audio, when chapters of the book can be listened to. */
  listenMinutes?: number
  /** The first chapter with audio, so that a list of books can start it in the click. With `listenMinutes`. */
  listenFirst?: LibraryListenStart
  firstChapter: string
  /** When the book's course was created, for "Mới thêm" (newest first). */
  addedAt?: string
  updatedAt: string
  /** Course page for the same text, with video, audio, slides and quizzes. Omitted for reading-only books hidden from Pháp tập. */
  coursePath?: string
}

/** What this reader has done with a book, as lists show it. Known only in the browser. */
export interface LibraryBookMarks {
  /** How much of it they have read, 0–100, once they have started. */
  percent?: number
  /** When they last read it (ms since epoch). */
  readAt?: number
  /** Saved on this device for offline reading. */
  downloaded?: boolean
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
  /** The chapter read aloud. Omitted when there is no audio. */
  narration?: LibraryNarration
  /** The course lesson this chapter comes from. Omitted for reading-only books hidden from Pháp tập. */
  lessonPath?: string
  updatedAt: string
}

export interface LibraryIndex {
  generatedAt: string
  /** Categories that have books, in shelf order. */
  categories?: LibraryCategory[]
  books: LibraryBookSummary[]
}

/** Plain text of every chapter, loaded only when a reader searches the book. */
export interface LibrarySearchData {
  book: string
  chapters: { slug: string, title: string, text: string }[]
}

export const LIBRARY_BASE_PATH = '/thu-vien'
export const LIBRARY_DATA_PATH = '/_library'

const AUTHOR_SEGMENT = 'tac-gia'
const CATEGORY_SEGMENT = 'the-loai'

/** Path segments under /thu-vien that are pages of their own, so no book can have them as its slug. */
export const LIBRARY_RESERVED_SLUGS: readonly string[] = [AUTHOR_SEGMENT, CATEGORY_SEGMENT]

export function libraryBookPath(book: string): string {
  return `${LIBRARY_BASE_PATH}/${book}`
}

export function libraryAuthorPath(author: string): string {
  return `${LIBRARY_BASE_PATH}/${AUTHOR_SEGMENT}/${author}`
}

export function libraryCategoryPath(category: string): string {
  return `${LIBRARY_BASE_PATH}/${CATEGORY_SEGMENT}/${category}`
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

export function libraryThumbUrl(book: string): string {
  return `${LIBRARY_DATA_PATH}/covers/${book}.webp`
}

/** The audio of a chapter ("mp3"), or its sentences with their times ("json"), under the audio host. */
export function libraryNarrationPath(book: string, chapter: string, narration: LibraryNarration, type: 'mp3' | 'json'): string {
  return `/${book}/${chapter}.${narration.file}.${type}`
}
