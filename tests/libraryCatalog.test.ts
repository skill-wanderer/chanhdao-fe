import assert from 'node:assert/strict'
import { test } from 'node:test'

import { libraryAuthors, libraryBooks, libraryCategories } from '../app/data/library.ts'
import { checkLibraryCatalog, formatCredits, resolveBookCatalog } from '../build/library/catalog.ts'

const catalog = {
  categories: [
    { slug: 'kinh-dien', name: 'Kinh điển' },
    { slug: 'tinh-do', name: 'Tịnh độ', description: 'Pháp môn niệm Phật.' },
  ],
  authors: {
    'ngau-ich-dai-su': { name: 'Ngẫu Ích Đại Sư' },
    'thich-tue-nhuan': { name: 'Thích Tuệ Nhuận' },
  },
}

test('resolves categories and credits, and prints the credit line', () => {
  const { categories, authors, warnings } = resolveBookCatalog({
    course: 'kinh-a-di-da-yeu-giai',
    categories: ['kinh-dien', 'tinh-do'],
    authors: ['ngau-ich-dai-su', { author: 'thich-tue-nhuan', role: 'Việt dịch' }],
  }, catalog)

  assert.deepEqual(categories, [{ slug: 'kinh-dien', name: 'Kinh điển' }, { slug: 'tinh-do', name: 'Tịnh độ' }])
  assert.deepEqual(authors, [
    { slug: 'ngau-ich-dai-su', name: 'Ngẫu Ích Đại Sư' },
    { slug: 'thich-tue-nhuan', name: 'Thích Tuệ Nhuận', role: 'Việt dịch' },
  ])
  assert.equal(formatCredits(authors), 'Ngẫu Ích Đại Sư · Việt dịch: Thích Tuệ Nhuận')
  assert.deepEqual(warnings, [])
})

test('stops on a category or person that is not in the lists', () => {
  assert.throws(
    () => resolveBookCatalog({ course: 'sach', categories: ['tinh-dô'], authors: [] }, catalog),
    /"sach".*category "tinh-dô".*kinh-dien, tinh-do/,
  )
  assert.throws(
    () => resolveBookCatalog({ course: 'sach', categories: ['tinh-do'], authors: ['thich-tue-nhuận'] }, catalog),
    /credits "thich-tue-nhuận"/,
  )
  // Not fooled by names every object has.
  assert.throws(
    () => resolveBookCatalog({ course: 'sach', categories: ['tinh-do'], authors: ['constructor'] }, catalog),
    /credits "constructor"/,
  )
})

test('warns about a book without categories or credits, and drops a repeated category', () => {
  const empty = resolveBookCatalog({ course: 'sach', categories: [], authors: [] }, catalog)
  assert.equal(empty.warnings.length, 2)
  assert.match(empty.warnings[0]!, /no categories/)
  assert.match(empty.warnings[1]!, /credits no one/)

  const repeated = resolveBookCatalog({ course: 'sach', categories: ['tinh-do', 'tinh-do'], authors: ['ngau-ich-dai-su'] }, catalog)
  assert.deepEqual(repeated.categories, [{ slug: 'tinh-do', name: 'Tịnh độ' }])
  assert.match(repeated.warnings.join('\n'), /category "tinh-do" twice/)
})

test('rejects category and author slugs that cannot be URLs, and repeated categories', () => {
  assert.doesNotThrow(() => checkLibraryCatalog(catalog))
  assert.throws(() => checkLibraryCatalog({ categories: [{ slug: 'Tịnh độ', name: 'Tịnh độ' }], authors: {} }), /lowercase/)
  assert.throws(() => checkLibraryCatalog({ categories: [{ slug: 'kinh', name: 'A' }, { slug: 'kinh', name: 'B' }], authors: {} }), /twice/)
  assert.throws(() => checkLibraryCatalog({ categories: [{ slug: 'kinh', name: ' ' }], authors: {} }), /no name/)
  assert.throws(() => checkLibraryCatalog({ categories: [], authors: { thich_a: { name: 'A' } } }), /lowercase/)
  assert.throws(() => checkLibraryCatalog({ categories: [], authors: { 'thich-a': { name: '' } } }), /no name/)
})

test('every book in app/data/library.ts has categories and credits from the lists', () => {
  const real = { categories: libraryCategories, authors: libraryAuthors }
  checkLibraryCatalog(real)
  for (const book of libraryBooks) {
    const { warnings } = resolveBookCatalog(book, real)
    assert.deepEqual(warnings, [], book.course)
  }
})
