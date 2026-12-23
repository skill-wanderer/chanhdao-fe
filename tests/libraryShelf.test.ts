import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createJiti } from 'jiti'

import type { LibraryBookSummary } from '../app/types/library.ts'

// The shelf code imports its neighbours without file extensions, as Nuxt does; jiti resolves them.
const jiti = createJiti(import.meta.url)
const shelf: typeof import('../app/utils/library-shelf.ts') = await jiti.import('../app/utils/library-shelf.ts')

const thienHoa = { slug: 'thich-thien-hoa', name: 'Hòa thượng Thích Thiện Hoa' }
const giacKhang = { slug: 'thich-giac-khang', name: 'Cố Hòa thượng Thích Giác Khang' }
const ngauIch = { slug: 'ngau-ich-dai-su', name: 'Ngẫu Ích Đại Sư' }
const tueNhuan = { slug: 'thich-tue-nhuan', name: 'Thích Tuệ Nhuận', role: 'Việt dịch' }
const tamMinh = { slug: 'tam-minh-le-dinh-tham', name: 'Tâm Minh Lê Đình Thám', role: 'Biên dịch' }
const kinhDien = { slug: 'kinh-dien', name: 'Kinh điển' }
const tinhDo = { slug: 'tinh-do', name: 'Tịnh độ' }
const canBan = { slug: 'phat-hoc-can-ban', name: 'Phật học căn bản' }

function book(slug: string, details: Partial<LibraryBookSummary>): LibraryBookSummary {
  return { slug, title: slug, description: '', chapterCount: 1, words: 1000, minutes: 5, firstChapter: 'mot', updatedAt: '2026-12-20', ...details }
}

// In shelf order, as app/data/library.ts lists them.
const books = [
  book('phat-hoc-pho-thong-quyen-1', {
    title: 'Phật học phổ thông – Quyển 1',
    series: 'Phật học phổ thông',
    volume: 'Quyển 1',
    description: 'Nhơn thừa, Thiên thừa, Thinh văn thừa, Duyên giác thừa và Bồ tát thừa Phật giáo.',
    authors: [thienHoa],
    categories: [canBan],
    minutes: 705,
    addedAt: '2026-03-19',
  }),
  book('kinh-a-di-da-yeu-giai', {
    title: 'Kinh A Di Đà Yếu Giải',
    description: 'Kinh A Di Đà kèm khóa lễ và phần Yếu Giải của Ngẫu Ích Đại Sư.',
    author: 'Ngẫu Ích Đại Sư · Việt dịch: Thích Tuệ Nhuận',
    authors: [ngauIch, tueNhuan],
    categories: [kinhDien, tinhDo],
    minutes: 70,
    addedAt: '2026-12-15',
  }),
  book('kinh-thu-lang-nghiem-luoc-giang', {
    title: 'Kinh Thủ Lăng Nghiêm Lược Giảng',
    description: 'Trọn bộ 10 quyển kèm phần lược giảng.',
    authors: [tamMinh],
    categories: [kinhDien],
    minutes: 828,
    addedAt: '2026-12-17',
  }),
  book('7-cau-hoi-ve-phap-mon-tinh-do', {
    title: '7 Câu Hỏi Về Pháp Môn Tịnh Độ',
    description: 'Bảy câu hỏi – đáp căn bản về ba điều kiện Tín – Hạnh – Nguyện.',
    authors: [giacKhang],
    categories: [tinhDo],
    minutes: 8,
    addedAt: '2026-12-20',
  }),
]

const slugs = (list: LibraryBookSummary[]) => list.map(item => item.slug)

test('search ignores accents and case, and puts title matches first', () => {
  assert.deepEqual(slugs(shelf.filterLibraryShelf(books, { query: 'TINH DO' })), [
    '7-cau-hoi-ve-phap-mon-tinh-do', // in the title
    'kinh-a-di-da-yeu-giai', // only its category is Tịnh độ
  ])
  assert.deepEqual(slugs(shelf.filterLibraryShelf(books, { query: 'Thủ-Lăng  Nghiêm' })), ['kinh-thu-lang-nghiem-luoc-giang'])
})

test('search finds credits, series and descriptions, from the start of words only', () => {
  assert.deepEqual(slugs(shelf.filterLibraryShelf(books, { query: 'tue nhuan' })), ['kinh-a-di-da-yeu-giai'])
  assert.deepEqual(slugs(shelf.filterLibraryShelf(books, { query: 'pho thong' })), ['phat-hoc-pho-thong-quyen-1'])
  assert.deepEqual(slugs(shelf.filterLibraryShelf(books, { query: 'luoc giang' })), ['kinh-thu-lang-nghiem-luoc-giang'])
  // "iang" is inside "giang", not the start of a word.
  assert.deepEqual(slugs(shelf.filterLibraryShelf(books, { query: 'iang' })), [])
  // Every word has to be found.
  assert.deepEqual(slugs(shelf.filterLibraryShelf(books, { query: 'kinh khang' })), [])
})

test('category and author filters combine with the search', () => {
  assert.deepEqual(slugs(shelf.filterLibraryShelf(books, { category: 'kinh-dien' })), ['kinh-a-di-da-yeu-giai', 'kinh-thu-lang-nghiem-luoc-giang'])
  assert.deepEqual(slugs(shelf.filterLibraryShelf(books, { category: 'tinh-do', author: 'thich-giac-khang' })), ['7-cau-hoi-ve-phap-mon-tinh-do'])
  assert.deepEqual(slugs(shelf.filterLibraryShelf(books, { category: 'kinh-dien', query: 'yeu giai' })), ['kinh-a-di-da-yeu-giai'])
  assert.deepEqual(slugs(shelf.filterLibraryShelf(books, { category: 'phat-hoc-can-ban', author: 'thich-giac-khang' })), [])
})

test('sorts by shelf order, date added, title and length', () => {
  assert.deepEqual(slugs(shelf.filterLibraryShelf(books, {})), slugs(books))
  assert.deepEqual(slugs(shelf.filterLibraryShelf(books, { sort: 'moi-them' })), [
    '7-cau-hoi-ve-phap-mon-tinh-do',
    'kinh-thu-lang-nghiem-luoc-giang',
    'kinh-a-di-da-yeu-giai',
    'phat-hoc-pho-thong-quyen-1',
  ])
  assert.deepEqual(slugs(shelf.filterLibraryShelf(books, { sort: 'ten' })), [
    '7-cau-hoi-ve-phap-mon-tinh-do',
    'kinh-a-di-da-yeu-giai',
    'kinh-thu-lang-nghiem-luoc-giang',
    'phat-hoc-pho-thong-quyen-1',
  ])
  assert.deepEqual(slugs(shelf.filterLibraryShelf(books, { sort: 'ngan' })), [
    '7-cau-hoi-ve-phap-mon-tinh-do',
    'kinh-a-di-da-yeu-giai',
    'phat-hoc-pho-thong-quyen-1',
    'kinh-thu-lang-nghiem-luoc-giang',
  ])
  assert.deepEqual(slugs(shelf.filterLibraryShelf(books, { sort: 'dai' })), [
    'kinh-thu-lang-nghiem-luoc-giang',
    'phat-hoc-pho-thong-quyen-1',
    'kinh-a-di-da-yeu-giai',
    '7-cau-hoi-ve-phap-mon-tinh-do',
  ])
})

test('Vietnamese title order: "Đ" after "D", numbers by value', () => {
  const titled = ['Đạo Phật', 'Duy thức', 'Quyển 10', 'Quyển 2', 'Ấn Quang', 'An lạc'].map(title => book(title, { title }))
  assert.deepEqual(slugs(shelf.filterLibraryShelf(titled, { sort: 'ten' })), ['An lạc', 'Ấn Quang', 'Duy thức', 'Đạo Phật', 'Quyển 2', 'Quyển 10'])
})

test('the author and translator filters only match their own credits', () => {
  // Thích Tuệ Nhuận translated Kinh A Di Đà Yếu Giải: not one of its authors.
  assert.deepEqual(slugs(shelf.filterLibraryShelf(books, { author: 'thich-tue-nhuan' })), [])
  assert.deepEqual(slugs(shelf.filterLibraryShelf(books, { translator: 'thich-tue-nhuan' })), ['kinh-a-di-da-yeu-giai'])
  assert.deepEqual(slugs(shelf.filterLibraryShelf(books, { translator: 'ngau-ich-dai-su' })), [])
  assert.deepEqual(slugs(shelf.filterLibraryShelf(books, { author: 'ngau-ich-dai-su', translator: 'thich-tue-nhuan' })), ['kinh-a-di-da-yeu-giai'])
  assert.deepEqual(slugs(shelf.filterLibraryShelf(books, { author: 'thich-giac-khang', translator: 'thich-tue-nhuan' })), [])
  // Compilers and editors are filed with the authors.
  const compiled = [book('vo-luong-tho', { authors: [{ slug: 'ha-lien-cu', name: 'Hạ Liên Cư', role: 'Hội tập' }, tueNhuan] })]
  assert.deepEqual(slugs(shelf.filterLibraryShelf(compiled, { author: 'ha-lien-cu' })), ['vo-luong-tho'])
  assert.deepEqual(slugs(shelf.filterLibraryShelf(compiled, { translator: 'ha-lien-cu' })), [])
})

test('tells translator roles from the rest', () => {
  for (const role of ['Việt dịch', 'Biên dịch', 'Cẩn dịch', 'Cẩn dịch'.normalize('NFD')]) assert.equal(shelf.isLibraryTranslatorRole(role), true, role)
  for (const role of [undefined, '', 'Hội tập', 'Kết tập', 'Biên tập']) assert.equal(shelf.isLibraryTranslatorRole(role), false, role)
})

test('counts each category, author and translator under the rest of the filter', () => {
  const all = shelf.libraryShelfCounts(books, {})
  assert.equal(all.all, 4)
  assert.deepEqual(Object.fromEntries(all.categories), { 'phat-hoc-can-ban': 1, 'kinh-dien': 2, 'tinh-do': 2 })
  assert.deepEqual(Object.fromEntries(all.authors), { 'thich-thien-hoa': 1, 'ngau-ich-dai-su': 1, 'thich-giac-khang': 1 })
  assert.deepEqual(Object.fromEntries(all.translators), { 'thich-tue-nhuan': 1, 'tam-minh-le-dinh-tham': 1 })

  const byAuthor = shelf.libraryShelfCounts(books, { author: 'ngau-ich-dai-su', category: 'tinh-do' })
  assert.equal(byAuthor.all, 1)
  assert.deepEqual(Object.fromEntries(byAuthor.categories), { 'kinh-dien': 1, 'tinh-do': 1 })
  assert.deepEqual(Object.fromEntries(byAuthor.authors), { 'ngau-ich-dai-su': 1, 'thich-giac-khang': 1 })
  assert.deepEqual(Object.fromEntries(byAuthor.translators), { 'thich-tue-nhuan': 1 })

  const byTranslator = shelf.libraryShelfCounts(books, { translator: 'tam-minh-le-dinh-tham' })
  assert.equal(byTranslator.all, 1)
  assert.deepEqual(Object.fromEntries(byTranslator.categories), { 'kinh-dien': 1 })
  // Kinh Thủ Lăng Nghiêm Lược Giảng credits no author.
  assert.deepEqual(Object.fromEntries(byTranslator.authors), {})
  assert.deepEqual(Object.fromEntries(byTranslator.translators), { 'thich-tue-nhuan': 1, 'tam-minh-le-dinh-tham': 1 })
})

test('lists people by number of books, then name, and their roles', () => {
  const more = [...books, book('khai-thi', { title: 'Khai Thị', authors: [giacKhang], categories: [tinhDo] })]
  assert.deepEqual(shelf.libraryShelfAuthors(more).map(person => [person.slug, person.count]), [
    ['thich-giac-khang', 2],
    ['thich-thien-hoa', 1],
    ['ngau-ich-dai-su', 1],
    ['tam-minh-le-dinh-tham', 1],
    ['thich-tue-nhuan', 1],
  ])
  assert.deepEqual(shelf.libraryShelfAuthors(more, 'author').map(person => [person.slug, person.count]), [
    ['thich-giac-khang', 2],
    ['thich-thien-hoa', 1],
    ['ngau-ich-dai-su', 1],
  ])
  assert.deepEqual(shelf.libraryShelfAuthors(more, 'translator').map(person => [person.slug, person.count]), [
    ['tam-minh-le-dinh-tham', 1],
    ['thich-tue-nhuan', 1],
  ])
  assert.deepEqual(shelf.libraryAuthorRoles(books, 'thich-tue-nhuan'), ['Việt dịch'])
  assert.deepEqual(shelf.libraryAuthorRoles(books, 'ngau-ich-dai-su'), ['Tác giả'])
})

test('lists the categories that have books, in the index order', () => {
  const known = [{ slug: 'tinh-do', name: 'Tịnh độ' }, { slug: 'kinh-dien', name: 'Kinh điển' }, { slug: 'thien', name: 'Thiền' }]
  assert.deepEqual(shelf.libraryShelfCategories(books, known).map(category => category.slug), ['tinh-do', 'kinh-dien', 'phat-hoc-can-ban'])
})

test('reads and writes the shelf address', () => {
  assert.deepEqual(
    shelf.parseLibraryShelfQuery({ 'q': ' tịnh độ ', 'the-loai': ['tinh-do', 'kinh-dien'], 'sap-xep': 'bogus', 'utm_source': 'x' }),
    { query: 'tịnh độ', category: 'tinh-do', author: '', translator: '', sort: 'de-xuat' },
  )
  assert.deepEqual(shelf.libraryShelfQuery({ query: '  ', category: '', author: '', translator: '', sort: 'de-xuat' }), {})
  assert.deepEqual(
    shelf.libraryShelfQuery({ query: 'a di da ', category: 'tinh-do', author: 'ngau-ich-dai-su', translator: 'thich-tue-nhuan', sort: 'ten' }),
    { 'q': 'a di da', 'the-loai': 'tinh-do', 'tac-gia': 'ngau-ich-dai-su', 'dich-gia': 'thich-tue-nhuan', 'sap-xep': 'ten' },
  )
  assert.deepEqual(
    shelf.parseLibraryShelfQuery({ 'tac-gia': 'ngau-ich-dai-su', 'dich-gia': 'thich-tue-nhuan' }),
    { query: '', category: '', author: 'ngau-ich-dai-su', translator: 'thich-tue-nhuan', sort: 'de-xuat' },
  )
})

test('books saved offline by an older version, without credits or categories, still work', () => {
  const old = [book('cu', { title: 'Sách cũ', author: 'Hòa thượng Thích Thiện Hoa' })]
  assert.deepEqual(slugs(shelf.filterLibraryShelf(old, { query: 'thien hoa' })), ['cu'])
  assert.deepEqual(slugs(shelf.filterLibraryShelf(old, { category: 'tinh-do' })), [])
  assert.deepEqual(shelf.libraryShelfAuthors(old), [])
})
