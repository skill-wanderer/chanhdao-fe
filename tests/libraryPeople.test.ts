import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'

import { libraryPeople } from '../app/data/library-people.ts'
import { libraryAuthors, libraryBooks } from '../app/data/library.ts'

const people = Object.entries(libraryPeople)

test('every introduction is of someone credited on a book', () => {
  const credited = new Set(libraryBooks.flatMap(book => book.authors.map(credit => (typeof credit === 'string' ? credit : credit.author))))
  for (const [slug] of people) {
    assert.ok(Object.hasOwn(libraryAuthors, slug), `"${slug}" is not in libraryAuthors`)
    assert.ok(credited.has(slug), `"${slug}" is not credited on any book`)
  }
})

test('every introduction has text and names its sources', () => {
  for (const [slug, { about, sources, years }] of people) {
    assert.ok(about.length >= 1 && about.length <= 3, `${slug}: one to three paragraphs`)
    for (const paragraph of about) assert.ok(paragraph && paragraph === paragraph.trim(), `${slug}: empty or untrimmed paragraph`)
    if (years !== undefined) assert.match(years, /^(\d{3,4} – \d{3,4}|Sinh năm \d{4})$/, slug)
    assert.ok(sources.length, `${slug}: no source`)
    for (const { label, href } of sources) {
      assert.ok(label.trim(), `${slug}: source without a label`)
      assert.match(href, /^(\/[a-z0-9/-]+|https:\/\/\S+)$/, `${slug}: ${href}`)
    }
  }
})

test('sources in the library name books that are there', () => {
  const books = new Set(libraryBooks.map(book => book.course))
  for (const [slug, { sources }] of people) {
    for (const { href } of sources) {
      const book = /^\/thu-vien\/([^/]+)/.exec(href)?.[1]
      if (book) assert.ok(books.has(book), `${slug}: ${href}`)
    }
  }
})

test('every portrait exists', () => {
  for (const [slug, { photo }] of people) {
    if (photo) assert.ok(existsSync(fileURLToPath(new URL(`../public${photo}`, import.meta.url))), `${slug}: ${photo}`)
  }
})
