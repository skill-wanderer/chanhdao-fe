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

/** The books a filter finds, in list order. */
const find = (list: LibraryBookSummary[], filter: Parameters<typeof shelf.libraryShelfWorks>[1]) =>
  shelf.libraryShelfWorks(list, filter).flatMap(work => work.books.map(item => item.slug))

/** Quyển 1, 2, 3… of a series. */
function volumes(series: string, count: number, details: (number: number) => Partial<LibraryBookSummary>): LibraryBookSummary[] {
  return Array.from({ length: count }, (_, index) => book(`${series}-${index + 1}`, {
    title: `${series} – Quyển ${index + 1}`,
    series,
    volume: `Quyển ${index + 1}`,
    ...details(index + 1),
  }))
}

test('search ignores accents and case, and puts title matches first', () => {
  assert.deepEqual(find(books, { query: 'TINH DO' }), [
    '7-cau-hoi-ve-phap-mon-tinh-do', // in the title
    'kinh-a-di-da-yeu-giai', // only its category is Tịnh độ
  ])
  assert.deepEqual(find(books, { query: 'Thủ-Lăng  Nghiêm' }), ['kinh-thu-lang-nghiem-luoc-giang'])
})

test('search finds credits, series and descriptions, from the start of words only', () => {
  assert.deepEqual(find(books, { query: 'tue nhuan' }), ['kinh-a-di-da-yeu-giai'])
  assert.deepEqual(find(books, { query: 'pho thong' }), ['phat-hoc-pho-thong-quyen-1'])
  assert.deepEqual(find(books, { query: 'luoc giang' }), ['kinh-thu-lang-nghiem-luoc-giang'])
  // "iang" is inside "giang", not the start of a word.
  assert.deepEqual(find(books, { query: 'iang' }), [])
  // Every word has to be found.
  assert.deepEqual(find(books, { query: 'kinh khang' }), [])
})

test('category and author filters combine with the search', () => {
  assert.deepEqual(find(books, { category: 'kinh-dien' }), ['kinh-a-di-da-yeu-giai', 'kinh-thu-lang-nghiem-luoc-giang'])
  assert.deepEqual(find(books, { category: 'tinh-do', author: 'thich-giac-khang' }), ['7-cau-hoi-ve-phap-mon-tinh-do'])
  assert.deepEqual(find(books, { category: 'kinh-dien', query: 'yeu giai' }), ['kinh-a-di-da-yeu-giai'])
  assert.deepEqual(find(books, { category: 'phat-hoc-can-ban', author: 'thich-giac-khang' }), [])
})

test('sorts by shelf order, date added, title and length', () => {
  assert.deepEqual(find(books, {}), books.map(item => item.slug))
  assert.deepEqual(find(books, { sort: 'moi-them' }), [
    '7-cau-hoi-ve-phap-mon-tinh-do',
    'kinh-thu-lang-nghiem-luoc-giang',
    'kinh-a-di-da-yeu-giai',
    'phat-hoc-pho-thong-quyen-1',
  ])
  assert.deepEqual(find(books, { sort: 'ten' }), [
    '7-cau-hoi-ve-phap-mon-tinh-do',
    'kinh-a-di-da-yeu-giai',
    'kinh-thu-lang-nghiem-luoc-giang',
    'phat-hoc-pho-thong-quyen-1',
  ])
  assert.deepEqual(find(books, { sort: 'ngan' }), [
    '7-cau-hoi-ve-phap-mon-tinh-do',
    'kinh-a-di-da-yeu-giai',
    'phat-hoc-pho-thong-quyen-1',
    'kinh-thu-lang-nghiem-luoc-giang',
  ])
  assert.deepEqual(find(books, { sort: 'dai' }), [
    'kinh-thu-lang-nghiem-luoc-giang',
    'phat-hoc-pho-thong-quyen-1',
    'kinh-a-di-da-yeu-giai',
    '7-cau-hoi-ve-phap-mon-tinh-do',
  ])
})

test('Vietnamese title order: "Đ" after "D", numbers by value', () => {
  const titled = ['Đạo Phật', 'Duy thức', 'Quyển 10', 'Quyển 2', 'Ấn Quang', 'An lạc'].map(title => book(title, { title }))
  assert.deepEqual(find(titled, { sort: 'ten' }), ['An lạc', 'Ấn Quang', 'Duy thức', 'Đạo Phật', 'Quyển 2', 'Quyển 10'])
})

test('the author filter matches everyone credited, whatever they did', () => {
  assert.deepEqual(find(books, { author: 'ngau-ich-dai-su' }), ['kinh-a-di-da-yeu-giai'])
  assert.deepEqual(find(books, { author: 'thich-tue-nhuan' }), ['kinh-a-di-da-yeu-giai']) // translated it
  const compiled = [book('vo-luong-tho', { authors: [{ slug: 'ha-lien-cu', name: 'Hạ Liên Cư', role: 'Hội tập' }, tueNhuan] })]
  assert.deepEqual(find(compiled, { author: 'ha-lien-cu' }), ['vo-luong-tho'])
  assert.deepEqual(find(compiled, { author: 'khong-co-ai' }), [])
})

test('tells translator roles from the rest', () => {
  for (const role of ['Việt dịch', 'Biên dịch', 'Cẩn dịch', 'Cẩn dịch'.normalize('NFD')]) assert.equal(shelf.isLibraryTranslatorRole(role), true, role)
  for (const role of [undefined, '', 'Hội tập', 'Kết tập', 'Biên tập']) assert.equal(shelf.isLibraryTranslatorRole(role), false, role)
})

test('counts each category and author under the rest of the filter', () => {
  const all = shelf.libraryShelfCounts(books, {})
  assert.equal(all.all, 4)
  assert.deepEqual(Object.fromEntries(all.categories), { 'phat-hoc-can-ban': 1, 'kinh-dien': 2, 'tinh-do': 2 })
  assert.deepEqual(Object.fromEntries(all.authors), {
    'thich-thien-hoa': 1,
    'ngau-ich-dai-su': 1,
    'thich-tue-nhuan': 1,
    'tam-minh-le-dinh-tham': 1,
    'thich-giac-khang': 1,
  })

  const byAuthor = shelf.libraryShelfCounts(books, { author: 'ngau-ich-dai-su', category: 'tinh-do' })
  assert.equal(byAuthor.all, 1)
  assert.deepEqual(Object.fromEntries(byAuthor.categories), { 'kinh-dien': 1, 'tinh-do': 1 })
  assert.deepEqual(Object.fromEntries(byAuthor.authors), { 'ngau-ich-dai-su': 1, 'thich-tue-nhuan': 1, 'thich-giac-khang': 1 })
})

test('counts the volumes of a series once', () => {
  const list = [...volumes('Đại Kinh Giải', 3, () => ({ authors: [giacKhang], categories: [kinhDien, tinhDo] })), ...books]
  const counts = shelf.libraryShelfCounts(list, {})
  assert.equal(counts.all, 5)
  assert.equal(counts.categories.get('kinh-dien'), 3)
  assert.equal(counts.authors.get('thich-giac-khang'), 2)
  assert.equal(shelf.libraryShelfAuthors(list).find(person => person.slug === 'thich-giac-khang')?.count, 2)
  // The number on a filter is the number of works it shows.
  for (const [category, count] of counts.categories) assert.equal(shelf.libraryShelfWorks(list, { category }).length, count, category)
  for (const [author, count] of counts.authors) assert.equal(shelf.libraryShelfWorks(list, { author }).length, count, author)
})

test('lists people by number of works, then name, and their roles', () => {
  const more = [...books, book('khai-thi', { title: 'Khai Thị', authors: [giacKhang], categories: [tinhDo] })]
  assert.deepEqual(shelf.libraryShelfAuthors(more).map(person => [person.slug, person.count]), [
    ['thich-giac-khang', 2],
    ['thich-thien-hoa', 1],
    ['ngau-ich-dai-su', 1],
    ['tam-minh-le-dinh-tham', 1],
    ['thich-tue-nhuan', 1],
  ])
  assert.deepEqual(shelf.libraryAuthorRoles(books, 'thich-tue-nhuan'), ['Việt dịch'])
  assert.deepEqual(shelf.libraryAuthorRoles(books, 'ngau-ich-dai-su'), ['Tác giả'])
})

test('lists people as teachers, translators or editors by what they did', () => {
  const kindOf = (...roles: string[]) => shelf.libraryPersonKind(roles)
  for (const role of ['Tác giả', 'Nguyên tác', 'Yếu Giải', 'Giảng giải', 'Lược giảng', 'Thiển thích']) assert.equal(kindOf(role), 'teacher', role)
  for (const role of ['Việt dịch', 'Biên dịch', 'Cẩn dịch', 'Dịch thơ']) assert.equal(kindOf(role), 'translator', role)
  for (const role of ['Biên tập', 'Biên soạn', 'Kết tập', 'Hội tập', 'Ghi chép', 'Bút ký', 'Chủ biên, hiệu đính', 'Giảo chánh', 'Hiệu đính', 'Hội tập'.normalize('NFD')]) assert.equal(kindOf(role), 'editor', role)
  assert.equal(kindOf('Chủ biên, hiệu đính', 'Việt dịch'), 'translator')
  assert.equal(kindOf('Giảo chánh', 'Việt dịch'), 'translator')
  assert.equal(kindOf('Việt dịch', 'Giảng giải'), 'teacher')
})

test('puts the volumes of a series in one work, and keeps the versions of a text apart', () => {
  const works = shelf.libraryShelfWorks([
    ...volumes('Phật học phổ thông', 3, () => ({ authors: [thienHoa] })),
    // Versions of one text: a series, but no volumes.
    book('kim-cang-a', { title: 'Kinh Kim Cang', series: 'Kinh Kim Cang', authors: [thienHoa] }),
    book('kim-cang-b', { title: 'Kinh Kim Cang Giảng Lục', series: 'Kinh Kim Cang', authors: [giacKhang] }),
    // Two people's volumes that happen to have the same series name.
    ...volumes('Kinh A Di Đà', 2, () => ({ authors: [giacKhang] })),
    book('a-di-da-khac', { title: 'Kinh A Di Đà – Quyển 1', series: 'Kinh A Di Đà', volume: 'Quyển 1', authors: [ngauIch] }),
  ])
  assert.deepEqual(works.map(work => [work.title, work.books.length, work.total]), [
    ['Phật học phổ thông', 3, 3],
    ['Kinh Kim Cang', 1, 1],
    ['Kinh Kim Cang Giảng Lục', 1, 1],
    ['Kinh A Di Đà', 2, 2],
    // The only volume there is of a series goes by its own title.
    ['Kinh A Di Đà – Quyển 1', 1, 1],
  ])
  assert.equal(new Set(works.map(work => work.key)).size, works.length)
  assert.equal(shelf.formatShelfSize(works), '5 đầu sách · 8 cuốn')
  assert.equal(shelf.formatShelfSize(works.slice(1, 3)), '2 đầu sách')
})

test('keeps a set whole when its later volumes have another translator', () => {
  const list = volumes('Kinh Tiểu Bộ', 3, number => ({ authors: number < 3 ? [thienHoa] : [giacKhang] }))
  const shown = (author?: string) => shelf.libraryShelfWorks(list, { author }).map(work => [work.title, work.books.length, work.total])
  assert.deepEqual(shown(), [['Kinh Tiểu Bộ', 3, 3]])
  // By the second translator: the one volume, still counted as one of three.
  assert.deepEqual(shown(giacKhang.slug), [['Kinh Tiểu Bộ – Quyển 3', 1, 3]])
  assert.equal(shelf.libraryShelfAuthors(list).find(person => person.slug === giacKhang.slug)?.count, 1)
})

test('a set names everyone when different people lead its volumes', () => {
  const credits = (list: LibraryBookSummary[]) => shelf.workCredits(shelf.libraryShelfWorks(list, {})[0]!)
  const translated = volumes('Kinh Tiểu Bộ', 3, number => ({
    author: ['Việt dịch: A', 'Việt dịch: A · Việt dịch: B', 'Việt dịch: B'][number - 1],
    authors: number < 3 ? [thienHoa] : [giacKhang],
  }))
  assert.deepEqual(credits(translated), ['Việt dịch: A', 'Việt dịch: B'])
  // One teacher and a translator for each volume: the first volume's line, not every translator's.
  const lectures = volumes('Giảng Ký', 2, number => ({ author: `Tịnh Không · Việt dịch: ${number}`, authors: [thienHoa] }))
  assert.deepEqual(credits(lectures), ['Tịnh Không', 'Việt dịch: 1'])
})

test('a work shows the volumes a search finds, and says how many there are', () => {
  const list = volumes('Phật học phổ thông', 12, number => ({
    authors: [thienHoa],
    description: number > 10 ? 'Luận Đại thừa khởi tín' : 'Kinh Viên Giác',
  }))
  const formats = (query: string) => shelf.libraryShelfWorks(list, { query }).map(work => [work.title, shelf.formatVolumeCount(work)])
  assert.deepEqual(formats('pho thong'), [['Phật học phổ thông', 'Bộ 12 quyển']])
  assert.deepEqual(formats('khoi tin'), [['Phật học phổ thông', '2 trong 12 quyển']])
  // One volume found: the volume itself.
  assert.deepEqual(formats('quyen 7').map(([title]) => title), ['Phật học phổ thông – Quyển 7'])
  // The same work, whatever the search, so one that is open stays open.
  assert.equal(shelf.libraryShelfWorks(list, { query: 'khoi tin' })[0]!.key, shelf.libraryShelfWorks(list, {})[0]!.key)
})

test('calls the volumes what the books call them', () => {
  const inTap = [1, 2].map(number => book(`tap-${number}`, { series: 'Giảng Ký', volume: `Tập ${number}`.normalize('NFD') }))
  assert.equal(shelf.formatVolumeCount(shelf.libraryShelfWorks(inTap)[0]!), 'Bộ 2 tập')
})

test('says which works can be listened to', () => {
  const work = (...minutes: (number | undefined)[]) => ({
    key: 'bo',
    title: 'Bộ',
    total: 5,
    books: minutes.map((listenMinutes, index) => book(`bo-${index}`, { volume: `Tập ${index + 1}`, listenMinutes })),
  })
  assert.equal(shelf.formatListening(work(76)), 'Có bản nghe')
  assert.equal(shelf.formatListening(work(76, 80)), 'Có bản nghe')
  assert.equal(shelf.formatListening(work(76, undefined, 80)), 'Có bản nghe 2 tập')
  assert.equal(shelf.formatListening(work(undefined)), '')
})

test('finds the books that can be listened to', () => {
  const list = [
    ...books.map(item => (item.slug === 'kinh-a-di-da-yeu-giai' ? { ...item, listenMinutes: 80 } : item)),
    ...volumes('Ấn Quang Văn Sao', 3, number => ({ categories: [kinhDien], ...(number > 1 ? { listenMinutes: 60 } : {}) })),
  ]
  const works = shelf.libraryShelfWorks(list, { listen: true })
  assert.deepEqual(works.map(work => [work.title, work.books.length, work.total]), [['Kinh A Di Đà Yếu Giải', 1, 1], ['Ấn Quang Văn Sao', 2, 3]])
  assert.equal(shelf.formatVolumeCount(works[1]!), '2 trong 3 quyển')

  // The number on the button is the number of works it shows, whether it is on or not.
  for (const filter of [{}, { listen: true }, { query: 'yeu giai' }, { category: 'kinh-dien' }, { author: 'thich-giac-khang' }]) {
    const found = shelf.libraryShelfWorks(list, { ...filter, listen: true })
    assert.equal(shelf.libraryShelfCounts(list, filter).listen, found.length, JSON.stringify(filter))
  }
  // The other filters only count books to listen to while it is on.
  assert.deepEqual(Object.fromEntries(shelf.libraryShelfCounts(list, { listen: true }).categories), { 'kinh-dien': 2, 'tinh-do': 1 })
  assert.deepEqual(shelf.parseLibraryShelfQuery(Object.fromEntries(new URL(shelf.LIBRARY_LISTEN_PATH, 'https://chanhdao.vn').searchParams)).listen, true)
})

test('sorts a work by all its volumes: total length, newest one, series name', () => {
  const list = [
    book('dai-nhat', { title: 'Bản Dài Nhất', minutes: 500, addedAt: '2026-12-10' }),
    ...volumes('Ấn Quang Văn Sao', 3, number => ({ minutes: 200, addedAt: `2026-12-0${number}` })),
    book('moi-nhat', { title: 'Cuốn Mới', minutes: 10, addedAt: '2026-12-11' }),
  ]
  const titles = (sort: 'moi-them' | 'ten' | 'ngan' | 'dai') => shelf.libraryShelfWorks(list, { sort }).map(work => work.title)
  assert.deepEqual(titles('dai'), ['Ấn Quang Văn Sao', 'Bản Dài Nhất', 'Cuốn Mới'])
  assert.deepEqual(titles('ngan'), ['Cuốn Mới', 'Bản Dài Nhất', 'Ấn Quang Văn Sao'])
  assert.deepEqual(titles('moi-them'), ['Cuốn Mới', 'Bản Dài Nhất', 'Ấn Quang Văn Sao'])
  assert.deepEqual(titles('ten'), ['Ấn Quang Văn Sao', 'Bản Dài Nhất', 'Cuốn Mới'])
  // Volumes stay in reading order in every sort.
  assert.deepEqual(shelf.libraryShelfWorks(list, { sort: 'moi-them' })[2]!.books.map(item => item.volume), ['Quyển 1', 'Quyển 2', 'Quyển 3'])
})

test('groups works under the first person credited, in the order of the list', () => {
  const list = [...books, book('khai-thi', { title: 'Khai Thị', authors: [thienHoa] }), book('khuyet-danh', {})]
  const groups = shelf.groupLibraryWorks(shelf.libraryShelfWorks(list))
  assert.deepEqual(groups.map(group => [group.name, group.works.flatMap(work => work.books.map(item => item.slug))]), [
    ['Hòa thượng Thích Thiện Hoa', ['phat-hoc-pho-thong-quyen-1', 'khai-thi']],
    ['Ngẫu Ích Đại Sư', ['kinh-a-di-da-yeu-giai']],
    ['Tâm Minh Lê Đình Thám', ['kinh-thu-lang-nghiem-luoc-giang']],
    ['Cố Hòa thượng Thích Giác Khang', ['7-cau-hoi-ve-phap-mon-tinh-do']],
    ['Khác', ['khuyet-danh']],
  ])
})

test('knows which volume was read last', () => {
  const work = shelf.libraryShelfWorks(volumes('Kinh', 3, () => ({})))[0]!
  assert.equal(shelf.lastReadBook(work, {}), undefined)
  assert.equal(shelf.lastReadBook(work, { 'Kinh-1': { downloaded: true } }), undefined)
  assert.equal(shelf.lastReadBook(work, { 'Kinh-1': { percent: 90, readAt: 1 }, 'Kinh-3': { percent: 5, readAt: 2 } })?.slug, 'Kinh-3')
})

test('lists the categories that have books, in the index order', () => {
  const known = [{ slug: 'tinh-do', name: 'Tịnh độ' }, { slug: 'kinh-dien', name: 'Kinh điển' }, { slug: 'thien', name: 'Thiền' }]
  assert.deepEqual(shelf.libraryShelfCategories(books, known).map(category => category.slug), ['tinh-do', 'kinh-dien', 'phat-hoc-can-ban'])
})

test('reads and writes the shelf address', () => {
  assert.deepEqual(
    shelf.parseLibraryShelfQuery({ 'q': ' tịnh độ ', 'the-loai': ['tinh-do', 'kinh-dien'], 'sap-xep': 'bogus', 'utm_source': 'x' }),
    { query: 'tịnh độ', category: 'tinh-do', author: '', listen: false, sort: 'de-xuat' },
  )
  assert.equal(shelf.parseLibraryShelfQuery({ nghe: '1' }).listen, true)
  assert.equal(shelf.parseLibraryShelfQuery({ nghe: '0' }).listen, false)
  assert.deepEqual(shelf.libraryShelfQuery({ query: '  ', category: '', author: '', listen: false, sort: 'de-xuat' }), {})
  assert.deepEqual(
    shelf.libraryShelfQuery({ query: 'a di da ', category: 'tinh-do', author: 'ngau-ich-dai-su', listen: true, sort: 'ten' }),
    { 'q': 'a di da', 'the-loai': 'tinh-do', 'tac-gia': 'ngau-ich-dai-su', 'nghe': '1', 'sap-xep': 'ten' },
  )
})

test('links from when translators had a filter of their own still work', () => {
  assert.equal(shelf.parseLibraryShelfQuery({ 'dich-gia': 'thich-tue-nhuan' }).author, 'thich-tue-nhuan')
  assert.equal(shelf.parseLibraryShelfQuery({ 'tac-gia': 'ngau-ich-dai-su', 'dich-gia': 'thich-tue-nhuan' }).author, 'ngau-ich-dai-su')
  // The shelf owns the old name too, so it leaves the address with the next change.
  assert.ok(shelf.LIBRARY_SHELF_PARAMS.includes('dich-gia'))
})

test('books saved offline by an older version, without credits or categories, still work', () => {
  const old = [book('cu', { title: 'Sách cũ', author: 'Hòa thượng Thích Thiện Hoa' })]
  assert.deepEqual(find(old, { query: 'thien hoa' }), ['cu'])
  assert.deepEqual(find(old, { category: 'tinh-do' }), [])
  assert.deepEqual(shelf.libraryShelfAuthors(old), [])
})
