import type { Nuxt } from '@nuxt/schema'

/**
 * In dev, runs `update` when a file whose path matches `files` changes. All the
 * files saved while it runs lead to one more run, not one each.
 */
export function updateOnChange(
  nuxt: Nuxt,
  files: RegExp,
  update: () => Promise<void>,
  logger: { error: (error: unknown) => void },
): void {
  let changed = false
  let running = false

  async function run() {
    running = true
    while (changed) {
      changed = false
      try {
        await update()
      }
      catch (error) {
        logger.error(error)
      }
    }
    running = false
  }

  nuxt.hook('builder:watch', (_event, path) => {
    if (!files.test(path)) return
    changed = true
    if (!running) run()
  })
}
