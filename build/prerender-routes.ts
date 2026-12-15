/// <reference types="node" />

import { type Dirent, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

import allPaths from '../app/data/paths'
import { getCoursePath, getLessonPath } from '../app/utils/course-paths'

const coursesRoot = join(process.cwd(), 'app', 'data', 'courses')
const staticRoutes = [
  '/',
  '/auth/callback',
  '/feedback',
  '/gioi-thieu',
  '/lien-he',
  '/phap-lo',
  '/phap-quyen',
  '/robots.txt',
  '/search',
  '/sitemap.xml',
  '/thien-thu',
]

function isDraftLesson(filePath: string): boolean {
  return /status:\s*['"]draft['"]/.test(readFileSync(filePath, 'utf8'))
}

function collectLessonFiles(dirPath: string): string[] {
  const files: string[] = []
  const entries = readdirSync(dirPath, { withFileTypes: true })

  for (const entry of entries) {
    const fullPath = join(dirPath, entry.name)
    if (entry.isDirectory()) {
      files.push(...collectLessonFiles(fullPath))
      continue
    }

    if (entry.isFile() && entry.name.endsWith('.ts') && entry.name !== 'index.ts' && entry.name !== 'material.ts') {
      files.push(fullPath)
    }
  }

  return files
}

function hasNonReadingMaterials(filePath: string): boolean {
  const content = readFileSync(filePath, 'utf8')
  return /\b(?:videoUrl|audioEmbedUrl|slideUrl|infographicUrl)\s*:/.test(content)
    || /\bquiz\s*:\s*\{/.test(content)
}

function isReadingOnlyCourseDir(courseRoot: string): boolean {
  const publishedLessonFiles = collectLessonFiles(courseRoot).filter(filePath => !isDraftLesson(filePath))
  return publishedLessonFiles.length > 0 && !publishedLessonFiles.some(hasNonReadingMaterials)
}

function getCourseLessonRouteGroups(): { publishedRoutes: string[]; draftRoutes: string[] } {
  const publishedRoutes: string[] = []
  const draftRoutes: string[] = []

  const courseDirs = readdirSync(coursesRoot, { withFileTypes: true })
    .filter((entry: Dirent) => entry.isDirectory())

  for (const courseDir of courseDirs) {
    const courseSlug = courseDir.name
    const courseRoute = getCoursePath(courseSlug)
    const moduleRoot = join(coursesRoot, courseSlug)
    const readingOnly = isReadingOnlyCourseDir(moduleRoot)

    if (readingOnly) {
      draftRoutes.push(courseRoute)
    }
    else {
      publishedRoutes.push(courseRoute)
    }

    const moduleDirs = readdirSync(moduleRoot, { withFileTypes: true })
      .filter((entry: Dirent) => entry.isDirectory())

    for (const moduleDir of moduleDirs) {
      const lessonRoot = join(moduleRoot, moduleDir.name)
      const lessonFiles = readdirSync(lessonRoot, { withFileTypes: true })
        .filter((entry: Dirent) => entry.isFile() && entry.name.endsWith('.ts') && entry.name !== 'index.ts')

      for (const lessonFile of lessonFiles) {
        const lessonFilePath = join(lessonRoot, lessonFile.name)
        const lessonSlug = lessonFile.name.replace(/\.ts$/, '')
        const lessonRoute = getLessonPath(courseSlug, lessonSlug)

        if (readingOnly || isDraftLesson(lessonFilePath)) {
          draftRoutes.push(lessonRoute)
          continue
        }

        publishedRoutes.push(lessonRoute)
      }
    }
  }

  return { publishedRoutes, draftRoutes }
}

const lessonRouteGroups = getCourseLessonRouteGroups()

export const prerenderRoutes = Array.from(new Set([
  ...staticRoutes,
  ...allPaths.map(path => `/phap-lo/${path.slug}`),
  ...lessonRouteGroups.publishedRoutes,
]))

export const draftLessonRoutes = Array.from(new Set(lessonRouteGroups.draftRoutes))
