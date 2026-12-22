import type { Course, Lesson } from '~/types/course'

type Chapter = Pick<Lesson, 'slug' | 'title' | 'content'>

// These transcripts are loaded per volume by the library generator. Keep them
// out of the eager course catalogue used by the home and Pháp tập pages.
export function createVolume(volume: number, excerpt: string, parts: { slug: string, title: string, chapters: Chapter[] }[]): Course {
  const slug = `kinh-vo-luong-tho-giang-giai-quyen-${volume}`
  const modules = parts.map((part, i) => ({
    id: `${slug}-${part.slug}`,
    slug: part.slug,
    title: part.title,
    order: i + 1,
    lessons: part.chapters.map((chapter, j): Lesson => ({
      ...chapter,
      id: `${slug}-${chapter.slug}`,
      type: 'article',
      order: j + 1,
    })),
  }))

  return {
    id: `course-${slug}`,
    slug,
    title: `Kinh Vô Lượng Thọ Giảng Giải – Quyển ${volume}`,
    excerpt,
    description: `Phật Thuyết Đại Thừa Vô Lượng Thọ Trang Nghiêm Thanh Tịnh Bình Đẳng Giác Kinh Giảng Giải. ${excerpt}`,
    thumbnail: '/images/courses/kinh-vo-luong-tho-giang-giai.svg',
    difficulty: 'intermediate',
    lessonCount: modules.reduce((count, part) => count + part.lessons.length, 0),
    modules,
    tags: ['kinh-vo-luong-tho', 'tinh-do', 'phap-su-tinh-khong'],
    instructor: 'Lão Pháp Sư Tịnh Không',
    createdAt: '2026-12-22',
    updatedAt: '2026-12-22',
  }
}
