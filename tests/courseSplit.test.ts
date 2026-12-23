import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createJiti } from 'jiti'

import type { Course, Lesson } from '../app/types/course.ts'

// Loaded the way Nuxt loads its modules: their imports have no file extension.
const jiti = createJiti(import.meta.url)
const { splitCourses } = await jiti.import<typeof import('../build/courses/split.ts')>('../build/courses/split.ts')
const { getAllLessons, getCourseDuration, normalizeCourseDurationMetadata } = await jiti.import<typeof import('../app/types/course.ts')>('../app/types/course.ts')

const quiz = { questions: [{ question: 'Câu hỏi?', options: { a: 'Đúng', b: 'Sai' }, answer: 'a' }] }

function lesson(slug: string, details: Partial<Lesson> = {}): Lesson {
  return { id: slug, slug, title: `Bài ${slug}`, type: 'article', order: 1, content: `<p>Lời của ${slug}</p>`, ...details }
}

function course(slug: string, lessons: Lesson[], details: Partial<Course> = {}): Course {
  return normalizeCourseDurationMetadata({
    id: slug,
    slug,
    title: `Pháp tập ${slug}`,
    excerpt: '',
    description: '',
    difficulty: 'beginner',
    lessonCount: lessons.length,
    modules: [{ id: 'chuong-1', slug: 'chuong-1', title: 'Chương 1', order: 1, lessons }],
    tags: [],
    createdAt: '2026-01-01',
    updatedAt: '2026-01-02',
    ...details,
  })
}

test('keeps lesson text, materials and quizzes out of the catalogue', () => {
  const source = course('phap-tap', [
    lesson('bai-1', { quiz }),
    lesson('bai-2', {
      coverImage: '/bai-2.jpg',
      learningMethods: [{ type: 'reading', label: 'Đọc', icon: 'mdi:book', readingContent: '<p>Chữ trong phần đọc</p>' }],
    }),
  ])
  const { catalog } = splitCourses([source])

  assert.doesNotMatch(JSON.stringify(catalog), /Lời của|Chữ trong phần đọc|Câu hỏi/)
  assert.deepEqual(catalog[0]!.modules[0]!.lessons, [
    { id: 'bai-1', slug: 'bai-1', title: 'Bài bai-1', type: 'article', order: 1, durationMinutes: 5, hasContent: true },
    { id: 'bai-2', slug: 'bai-2', title: 'Bài bai-2', type: 'article', order: 1, coverImage: '/bai-2.jpg', durationMinutes: 5, hasContent: true },
  ])
  assert.equal(getCourseDuration(catalog[0]!), getCourseDuration(source))
})

test('gives each lesson page the complete lesson', () => {
  const source = course('phap-tap', [lesson('bai-1', { quiz }), lesson('bai-2')])
  const { lessons, routes } = splitCourses([source])

  assert.deepEqual(lessons, source.modules[0]!.lessons.map(item => ({ courseSlug: 'phap-tap', lesson: item })))
  assert.deepEqual(routes, [
    '/phap-quyen/phap-tap',
    '/phap-quyen/phap-tap/bai-hoc/bai-1',
    '/phap-quyen/phap-tap/bai-hoc/bai-2',
  ])
})

test('tells a section title from a section title with text', () => {
  const source = course('phap-tap', [
    lesson('phan-1', { isSectionHeader: true, content: '' }),
    lesson('phan-2', { isSectionHeader: true }),
    lesson('bai-1', { quiz }),
  ])
  const { catalog, lessons } = splitCourses([source])

  assert.deepEqual(catalog[0]!.modules[0]!.lessons.map(item => item.hasContent), [false, true, true])
  assert.deepEqual(getAllLessons(catalog[0]!).map(item => item.slug), ['phan-2', 'bai-1'])
  assert.deepEqual(lessons.map(item => item.lesson.slug), ['phan-2', 'bai-1'])
})

test('leaves out drafts and courses with only reading text', () => {
  const { catalog, lessons, routes } = splitCourses([
    course('ban-nhap', [lesson('bai-1', { quiz })], { status: 'draft' }),
    course('chi-de-doc', [lesson('bai-1')]),
    course('phap-tap', [lesson('bai-1', { quiz }), lesson('bai-2', { status: 'draft' })]),
  ])

  assert.deepEqual(catalog.map(item => item.slug), ['phap-tap'])
  // A draft lesson is listed as coming soon, without a page or its text.
  assert.equal(catalog[0]!.modules[0]!.lessons[1]!.status, 'draft')
  assert.deepEqual(lessons.map(item => item.lesson.slug), ['bai-1'])
  assert.deepEqual(routes, ['/phap-quyen/phap-tap', '/phap-quyen/phap-tap/bai-hoc/bai-1'])
})

test('uses the first of two lessons with the same slug, as the page does, and reports it', () => {
  const { lessons, routes, repeated } = splitCourses([
    course('phap-tap', [lesson('loi-tua', { title: 'Một', quiz }), lesson('loi-tua', { title: 'Hai' })]),
  ])

  assert.deepEqual(lessons.map(item => item.lesson.title), ['Một'])
  assert.equal(routes.length, 2)
  assert.deepEqual(repeated, ['/phap-quyen/phap-tap/bai-hoc/loi-tua'])
})
