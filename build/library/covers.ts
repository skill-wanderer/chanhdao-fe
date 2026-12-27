/**
 * Small copies of the book covers, for the list of books on phones: the covers
 * are 40 px wide there and most of the list loads at once. A cover is about
 * 200 KB; its small copy is about 3 KB.
 */
import { mkdir, readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'

/** 40 px on the sharpest phone screens (3x), in the 2:3 shape covers are shown in. */
const WIDTH = 120
const HEIGHT = 180

/** Covers that gain from a small copy. An SVG is small already. */
const PHOTO = /\.(?:jpe?g|png|webp|avif)$/i

/**
 * Writes the small copy of a cover to `target`. Returns whether there is one,
 * and why not when that is worth fixing.
 */
export async function writeSmallCover(cover: string | undefined, publicDir: string, target: string): Promise<{ written: boolean, problem?: string }> {
  if (!cover || !PHOTO.test(cover)) return { written: false }
  if (!cover.startsWith('/')) {
    return { written: false, problem: `${cover} is on another site. Put a copy in public/images/courses and name it as the book's cover in app/data/library.ts.` }
  }
  try {
    // Comes with @nuxt/image, which installs it where it can.
    const { default: sharp } = await import('sharp')
    // Given a path, sharp keeps the file open, and on Windows nobody could replace the cover while the dev server runs.
    const picture = await readFile(join(publicDir, decodeURIComponent(cover)))
    await mkdir(dirname(target), { recursive: true })
    await sharp(picture)
      .rotate()
      .resize(WIDTH, HEIGHT, { fit: 'cover' })
      .webp({ quality: 75 })
      .toFile(target)
    return { written: true }
  }
  catch (error) {
    return { written: false, problem: `${cover}: ${(error as Error).message}` }
  }
}
