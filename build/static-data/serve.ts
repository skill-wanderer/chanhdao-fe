/**
 * Serves generated JSON files at a path of their own, such as /_library. Pages
 * fetch one small file at a time, so none of it ends up in the app's JavaScript.
 *
 * Write the files under node_modules/.cache, so that `nuxi build` clearing
 * .nuxt does not remove them.
 */
import { cp } from 'node:fs/promises'
import { join } from 'node:path'
import { addServerHandler, createResolver } from '@nuxt/kit'
import type { Nuxt } from '@nuxt/schema'

/** Serves the files in `dir` at /<name>. */
export function serveStaticData(nuxt: Nuxt, name: string, dir: string): void {
  if (nuxt.options.dev) {
    // In dev, Nitro's static handler would answer 404 for these files during
    // SSR (it has no file list yet), so the dev handler reads them from disk.
    const config: Record<string, unknown> = nuxt.options.runtimeConfig
    config.staticDataDirs = { ...config.staticDataDirs as Record<string, string>, [name]: dir }
    addServerHandler({ route: `/${name}/**`, handler: createResolver(import.meta.url).resolve('./dev-handler') })
    return
  }

  nuxt.hook('nitro:config', (config) => {
    config.publicAssets ||= []
    config.publicAssets.push({ dir, baseURL: `/${name}`, maxAge: 0 })
  })

  // Prerendering fetches these files before Nuxt copies public folders into
  // .output/public (that happens in the final build step), and the
  // prerenderer only serves files already there. Put them in place first; the
  // later copy skips files that exist.
  nuxt.hook('nitro:init', (nitro) => {
    nitro.hooks.hook('prerender:init', async () => {
      await cp(dir, join(nitro.options.output.publicDir, name), { recursive: true })
    })
  })
}
