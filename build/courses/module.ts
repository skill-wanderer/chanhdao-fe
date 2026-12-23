/**
 * Nuxt module for Pháp tập (the courses). Splits app/data/courses when Nuxt
 * starts (see ./split.ts), so that a page only downloads what it shows:
 *
 *   #courses/catalog                    the courses, without the text of their lessons
 *   /_courses/<course>/<lesson>.json    one lesson, with its text, materials and quiz
 *
 * Nothing in app/ or server/ should import app/data/courses itself: that puts
 * the text of every lesson into the JavaScript of each page that uses it.
 *
 * Every course and lesson page is prerendered, because the Cloudflare worker
 * cannot read the lesson files. In dev the data is split again whenever course
 * data changes.
 */
import { mkdir, rm, writeFile } from 'node:fs/promises'
import { dirname, join, relative } from 'node:path'
import { addTemplate, addTypeTemplate, defineNuxtModule, updateTemplates, useLogger } from '@nuxt/kit'
import { createJiti } from 'jiti'
import type { Course } from '../../app/types/course'
import { serveStaticData } from '../static-data/serve'
import { updateOnChange } from '../static-data/watch'
import { splitCourses, type CourseSplit } from './split'

const WATCHED = /(?:^|[\\/])data[\\/]courses[\\/]/

async function loadCourses(rootDir: string, srcDir: string, logger: { warn: (message: string) => void }): Promise<CourseSplit> {
  const jiti = createJiti(import.meta.url, {
    alias: { '~': srcDir, '@': srcDir, '~~': rootDir, '@@': rootDir },
    moduleCache: false,
    interopDefault: true,
  })
  const split = splitCourses(await jiti.import<Course[]>(join(srcDir, 'data', 'courses', 'index.ts'), { default: true }))
  for (const route of split.repeated) {
    logger.warn(`Pháp tập: more than one lesson has the address ${route}. Only the first can be opened; give the others a slug of their own.`)
  }
  return split
}

async function writeLessons(lessons: CourseSplit['lessons'], outDir: string): Promise<void> {
  await Promise.all(lessons.map(async ({ courseSlug, lesson }) => {
    const path = join(outDir, courseSlug, `${lesson.slug}.json`)
    await mkdir(dirname(path), { recursive: true })
    await writeFile(path, JSON.stringify(lesson), 'utf8')
  }))
}

export default defineNuxtModule({
  meta: { name: 'chanhdao-courses' },
  async setup(_options, nuxt) {
    const logger = useLogger('phap-tap')
    const { rootDir, srcDir, buildDir } = nuxt.options
    const outDir = join(rootDir, 'node_modules', '.cache', 'chanhdao-courses')

    let split = await loadCourses(rootDir, srcDir, logger)
    await rm(outDir, { recursive: true, force: true })
    await writeLessons(split.lessons, outDir)
    logger.info(`Pháp tập: ${split.catalog.length} course(s), ${split.lessons.length} lesson(s) written to ${outDir}`)

    const catalog = addTemplate({
      filename: 'courses/catalog.mjs',
      write: true,
      getContents: () => `export default ${JSON.stringify(split.catalog)}\n`,
    })
    nuxt.options.alias['#courses/catalog'] = catalog.dst

    const courseTypes = relative(join(buildDir, 'types'), join(srcDir, 'types', 'course')).replaceAll('\\', '/')
    addTypeTemplate({
      filename: 'types/courses-catalog.d.ts',
      getContents: () => [
        'declare module \'#courses/catalog\' {',
        `  const catalog: import('${courseTypes}').Course[]`,
        '  export default catalog',
        '}',
        '',
      ].join('\n'),
    }, { nuxt: true, nitro: true })

    serveStaticData(nuxt, '_courses', outDir)

    nuxt.hook('nitro:config', (config) => {
      config.prerender ||= {}
      config.prerender.routes = Array.from(new Set([...(config.prerender.routes ?? []), ...split.routes]))
    })

    let reloadBrowser = () => {}
    nuxt.hook('vite:serverCreated', (server, { isClient }) => {
      if (isClient) reloadBrowser = () => server.ws.send({ type: 'full-reload' })
    })

    updateOnChange(nuxt, WATCHED, async () => {
      split = await loadCourses(rootDir, srcDir, logger)
      await writeLessons(split.lessons, outDir)
      await updateTemplates({ filter: template => template.filename === catalog.filename })
      reloadBrowser()
    }, logger)
  },
})
