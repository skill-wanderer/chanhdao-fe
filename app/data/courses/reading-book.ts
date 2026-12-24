import type { Course, Lesson } from '~/types/course'

export type ReadingChapter = Pick<Lesson, 'slug' | 'title' | 'content'>

export interface ReadingBookPart {
  slug: string
  title: string
  chapters: ReadingChapter[]
}

export type ReadingBookInfo = Pick<Course, 'slug' | 'title' | 'excerpt' | 'description' | 'tags'>
  & { thumbnail: string, instructor: string, createdAt?: string }

// Books that are only read in Thư viện. Their text is loaded book by book by the
// library generator, so do not add them to the eager course catalogue (index.ts)
// that the home and Pháp tập pages use.
export function createReadingBook(info: ReadingBookInfo, parts: ReadingBookPart[]): Course {
  const modules = parts.map((part, i) => ({
    id: `${info.slug}-${part.slug}`,
    slug: part.slug,
    title: part.title,
    order: i + 1,
    lessons: part.chapters.map((chapter, j): Lesson => ({
      ...chapter,
      id: `${info.slug}-${chapter.slug}`,
      type: 'article',
      order: j + 1,
    })),
  }))

  const { createdAt = '2026-12-23', ...rest } = info

  return {
    ...rest,
    id: `course-${info.slug}`,
    difficulty: 'intermediate',
    lessonCount: modules.reduce((count, part) => count + part.lessons.length, 0),
    modules,
    createdAt,
    updatedAt: createdAt,
  }
}
