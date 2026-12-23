import type { Course, Lesson } from '~/types/course'
import { getCourseDuration, getLessonDuration, getModuleDuration } from '~/types/course'
import catalog from '#courses/catalog'

/**
 * Format a duration in minutes into a human-readable string.
 * Examples: "15 min", "1h 23m", "2h"
 */
function formatDuration(totalMinutes: number): string {
  if (totalMinutes <= 0) return '0 min'
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60
  if (hours === 0) return `${minutes} min`
  if (minutes === 0) return `${hours}h`
  return `${hours}h ${minutes}m`
}

/**
 * Composable for accessing course catalogue data.
 *
 * The catalogue (courses, descriptions, lesson titles) is bundled on the frontend
 * for instant access with zero network latency. Its lessons come without their
 * text, study materials and quiz: useCourseLesson() loads those for one lesson.
 * The backend is only used for student-specific actions (progress tracking,
 * assignment submissions, etc.).
 *
 * To add a new course, create a file in ~/data/courses/ and register it in
 * ~/data/courses/index.ts.
 */
export function useCourses() {
  const courses = ref<Course[]>(catalog)

  function getCourseBySlug(slug: string): Course | undefined {
    return courses.value.find(c => c.slug === slug)
  }

  function getCoursesByTag(tag: string): Course[] {
    return courses.value.filter(c => c.tags.includes(tag.toLowerCase()))
  }

  function getCoursesByDifficulty(difficulty: string): Course[] {
    return courses.value.filter(c => c.difficulty === difficulty)
  }

  function searchCourses(query: string): Course[] {
    const q = query.toLowerCase()
    return courses.value.filter(c =>
      c.title.toLowerCase().includes(q) ||
      c.excerpt.toLowerCase().includes(q) ||
      c.tags.some(t => t.includes(q))
    )
  }

  return {
    courses,
    getCourseBySlug,
    getCoursesByTag,
    getCoursesByDifficulty,
    searchCourses,
    formatDuration,
    getLessonDuration,
    getModuleDuration,
    getCourseDuration,
  }
}

/** Loads a lesson with its text, study materials and quiz. */
export function useCourseLesson(courseSlug: string, lessonSlug: string) {
  return useFetch<Lesson>(getLessonDataUrl(courseSlug, lessonSlug), { key: `course-lesson:${courseSlug}:${lessonSlug}` })
}
