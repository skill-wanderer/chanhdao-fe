/**
 * Nuxt module for the Thư viện (library) reader.
 *
 * Generates the library data (see ./generate.ts) when Nuxt starts, serves it as
 * static files under /_library, and prerenders every library page. In dev it
 * regenerates the data whenever course data, app/data/library.ts or the list of
 * audio (app/data/library-audio.json) changes.
 *
 * The data is written under node_modules/.cache so that `nuxi build` clearing
 * .nuxt does not remove it.
 */
import { readdir, readFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { addServerTemplate, defineNuxtModule, useLogger } from '@nuxt/kit'
import { serveStaticData } from '../static-data/serve'
import { updateOnChange } from '../static-data/watch'
import { generateLibrary } from './generate'

const WATCHED = /(?:^|[\\/])data[\\/](?:courses[\\/]|library\.ts$|library-audio\.json$)/

/**
 * Icons used across the library pages, shared navigation/footer layouts, and
 * reader components. Icons that only appear after the page loads (sync status,
 * download state, bookmarks, or another layout during offline SPA navigation)
 * are otherwise fetched from the server on demand, which fails offline.
 */
async function libraryIcons(srcDir: string): Promise<Set<string>> {
  const icons = new Set<string>()
  const targets = [
    join(srcDir, 'components'),
    join(srcDir, 'layouts'),
    join(srcDir, 'pages', 'thu-vien'),
  ]
  for (const dir of targets) {
    const files = await readdir(dir, { recursive: true }).catch(() => [] as string[])
    for (const file of files) {
      if (!String(file).endsWith('.vue')) continue
      const source = await readFile(join(dir, String(file)), 'utf8')
      for (const match of source.matchAll(/\bmdi:[a-z0-9-]+/g)) icons.add(match[0])
    }
  }
  return icons
}

export default defineNuxtModule({
  meta: { name: 'chanhdao-library' },
  async setup(_options, nuxt) {
    const logger = useLogger('thu-vien')
    const outDir = join(nuxt.options.rootDir, 'node_modules', '.cache', 'chanhdao-library')

    const run = () => generateLibrary({
      rootDir: nuxt.options.rootDir,
      srcDir: nuxt.options.srcDir,
      publicDir: resolve(nuxt.options.rootDir, nuxt.options.dir.public),
      outDir,
      logger,
    })

    let libraryResult = await run()

    addServerTemplate({
      filename: '#library/sitemap-data',
      getContents: () => {
        const books = libraryResult.index.books.map(book => ({
          slug: book.slug,
          updatedAt: book.updatedAt || book.addedAt || '',
          categories: (book.categories ?? []).map(category => category.slug),
          authors: (book.authors ?? []).map(author => author.slug),
        }))
        return `export const librarySitemapBooks = ${JSON.stringify(books)}\n`
      },
    })

    const icons = await libraryIcons(nuxt.options.srcDir)
    nuxt.hook('icon:clientBundleIcons', (bundle) => {
      for (const icon of icons) bundle.add(icon)
    })

    serveStaticData(nuxt, '_library', outDir)

    nuxt.hook('nitro:config', (config) => {
      config.prerender ||= {}
      config.prerender.routes = Array.from(new Set([...(config.prerender.routes ?? []), ...libraryResult.routes]))
    })

    updateOnChange(nuxt, WATCHED, async () => { libraryResult = await run() }, logger)
  },
})
