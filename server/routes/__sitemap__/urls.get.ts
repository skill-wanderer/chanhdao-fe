import { defineSitemapEventHandler, asSitemapUrl } from '#imports'
import allCourses from '#courses/catalog'
import { librarySitemapBooks } from '#library/sitemap-data'
import { libraryAuthors, libraryCategories } from '~/data/library'
import { getAllLessons, isPublishedLesson } from '~/types/course'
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
    { loc: '/tri-an', changefreq: 'yearly' as const, priority: 0.4 },
  ]

  for (const page of staticPages) {
    urls.push(asSitemapUrl(page))
  }

  // Library book pages. Chapter pages are left out: their canonical URL is the
  // course lesson with the same text, which is listed below.
  for (const book of librarySitemapBooks) {
    urls.push(
      asSitemapUrl({
        loc: `/thu-vien/${book.slug}`,
        ...(book.updatedAt ? { lastmod: book.updatedAt } : {}),
        changefreq: 'monthly',
        priority: 0.7,
      }),
    )
  }

  // Library category and author pages, for the categories and people of
  // published books, each dated by its most recently updated book.
  const latest = new Map<string, string>()
  for (const book of librarySitemapBooks) {
    const date = book.updatedAt
    const pages = [
      ...book.categories.map(libraryCategoryPath),
      ...book.authors.map(libraryAuthorPath),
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
  for (const course of allCourses) {
    urls.push(
      asSitemapUrl({
        loc: getCoursePath(course.slug),
        lastmod: course.updatedAt || course.createdAt,
        changefreq: 'weekly',
        priority: 0.8,
      }),
    )

    // Section titles and drafts have no page of their own.
    for (const lesson of getAllLessons(course).filter(isPublishedLesson)) {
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

  return urls
})
