#!/usr/bin/env node
/**
 * Writes the text of every library chapter to one file, for the audiobook
 * scripts:
 *
 *   node scripts/export-library-text.mjs [file]      (default: audio/_text.json)
 *
 * The audio batch runs for days. It used to read .output, which every site
 * build deletes, so a build made its chapters fail. The text here is what the
 * site serves at /_library (see build/library/generate.ts).
 *
 * It takes a minute or two, and does nothing when no book has changed since.
 * The old file is only replaced once the new one is complete.
 */
import { createHash } from 'node:crypto'
import { mkdir, open, readdir, rename, rm, stat, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createJiti } from 'jiti'

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const srcDir = join(rootDir, 'app')
const target = resolve(process.argv[2] ?? join(rootDir, 'audio', '_text.json'))

/** Changes whenever a file that the text is made from does. */
async function sourceVersion() {
  const inputs = ['app/data/library.ts', 'app/types/course.ts', 'app/types/library.ts', 'app/utils/course-paths.ts']
  for (const folder of ['app/data/courses', 'build/library']) {
    for (const file of await readdir(join(rootDir, folder), { recursive: true })) {
      if (/\.(?:ts|json|html|md)$/.test(file)) inputs.push(`${folder}/${file}`)
    }
  }
  const hash = createHash('sha256')
  for (const file of inputs.sort()) {
    const { size, mtimeMs } = await stat(join(rootDir, file))
    hash.update(`${file} ${size} ${mtimeMs}\n`)
  }
  return hash.digest('hex')
}

/** The version a file was made from. It is on the first line, so the rest need not be read. */
async function versionOf(path) {
  const file = await open(path).catch(() => null)
  if (!file) return ''
  try {
    const { buffer, bytesRead } = await file.read(Buffer.alloc(200), 0, 200, 0)
    return /^\{"source":"([0-9a-f]{64})",\n/.exec(buffer.toString('utf8', 0, bytesRead))?.[1] ?? ''
  }
  finally {
    await file.close()
  }
}

/** Windows refuses to replace a file while another program reads it, which passes in a moment. */
async function replace(from, to) {
  for (let left = 20; ; left--) {
    try {
      return await rename(from, to)
    }
    catch (error) {
      if (!left || !['EPERM', 'EBUSY', 'EACCES'].includes(error.code)) throw error
      await new Promise(done => setTimeout(done, 500))
    }
  }
}

const version = await sourceVersion()
if (await versionOf(target) === version) {
  console.log(`No book has changed: ${target} is up to date`)
  process.exit()
}

const jiti = createJiti(import.meta.url, { moduleCache: false })
const { readLibrary } = await jiti.import('../build/library/generate.ts')
const library = await readLibrary({ rootDir, srcDir })

const books = []
let chapterCount = 0
for await (const { summary, chapters } of library.books) {
  chapterCount += chapters.length
  books.push(JSON.stringify({
    slug: summary.slug,
    title: summary.title,
    words: summary.words,
    chapters: chapters.map(({ slug, title, words, html }) => ({ slug, title, words, html })),
  }))
}

const fresh = `${target}.${process.pid}.tmp`
try {
  await mkdir(dirname(target), { recursive: true })
  await writeFile(fresh, `{"source":"${version}",\n"books":[\n${books.join(',\n')}\n]}\n`)
  await replace(fresh, target)
}
finally {
  await rm(fresh, { force: true })
}
console.log(`${books.length} books, ${chapterCount} chapters written to ${target}`)
