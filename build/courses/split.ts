/**
 * Splits the courses into a catalogue small enough for every page to carry, and
 * the complete lessons, each for its own page to load.
 */
import type { Course, Lesson } from '../../app/types/course'
import { getAllLessons, hasLessonContent, isPublishedLesson, isVisibleCourse } from '../../app/types/course'
import { getCoursePath, getLessonPath } from '../../app/utils/course-paths'

export interface CourseSplit {
  /** The courses in Pháp tập. Their lessons have no text, study materials or quiz. */
  catalog: Course[]
  /** The complete lesson of every lesson page. */
  lessons: { courseSlug: string, lesson: Lesson }[]
  /** The addresses of the course and lesson pages. */
  routes: string[]
  /** Addresses that more than one lesson has. Only the first of them can be opened. */
  repeated: string[]
}

function withoutText(lesson: Lesson): Lesson {
  const { content, learningMethods, quiz, ...details } = lesson
  return { ...details, hasContent: hasLessonContent(lesson) }
}

export function splitCourses(courses: Course[]): CourseSplit {
  const visible = courses.filter(isVisibleCourse)
  const lessons: CourseSplit['lessons'] = []
  const routes = new Set<string>()
  const repeated = new Set<string>()

  for (const course of visible) {
    routes.add(getCoursePath(course.slug))
    for (const lesson of getAllLessons(course).filter(isPublishedLesson)) {
      const route = getLessonPath(course.slug, lesson.slug)
      // When two lessons of a course share a slug, the page shows the first.
      if (routes.has(route)) {
        repeated.add(route)
        continue
      }
      routes.add(route)
      lessons.push({ courseSlug: course.slug, lesson })
    }
  }

  return {
    catalog: visible.map(course => ({
      ...course,
      modules: course.modules.map(module => ({ ...module, lessons: module.lessons.map(withoutText) })),
    })),
    lessons,
    routes: [...routes],
    repeated: [...repeated],
  }
}
