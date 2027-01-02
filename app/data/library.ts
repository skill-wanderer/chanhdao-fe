/**
 * Books shown in the Thư viện (library) reader at /thu-vien.
 *
 * A book is a reading view over an existing course: the course's modules become
 * the book's parts and its lessons become chapters, so the text lives in one
 * place only (app/data/courses). Add a course here once all of its lesson text
 * is in. At build time, lessons without text are skipped with a warning.
 * Reading-only courses (no video, audio, slide, infographic, or quiz) are
 * automatically hidden from Pháp tập (/phap-quyen) and shown in Thư viện only.
 *
 * The order of this list is the "Đề xuất" (suggested) order of the library
 * shelf; readers can also sort it by title, length or date added. On phones
 * that order is shown by teacher: under the first person each book credits, in
 * the order those people come up here.
 *
 * Books with the same `series` and a `volume` each are volumes of one work,
 * which the shelf shows as a single entry that opens to its volumes.
 *
 * Every book names its categories (from libraryCategories) and the people
 * credited on it (from libraryAuthors). The shelf filters on both, and each
 * category and author used by a book gets a page of its own:
 * /thu-vien/the-loai/<slug> and /thu-vien/tac-gia/<slug>. The build stops with
 * an error when a book names a category or author that is not listed here.
 *
 * Kept free of `~` imports so the build module (build/library) can load it.
 */

export interface LibraryCategoryConfig {
  /** URL slug: /thu-vien/the-loai/<slug>. Lowercase letters, digits and dashes. */
  slug: string
  /** Name on the shelf and the category page, e.g. "Kinh điển". */
  name: string
  /** One or two sentences for the category page and the filtered shelf. */
  description?: string
}

/**
 * Categories in the order the shelf lists them: kinds of text first (Kinh,
 * Luật, Luận, Khai thị), then topics. Categories without books are left out,
 * so Luật shows up with the first book that names it.
 */
export const libraryCategories: LibraryCategoryConfig[] = [
  {
    slug: 'kinh-dien',
    name: 'Kinh điển',
    description: 'Kinh văn do Đức Phật thuyết, cùng các bản chú giải và giảng giải của chư Tổ, chư tôn đức.',
  },
  {
    slug: 'luat',
    name: 'Luật',
    description: 'Giới luật do Đức Phật chế định cho hàng xuất gia và tại gia, cùng các bản chú giải và giảng giải của chư Tổ, chư tôn đức.',
  },
  {
    slug: 'luan',
    name: 'Luận',
    description: 'Các bộ luận do chư Bồ tát, chư Tổ trước tác để làm sáng tỏ nghĩa lý trong kinh, cùng các bản chú giải và giảng giải.',
  },
  {
    slug: 'khai-thi',
    name: 'Khai thị',
    description: 'Lời dạy, thư từ, vấn đáp và bài giảng của chư Tổ, chư tôn đức, chỉ dẫn người học trên đường tu tập.',
  },
  {
    slug: 'tinh-do',
    name: 'Tịnh độ',
    description: 'Pháp môn niệm Phật cầu vãng sanh Cực Lạc: kinh điển, lời khai thị và bài giảng về Tín – Nguyện – Hạnh.',
  },
  {
    slug: 'phat-hoc-can-ban',
    name: 'Phật học căn bản',
    description: 'Giáo lý nền tảng, học tuần tự từ thấp đến cao, dành cho người bắt đầu tìm hiểu Phật pháp.',
  },
]

export interface LibraryAuthorConfig {
  /** Name as the library prints it, with the title it uses, e.g. "Hòa thượng Thích Thiện Hoa". */
  name: string
}

/**
 * Everyone credited on a library book (authors, translators, compilers,
 * editors), keyed by the slug of their page: /thu-vien/tac-gia/<slug>.
 * Lowercase letters, digits and dashes. The short introduction on that page
 * comes from library-people.ts.
 */
export const libraryAuthors: Record<string, LibraryAuthorConfig> = {
  'thich-thien-hoa': { name: 'Hòa thượng Thích Thiện Hoa' },
  'thich-giac-khang': { name: 'Cố Hòa thượng Thích Giác Khang' },
  'nhom-phap-am-su-khang': { name: 'Nhóm Pháp Âm Sư Khang' },
  'an-quang-dai-su': { name: 'Ấn Quang Đại Sư' },
  'ly-vien-tinh': { name: 'Lý Viên Tịnh' },
  'nhu-hoa': { name: 'Như Hòa' },
  'ngau-ich-dai-su': { name: 'Ngẫu Ích Đại Sư' },
  'thich-tue-nhuan': { name: 'Thích Tuệ Nhuận' },
  'ha-lien-cu': { name: 'Hạ Liên Cư' },
  'thich-minh-canh': { name: 'Thích Minh Cảnh' },
  'tam-minh-le-dinh-tham': { name: 'Tâm Minh Lê Đình Thám' },
  'thich-minh-chau': { name: 'Hòa thượng Thích Minh Châu' },
  'tran-phuong-lan': { name: 'Giáo sư Trần Phương Lan' },
  'phap-su-tinh-khong': { name: 'Lão Pháp Sư Tịnh Không' },
  'vong-tay-cu-si': { name: 'Vọng Tây Cư Sĩ' },
  'ban-bien-tap-tinh-khong-phap-ngu': { name: 'Ban biên tập Tịnh Không Pháp Ngữ' },
  'thich-tri-tinh': { name: 'Hòa thượng Thích Trí Tịnh' },
  'bo-de-dat-ma': { name: 'Tổ Bồ Đề Đạt Ma' },
  'thich-duy-luc': { name: 'Hòa thượng Thích Duy Lực' },
  'thich-thanh-tu': { name: 'Hòa thượng Thích Thanh Từ' },
  'tuyen-hoa': { name: 'Hòa thượng Tuyên Hóa' },
  'thich-minh-dinh': { name: 'Tỳ kheo Thích Minh Định' },
  'ban-phien-dich-viet-ngu': { name: 'Ban Phiên Dịch Việt Ngữ' },
  'thich-nhuan-chau': { name: 'Thích Nhuận Châu' },
  'luu-thua-phu': { name: 'Cư sĩ Lưu Thừa Phù' },
  'phap-am-tuyen-luu': { name: 'Pháp Âm Tuyên Lưu' },
  'minh-tri': { name: 'Minh Trí' },
  'hanh-chon': { name: 'Hạnh Chơn' },
  'lien-hai': { name: 'Liên Hải' },
  'nhom-dieu-am': { name: 'Nhóm Diệu Âm' },
  'nhu-thuan': { name: 'Nhu Thuận' },
  'thich-hang-dat': { name: 'Tỳ kheo Thích Hằng Đạt' },
  'thich-nhuan-nghi': { name: 'Tỳ kheo Thích Nhuận Nghi' },
  'vinh-gia-huyen-giac': { name: 'Đại sư Vĩnh Gia Huyền Giác' },
  'truc-thien': { name: 'Cư sĩ Trúc Thiên' },
  'tu-ha': { name: 'Tử Hà' },
  'nguyen-thanh': { name: 'Nguyên Thanh' },
  'nhat-chi': { name: 'Nhật Chí' },
  'minh-tien': { name: 'Minh Tiến' },
  'van-chon': { name: 'Vạn Chơn' },
  'trung-tan': { name: 'Trung Tấn' },
  'ly-huong': { name: 'Lý Hương' },
  'minh-tue': { name: 'Minh Tuệ' },
  'vo-mai-hoa': { name: 'Võ Mai Hoa' },
  'tran-thi-giang-hien': { name: 'Trần Thị Giang Hiền' },
  'nguyen-lien': { name: 'Nguyên Liên' },
  'hanh-giai': { name: 'Hạnh Giải' },
  'thanh-tri': { name: 'Cư sĩ Thanh Trí' },
  'dieu-am-dieu-bao': { name: 'Gia đình cư sĩ Diệu Âm Diệu Bảo' },
  'thien-duc': { name: 'Cư sĩ Thiện Đức' },
  'minh-nhan': { name: 'Pháp sư Minh Nhẫn' },
  'ngo-chan-do': { name: 'Ngô Chân Độ' },
  'khanh-hieu': { name: 'Khánh Hiếu' },
  'gioi-niem': { name: 'Giới Niệm' },
  'vien-dat': { name: 'Viên Đạt Cư Sĩ' },
  'dieu-hien': { name: 'Phật tử Diệu Hiền' },
  'tich-minh': { name: 'Tịch Minh' },
  'la-hong-dao': { name: 'Cư sĩ La Hồng Đào' },
  'hue-trang': { name: 'Huệ Trang' },
  'duc-phong': { name: 'Đức Phong' },
  'chuc-bao': { name: 'Chúc Bảo' },
  'lien-huong': { name: 'Liên Hương' },
  'thien-tuong-khuyen': { name: 'Thiện Tương Khuyến' },
  'thich-thien-tam': { name: 'Hòa thượng Thích Thiền Tâm' },
  'thich-nhu-sam': { name: 'Thích Như Sầm' },
  'tri-gia-dai-su': { name: 'Trí Giả Đại Sư' },
  'thien-nhu-duy-tac': { name: 'Thiền sư Thiên Như Duy Tắc' },
  'thich-phi-truoc': { name: 'Thích Phi Trược' },
  'thien-than': { name: 'Bồ Tát Thiên Thân' },
  'quang-kham': { name: 'Hòa thượng Quảng Khâm' },
  'dieu-am': { name: 'Diệu Âm' },
  'hu-van': { name: 'Hòa thượng Hư Vân' },
}

/**
 * One person on a book's credit line: the slug of an author, or the slug and
 * what they did for this book, e.g. { author: 'thich-tue-nhuan', role: 'Việt dịch' }.
 */
export type LibraryCreditConfig = string | { author: string, role: string }

export interface LibraryBookConfig {
  /** Slug of the course whose lessons make up the book. Also the book's URL slug. */
  course: string
  /** Title shown in the library. Defaults to the course title. */
  title?: string
  /** Series the book belongs to, e.g. "Phật học phổ thông". */
  series?: string
  /**
   * Which volume of the series it is, e.g. "Quyển 1"; printed on the cover.
   * Leave it out for a series of separate works, such as the translations of
   * Kinh Kim Cang: with it, they would become one entry on the shelf.
   */
  volume?: string
  /**
   * Slugs from libraryCategories. The first is the book's main category,
   * printed on its card. A volume of several texts gets the kind of text that
   * makes up most of it: of Phật học phổ thông, Quyển 2 is mostly Kinh and
   * Quyển 3 mostly Luận.
   */
  categories: string[]
  /**
   * People credited on the book, in the order of its credit line:
   * ['ngau-ich-dai-su', { author: 'thich-tue-nhuan', role: 'Việt dịch' }]
   * prints "Ngẫu Ích Đại Sư · Việt dịch: Thích Tuệ Nhuận". If empty, the book
   * shows the course author or instructor and has no author filter or page.
   */
  authors: LibraryCreditConfig[]
  /** Short description for the shelf and the book page. Defaults to the course excerpt. */
  description?: string
  /**
   * Cover image, as a path under public/. Defaults to the course thumbnail,
   * which can be on another site: then phones load it at full size, as the
   * build only makes small copies of the site's own files.
   */
  cover?: string
}

export const libraryBooks: LibraryBookConfig[] = [
  {
    course: 'phat-hoc-pho-thong-quyen-1',
    title: 'Phật học phổ thông – Quyển 1',
    series: 'Phật học phổ thông',
    volume: 'Quyển 1',
    categories: ['phat-hoc-can-ban'],
    authors: ['thich-thien-hoa'],
    description: 'Khóa thứ nhất đến khóa thứ tư: Nhơn thừa, Thiên thừa, Thinh văn thừa, Duyên giác thừa và Bồ tát thừa Phật giáo.',
  },
  {
    course: 'phat-hoc-pho-thong-quyen-2',
    title: 'Phật học phổ thông – Quyển 2',
    series: 'Phật học phổ thông',
    volume: 'Quyển 2',
    categories: ['phat-hoc-can-ban', 'kinh-dien'],
    authors: ['thich-thien-hoa'],
    description: 'Khóa thứ năm đến khóa thứ tám: lịch sử truyền bá Phật giáo, mười tông phái và vũ trụ nhân sanh, đại cương Kinh Lăng Nghiêm và toàn bộ Kinh Viên Giác.',
  },
  {
    course: 'phat-hoc-pho-thong-quyen-3',
    title: 'Phật học phổ thông – Quyển 3',
    series: 'Phật học phổ thông',
    volume: 'Quyển 3',
    categories: ['phat-hoc-can-ban', 'luan'],
    authors: ['thich-thien-hoa'],
    description: 'Khóa thứ chín đến khóa thứ mười hai: Luận Đại thừa Trăm pháp, Duy thức và Nhơn minh luận, Luận Đại thừa Khởi tín, Kinh Kim Cang và Tâm Kinh.',
  },
  {
    course: 'phat-hoc-pho-thong-quyen-4',
    title: 'Bản đồ tu Phật',
    series: 'Phật học phổ thông',
    volume: 'Quyển 4',
    categories: ['phat-hoc-can-ban'],
    authors: ['thich-thien-hoa'],
    description: 'Mười tập Bản đồ tu Phật: giải thích nghĩa chữ tu, lối tu thông thường của quần chúng và Phật tử, pháp tu chuyên môn của mười tông phái, con đường Đại thừa Bồ tát và Năm thừa.',
  },
  {
    course: 'kinh-vo-luong-tho',
    title: 'Kinh Đại Thừa Vô Lượng Thọ',
    categories: ['kinh-dien', 'tinh-do'],
    authors: [{ author: 'ha-lien-cu', role: 'Hội tập' }, { author: 'thich-minh-canh', role: 'Việt dịch' }],
    description: 'Kinh Đại Thừa Vô Lượng Thọ Trang Nghiêm Thanh Tịnh Bình Đẳng Giác, gồm lời cẩn bạch, nghi thức trì tụng, chánh kinh, Kinh Tinh Yếu và chú thích.',
    cover: '/images/courses/kinh-vo-luong-tho.jpg',
  },
  {
    course: 'kinh-a-di-da-yeu-giai',
    title: 'Kinh A Di Đà Yếu Giải',
    categories: ['kinh-dien', 'tinh-do'],
    authors: ['ngau-ich-dai-su', { author: 'thich-tue-nhuan', role: 'Việt dịch' }],
    description: 'Kinh A Di Đà bản dịch Sư cụ Thích Tuệ Nhuận kèm khóa lễ Tịnh độ và phần Yếu Giải của Ngẫu Ích Đại Sư.',
  },
  {
    course: 'kinh-thu-lang-nghiem-luoc-giang',
    title: 'Kinh Thủ Lăng Nghiêm Lược Giảng',
    categories: ['kinh-dien'],
    authors: [{ author: 'tam-minh-le-dinh-tham', role: 'Biên dịch' }],
    description: 'Kinh Đại Phật Đỉnh Thủ Lăng Nghiêm trọn bộ 10 quyển kèm phần lược giảng của cư sĩ Tâm Minh Lê Đình Thám, gồm tiểu sử dịch giả, lời nói đầu, chánh kinh, Thần chú Lăng Nghiêm và lời sau cùng.',
  },
  // Reading-only books (app/data/courses/reading-book.ts); each takes its
  // description from the course excerpt.
  {
    course: 'kinh-kim-cang-tri-tinh',
    series: 'Kinh Kim Cang',
    categories: ['kinh-dien'],
    authors: [{ author: 'thich-tri-tinh', role: 'Việt dịch' }],
  },
  {
    course: 'kinh-kim-cang-duy-luc',
    series: 'Kinh Kim Cang',
    categories: ['kinh-dien'],
    authors: [{ author: 'thich-duy-luc', role: 'Việt dịch' }],
  },
  {
    course: 'kinh-kim-cang-giang-giai-thanh-tu',
    series: 'Kinh Kim Cang',
    categories: ['kinh-dien'],
    authors: [{ author: 'thich-thanh-tu', role: 'Giảng giải' }],
  },
  {
    course: 'kinh-kim-cang-luoc-giang-tuyen-hoa',
    series: 'Kinh Kim Cang',
    categories: ['kinh-dien'],
    authors: [{ author: 'tuyen-hoa', role: 'Lược giảng' }, { author: 'ban-phien-dich-viet-ngu', role: 'Việt dịch' }],
  },
  {
    course: 'kinh-phap-hoa-tri-tinh',
    series: 'Kinh Pháp Hoa',
    categories: ['kinh-dien'],
    authors: [{ author: 'thich-tri-tinh', role: 'Việt dịch' }],
  },
  {
    course: 'kinh-phap-hoa-giang-giai-thanh-tu',
    series: 'Kinh Pháp Hoa',
    categories: ['kinh-dien'],
    authors: [{ author: 'thich-thanh-tu', role: 'Giảng giải' }],
  },
  {
    course: 'kinh-phap-hoa-giang-giai-tuyen-hoa',
    series: 'Kinh Pháp Hoa',
    categories: ['kinh-dien'],
    authors: [{ author: 'tuyen-hoa', role: 'Giảng giải' }, { author: 'thich-minh-dinh', role: 'Việt dịch' }],
  },
  {
    course: 'kinh-truong-bo-tap-1',
    title: 'Kinh Trường Bộ – Tập 1',
    series: 'Kinh Trường Bộ',
    volume: 'Tập 1',
    categories: ['kinh-dien'],
    authors: [{ author: 'thich-minh-chau', role: 'Việt dịch' }],
    description: 'Lời giới thiệu và 16 kinh đầu của Trường Bộ Kinh (Dīgha Nikāya, kinh 1–16): Phạm Võng, Sa Môn Quả, Tam Minh, Đại Bổn, Đại Duyên, Đại Bát Niết Bàn…',
  },
  {
    course: 'kinh-truong-bo-tap-2',
    title: 'Kinh Trường Bộ – Tập 2',
    series: 'Kinh Trường Bộ',
    volume: 'Tập 2',
    categories: ['kinh-dien'],
    authors: [{ author: 'thich-minh-chau', role: 'Việt dịch' }],
    description: '18 kinh tiếp theo của Trường Bộ Kinh (Dīgha Nikāya, kinh 17–34): Đại Hội, Đế-thích Sở Vấn, Đại Niệm Xứ, Giáo Thọ Thi-ca-la-việt, Phúng Tụng, Thập Thượng…',
  },
  {
    course: 'kinh-trung-bo-tap-1',
    title: 'Kinh Trung Bộ – Tập 1',
    series: 'Kinh Trung Bộ',
    volume: 'Tập 1',
    categories: ['kinh-dien'],
    authors: [{ author: 'thich-minh-chau', role: 'Việt dịch' }],
    description: 'Lời nói đầu, lời giới thiệu của dịch giả và 50 kinh đầu của Trung Bộ Kinh (Majjhima Nikāya, kinh 1–50): Pháp Môn Căn Bản, Tất Cả Các Lậu Hoặc, Niệm Xứ, Thánh Cầu, Ví Dụ Con Rắn…',
  },
  {
    course: 'kinh-trung-bo-tap-2',
    title: 'Kinh Trung Bộ – Tập 2',
    series: 'Kinh Trung Bộ',
    volume: 'Tập 2',
    categories: ['kinh-dien'],
    authors: [{ author: 'thich-minh-chau', role: 'Việt dịch' }],
    description: '50 kinh tiếp theo của Trung Bộ Kinh (Majjhima Nikāya, kinh 51–100): Giáo Giới La-hầu-la, Tiểu Kinh Mālunkyā, Dạy Vacchagotta, Angulimāla, Vāsettha, Sangārava…',
  },
  {
    course: 'kinh-trung-bo-tap-3',
    title: 'Kinh Trung Bộ – Tập 3',
    series: 'Kinh Trung Bộ',
    volume: 'Tập 3',
    categories: ['kinh-dien'],
    authors: [{ author: 'thich-minh-chau', role: 'Việt dịch' }],
    description: '52 kinh cuối của Trung Bộ Kinh (Majjhima Nikāya, kinh 101–152): Nhập Tức Xuất Tức Niệm, Thân Hành Niệm, Tiểu Không, Đại Không, Nhất Dạ Hiền Giả, Căn Tu Tập…',
  },
  {
    course: 'kinh-tuong-ung-bo-tap-1',
    title: 'Kinh Tương Ưng Bộ – Tập 1',
    series: 'Kinh Tương Ưng Bộ',
    volume: 'Tập 1',
    categories: ['kinh-dien'],
    authors: [{ author: 'thich-minh-chau', role: 'Việt dịch' }],
    description: 'Thiên Có Kệ của Tương Ưng Bộ Kinh (Saṃyutta Nikāya, tương ưng 1–11): Chư Thiên, Thiên Tử, Kosala, Ác Ma, Tỷ Kheo Ni, Phạm Thiên, Bà La Môn, Dạ Xoa, Sakka…',
  },
  {
    course: 'kinh-tuong-ung-bo-tap-2',
    title: 'Kinh Tương Ưng Bộ – Tập 2',
    series: 'Kinh Tương Ưng Bộ',
    volume: 'Tập 2',
    categories: ['kinh-dien'],
    authors: [{ author: 'thich-minh-chau', role: 'Việt dịch' }],
    description: 'Thiên Nhân Duyên (tương ưng 12–21): Nhân Duyên, Minh Kiến, Giới, Vô Thỉ, Kassapa, Lợi Đắc Cung Kính, Ràhula, Thí Dụ, Tỷ Kheo…',
  },
  {
    course: 'kinh-tuong-ung-bo-tap-3',
    title: 'Kinh Tương Ưng Bộ – Tập 3',
    series: 'Kinh Tương Ưng Bộ',
    volume: 'Tập 3',
    categories: ['kinh-dien'],
    authors: [{ author: 'thich-minh-chau', role: 'Việt dịch' }],
    description: 'Thiên Uẩn (tương ưng 22–34): Uẩn, Ràdha, Kiến, Nhập, Sanh, Phiền Não, Sàriputta, Vacchagotta, Thiền…',
  },
  {
    course: 'kinh-tuong-ung-bo-tap-4',
    title: 'Kinh Tương Ưng Bộ – Tập 4',
    series: 'Kinh Tương Ưng Bộ',
    volume: 'Tập 4',
    categories: ['kinh-dien'],
    authors: [{ author: 'thich-minh-chau', role: 'Việt dịch' }],
    description: 'Thiên Sáu Xứ (tương ưng 35–44): Sáu Xứ, Thọ, Nữ Nhân, Moggalàna, Tâm, Thôn Trưởng, Vô Vi, Không Thuyết…',
  },
  {
    course: 'kinh-tuong-ung-bo-tap-5',
    title: 'Kinh Tương Ưng Bộ – Tập 5',
    series: 'Kinh Tương Ưng Bộ',
    volume: 'Tập 5',
    categories: ['kinh-dien'],
    authors: [{ author: 'thich-minh-chau', role: 'Việt dịch' }],
    description: 'Thiên Đại Phẩm (tương ưng 45–56): Đạo, Giác Chi, Niệm Xứ, Căn, Chánh Cần, Lực, Như Ý Túc, Hơi Thở Vô Hơi Thở Ra, Dự Lưu, Sự Thật…',
  },
  {
    course: 'kinh-tang-chi-bo',
    title: 'Kinh Tăng Chi Bộ',
    categories: ['kinh-dien'],
    authors: [{ author: 'thich-minh-chau', role: 'Việt dịch' }],
    description: 'Trọn bộ Tăng Chi Bộ Kinh (Aṅguttara Nikāya) kèm lời giới thiệu, xếp theo pháp số từ Chương Một Pháp đến Chương Mười Một Pháp.',
  },
  {
    course: 'kinh-tieu-bo-tap-1',
    title: 'Kinh Tiểu Bộ – Tập 1',
    series: 'Kinh Tiểu Bộ',
    volume: 'Tập 1',
    categories: ['kinh-dien'],
    authors: [{ author: 'thich-minh-chau', role: 'Việt dịch' }],
    description: 'Tiểu Tụng, Pháp Cú, Phật Tự Thuyết, Phật Thuyết Như Vậy và Kinh Tập, phần mở đầu của Tiểu Bộ Kinh (Khuddaka Nikāya).',
  },
  {
    course: 'kinh-tieu-bo-tap-2',
    title: 'Kinh Tiểu Bộ – Tập 2',
    series: 'Kinh Tiểu Bộ',
    volume: 'Tập 2',
    categories: ['kinh-dien'],
    authors: [{ author: 'thich-minh-chau', role: 'Việt dịch' }],
    description: 'Chuyện Thiên Cung (Vimānavatthu) với 85 chuyện chư Thiên và Chuyện Ngạ Quỷ (Petavatthu) với 51 chuyện, nói về nghiệp và quả.',
  },
  {
    course: 'kinh-tieu-bo-tap-3',
    title: 'Kinh Tiểu Bộ – Tập 3',
    series: 'Kinh Tiểu Bộ',
    volume: 'Tập 3',
    categories: ['kinh-dien'],
    authors: [{ author: 'thich-minh-chau', role: 'Việt dịch' }],
    description: 'Trưởng Lão Tăng Kệ (Theragāthā) và Trưởng Lão Ni Kệ (Therīgāthā): kệ của các vị Thánh đệ tử Tăng và Ni, kèm tích truyện.',
  },
  {
    course: 'kinh-tieu-bo-tap-4',
    title: 'Kinh Tiểu Bộ – Tập 4',
    series: 'Kinh Tiểu Bộ',
    volume: 'Tập 4',
    categories: ['kinh-dien'],
    authors: [{ author: 'thich-minh-chau', role: 'Việt dịch' }, { author: 'tran-phuong-lan', role: 'Việt dịch' }],
    description: 'Chuyện Tiền Thân Đức Phật (Jātaka), từ chuyện 1 đến chuyện 120, kèm lời giới thiệu.',
  },
  {
    course: 'kinh-tieu-bo-tap-5',
    title: 'Kinh Tiểu Bộ – Tập 5',
    series: 'Kinh Tiểu Bộ',
    volume: 'Tập 5',
    categories: ['kinh-dien'],
    authors: [{ author: 'thich-minh-chau', role: 'Việt dịch' }, { author: 'tran-phuong-lan', role: 'Việt dịch' }],
    description: 'Chuyện Tiền Thân Đức Phật (Jātaka), từ chuyện 121 đến chuyện 263.',
  },
  {
    course: 'kinh-tieu-bo-tap-6',
    title: 'Kinh Tiểu Bộ – Tập 6',
    series: 'Kinh Tiểu Bộ',
    volume: 'Tập 6',
    categories: ['kinh-dien'],
    authors: [{ author: 'thich-minh-chau', role: 'Việt dịch' }, { author: 'tran-phuong-lan', role: 'Việt dịch' }],
    description: 'Chuyện Tiền Thân Đức Phật (Jātaka), từ chuyện 264 đến chuyện 395.',
  },
  {
    course: 'kinh-tieu-bo-tap-7',
    title: 'Kinh Tiểu Bộ – Tập 7',
    series: 'Kinh Tiểu Bộ',
    volume: 'Tập 7',
    categories: ['kinh-dien'],
    authors: [{ author: 'tran-phuong-lan', role: 'Việt dịch' }],
    description: 'Chuyện Tiền Thân Đức Phật (Jātaka), từ chuyện 396 đến chuyện 473. Bản nguồn của thư viện không có các chuyện 455–459.',
  },
  {
    course: 'kinh-tieu-bo-tap-8',
    title: 'Kinh Tiểu Bộ – Tập 8',
    series: 'Kinh Tiểu Bộ',
    volume: 'Tập 8',
    categories: ['kinh-dien'],
    authors: [{ author: 'tran-phuong-lan', role: 'Việt dịch' }],
    description: 'Chuyện Tiền Thân Đức Phật (Jātaka), từ chuyện 474 đến chuyện 520.',
  },
  {
    course: 'kinh-tieu-bo-tap-9',
    title: 'Kinh Tiểu Bộ – Tập 9',
    series: 'Kinh Tiểu Bộ',
    volume: 'Tập 9',
    categories: ['kinh-dien'],
    authors: [{ author: 'tran-phuong-lan', role: 'Việt dịch' }],
    description: 'Chuyện Tiền Thân Đức Phật (Jātaka), từ chuyện 521 đến chuyện 539.',
  },
  {
    course: 'kinh-tieu-bo-tap-10',
    title: 'Kinh Tiểu Bộ – Tập 10',
    series: 'Kinh Tiểu Bộ',
    volume: 'Tập 10',
    categories: ['kinh-dien'],
    authors: [{ author: 'tran-phuong-lan', role: 'Việt dịch' }],
    description: 'Tám chuyện Tiền Thân dài cuối cùng (540–547), trong đó có Chuyện Đường Hầm Vĩ Đại và Chuyện Đại Vương Vessantara.',
  },
  {
    course: 'an-quang-dai-su-gia-ngon-luc',
    title: 'Ấn Quang Đại Sư Gia Ngôn Lục',
    categories: ['tinh-do', 'khai-thi'],
    authors: ['an-quang-dai-su', { author: 'ly-vien-tinh', role: 'Kết tập' }, { author: 'nhu-hoa', role: 'Việt dịch' }],
    description: 'Tuyển tập lời dạy cốt yếu của Ấn Quang Đại Sư về pháp môn Tịnh Độ, gồm lời tựa, duyên khởi tái bản, sáu phần giáo huấn và phần Tăng Bổ.',
    cover: '/images/courses/an-quang-dai-su-gia-ngon-luc.jpg',
  },
  ...Array.from({ length: 4 }, (_, i): LibraryBookConfig => ({
    course: `an-quang-van-sao-tang-quang-chanh-bien-quyen-${i + 1}`,
    series: 'Ấn Quang Pháp Sư Văn Sao Tăng Quảng Chánh Biên',
    volume: `Quyển ${i + 1}`,
    categories: ['khai-thi', 'tinh-do'],
    authors: [
      'an-quang-dai-su',
      { author: 'nhu-hoa', role: 'Việt dịch' },
      { author: 'minh-tien', role: 'Giảo chánh' },
      { author: 'hue-trang', role: 'Giảo chánh' },
    ],
  })),
  ...Array.from({ length: 3 }, (_, i): LibraryBookConfig => ({
    course: `an-quang-van-sao-tuc-bien-quyen-${i + 1}`,
    series: 'Ấn Quang Pháp Sư Văn Sao Tục Biên',
    volume: `Quyển ${i + 1}`,
    categories: ['khai-thi', 'tinh-do'],
    authors: [
      'an-quang-dai-su',
      { author: 'nhu-hoa', role: 'Việt dịch' },
      { author: 'minh-tien', role: 'Giảo chánh' },
      { author: 'hue-trang', role: 'Giảo chánh' },
    ],
  })),
  ...Array.from({ length: 5 }, (_, i): LibraryBookConfig => ({
    course: `an-quang-van-sao-tam-bien-quyen-${i + 1}`,
    series: 'Ấn Quang Pháp Sư Văn Sao Tam Biên',
    volume: `Quyển ${i + 1}`,
    categories: ['khai-thi', 'tinh-do'],
    authors: [
      'an-quang-dai-su',
      { author: 'la-hong-dao', role: 'Biên tập' },
      { author: 'nhu-hoa', role: 'Việt dịch' },
      { author: 'minh-tien', role: 'Giảo chánh' },
      { author: 'hue-trang', role: 'Giảo chánh' },
    ],
  })),
  {
    course: 'an-quang-van-sao-tam-bien-bo',
    categories: ['khai-thi', 'tinh-do'],
    authors: [
      'an-quang-dai-su',
      { author: 'nhu-hoa', role: 'Việt dịch' },
      { author: 'duc-phong', role: 'Giảo chánh' },
      { author: 'hue-trang', role: 'Giảo chánh' },
      { author: 'chuc-bao', role: 'Giảo chánh' },
    ],
  },
  {
    course: 'day-tot-con-cai',
    categories: ['khai-thi'],
    authors: [
      'an-quang-dai-su',
      { author: 'thien-tuong-khuyen', role: 'Biên tập' },
      { author: 'nhu-hoa', role: 'Việt dịch' },
      { author: 'lien-huong', role: 'Việt dịch' },
    ],
  },
  {
    course: '7-cau-hoi-ve-phap-mon-tinh-do',
    title: '7 Câu Hỏi Về Pháp Môn Tịnh Độ',
    categories: ['tinh-do', 'khai-thi'],
    authors: ['thich-giac-khang'],
    description: 'Bảy câu hỏi – đáp căn bản về mục đích tu niệm Phật, xứ Cực Lạc, thần thức vãng sanh và ba điều kiện Tín – Hạnh – Nguyện.',
  },
  {
    course: 'khai-thi-va-phat-nguyen-vang-sanh',
    title: 'Khai Thị & Phát Nguyện Vãng Sanh',
    categories: ['tinh-do', 'khai-thi'],
    authors: ['thich-giac-khang'],
    description: 'Hướng dẫn khai thị lúc lâm chung, cách hộ niệm cho người thân, ấn chứng vãng sanh, kiêng ăn và nghi thức phát nguyện niệm Phật cầu vãng sanh.',
  },
  {
    course: 'muon-vang-sanh-co-may-dieu-kien',
    title: 'Muốn Vãng Sanh Về Xứ Cực Lạc Của Phật A Di Đà Có Mấy Điều Kiện?',
    categories: ['tinh-do', 'khai-thi'],
    authors: ['thich-giac-khang'],
    description: 'Phân tích ba điều kiện Tín – Hạnh – Nguyện (tin sâu, hành chuyên, nguyện thiết) tương ưng với Định – Giới – Tuệ và chín phẩm vãng sanh.',
  },
  {
    course: 'nhung-diem-thiet-yeu-cua-nguoi-tu-tinh-do',
    title: 'Những Điểm Thiết Yếu Của Người Tu Tịnh Độ',
    categories: ['tinh-do', 'khai-thi'],
    authors: ['thich-giac-khang', { author: 'nhom-phap-am-su-khang', role: 'Biên tập' }],
    description: 'Toàn văn bài giảng Pháp môn Tịnh Độ tại Tịnh Xá Ngọc Lợi – Bạc Liêu (10 – 12/11/2007), gồm Lời Ngỏ, Lời Nói Đầu và 13 chương giảng giải chi tiết.',
  },
  // Tập 1: Phần 1–18, Tập 2: Phần 19–30, Tập 3: Phần 31–37.
  ...Array.from({ length: 3 }, (_, i): LibraryBookConfig => ({
    course: `phap-mon-tinh-do-tap-${i + 1}`,
    series: 'Pháp Môn Tịnh Độ',
    volume: `Tập ${i + 1}`,
    categories: ['tinh-do', 'khai-thi'],
    authors: ['thich-giac-khang', { author: 'nhom-phap-am-su-khang', role: 'Biên tập' }],
  })),
  ...Array.from({ length: 19 }, (_, i): LibraryBookConfig => ({
    course: `kinh-vo-luong-tho-giang-giai-quyen-${i + 1}`,
    series: 'Kinh Vô Lượng Thọ Giảng Giải',
    volume: `Quyển ${i + 1}`,
    categories: ['kinh-dien', 'tinh-do'],
    authors: [
      'phap-su-tinh-khong',
      { author: 'vong-tay-cu-si', role: 'Cẩn dịch' },
      { author: 'ban-bien-tap-tinh-khong-phap-ngu', role: 'Biên tập' },
    ],
  })),
  ...Array.from({ length: 10 }, (_, i): LibraryBookConfig => ({
    course: `kinh-thu-lang-nghiem-giang-giai-tuyen-hoa-quyen-${i + 1}`,
    series: 'Kinh Thủ Lăng Nghiêm Giảng Giải',
    volume: `Quyển ${i + 1}`,
    categories: ['kinh-dien'],
    authors: [{ author: 'tuyen-hoa', role: 'Giảng giải' }, { author: 'thich-nhuan-chau', role: 'Việt dịch' }],
  })),
  {
    course: 'kinh-phap-cu',
    categories: ['kinh-dien'],
    authors: [{ author: 'thich-minh-chau', role: 'Việt dịch' }],
  },
  {
    course: 'kinh-a-di-da-yeu-giai-giang-ky',
    categories: ['kinh-dien', 'tinh-do'],
    authors: [
      'phap-su-tinh-khong',
      { author: 'ngau-ich-dai-su', role: 'Yếu Giải' },
      { author: 'luu-thua-phu', role: 'Ghi chép' },
      { author: 'nhu-hoa', role: 'Việt dịch' },
    ],
  },
  ...Array.from({ length: 3 }, (_, i): LibraryBookConfig => ({
    course: `thap-thien-nghiep-dao-kinh-giang-ky-quyen-${i + 1}`,
    series: 'Thập Thiện Nghiệp Đạo Kinh Giảng Ký',
    volume: `Quyển ${i + 1}`,
    categories: ['kinh-dien'],
    authors: [
      'phap-su-tinh-khong',
      { author: 'phap-am-tuyen-luu', role: 'Việt dịch' },
      { author: 'minh-tri', role: 'Chủ biên, hiệu đính' },
    ],
  })),
  {
    course: 'nhan-thuc-phat-giao',
    categories: ['phat-hoc-can-ban', 'khai-thi'],
    authors: [
      'phap-su-tinh-khong',
      { author: 'minh-tri', role: 'Việt dịch' },
      { author: 'nhu-thuan', role: 'Việt dịch' },
    ],
  },
  {
    course: 'lieu-pham-tu-huan',
    categories: ['khai-thi', 'phat-hoc-can-ban'],
    authors: ['phap-su-tinh-khong', { author: 'phap-am-tuyen-luu', role: 'Việt dịch' }],
  },
  {
    course: 'tinh-nghiep-tam-phuoc',
    categories: ['tinh-do', 'khai-thi'],
    authors: ['phap-su-tinh-khong'],
  },
  {
    course: 'tinh-khong-phap-su-gia-ngon-luc',
    categories: ['khai-thi', 'tinh-do'],
    authors: ['phap-su-tinh-khong', { author: 'vong-tay-cu-si', role: 'Việt dịch' }],
  },
  {
    course: 'dai-the-chi-bo-tat-niem-phat-vien-thong-chuong',
    categories: ['kinh-dien', 'tinh-do'],
    authors: [
      'phap-su-tinh-khong',
      { author: 'hanh-chon', role: 'Việt dịch' },
      { author: 'lien-hai', role: 'Việt dịch' },
    ],
  },
  {
    course: 'dai-the-chi-bo-tat-niem-phat-vien-thong-chuong-luoc-giang',
    categories: ['kinh-dien', 'tinh-do'],
    authors: [
      'phap-su-tinh-khong',
      { author: 'luu-thua-phu', role: 'Bút ký' },
      { author: 'nhu-hoa', role: 'Việt dịch' },
    ],
  },
  {
    course: 'quan-the-am-bo-tat-nhi-can-vien-thong-chuong',
    categories: ['kinh-dien'],
    authors: [
      'phap-su-tinh-khong',
      { author: 'hanh-chon', role: 'Việt dịch' },
      { author: 'lien-hai', role: 'Việt dịch' },
    ],
  },
  {
    course: 'quan-vo-luong-tho-phat-kinh-so-sao-dien-nghia',
    categories: ['kinh-dien', 'tinh-do'],
    authors: ['phap-su-tinh-khong', { author: 'nhu-hoa', role: 'Việt dịch' }],
  },
  {
    course: 'dia-tang-bo-tat-bon-nguyen-kinh-giang-ky',
    categories: ['kinh-dien'],
    authors: ['phap-su-tinh-khong', { author: 'nhom-dieu-am', role: 'Việt dịch' }],
  },
  ...Array.from({ length: 4 }, (_, i): LibraryBookConfig => ({
    course: `kinh-hoa-nghiem-tri-tinh-quyen-${i + 1}`,
    series: 'Kinh Hoa Nghiêm',
    volume: `Quyển ${i + 1}`,
    categories: ['kinh-dien'],
    authors: [{ author: 'thich-tri-tinh', role: 'Việt dịch' }],
  })),
  ...Array.from({ length: 3 }, (_, i): LibraryBookConfig => ({
    course: `kinh-ma-ha-bat-nha-ba-la-mat-quyen-${i + 1}`,
    series: 'Kinh Ma Ha Bát Nhã Ba La Mật',
    volume: `Quyển ${i + 1}`,
    categories: ['kinh-dien'],
    authors: [{ author: 'thich-tri-tinh', role: 'Việt dịch' }],
  })),
  ...Array.from({ length: 9 }, (_, i): LibraryBookConfig => ({
    course: `kinh-dai-buu-tich-quyen-${i + 1}`,
    series: 'Kinh Đại Bửu Tích',
    volume: `Quyển ${i + 1}`,
    categories: ['kinh-dien'],
    authors: [{ author: 'thich-tri-tinh', role: 'Việt dịch' }],
  })),
  ...Array.from({ length: 2 }, (_, i): LibraryBookConfig => ({
    course: `kinh-dai-bat-niet-ban-quyen-${i + 1}`,
    series: 'Kinh Đại Bát Niết Bàn',
    volume: `Quyển ${i + 1}`,
    categories: ['kinh-dien'],
    authors: [{ author: 'thich-tri-tinh', role: 'Việt dịch' }],
  })),
  {
    course: 'kinh-a-di-da-tri-tinh',
    categories: ['kinh-dien', 'tinh-do'],
    authors: [{ author: 'thich-tri-tinh', role: 'Việt dịch' }],
  },
  {
    course: 'tam-kinh-tinh-do',
    categories: ['kinh-dien', 'tinh-do'],
    authors: [{ author: 'thich-tri-tinh', role: 'Việt dịch' }],
  },
  {
    course: 'kinh-dia-tang-bo-tat-bon-nguyen-tri-tinh',
    categories: ['kinh-dien'],
    authors: [{ author: 'thich-tri-tinh', role: 'Việt dịch' }],
  },
  {
    course: 'kinh-tam-bao-tri-tinh',
    categories: ['kinh-dien'],
    authors: [{ author: 'thich-tri-tinh', role: 'Việt dịch' }],
  },
  {
    course: 'kinh-pham-vong-bo-tat-gioi-tri-tinh',
    categories: ['luat'],
    authors: [{ author: 'thich-tri-tinh', role: 'Việt dịch' }],
  },
  {
    course: 'kinh-pham-vong-bo-tat-gioi-giang-giai',
    categories: ['luat', 'khai-thi'],
    authors: [{ author: 'thich-tri-tinh', role: 'Giảng giải' }],
  },
  {
    course: 'phap-hoa-cuong-yeu',
    categories: ['kinh-dien'],
    authors: ['thich-tri-tinh'],
  },
  {
    course: 'phap-hoa-tri-nghiem',
    categories: ['kinh-dien'],
    authors: ['thich-tri-tinh'],
  },
  {
    course: 'duong-ve-cuc-lac',
    categories: ['tinh-do'],
    authors: [{ author: 'thich-tri-tinh', role: 'Biên soạn' }],
  },
  {
    course: 'thien-tinh-quyet-nghi',
    categories: ['tinh-do', 'luan'],
    authors: ['an-quang-dai-su', { author: 'thich-tri-tinh', role: 'Việt dịch' }],
  },
  {
    course: 'huong-sen-van-duc',
    categories: ['khai-thi', 'tinh-do'],
    authors: ['thich-tri-tinh'],
  },
  {
    course: 'van-duc-phap-ngu',
    categories: ['khai-thi', 'tinh-do'],
    authors: ['thich-tri-tinh'],
  },
  {
    course: 'tu-hoang-the-nguyen',
    categories: ['khai-thi'],
    authors: ['thich-tri-tinh'],
  },
  {
    course: 'luoc-luan-pho-hien-hanh-nguyen',
    categories: ['luan'],
    authors: ['thich-tri-tinh'],
  },
  {
    course: 'ngo-tanh-luan',
    categories: ['luan'],
    authors: ['bo-de-dat-ma', { author: 'thich-tri-tinh', role: 'Dịch và chú giải' }],
  },
  {
    course: 'niem-phat-thap-yeu',
    categories: ['tinh-do', 'khai-thi'],
    authors: ['thich-thien-tam'],
  },
  ...Array.from({ length: 3 }, (_, i): LibraryBookConfig => ({
    course: `phat-hoc-tinh-yeu-quyen-${i + 1}`,
    series: 'Phật Học Tinh Yếu',
    volume: `Thiên ${i + 1}`,
    categories: ['phat-hoc-can-ban'],
    authors: ['thich-thien-tam'],
  })),
  {
    course: 'niem-phat-sam-phap',
    categories: ['tinh-do', 'khai-thi'],
    authors: ['thich-thien-tam'],
  },
  {
    course: 'kinh-niem-phat-ba-la-mat',
    categories: ['kinh-dien', 'tinh-do'],
    authors: [{ author: 'thich-thien-tam', role: 'Việt dịch' }],
  },
  {
    course: 'kinh-quan-vo-luong-tho-phat-so',
    categories: ['kinh-dien', 'tinh-do'],
    authors: [{ author: 'thich-thien-tam', role: 'Việt dịch' }],
  },
  {
    course: 'kinh-dai-bi-tam-da-ra-ni',
    categories: ['kinh-dien'],
    authors: [{ author: 'thich-thien-tam', role: 'Việt dịch' }],
  },
  {
    course: 'kinh-phat-danh-ton-thang-da-ra-ni',
    categories: ['kinh-dien'],
    authors: [{ author: 'thich-thien-tam', role: 'Việt dịch' }],
  },
  {
    course: 'kinh-nhan-qua-ba-doi',
    categories: ['kinh-dien', 'phat-hoc-can-ban'],
    authors: [{ author: 'thich-thien-tam', role: 'Việt dịch' }],
  },
  {
    course: 'huong-que-cuc-lac',
    categories: ['tinh-do'],
    authors: ['thich-nhu-sam', { author: 'thich-thien-tam', role: 'Việt dịch' }],
  },
  {
    course: 'lien-tong-thap-tam-to',
    categories: ['tinh-do'],
    authors: [{ author: 'thich-thien-tam', role: 'Việt dịch' }],
  },
  {
    course: 'la-thu-tinh-do',
    categories: ['khai-thi', 'tinh-do'],
    authors: ['an-quang-dai-su', { author: 'thich-thien-tam', role: 'Việt dịch' }],
  },
  {
    course: 'tinh-do-thap-nghi-luan',
    categories: ['luan', 'tinh-do'],
    authors: ['tri-gia-dai-su', { author: 'thich-thien-tam', role: 'Việt dịch' }],
  },
  {
    course: 'tinh-do-hoac-van',
    categories: ['luan', 'tinh-do'],
    authors: ['thien-nhu-duy-tac', { author: 'thich-thien-tam', role: 'Việt dịch' }],
  },
  {
    course: 'tam-bao-cam-ung-yeu-luoc-luc',
    categories: ['phat-hoc-can-ban'],
    authors: ['thich-phi-truoc', { author: 'thich-thien-tam', role: 'Việt dịch' }],
  },
  {
    course: 'tam-quyen-sach-quy',
    categories: ['phat-hoc-can-ban'],
    authors: ['thich-thien-hoa'],
  },
  {
    course: 'duy-thuc-hoc-nhap-mon',
    categories: ['luan', 'phat-hoc-can-ban'],
    authors: ['thien-than', { author: 'thich-thien-hoa', role: 'Việt dịch' }],
  },
  {
    course: 'cam-nang-tu-dao',
    categories: ['khai-thi', 'tinh-do'],
    authors: ['quang-kham'],
  },
  {
    course: 'hoa-thuong-hai-hien',
    categories: ['tinh-do'],
    authors: [{ author: 'dieu-am', role: 'Bút ký' }, { author: 'nhom-dieu-am', role: 'Việt dịch' }],
  },
  {
    course: 'phap-ngu-thien-su-hu-van',
    categories: ['khai-thi'],
    authors: ['hu-van', { author: 'thich-hang-dat', role: 'Việt dịch' }],
  },
  {
    course: 'hu-van-hoa-thuong-nhung-bai-giang',
    categories: ['khai-thi'],
    authors: ['hu-van'],
  },
  ...Array.from({ length: 25 }, (_, i): LibraryBookConfig => ({
    course: `kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-${i + 1}`,
    series: 'Kinh Hoa Nghiêm Giảng Giải',
    volume: `Tập ${i + 1}`,
    categories: ['kinh-dien'],
    authors: [{ author: 'tuyen-hoa', role: 'Giảng giải' }, { author: 'thich-minh-dinh', role: 'Việt dịch' }],
  })),
  {
    course: 'kinh-a-di-da-giang-giai-tuyen-hoa',
    categories: ['kinh-dien', 'tinh-do'],
    authors: [{ author: 'tuyen-hoa', role: 'Giảng giải' }],
  },
  {
    course: 'kinh-dia-tang-thien-thich-tuyen-hoa',
    categories: ['kinh-dien'],
    authors: [{ author: 'tuyen-hoa', role: 'Thiển thích' }],
  },
  {
    course: 'kinh-di-giao-giang-giai-tuyen-hoa',
    categories: ['kinh-dien'],
    authors: [{ author: 'tuyen-hoa', role: 'Giảng giải' }],
  },
  {
    course: 'bat-nha-tam-kinh-luoc-giang-tuyen-hoa',
    categories: ['kinh-dien'],
    authors: [{ author: 'tuyen-hoa', role: 'Lược giảng' }, { author: 'thich-hang-dat', role: 'Việt dịch' }],
  },
  {
    course: 'chu-dai-bi-giang-giai-tuyen-hoa',
    categories: ['kinh-dien'],
    authors: [{ author: 'tuyen-hoa', role: 'Giảng giải' }, { author: 'thich-minh-dinh', role: 'Việt dịch' }],
  },
  {
    course: 'chu-lang-nghiem-ke-va-giang-giai-tuyen-hoa',
    categories: ['kinh-dien'],
    authors: [{ author: 'tuyen-hoa', role: 'Giảng giải' }, { author: 'thich-minh-dinh', role: 'Việt dịch' }],
  },
  {
    course: 'chung-dao-ca-thien-thich-tuyen-hoa',
    categories: ['luan', 'khai-thi'],
    authors: [
      { author: 'tuyen-hoa', role: 'Thiển thích' },
      { author: 'vinh-gia-huyen-giac', role: 'Nguyên tác' },
      { author: 'truc-thien', role: 'Dịch thơ' },
    ],
  },
  {
    course: 'nhan-sinh-yeu-nghia',
    categories: ['khai-thi', 'phat-hoc-can-ban'],
    authors: ['tuyen-hoa', { author: 'thich-minh-dinh', role: 'Việt dịch' }],
  },
  {
    course: 'que-huong-cuc-lac',
    categories: ['tinh-do', 'khai-thi'],
    authors: ['tuyen-hoa', { author: 'thich-nhuan-nghi', role: 'Việt dịch' }],
  },
  {
    course: 'tinh-do-dai-kinh-giai-dien-nghia-quyen-1',
    series: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa',
    volume: 'Quyển 1',
    categories: ['kinh-dien', 'tinh-do'],
    authors: ['phap-su-tinh-khong', { author: 'nhu-hoa', role: 'Việt dịch' }],
  },
  {
    course: 'tinh-do-dai-kinh-giai-dien-nghia-quyen-2',
    series: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa',
    volume: 'Quyển 2',
    categories: ['kinh-dien', 'tinh-do'],
    authors: ['phap-su-tinh-khong', { author: 'tu-ha', role: 'Việt dịch' }],
  },
  {
    course: 'tinh-do-dai-kinh-giai-dien-nghia-quyen-3',
    series: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa',
    volume: 'Quyển 3',
    categories: ['kinh-dien', 'tinh-do'],
    authors: [
      'phap-su-tinh-khong',
      { author: 'tu-ha', role: 'Việt dịch' },
      { author: 'hanh-chon', role: 'Việt dịch' },
      { author: 'nguyen-thanh', role: 'Việt dịch' },
      { author: 'nhat-chi', role: 'Việt dịch' },
      { author: 'nhu-hoa', role: 'Việt dịch' },
    ],
  },
  {
    course: 'tinh-do-dai-kinh-giai-dien-nghia-quyen-4',
    series: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa',
    volume: 'Quyển 4',
    categories: ['kinh-dien', 'tinh-do'],
    authors: ['phap-su-tinh-khong', { author: 'nhu-hoa', role: 'Việt dịch' }],
  },
  {
    course: 'tinh-do-dai-kinh-giai-dien-nghia-quyen-5',
    series: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa',
    volume: 'Quyển 5',
    categories: ['kinh-dien', 'tinh-do'],
    authors: [
      'phap-su-tinh-khong',
      { author: 'nhu-hoa', role: 'Việt dịch' },
      { author: 'hanh-chon', role: 'Việt dịch' },
    ],
  },
  {
    course: 'tinh-do-dai-kinh-giai-dien-nghia-quyen-6',
    series: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa',
    volume: 'Quyển 6',
    categories: ['kinh-dien', 'tinh-do'],
    authors: [
      'phap-su-tinh-khong',
      { author: 'lien-hai', role: 'Việt dịch' },
      { author: 'hanh-chon', role: 'Việt dịch' },
    ],
  },
  {
    course: 'tinh-do-dai-kinh-giai-dien-nghia-quyen-7',
    series: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa',
    volume: 'Quyển 7',
    categories: ['kinh-dien', 'tinh-do'],
    authors: [
      'phap-su-tinh-khong',
      { author: 'hanh-chon', role: 'Việt dịch' },
      { author: 'lien-hai', role: 'Việt dịch' },
      { author: 'minh-tien', role: 'Việt dịch' },
    ],
  },
  {
    course: 'tinh-do-dai-kinh-giai-dien-nghia-quyen-8',
    series: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa',
    volume: 'Quyển 8',
    categories: ['kinh-dien', 'tinh-do'],
    authors: [
      'phap-su-tinh-khong',
      { author: 'hanh-chon', role: 'Việt dịch' },
      { author: 'lien-hai', role: 'Việt dịch' },
    ],
  },
  {
    course: 'tinh-do-dai-kinh-giai-dien-nghia-quyen-9',
    series: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa',
    volume: 'Quyển 9',
    categories: ['kinh-dien', 'tinh-do'],
    authors: [
      'phap-su-tinh-khong',
      { author: 'hanh-chon', role: 'Việt dịch' },
      { author: 'lien-hai', role: 'Việt dịch' },
    ],
  },
  {
    course: 'tinh-do-dai-kinh-giai-dien-nghia-quyen-10',
    series: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa',
    volume: 'Quyển 10',
    categories: ['kinh-dien', 'tinh-do'],
    authors: [
      'phap-su-tinh-khong',
      { author: 'hanh-chon', role: 'Việt dịch' },
      { author: 'lien-hai', role: 'Việt dịch' },
      { author: 'van-chon', role: 'Việt dịch' },
    ],
  },
  {
    course: 'tinh-do-dai-kinh-giai-dien-nghia-quyen-11',
    series: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa',
    volume: 'Quyển 11',
    categories: ['kinh-dien', 'tinh-do'],
    authors: [
      'phap-su-tinh-khong',
      { author: 'hanh-chon', role: 'Việt dịch' },
      { author: 'nguyen-thanh', role: 'Việt dịch' },
    ],
  },
  {
    course: 'tinh-do-dai-kinh-giai-dien-nghia-quyen-12',
    series: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa',
    volume: 'Quyển 12',
    categories: ['kinh-dien', 'tinh-do'],
    authors: [
      'phap-su-tinh-khong',
      { author: 'hanh-chon', role: 'Việt dịch' },
      { author: 'lien-hai', role: 'Việt dịch' },
      { author: 'nguyen-thanh', role: 'Việt dịch' },
    ],
  },
  {
    course: 'tinh-do-dai-kinh-giai-dien-nghia-quyen-13',
    series: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa',
    volume: 'Quyển 13',
    categories: ['kinh-dien', 'tinh-do'],
    authors: [
      'phap-su-tinh-khong',
      { author: 'hanh-chon', role: 'Việt dịch' },
      { author: 'nguyen-thanh', role: 'Việt dịch' },
      { author: 'trung-tan', role: 'Việt dịch' },
      { author: 'ly-huong', role: 'Việt dịch' },
      { author: 'minh-tue', role: 'Việt dịch' },
    ],
  },
  {
    course: 'tinh-do-dai-kinh-giai-dien-nghia-quyen-14',
    series: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa',
    volume: 'Quyển 14',
    categories: ['kinh-dien', 'tinh-do'],
    authors: [
      'phap-su-tinh-khong',
      { author: 'lien-hai', role: 'Việt dịch' },
      { author: 'trung-tan', role: 'Việt dịch' },
      { author: 'nguyen-thanh', role: 'Việt dịch' },
      { author: 'hanh-chon', role: 'Việt dịch' },
      { author: 'minh-tue', role: 'Việt dịch' },
    ],
  },
  {
    course: 'tinh-do-dai-kinh-giai-dien-nghia-quyen-15',
    series: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa',
    volume: 'Quyển 15',
    categories: ['kinh-dien', 'tinh-do'],
    authors: [
      'phap-su-tinh-khong',
      { author: 'nguyen-thanh', role: 'Việt dịch' },
      { author: 'trung-tan', role: 'Việt dịch' },
      { author: 'hanh-chon', role: 'Việt dịch' },
      { author: 'minh-tue', role: 'Việt dịch' },
    ],
  },
  {
    course: 'tinh-do-dai-kinh-giai-dien-nghia-quyen-16',
    series: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa',
    volume: 'Quyển 16',
    categories: ['kinh-dien', 'tinh-do'],
    authors: [
      'phap-su-tinh-khong',
      { author: 'trung-tan', role: 'Việt dịch' },
      { author: 'hanh-chon', role: 'Việt dịch' },
      { author: 'nguyen-thanh', role: 'Việt dịch' },
      { author: 'lien-hai', role: 'Việt dịch' },
    ],
  },
  {
    course: 'tinh-do-dai-kinh-giai-dien-nghia-quyen-17',
    series: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa',
    volume: 'Quyển 17',
    categories: ['kinh-dien', 'tinh-do'],
    authors: [
      'phap-su-tinh-khong',
      { author: 'hanh-chon', role: 'Việt dịch' },
      { author: 'vo-mai-hoa', role: 'Việt dịch' },
      { author: 'lien-hai', role: 'Việt dịch' },
      { author: 'minh-tue', role: 'Việt dịch' },
      { author: 'tran-thi-giang-hien', role: 'Việt dịch' },
    ],
  },
  {
    course: 'tinh-do-dai-kinh-giai-dien-nghia-quyen-18',
    series: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa',
    volume: 'Quyển 18',
    categories: ['kinh-dien', 'tinh-do'],
    authors: [
      'phap-su-tinh-khong',
      { author: 'lien-hai', role: 'Việt dịch' },
      { author: 'vo-mai-hoa', role: 'Việt dịch' },
      { author: 'tran-thi-giang-hien', role: 'Việt dịch' },
      { author: 'hanh-chon', role: 'Việt dịch' },
      { author: 'minh-tue', role: 'Việt dịch' },
    ],
  },
  {
    course: 'tinh-do-dai-kinh-giai-dien-nghia-quyen-19',
    series: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa',
    volume: 'Quyển 19',
    categories: ['kinh-dien', 'tinh-do'],
    authors: [
      'phap-su-tinh-khong',
      { author: 'hanh-chon', role: 'Việt dịch' },
      { author: 'nguyen-lien', role: 'Việt dịch' },
      { author: 'minh-tue', role: 'Việt dịch' },
      { author: 'lien-hai', role: 'Việt dịch' },
    ],
  },
  {
    course: 'tinh-do-dai-kinh-giai-dien-nghia-quyen-20',
    series: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa',
    volume: 'Quyển 20',
    categories: ['kinh-dien', 'tinh-do'],
    authors: [
      'phap-su-tinh-khong',
      { author: 'hanh-chon', role: 'Việt dịch' },
      { author: 'minh-tue', role: 'Việt dịch' },
      { author: 'lien-hai', role: 'Việt dịch' },
      { author: 'hanh-giai', role: 'Việt dịch' },
    ],
  },
  ...Array.from({ length: 5 }, (_, i): LibraryBookConfig => ({
    course: `tinh-do-dai-kinh-giai-dien-nghia-phap-am-quyen-${i + 1}`,
    series: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa (Pháp Âm Tuyên Lưu)',
    volume: `Quyển ${i + 1}`,
    categories: ['kinh-dien', 'tinh-do'],
    authors: ['phap-su-tinh-khong', { author: 'phap-am-tuyen-luu', role: 'Việt dịch' }],
  })),
  ...Array.from({ length: 10 }, (_, i): LibraryBookConfig => ({
    course: `a-di-da-kinh-so-sao-dien-nghia-quyen-${i + 1}`,
    series: 'A Di Đà Kinh Sớ Sao Diễn Nghĩa',
    volume: `Quyển ${i + 1}`,
    categories: ['kinh-dien', 'tinh-do'],
    authors: ['phap-su-tinh-khong'],
  })),
  {
    course: 'kinh-vo-luong-tho-giang-tai-singapore',
    categories: ['kinh-dien', 'tinh-do'],
    authors: [
      'phap-su-tinh-khong',
      { author: 'thanh-tri', role: 'Việt dịch' },
      { author: 'dieu-am-dieu-bao', role: 'Biên soạn' },
      { author: 'thien-duc', role: 'Biên tập' },
    ],
  },
  {
    course: 'kinh-vo-luong-tho-tinh-hoa',
    categories: ['kinh-dien', 'tinh-do'],
    authors: ['phap-su-tinh-khong', { author: 'minh-nhan', role: 'Việt dịch' }],
  },
  {
    course: 'tinh-tong-nhap-mon',
    categories: ['tinh-do', 'phat-hoc-can-ban'],
    authors: [
      'phap-su-tinh-khong',
      { author: 'ngo-chan-do', role: 'Ghi chép' },
      { author: 'nhom-dieu-am', role: 'Việt dịch' },
    ],
  },
  {
    course: 'thap-thien-nghiep-dao-kinh-giang-giai-80-tap',
    categories: ['kinh-dien'],
    authors: ['phap-su-tinh-khong', { author: 'vong-tay-cu-si', role: 'Cẩn dịch' }],
  },
  {
    course: 'thai-thuong-cam-ung-thien-quyen-1',
    series: 'Thái Thượng Cảm Ứng Thiên Giảng Giải',
    volume: 'Quyển 1',
    categories: ['khai-thi', 'phat-hoc-can-ban'],
    authors: ['phap-su-tinh-khong'],
  },
  {
    course: 'thai-thuong-cam-ung-thien-quyen-2',
    series: 'Thái Thượng Cảm Ứng Thiên Giảng Giải',
    volume: 'Quyển 2',
    categories: ['khai-thi', 'phat-hoc-can-ban'],
    authors: ['phap-su-tinh-khong'],
  },
  {
    course: 'dia-tang-kinh-huyen-nghia',
    categories: ['kinh-dien'],
    authors: [
      'phap-su-tinh-khong',
      { author: 'hanh-chon', role: 'Việt dịch' },
      { author: 'khanh-hieu', role: 'Việt dịch' },
      { author: 'gioi-niem', role: 'Việt dịch' },
      { author: 'lien-hai', role: 'Việt dịch' },
    ],
  },
  {
    course: 'bat-nha-tam-kinh-giang-giai-tinh-khong',
    categories: ['kinh-dien'],
    authors: [
      'phap-su-tinh-khong',
      { author: 'vong-tay-cu-si', role: 'Cẩn dịch' },
      { author: 'vien-dat', role: 'Cẩn dịch' },
      { author: 'dieu-hien', role: 'Biên tập' },
    ],
  },
  ...Array.from({ length: 6 }, (_, i): LibraryBookConfig => ({
    course: `khai-thi-tri-hue-trong-kinh-kim-cang-quyen-${i + 1}`,
    series: 'Những Lời Khai Thị Trí Huệ Trong Kinh Kim Cang',
    volume: `Quyển ${i + 1}`,
    categories: ['khai-thi', 'kinh-dien'],
    authors: ['phap-su-tinh-khong', { author: 'tich-minh', role: 'Việt dịch' }],
  })),
  {
    course: 'van-dap-hoc-phat-tinh-khong-quyen-1',
    series: 'Vấn Đáp Học Phật',
    volume: 'Quyển 1',
    categories: ['khai-thi', 'phat-hoc-can-ban'],
    authors: ['phap-su-tinh-khong'],
  },
  {
    course: 'van-dap-hoc-phat-tinh-khong-quyen-2',
    series: 'Vấn Đáp Học Phật',
    volume: 'Quyển 2',
    categories: ['khai-thi', 'phat-hoc-can-ban'],
    authors: ['phap-su-tinh-khong', { author: 'phap-am-tuyen-luu', role: 'Việt dịch' }],
  },
  {
    course: 'van-dap-hoc-phat-tinh-khong-quyen-3',
    series: 'Vấn Đáp Học Phật',
    volume: 'Quyển 3',
    categories: ['khai-thi', 'phat-hoc-can-ban'],
    authors: ['phap-su-tinh-khong', { author: 'phap-am-tuyen-luu', role: 'Việt dịch' }],
  },
  {
    course: 'van-dap-hoc-phat-tinh-khong-quyen-4',
    series: 'Vấn Đáp Học Phật',
    volume: 'Quyển 4',
    categories: ['khai-thi', 'phat-hoc-can-ban'],
    authors: ['phap-su-tinh-khong', { author: 'phap-am-tuyen-luu', role: 'Việt dịch' }],
  },
  {
    course: 'tuyen-chon-hoc-phat-van-dap',
    categories: ['khai-thi', 'phat-hoc-can-ban'],
    authors: ['phap-su-tinh-khong'],
  },
  {
    course: 'bai-van-phat-nguyen-sam-hoi',
    categories: ['khai-thi', 'tinh-do'],
    authors: ['phap-su-tinh-khong'],
  },
]

export function isLibraryCourse(courseSlug: string): boolean {
  return libraryBooks.some(book => book.course === courseSlug)
}
