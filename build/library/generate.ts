/**
 * Builds the library data served at /_library from the course data.
 *
 *   index.json                    books on the shelf, and the categories they are in
 *   books/<book>.json             one book: details and table of contents
 *   books/<book>/<chapter>.json   one chapter: clean HTML, materials, prev/next
 *   search/<book>.json            plain text of the book, for search in the reader
 *   covers/<book>.webp            small copy of the cover, for lists (see ./covers.ts)
 *
 * Pages fetch one of these files at a time, so reading a chapter downloads
 * only that chapter instead of the bundle that holds every course. The author
 * and category pages (/thu-vien/tac-gia/<slug>, /thu-vien/the-loai/<slug>)
 * are built from index.json.
 */
import { mkdir, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { createJiti } from 'jiti'
import type { Course, Lesson } from '../../app/types/course'
import { isVisibleCourse } from '../../app/types/course'
import type { LibraryAuthorConfig, LibraryBookConfig, LibraryCategoryConfig } from '../../app/data/library'
import type {
  LibraryBook,
  LibraryBookSummary,
  LibraryCategory,
  LibraryChapter,
  LibraryChapterRef,
  LibraryIndex,
  LibraryMaterials,
  LibraryPart,
  LibrarySearchData,
} from '../../app/types/library'
import {
  libraryAuthorPath,
  libraryBookPath,
  libraryCategoryPath,
  libraryChapterPath,
  libraryThumbUrl,
  LIBRARY_BASE_PATH,
  LIBRARY_RESERVED_SLUGS,
} from '../../app/types/library'
import { getCoursePath, getLessonPath } from '../../app/utils/course-paths'
import { checkLibraryCatalog, formatCredits, resolveBookCatalog, type LibraryCatalog } from './catalog'
import { writeSmallCover } from './covers'
import { cleanChapterHtml } from './html'
import { listenFirst, listenMinutes, readNarrationList, unusedNarration, type NarrationList } from './narration'

/** Reading speed for Vietnamese text, in words (syllables) per minute. */
const WORDS_PER_MINUTE = 200

interface Logger {
  info: (message: string) => void
  warn: (message: string) => void
}

export interface ReadLibraryOptions {
  rootDir: string
  srcDir: string
  logger?: Logger
}

export interface GenerateLibraryOptions extends ReadLibraryOptions {
  /** Where the site's own files are, such as the covers. */
  publicDir: string
  outDir: string
}

export interface GenerateLibraryResult {
  routes: string[]
  books: number
  chapters: number
  index: LibraryIndex
}

interface DraftChapter {
  ref: LibraryChapterRef
  lesson: Lesson
  part: string
  html: string
  text: string
}

function readingHtml(lesson: Lesson): string {
  const reading = lesson.learningMethods?.find(method => method.type === 'reading' && method.readingContent)
  return reading?.readingContent || lesson.content || ''
}

function materialsOf(lesson: Lesson): LibraryMaterials {
  const methods = lesson.learningMethods ?? []
  const materials: LibraryMaterials = {}
  const video = methods.find(method => method.type === 'video' && method.videoUrl)?.videoUrl
  const audio = methods.find(method => method.type === 'audio' && method.audioEmbedUrl)?.audioEmbedUrl
  const slide = methods.find(method => method.type === 'slide' && method.slideUrl)?.slideUrl
  const infographic = methods.find(method => method.infographicUrl)?.infographicUrl
  if (video) materials.video = video
  if (audio) materials.audio = audio
  if (slide) materials.slide = slide
  if (infographic) materials.infographic = infographic
  if (lesson.quiz?.questions?.length) materials.quiz = true
  return materials
}

function excerptOf(text: string, length = 180): string {
  if (text.length <= length) return text
  const cut = text.slice(0, length)
  return `${cut.slice(0, Math.max(cut.lastIndexOf(' '), length - 20)).trim()}…`
}

function countWords(text: string): number {
  return text ? text.split(/\s+/).filter(Boolean).length : 0
}

function minutesFor(words: number): number {
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE))
}

async function writeJson(path: string, data: unknown): Promise<void> {
  await mkdir(dirname(path), { recursive: true })
  await writeFile(path, JSON.stringify(data), 'utf8')
}

function buildBook(config: LibraryBookConfig, course: Course, catalog: LibraryCatalog, audio: NarrationList, logger?: Logger) {
  const { categories, authors, warnings } = resolveBookCatalog(config, catalog)
  for (const warning of warnings) logger?.warn(warning)

  const usedSlugs = new Set<string>()
  const parts: LibraryPart[] = []
  const drafts: DraftChapter[] = []
  const skipped: string[] = []

  for (const module of course.modules ?? []) {
    if (module.status === 'draft') continue
    const part: LibraryPart = { title: module.title, entries: [] }

    for (const lesson of module.lessons ?? []) {
      if (lesson.status === 'draft') continue
      const source = readingHtml(lesson)
      const { html, text } = cleanChapterHtml(source, { chapterTitle: lesson.title })

      if (!text) {
        // Section titles without text become headings in the table of contents.
        if (lesson.isSectionHeader) part.entries.push({ type: 'heading', title: lesson.title })
        else skipped.push(`${module.slug}/${lesson.slug}`)
        continue
      }

      // Lesson slugs can repeat across modules; chapter slugs must be unique.
      let slug = lesson.slug
      for (let n = 2; usedSlugs.has(slug); n++) slug = `${lesson.slug}-${n}`
      usedSlugs.add(slug)

      const words = countWords(text)
      const ref: LibraryChapterRef = { slug, title: lesson.title, minutes: minutesFor(words), words }
      part.entries.push({ type: 'chapter', ...ref })
      drafts.push({ ref, lesson, part: module.title, html, text })
    }

    if (part.entries.some(entry => entry.type === 'chapter')) parts.push(part)
  }

  if (skipped.length) {
    logger?.warn(`Thư viện: "${course.slug}" has ${skipped.length} lesson(s) without text, left out of the book: ${skipped.join(', ')}`)
  }

  const refs = drafts.map(({ ref }): LibraryChapterRef => {
    const narration = audio[course.slug]?.[ref.slug]
    return narration ? { ...ref, narration } : ref
  })
  const unused = unusedNarration(audio, course.slug, usedSlugs)
  if (unused) logger?.warn(unused)
  const listening = listenMinutes(refs)

  const words = drafts.reduce((sum, draft) => sum + draft.ref.words, 0)
  const updatedAt = [course.updatedAt, course.createdAt, ...drafts.map(draft => draft.lesson.updatedAt ?? '')]
    .filter(Boolean)
    .sort()
    .at(-1) ?? ''

  const hasCoursePage = isVisibleCourse(course)

  const summary: LibraryBookSummary = {
    slug: course.slug,
    title: config.title ?? course.title,
    ...(config.series ? { series: config.series } : {}),
    ...(config.volume ? { volume: config.volume } : {}),
    author: authors.length ? formatCredits(authors) : (course.author?.name ?? course.instructor),
    authors,
    categories,
    description: config.description ?? course.excerpt,
    cover: config.cover ?? course.thumbnail,
    chapterCount: drafts.length,
    words,
    minutes: minutesFor(words),
    ...(listening ? { listenMinutes: listening, listenFirst: listenFirst(refs) } : {}),
    firstChapter: drafts[0]?.ref.slug ?? '',
    addedAt: course.createdAt,
    updatedAt,
    ...(hasCoursePage ? { coursePath: getCoursePath(course.slug) } : {}),
  }

  const book: LibraryBook = { ...summary, parts, chapters: refs }

  let wordsBefore = 0
  const chapters: LibraryChapter[] = drafts.map((draft, index) => {
    const prev = drafts[index - 1]
    const next = drafts[index + 1]
    const bookStart = words ? wordsBefore / words : 0
    const bookShare = words ? draft.ref.words / words : 0
    wordsBefore += draft.ref.words
    return {
      book: course.slug,
      bookTitle: summary.title,
      slug: draft.ref.slug,
      title: draft.ref.title,
      part: draft.part,
      index,
      total: drafts.length,
      bookStart,
      bookShare,
      html: draft.html,
      words: draft.ref.words,
      minutes: draft.ref.minutes,
      excerpt: excerptOf(draft.text),
      prev: prev ? { slug: prev.ref.slug, title: prev.ref.title } : null,
      next: next ? { slug: next.ref.slug, title: next.ref.title } : null,
      materials: materialsOf(draft.lesson),
      ...(refs[index]!.narration ? { narration: refs[index]!.narration } : {}),
      ...(hasCoursePage ? { lessonPath: getLessonPath(course.slug, draft.lesson.slug) } : {}),
      updatedAt: draft.lesson.updatedAt || course.updatedAt || course.createdAt,
    }
  })

  const search: LibrarySearchData = {
    book: course.slug,
    chapters: drafts.map(draft => ({ slug: draft.ref.slug, title: draft.ref.title, text: draft.text })),
  }

  return { summary, book, chapters, search }
}

/**
 * Reads the library from the course data: the catalog, and then its books one
 * at a time, in shelf order. Also used by scripts/export-library-text.mjs.
 */
export async function readLibrary({ rootDir, srcDir, logger }: ReadLibraryOptions) {
  const jiti = createJiti(import.meta.url, {
    alias: { '~': srcDir, '@': srcDir, '~~': rootDir, '@@': rootDir },
    moduleCache: false,
    interopDefault: true,
  })

  const { libraryBooks, libraryCategories, libraryAuthors } = await jiti.import<{
    libraryBooks: LibraryBookConfig[]
    libraryCategories?: LibraryCategoryConfig[]
    libraryAuthors?: Record<string, LibraryAuthorConfig>
  }>(join(srcDir, 'data', 'library.ts'))

  const catalog: LibraryCatalog = { categories: libraryCategories ?? [], authors: libraryAuthors ?? {} }
  checkLibraryCatalog(catalog)
  const audio = await readNarrationList(srcDir)
  for (const config of libraryBooks) {
    if (LIBRARY_RESERVED_SLUGS.includes(config.course)) {
      throw new Error(`Thư viện: a book cannot have the slug "${config.course}" (app/data/library.ts): ${LIBRARY_BASE_PATH}/${config.course} is a page of its own.`)
    }
  }

  async function* books() {
    for (const config of libraryBooks) {
      const course = await jiti.import<Course>(join(srcDir, 'data', 'courses', config.course, 'index.ts'), { default: true })
        .catch((error: Error) => {
          throw new Error(`Thư viện: cannot load course "${config.course}" listed in app/data/library.ts: ${error.message}`)
        })

      if (course.status === 'draft') {
        logger?.warn(`Thư viện: course "${config.course}" is a draft, so it is not in the library.`)
        continue
      }

      const book = buildBook(config, course, catalog, audio, logger)
      if (book.chapters.length) yield book
      else logger?.warn(`Thư viện: course "${config.course}" has no lesson text yet, so it is not in the library.`)
    }
  }

  return { catalog, audio, books: books() }
}

export async function generateLibrary(options: GenerateLibraryOptions): Promise<GenerateLibraryResult> {
  const { publicDir, outDir, logger } = options
  const { catalog, audio, books } = await readLibrary(options)

  await rm(outDir, { recursive: true, force: true })
  await mkdir(outDir, { recursive: true })

  const routes = [LIBRARY_BASE_PATH]
  const index: LibraryIndex = { generatedAt: new Date().toISOString(), books: [] }
  let chapterTotal = 0

  for await (const { summary, book, chapters, search } of books) {
    const thumb = await writeSmallCover(summary.cover, publicDir, join(outDir, 'covers', `${book.slug}.webp`))
    if (thumb.written) summary.thumb = libraryThumbUrl(book.slug)
    if (thumb.problem) logger?.warn(`Thư viện: "${book.slug}" has no small cover, so phones load the full one. ${thumb.problem}`)

    index.books.push(summary)
    await writeJson(join(outDir, 'books', `${book.slug}.json`), book)
    await writeJson(join(outDir, 'search', `${book.slug}.json`), search)
    routes.push(libraryBookPath(book.slug))

    for (const chapter of chapters) {
      await writeJson(join(outDir, 'books', book.slug, `${chapter.slug}.json`), chapter)
      routes.push(libraryChapterPath(book.slug, chapter.slug))
    }
    chapterTotal += chapters.length
  }

  // Only categories and people with a book on the shelf get a page.
  const shelved = new Set(index.books.flatMap(book => book.categories?.map(category => category.slug) ?? []))
  index.categories = catalog.categories
    .filter(category => shelved.has(category.slug))
    .map(({ slug, name, description }): LibraryCategory => (description ? { slug, name, description } : { slug, name }))
  const credited = new Set(index.books.flatMap(book => book.authors?.map(author => author.slug) ?? []))
  routes.push(
    ...index.categories.map(category => libraryCategoryPath(category.slug)),
    ...[...credited].map(libraryAuthorPath),
  )

  await writeJson(join(outDir, 'index.json'), index)
  for (const slug of Object.keys(audio)) {
    if (!index.books.some(book => book.slug === slug)) logger?.warn(`Thư viện: there is audio for "${slug}", which is not a book in the library.`)
  }
  logger?.info(`Thư viện: ${index.books.length} book(s), ${chapterTotal} chapter(s), ${index.categories.length} categories and ${credited.size} author(s) written to ${outDir}`)

  return { routes, books: index.books.length, chapters: chapterTotal, index }
}
