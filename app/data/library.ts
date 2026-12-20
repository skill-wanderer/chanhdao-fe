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
 * The order of this list is the order of the library shelf.
 *
 * Kept free of `~` imports so the build module (build/library) can load it.
 */
export interface LibraryBookConfig {
  /** Slug of the course whose lessons make up the book. Also the book's URL slug. */
  course: string
  /** Title shown in the library. Defaults to the course title. */
  title?: string
  /** Series the book belongs to, e.g. "Phật học phổ thông". */
  series?: string
  /** Short label printed on the cover, e.g. "Quyển 1". */
  volume?: string
  /** Author line. Defaults to the course author or instructor. */
  author?: string
  /** Short description for the shelf and the book page. Defaults to the course excerpt. */
  description?: string
  /** Cover image path or URL. Defaults to the course thumbnail. */
  cover?: string
}

export const libraryBooks: LibraryBookConfig[] = [
  {
    course: 'phat-hoc-pho-thong-quyen-1',
    title: 'Phật học phổ thông – Quyển 1',
    series: 'Phật học phổ thông',
    volume: 'Quyển 1',
    description: 'Khóa thứ nhất đến khóa thứ tư: Nhơn thừa, Thiên thừa, Thinh văn thừa, Duyên giác thừa và Bồ tát thừa Phật giáo.',
  },
  {
    course: 'phat-hoc-pho-thong-quyen-2',
    title: 'Phật học phổ thông – Quyển 2',
    series: 'Phật học phổ thông',
    volume: 'Quyển 2',
    description: 'Khóa thứ năm đến khóa thứ tám: lịch sử truyền bá Phật giáo, mười tông phái và vũ trụ nhân sanh, đại cương Kinh Lăng Nghiêm và toàn bộ Kinh Viên Giác.',
  },
  {
    course: 'phat-hoc-pho-thong-quyen-3',
    title: 'Phật học phổ thông – Quyển 3',
    series: 'Phật học phổ thông',
    volume: 'Quyển 3',
    description: 'Khóa thứ chín đến khóa thứ mười hai: Luận Đại thừa Trăm pháp, Duy thức và Nhơn minh luận, Luận Đại thừa Khởi tín, Kinh Kim Cang và Tâm Kinh.',
  },
  {
    course: 'phat-hoc-pho-thong-quyen-4',
    title: 'Bản đồ tu Phật',
    series: 'Phật học phổ thông',
    volume: 'Quyển 4',
    description: 'Mười tập Bản đồ tu Phật: giải thích nghĩa chữ tu, lối tu thông thường của quần chúng và Phật tử, pháp tu chuyên môn của mười tông phái, con đường Đại thừa Bồ tát và Năm thừa.',
  },
  {
    course: 'kinh-vo-luong-tho',
    title: 'Kinh Đại Thừa Vô Lượng Thọ',
    author: 'Hội tập: Hạ Liên Cư · Việt dịch: Thích Minh Cảnh',
    description: 'Kinh Đại Thừa Vô Lượng Thọ Trang Nghiêm Thanh Tịnh Bình Đẳng Giác, gồm lời cẩn bạch, nghi thức trì tụng, chánh kinh, Kinh Tinh Yếu và chú thích.',
  },
  {
    course: 'kinh-a-di-da-yeu-giai',
    title: 'Kinh A Di Đà Yếu Giải',
    author: 'Ngẫu Ích Đại Sư · Việt dịch: Thích Tuệ Nhuận',
    description: 'Kinh A Di Đà bản dịch Sư cụ Thích Tuệ Nhuận kèm khóa lễ Tịnh độ và phần Yếu Giải của Ngẫu Ích Đại Sư.',
  },
  {
    course: 'kinh-thu-lang-nghiem-luoc-giang',
    title: 'Kinh Thủ Lăng Nghiêm Lược Giảng',
    author: 'Biên dịch: Tâm Minh Lê Đình Thám',
    description: 'Kinh Đại Phật Đỉnh Thủ Lăng Nghiêm trọn bộ 10 quyển kèm phần lược giảng của cư sĩ Tâm Minh Lê Đình Thám, gồm tiểu sử dịch giả, lời nói đầu, chánh kinh, Thần chú Lăng Nghiêm và lời sau cùng.',
  },
  {
    course: 'an-quang-dai-su-gia-ngon-luc',
    title: 'Ấn Quang Đại Sư Gia Ngôn Lục',
    author: 'Ấn Quang Đại Sư · Kết tập: Lý Viên Tịnh · Việt dịch: Như Hòa',
    description: 'Tuyển tập lời dạy cốt yếu của Ấn Quang Đại Sư về pháp môn Tịnh Độ, gồm lời tựa, duyên khởi tái bản, sáu phần giáo huấn và phần Tăng Bổ.',
  },
  {
    course: '7-cau-hoi-ve-phap-mon-tinh-do',
    title: '7 Câu Hỏi Về Pháp Môn Tịnh Độ',
    author: 'Cố Hòa thượng Thích Giác Khang',
    description: 'Bảy câu hỏi – đáp căn bản về mục đích tu niệm Phật, xứ Cực Lạc, thần thức vãng sanh và ba điều kiện Tín – Hạnh – Nguyện.',
  },
  {
    course: 'khai-thi-va-phat-nguyen-vang-sanh',
    title: 'Khai Thị & Phát Nguyện Vãng Sanh',
    author: 'Cố Hòa thượng Thích Giác Khang',
    description: 'Hướng dẫn khai thị lúc lâm chung, cách hộ niệm cho người thân, ấn chứng vãng sanh, kiêng ăn và nghi thức phát nguyện niệm Phật cầu vãng sanh.',
  },
  {
    course: 'muon-vang-sanh-co-may-dieu-kien',
    title: 'Muốn Vãng Sanh Về Xứ Cực Lạc Của Phật A Di Đà Có Mấy Điều Kiện?',
    author: 'Cố Hòa thượng Thích Giác Khang',
    description: 'Phân tích ba điều kiện Tín – Hạnh – Nguyện (tin sâu, hành chuyên, nguyện thiết) tương ưng với Định – Giới – Tuệ và chín phẩm vãng sanh.',
  },
  {
    course: 'nhung-diem-thiet-yeu-cua-nguoi-tu-tinh-do',
    title: 'Những Điểm Thiết Yếu Của Người Tu Tịnh Độ',
    author: 'Cố Hòa thượng Thích Giác Khang · Biên tập: Nhóm Pháp Âm Sư Khang',
    description: 'Toàn văn bài giảng Pháp môn Tịnh Độ tại Tịnh Xá Ngọc Lợi – Bạc Liêu (10 – 12/11/2007), gồm Lời Ngỏ, Lời Nói Đầu và 13 chương giảng giải chi tiết.',
  },
]

export function isLibraryCourse(courseSlug: string): boolean {
  return libraryBooks.some(book => book.course === courseSlug)
}
