import assert from 'node:assert/strict'
import { mkdir, mkdtemp, readFile, rm, stat, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { after, before, test } from 'node:test'
import sharp from 'sharp'

import { writeSmallCover } from '../build/library/covers.ts'

let dir = ''
const publicDir = () => join(dir, 'public')
const target = (name: string) => join(dir, 'out', 'covers', `${name}.webp`)

before(async () => {
  dir = await mkdtemp(join(tmpdir(), 'chanhdao-covers-'))
  await mkdir(join(publicDir(), 'images'), { recursive: true })
  // A square picture: covers are not all 2:3.
  await sharp({ create: { width: 900, height: 900, channels: 3, background: '#b8860b' } }).jpeg().toFile(join(publicDir(), 'images', 'bìa sách.jpg'))
  await writeFile(join(publicDir(), 'images', 'hong.png'), 'not a picture')
})

after(() => rm(dir, { recursive: true, force: true }))

test('writes a small 2:3 copy of a cover', async () => {
  assert.deepEqual(await writeSmallCover('/images/b%C3%ACa%20s%C3%A1ch.jpg', publicDir(), target('sach')), { written: true })
  const { format, width, height } = await sharp(await readFile(target('sach'))).metadata()
  assert.deepEqual({ format, width, height }, { format: 'webp', width: 120, height: 180 })
  // The cover can still be replaced: sharp has let go of it.
  await rm(join(publicDir(), 'images', 'bìa sách.jpg'))
})

test('leaves the full cover in use when there is no small one, and says why when that is worth fixing', async () => {
  // Nothing to fix: no cover, or a drawing that is small already.
  assert.deepEqual(await writeSmallCover(undefined, publicDir(), target('khong')), { written: false })
  assert.deepEqual(await writeSmallCover('/images/ve.svg', publicDir(), target('ve')), { written: false })

  for (const [cover, reason] of [
    ['https://example.com/bia.jpg', /another site/],
    ['/images/khong-co.jpg', /khong-co\.jpg/],
    ['/images/hong.png', /hong\.png/],
  ] as const) {
    const { written, problem } = await writeSmallCover(cover, publicDir(), target('loi'))
    assert.equal(written, false, cover)
    assert.match(problem ?? '', reason)
  }
  await assert.rejects(stat(target('loi')))
})
