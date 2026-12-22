/**
 * Nuxt module for the Thư viện (library) reader.
 *
 * Generates the library data (see ./generate.ts) when Nuxt starts, serves it as
 * static files under /_library, and prerenders every library page. In dev it
 * regenerates the data whenever course data or app/data/library.ts changes.
 *
 * The data is written under node_modules/.cache so that `nuxi build` clearing
 * .nuxt does not remove it.
 */
import { cp, readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { addServerHandler, addServerTemplate, createResolver, defineNuxtModule, useLogger } from '@nuxt/kit'
import { generateLibrary } from './generate'

const WATCHED = /(?:^|[\\/])data[\\/](?:courses[\\/]|library\.ts$)/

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
    const resolver = createResolver(import.meta.url)
    const outDir = join(nuxt.options.rootDir, 'node_modules', '.cache', 'chanhdao-library')

    const run = () => generateLibrary({
      rootDir: nuxt.options.rootDir,
      srcDir: nuxt.options.srcDir,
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

    nuxt.hook('nitro:config', (config) => {
      // In dev, Nitro's static handler would answer 404 for /_library during
      // SSR (it has no file list yet), so the dev handler below serves it.
      if (!nuxt.options.dev) {
        config.publicAssets ||= []
        config.publicAssets.push({ dir: outDir, baseURL: '/_library', maxAge: 0 })
      }

      config.prerender ||= {}
      config.prerender.routes = Array.from(new Set([...(config.prerender.routes ?? []), ...libraryResult.routes]))
    })

    // Prerendering fetches /_library before Nuxt copies public folders into
    // .output/public (that happens in the final build step), and the
    // prerenderer only serves files already there. Put the data in place first;
    // the later copy skips files that exist.
    nuxt.hook('nitro:init', (nitro) => {
      if (nuxt.options.dev) return
      nitro.hooks.hook('prerender:init', async () => {
        await cp(outDir, join(nitro.options.output.publicDir, '_library'), { recursive: true })
      })
    })

    if (!nuxt.options.dev) return

    nuxt.options.runtimeConfig.libraryDataDir = outDir
    addServerHandler({ route: '/_library/**', handler: resolver.resolve('./runtime/dev-handler') })

    let queue: Promise<void> = Promise.resolve()
    nuxt.hook('builder:watch', (_event, path) => {
      if (!WATCHED.test(path)) return
      queue = queue
        .then(async () => { libraryResult = await run() })
        .catch(error => logger.error(error))
    })
  },
})
