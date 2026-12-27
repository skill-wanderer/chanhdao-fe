/// <reference path="../../.nuxt/types/nuxt-sitemap-augments.d.ts" />
import { LIBRARY_DATA_PATH } from '~/types/library'

/**
 * The sitemap lists every picture on a prerendered page. Leave out the small
 * copies of the book covers (see build/library/covers.ts): the covers they are
 * made from are on the same page.
 */
export default defineNitroPlugin((nitro) => {
  nitro.hooks.hook('sitemap:resolved', ({ urls }) => {
    for (const url of urls) {
      if (url.images) url.images = url.images.filter(image => !String(image.loc).includes(`${LIBRARY_DATA_PATH}/covers/`))
    }
  })
})
