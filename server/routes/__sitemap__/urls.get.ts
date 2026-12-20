import { defineSitemapEventHandler, asSitemapUrl } from '#imports'
import allCourses from '~/data/courses'
import { libraryAuthors, libraryBooks, libraryCategories } from '~/data/library'
import { isVisibleCourse } from '~/types/course'
import { libraryAuthorPath, libraryCategoryPath } from '~/types/library'
import { getCoursePath, getLessonPath } from '~/utils/course-paths'

/**
 * Provides dynamic course and lesson URLs to the sitemap module.
 *
 * Automatically discovers all courses, modules, and lessons from the
 * course data so new content appears in /sitemap.xml without manual edits.
 */
export default defineSitemapEventHandler(() => {
  const urls = []

  // Static pages
  const staticPages = [
    { loc: '/', changefreq: 'weekly' as const, priority: 1.0 },
    { loc: '/gioi-thieu', changefreq: 'monthly' as const, priority: 0.7 },
    { loc: '/lien-he', changefreq: 'yearly' as const, priority: 0.5 },
    { loc: '/phap-quyen', changefreq: 'weekly' as const, priority: 0.9 },
    { loc: '/phap-lo', changefreq: 'weekly' as const, priority: 0.8 },
    { loc: '/thien-thu', changefreq: 'weekly' as const, priority: 0.7 },
    { loc: '/thu-vien', changefreq: 'weekly' as const, priority: 0.8 },
  ]

  for (const page of staticPages) {
    urls.push(asSitemapUrl(page))
  }

  // Library book pages. Chapter pages are left out: their canonical URL is the
  // course lesson with the same text, which is listed below.
  for (const book of libraryBooks) {
    const course = allCourses.find(item => item.slug === book.course)
    if (!course) continue
    urls.push(
      asSitemapUrl({
        loc: `/thu-vien/${book.course}`,
        lastmod: course.updatedAt || course.createdAt,
        changefreq: 'monthly',
        priority: 0.7,
      }),
    )
  }

  // Library category and author pages, for the categories and people of
  // published books, each dated by its most recently updated book.
  const latest = new Map<string, string>()
  for (const book of libraryBooks) {
    const course = allCourses.find(item => item.slug === book.course)
    if (!course || course.status === 'draft') continue
    const date = course.updatedAt || course.createdAt
    const pages = [
      ...book.categories.map(libraryCategoryPath),
      ...book.authors.map(credit => libraryAuthorPath(typeof credit === 'string' ? credit : credit.author)),
    ]
    for (const loc of pages) {
      if (date > (latest.get(loc) ?? '')) latest.set(loc, date)
    }
  }
  const libraryPages = [
    ...libraryCategories.map(category => libraryCategoryPath(category.slug)),
    ...Object.keys(libraryAuthors).map(libraryAuthorPath),
  ]
  for (const loc of libraryPages) {
    const lastmod = latest.get(loc)
    if (lastmod) urls.push(asSitemapUrl({ loc, lastmod, changefreq: 'weekly', priority: 0.6 }))
  }

  // Course listing page + individual course pages + all lesson pages
  for (const course of allCourses.filter(isVisibleCourse)) {
    urls.push(
      asSitemapUrl({
        loc: getCoursePath(course.slug),
        lastmod: course.updatedAt || course.createdAt,
        changefreq: 'weekly',
        priority: 0.8,
      }),
    )

    for (const module of course.modules) {
      for (const lesson of module.lessons) {
        urls.push(
          asSitemapUrl({
            loc: getLessonPath(course.slug, lesson.slug),
            lastmod: course.updatedAt || course.createdAt,
            changefreq: 'monthly',
            priority: 0.6,
          }),
        )
      }
    }
  }

  return urls
})
