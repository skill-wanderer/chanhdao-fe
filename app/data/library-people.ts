/**
 * Short introductions of the people credited in the Thư viện, shown on their
 * pages (/thu-vien/tac-gia/<slug>) and, the years only, on /tri-an. Keyed by
 * their slug in libraryAuthors (library.ts).
 *
 * These are real and revered people, so:
 * - Write only what a source says, and name that source. The books of the
 *   library come first: several open with a biography of their translator.
 * - Where sources disagree, leave the detail out.
 * - Someone without an entry has a page that lists their books and asks readers
 *   for more. That is better than a guess.
 *
 * Kept free of `~` imports, so tests can load this file with plain Node.
 */

export interface LibraryPersonSource {
  label: string
  /** A page of this site ("/thu-vien/…") or a full https address. */
  href: string
}

export interface LibraryPerson {
  /** "1918 – 1973", or "Sinh năm 1924". Left out when no source gives them. */
  years?: string
  /** Portrait, as a path under public/. */
  photo?: string
  /** One to three short paragraphs. */
  about: string[]
  /** We know their work and not their life. Their page says so and asks readers for more. */
  workOnly?: boolean
  sources: LibraryPersonSource[]
}

export const libraryPeople: Record<string, LibraryPerson> = {
  'thich-thien-tam': {
    years: '1925 – 1992',
    about: [
      'Hòa thượng Thích Thiền Tâm, pháp hiệu Liên Du, thế danh Nguyễn Nhựt Thăng, sinh tại xã Bình Xuân, Gò Công Đông, Tiền Giang. Ngài xuất gia năm 1945 tại chùa Sắc Tứ Linh Thứu, rồi học tại Phật học đường Liên Hải và Phật học đường Nam Việt.',
      'Học xong chương trình Cao đẳng năm 1954, Ngài nhập thất tịnh tu mười năm và phiên dịch nhiều kinh sách xiển dương pháp môn Tịnh độ. Năm 1964, Ngài được mời dạy Tăng sinh tại chùa Huệ Nghiêm, và biên soạn Phật Học Tinh Yếu trong thời gian này.',
      'Từ năm 1968, Ngài về ở hẳn tại Đại Ninh, Lâm Đồng, lập Hương Nghiêm Tịnh Viện chuyên tu Tịnh độ, và viên tịch tại đây năm 1992.',
    ],
    sources: [
      { label: 'Tiểu sử Hòa thượng Thích Thiền Tâm (TT. Thích Đồng Bổn), Phật Học Tinh Yếu', href: '/thu-vien/phat-hoc-tinh-yeu-quyen-1/tieu-su-hoa-thuong-thich-thien-tam' },
    ],
  },
  'hu-van': {
    about: [
      'Hòa thượng Hư Vân là thiền sư Trung Hoa thời cận đại, tiếp nối cả năm tông phái Thiền: Lâm Tế, Tào Động, Vân Môn, Pháp Nhãn và Quy Ngưỡng. Ngài giảng kinh thuyết pháp, khơi lại mạch nguồn Thiền tông và độ rất đông Tăng Ni, cư sĩ.',
      'Ngài không tự tay viết sách khai thị. Những bài giảng và pháp ngữ rải rác trong nhiều thập niên được đệ tử thu thập lại thành sách. Ngài viên tịch năm 1959.',
    ],
    sources: [
      { label: 'Lời giới thiệu, Pháp Ngữ của Thiền sư Hư Vân', href: '/thu-vien/phap-ngu-thien-su-hu-van/loi-gioi-thieu' },
      { label: 'Tưởng nhớ đến Thiền sư Hư Vân, Những Bài Giảng', href: '/thu-vien/hu-van-hoa-thuong-nhung-bai-giang/loi-tua-tuong-nho-den-thien-su-hu-van' },
    ],
  },
  'quang-kham': {
    years: '1892 – 1986',
    about: [
      'Hòa thượng Quảng Khâm, pháp danh Chiếu Kính, họ Hoàng, sinh tại Phúc Kiến, Trung Hoa. Mồ côi từ nhỏ, sau nhiều năm lao động ở Nam Dương, Ngài trở về xuất gia tại chùa Thừa Thiên, chuyên tu khổ hạnh, ngồi thiền và niệm Phật.',
      'Thọ giới Tỳ kheo năm 1933, Ngài vào núi ẩn tu mười ba năm. Từ năm 1947, Ngài sang Đài Loan dựng chùa, hoằng pháp, nổi tiếng với nếp sống chỉ ăn trái cây và ngủ ngồi.',
    ],
    sources: [
      { label: 'Tiểu sử Hòa thượng Quảng Khâm, Cẩm Nang Tu Đạo', href: '/thu-vien/cam-nang-tu-dao/tieu-su-hoa-thuong-quang-kham' },
    ],
  },
  'thich-thien-hoa': {
    years: '1918 – 1973',
    photo: '/images/authors/thich-thien-hoa.jpg',
    about: [
      'Hòa thượng Thích Thiện Hoa, hiệu Hoàn Tuyên, sinh tại làng Tân Quy, Cầu Kè, Trà Vinh. Ngài vào chùa từ năm 7 tuổi, theo học với Tổ Khánh Anh, rồi học tại Phật học đường Lưỡng Xuyên và các Phật học đường ở Huế, Quy Nhơn.',
      'Năm 1945, Ngài cùng Hòa thượng Trí Tịnh mở Phật học đường Phật Quang ở Trà Ôn. Từ năm 1953, Ngài soạn bộ Phật học phổ thông bằng chữ Việt, đưa người đọc đi từ giáo lý căn bản đến các bộ kinh, luận lớn.',
      'Ngài làm Viện trưởng Viện Hóa Đạo từ năm 1968 và viên tịch năm 1973.',
    ],
    sources: [
      { label: 'Tiểu sử tác giả, pháp tập Bản đồ tu Phật', href: '/ban-do-tu-phat' },
      { label: 'Tạp chí Nghiên cứu Tôn giáo, 2019', href: 'https://vjol.info.vn/rsr/article/download/57855/48269' },
    ],
  },
  'thich-giac-khang': {
    years: '1941 – 2013',
    photo: '/images/authors/thich-giac-khang.jpg',
    about: [
      'Hòa thượng Thích Giác Khang, thế danh Tô Văn Vinh, sinh tại Bạc Liêu. Ngài xuất gia năm 1966 tại Tịnh xá Ngọc Vân, Trà Vinh, thọ giới Tỳ-kheo năm 1971 và trụ trì Tịnh xá Ngọc Vân từ năm 1983.',
      'Ngài thường giảng thẳng vào những điều người tu Tịnh độ hay vướng mắc: vì sao cầu vãng sanh, cần những điều kiện gì, và pháp niệm Phật liên hệ thế nào với Thiền và Duy thức.',
    ],
    sources: [{ label: 'Tiểu sử giảng sư, pháp tập Pháp môn Tịnh độ', href: '/phap-quyen/phap-mon-tinh-do' }],
  },
  'nhom-phap-am-su-khang': {
    about: [
      'Nhóm đệ tử của cố Hòa thượng Thích Giác Khang. Nhóm nghe lại băng giảng và gõ thành chữ, giữ gần nhất với lời Ngài nói, để người sau có bản đọc.',
    ],
    sources: [{ label: 'Lời nói đầu, Những điểm thiết yếu của người tu Tịnh độ', href: '/thu-vien/nhung-diem-thiet-yeu-cua-nguoi-tu-tinh-do/bai-2-loi-noi-dau' }],
  },
  'an-quang-dai-su': {
    years: '1862 – 1940',
    about: [
      'Ấn Quang Đại Sư, tục danh Triệu Thiệu Y, được tôn là Tổ thứ mười ba của Tịnh độ tông Trung Hoa. Ngài kể rằng thuở trẻ học Nho, từng chịu ảnh hưởng của những người bài bác đạo Phật.',
      'Năm 1893, Ngài đến chùa Pháp Vũ ở Phổ Đà Sơn và sống ẩn mình ở đó nhiều năm. Về sau, những lá thư khuyên người niệm Phật của Ngài được in ra và lưu truyền rộng rãi.',
    ],
    sources: [
      { label: 'Ấn Quang Đại Sư Gia Ngôn Lục', href: '/thu-vien/an-quang-dai-su-gia-ngon-luc' },
      { label: 'Wikipedia tiếng Trung: 釋印光', href: 'https://zh.wikipedia.org/wiki/%E9%87%8A%E5%8D%B0%E5%85%89' },
    ],
  },
  'ly-vien-tinh': {
    about: [
      'Cư sĩ Lý Viên Tịnh là đệ tử quy y của Ấn Quang Đại Sư. Ông chọn những lời dạy trong bộ Văn Sao của Đại Sư, xếp theo từng đề mục cho người mới học, thành bộ Gia Ngôn Lục. Đại Sư viết lời đề cho sách năm 1927.',
    ],
    sources: [
      { label: 'Ấn Quang Đại Sư Gia Ngôn Lục', href: '/thu-vien/an-quang-dai-su-gia-ngon-luc' },
      { label: 'Thư mục 印光法師嘉言錄 (CRTA, tiếng Trung)', href: 'https://crta.info/wiki/%E5%8D%B0%E5%85%89%E6%B3%95%E5%B8%AB%E5%98%89%E8%A8%80%E9%8C%84_-_DCCB1410' },
    ],
  },
  'nhu-hoa': {
    about: [
      'Dịch giả đã chuyển sang tiếng Việt nhiều sách và bài giảng về Tịnh độ, trong đó có lời dạy của Ấn Quang Đại Sư và các bài giảng của Pháp sư Tịnh Không. Trên các bản dịch, dịch giả chỉ ký khiêm tốn là “Bửu Quang Tự đệ tử Như Hòa”.',
      'Từ giữa năm 2005 đến cuối năm 2008, dịch giả chuyển ngữ trọn ba bộ Văn Sao của Ấn Quang Đại Sư: Tăng Quảng Chánh Biên, Tục Biên và Tam Biên. Trong lời kết, dịch giả nhắc đến bổn sư là Thượng tọa Thích Giải Thắng, trụ trì chùa Bửu Quang ở quận 7, Sài Gòn.',
    ],
    sources: [
      { label: 'Ấn Quang Đại Sư Gia Ngôn Lục', href: '/thu-vien/an-quang-dai-su-gia-ngon-luc' },
      { label: 'Kinh A Di Đà Yếu Giải Giảng Ký', href: '/thu-vien/kinh-a-di-da-yeu-giai-giang-ky' },
      { label: 'Thay lời kết, Văn Sao Tam Biên quyển 5', href: '/thu-vien/an-quang-van-sao-tam-bien-quyen-5/thay-loi-ket-va-hoi-huong' },
    ],
  },
  'ngau-ich-dai-su': {
    years: '1599 – 1655',
    about: [
      'Ngẫu Ích Đại Sư, pháp danh Trí Húc, sống vào cuối đời Minh, đầu đời Thanh. Ngài được tôn là Tổ thứ chín của Tịnh độ tông Trung Hoa và là một trong bốn vị cao tăng lớn cuối đời Minh.',
      'Ngài học rộng cả Thiên Thai, Duy thức và Thiền, không câu nệ tông phái. Bộ Yếu Giải của Ngài giảng nghĩa Kinh A Di Đà.',
    ],
    sources: [{ label: 'Wikipedia: Ngẫu Ích Trí Húc', href: 'https://vi.wikipedia.org/wiki/Ng%E1%BA%ABu_%C3%8Dch_Tr%C3%AD_H%C3%BAc' }],
  },
  'thich-tue-nhuan': {
    years: '1887 – 1964',
    about: [
      'Sư cụ Thích Tuệ Nhuận, thế danh Văn Quang Thùy, sinh tại Hải Dương. Cụ giỏi Nho học, làm việc ở nha quan thuế Hà Nội, rồi năm 1935 xin nghỉ để dành trọn thời giờ cho Phật sự.',
      'Cụ giảng kinh ở các chùa Quán Sứ, Hòe Nhai, dịch nhiều bộ kinh sang tiếng Việt và làm giám đốc Bồ Đề Nguyệt San. Năm 1954, cụ xuất gia với Hòa thượng Thích Thiện Hòa và chuyên tu cho đến khi viên tịch.',
    ],
    sources: [{ label: 'Tiểu sử in trong Kinh A Di Đà Yếu Giải', href: '/thu-vien/kinh-a-di-da-yeu-giai/bai-1-tieu-su' }],
  },
  'ha-lien-cu': {
    years: '1884 – 1965',
    about: [
      'Cư sĩ Hạ Liên Cư, tên cũ Hạ Kế Tuyền, quê Vận Thành, Sơn Đông. Ông từng giữ nhiều chức vụ trong chính quyền, sau lui về học Phật và chuyên tu Tịnh độ.',
      'Năm 1932, ông phát nguyện hội tập năm bản Hán dịch của Kinh Vô Lượng Thọ thành một bản. Bản cuối cùng hoàn thành năm 1946, và là bản kinh mà Pháp sư Tịnh Không thường giảng.',
    ],
    sources: [{ label: 'Wikipedia tiếng Trung: 夏继泉', href: 'https://zh.wikipedia.org/wiki/%E5%A4%8F%E7%BB%A7%E6%B3%89' }],
  },
  'thich-minh-canh': {
    about: [
      'Tỳ-kheo Thích Minh Cảnh dịch sang tiếng Việt bản Kinh Vô Lượng Thọ do cư sĩ Hạ Liên Cư hội tập. Bản dịch được in với tên Trung tâm Dịch thuật Hán Nôm Huệ Quang.',
    ],
    sources: [{ label: 'Kinh Đại Thừa Vô Lượng Thọ', href: '/thu-vien/kinh-vo-luong-tho' }],
  },
  'tam-minh-le-dinh-tham': {
    years: '1897 – 1969',
    photo: '/images/authors/tam-minh-le-dinh-tham.jpg',
    about: [
      'Bác sĩ, cư sĩ Lê Đình Thám, pháp danh Tâm Minh, sinh tại Quảng Nam. Ông quy y khi làm y sĩ ở Huế, rồi cùng chư tôn đức lập Hội An Nam Phật học và làm Hội trưởng.',
      'Ông chủ trương nguyệt san Viên Âm, góp sức mở trường đào tạo tăng tài và lập Gia đình Phật hóa phổ, tiền thân của Gia đình Phật tử Việt Nam. Bản dịch Kinh Thủ Lăng Nghiêm của ông được chùa Quán Sứ, Hà Nội, xuất bản năm 1961.',
    ],
    sources: [{ label: 'Tiểu sử in trong Kinh Thủ Lăng Nghiêm Lược Giảng', href: '/thu-vien/kinh-thu-lang-nghiem-luoc-giang/bai-1-tieu-su' }],
  },
  'thich-minh-chau': {
    years: '1918 – 2012',
    about: [
      'Hòa thượng Thích Minh Châu, thế danh Đinh Văn Nam, sinh tại Quảng Nam. Ngài xuất gia năm 1946 với Hòa thượng Thích Tịnh Khiết tại chùa Tường Vân, Huế, rồi du học và đỗ Tiến sĩ Phật học tại Ấn Độ.',
      'Ngài là Viện trưởng Viện Đại học Vạn Hạnh từ năm 1964 đến 1975, và năm 1989 lập Viện Nghiên cứu Phật học Việt Nam. Ngài dịch các bộ kinh Nikāya từ nguyên bản Pāli sang tiếng Việt, trong đó có Kinh Trung Bộ và Kinh Pháp Cú.',
    ],
    sources: [
      { label: 'Lời nói đầu của dịch giả, Kinh Trung Bộ', href: '/thu-vien/kinh-trung-bo-tap-1/loi-noi-dau' },
      { label: 'Wikipedia: Thích Minh Châu', href: 'https://vi.wikipedia.org/wiki/Th%C3%ADch_Minh_Ch%C3%A2u' },
    ],
  },
  'tran-phuong-lan': {
    about: [
      'Giáo sư Trần Phương Lan dịch Chuyện Tiền Thân Đức Phật (Jātaka) trong Tiểu Bộ Kinh: cùng Hòa thượng Thích Minh Châu ở các tập 4 đến 6, và dịch các tập 7 đến 10. Giáo sư cũng viết bài giới thiệu Tiểu Bộ Kinh và bài giới thiệu Thiên Cung Sự, Ngạ Quỷ Sự.',
    ],
    workOnly: true,
    sources: [
      { label: 'Ghi chú về dịch giả, Kinh Tiểu Bộ – Tập 4', href: '/thu-vien/kinh-tieu-bo-tap-4/70-chuyen-hien-gia-cai-cuoc-tien-than-kuddala' },
      { label: 'Bài giới thiệu Tiểu Bộ Kinh, Kinh Tiểu Bộ – Tập 1', href: '/thu-vien/kinh-tieu-bo-tap-1/gioi-thieu-tieu-bo-kinh' },
      { label: 'Thư mục trên BuddhaSasana', href: 'https://budsas.net/dlpp/bai50/index.htm' },
    ],
  },
  'phap-su-tinh-khong': {
    years: '1927 – 2022',
    photo: '/images/authors/phap-su-tinh-khong.jpg',
    about: [
      'Pháp sư Tịnh Không, tục danh Từ Nghiệp Hồng, người huyện Lư Giang, tỉnh An Huy, Trung Quốc. Ngài học với giáo sư Phương Đông Mỹ, Chương Gia Đại Sư và cư sĩ Lý Bỉnh Nam, xuất gia năm 1959 tại Đài Bắc.',
      'Ngài giảng kinh hơn năm mươi năm, nhiều nhất là Kinh Vô Lượng Thọ, và sớm dùng truyền hình vệ tinh, Internet để đưa bài giảng đến người học ở khắp nơi.',
    ],
    sources: [
      { label: 'Đôi nét về Pháp sư, Kinh Vô Lượng Thọ Giảng Giải', href: '/thu-vien/kinh-vo-luong-tho-giang-giai-quyen-1/gioi-thieu-phap-su-tinh-khong' },
      { label: 'Wikipedia: Thích Tịnh Không', href: 'https://vi.wikipedia.org/wiki/Th%C3%ADch_T%E1%BB%8Bnh_Kh%C3%B4ng' },
      { label: 'Wikipedia tiếng Trung: 釋淨空', href: 'https://zh.wikipedia.org/wiki/%E9%87%8B%E6%B7%A8%E7%A9%BA' },
    ],
  },
  'thich-tri-tinh': {
    years: '1917 – 2014',
    about: [
      'Hòa thượng Thích Trí Tịnh, thế danh Nguyễn Văn Bình, sinh tại Sa Đéc. Ngài xuất gia năm 1937 ở chùa Vạn Linh, núi Cấm, rồi ra Huế học tại trường An Nam Phật học.',
      'Ngài khai sơn chùa Vạn Đức ở Thủ Đức, và năm 1955 lập Cực Lạc Liên Hữu để khuyến khích người niệm Phật. Từ năm 1984, Ngài là Chủ tịch Hội đồng Trị sự Giáo hội Phật giáo Việt Nam.',
      'Ngài dành cả đời dịch kinh Đại thừa từ chữ Hán: Pháp Hoa, Hoa Nghiêm, Đại Bát Niết Bàn, Đại Bảo Tích và nhiều bộ khác.',
    ],
    sources: [
      { label: 'Tiểu sử in trong Kinh Hoa Nghiêm, quyển 1', href: '/thu-vien/kinh-hoa-nghiem-tri-tinh-quyen-1/tieu-su-hoa-thuong-thich-tri-tinh' },
      { label: 'Wikipedia: Thích Trí Tịnh', href: 'https://vi.wikipedia.org/wiki/Th%C3%ADch_Tr%C3%AD_T%E1%BB%8Bnh' },
    ],
  },
  'thich-duy-luc': {
    years: '1923 – 2000',
    about: [
      'Hòa thượng Thích Duy Lực, tự Giác Khai, thế danh La Dũ, là người gốc Triều Châu, sống ở Cần Thơ từ năm 1938. Ngài từng dạy tiếng Hoa và làm đông y sĩ chữa bệnh miễn phí. Năm 1973, Ngài xuất gia tại chùa Từ Ân, Chợ Lớn.',
      'Từ năm 1977, Ngài dạy Tổ Sư Thiền, pháp tham thoại đầu, tại chùa Từ Ân. Năm 1989, Ngài sang Hoa Kỳ và lập Từ Ân Thiền Đường ở California. Ngài dịch nhiều kinh và ngữ lục Thiền từ chữ Hán.',
    ],
    sources: [
      { label: 'Tiểu sử Thiền sư Thích Duy Lực (PDF, niemphat.vn)', href: 'https://www.niemphat.vn/downloads/thuyet-phap/danh-tang/thien-su-thich-duy-luc.pdf' },
      { label: 'Wikipedia: Thích Duy Lực', href: 'https://vi.wikipedia.org/wiki/Th%C3%ADch_Duy_L%E1%BB%B1c' },
    ],
  },
  'thich-thanh-tu': {
    years: 'Sinh năm 1924',
    about: [
      'Hòa thượng Thích Thanh Từ sinh tại Cần Thơ, xuất gia năm 1949 với Hòa thượng Thích Thiện Hoa, tác giả bộ Phật học phổ thông.',
      'Năm 1971, Ngài lập Thiền viện Chơn Không ở Vũng Tàu và mở khóa tu thiền đầu tiên. Ngài được biết đến là người khôi phục dòng thiền Trúc Lâm Yên Tử, và đã dịch, giảng nhiều kinh sách Thiền tông.',
    ],
    sources: [{ label: 'Wikipedia: Thích Thanh Từ', href: 'https://vi.wikipedia.org/wiki/Th%C3%ADch_Thanh_T%E1%BB%AB' }],
  },
  'tuyen-hoa': {
    years: '1918 – 1995',
    about: [
      'Hòa thượng Tuyên Hóa, pháp danh An Từ, tự Độ Luân, sinh ở vùng Đông Bắc Trung Quốc và xuất gia năm 19 tuổi. Ngài nối pháp dòng Thiền Quy Ngưỡng từ Hòa thượng Hư Vân.',
      'Năm 1962, Ngài sang Hoa Kỳ hoằng pháp. Ngài sáng lập Tổng hội Phật giáo Pháp Giới, Vạn Phật Thánh Thành ở California và hội phiên dịch kinh điển sang nhiều thứ tiếng, trong đó có tiếng Việt.',
    ],
    sources: [
      { label: 'Tiểu sử tại Vạn Phật Thánh Thành (tiếng Anh)', href: 'https://www.cttbusa.org/founder/biography.htm' },
      { label: 'Wikipedia tiếng Anh: Hsuan Hua', href: 'https://en.wikipedia.org/wiki/Hsuan_Hua' },
    ],
  },
  'thich-minh-dinh': {
    about: [
      'Tỳ-kheo Thích Minh Định dịch sang tiếng Việt nhiều bộ giảng giải của Hòa thượng Tuyên Hóa, trong đó có bộ Kinh Hoa Nghiêm giảng giải.',
    ],
    sources: [{ label: 'Tạp chí Nghiên cứu Phật học (PDF)', href: 'https://www.tapchinghiencuuphathoc.vn/2pdf/kinh-hoa-nghiem-dai-phuong-quang-phat-tom-luoc-quyen-15' }],
  },
  'thich-nhuan-chau': {
    about: [
      'Thầy Thích Nhuận Châu dịch bộ Kinh Thủ Lăng Nghiêm giảng giải của Hòa thượng Tuyên Hóa trong thời gian tu học tại Tịnh thất Từ Nghiêm, Đại Tòng Lâm.',
    ],
    sources: [{ label: 'Lời giới thiệu, Kinh Thủ Lăng Nghiêm Giảng Giải, quyển 10', href: '/thu-vien/kinh-thu-lang-nghiem-giang-giai-tuyen-hoa-quyen-10/loi-gioi-thieu' }],
  },
  'luu-thua-phu': {
    about: [
      'Cư sĩ Lưu Thừa Phù nghe và ghi lại các buổi giảng của Pháp sư Tịnh Không, và viết thêm chú thích để người đọc dễ hiểu.',
    ],
    sources: [{ label: 'Kinh A Di Đà Yếu Giải Giảng Ký', href: '/thu-vien/kinh-a-di-da-yeu-giai-giang-ky' }],
  },
  'vinh-gia-huyen-giac': {
    years: '665 – 713',
    about: [
      'Đại sư Vĩnh Gia Huyền Giác là Thiền sư đời Đường, người Vĩnh Gia, Ôn Châu, tinh thông cả Thiên Thai và Thiền. Ngài đến gặp Lục Tổ Huệ Năng, được Tổ ấn chứng và chỉ ở lại một đêm, nên người đời gọi là “Nhất Túc Giác”, giác ngộ trong một đêm.',
      'Bài Chứng Đạo Ca của Ngài đến nay vẫn được người học Thiền đọc tụng.',
    ],
    sources: [{ label: 'Wikipedia: Vĩnh Gia Huyền Giác', href: 'https://vi.wikipedia.org/wiki/V%C4%A9nh_Gia_Huy%E1%BB%81n_Gi%C3%A1c' }],
  },
  'truc-thien': {
    about: [
      'Cư sĩ Trúc Thiên là dịch giả sách Thiền. Ông dịch quyển Thượng của bộ Thiền Luận của D. T. Suzuki, xuất bản tại Sài Gòn năm 1971, và dịch Chứng Đạo Ca thành thơ tiếng Việt.',
    ],
    sources: [
      { label: 'Báo Đại Đoàn Kết: bộ Thiền Luận tái bản', href: 'https://daidoanket.vn/bo-thien-luan-cua-daisetz-t-suzuki-tai-ban-sau-gan-50-nam-10086847.html' },
      { label: 'Chứng Đạo Ca Thiển Thích', href: '/thu-vien/chung-dao-ca-thien-thich-tuyen-hoa' },
    ],
  },

  // Known only through their work. Counts of episodes come from the credit at the top of each one.
  'vong-tay-cu-si': {
    workOnly: true,
    about: [
      'Vọng Tây cư sĩ dịch nhiều bài giảng của Pháp sư Tịnh Không, trong đó có hai bộ lớn trong Thư viện: Kinh Vô Lượng Thọ Giảng Giải, 19 quyển, và Thập Thiện Nghiệp Đạo Kinh Giảng Giải, 80 tập.',
      'Năm 2015, trang Phật tử Việt Nam giới thiệu cư sĩ là giảng viên trường Phật học Đại Tòng Lâm, khi về chia sẻ Phật pháp tại chùa Từ Xuyên, Thái Bình.',
    ],
    sources: [
      { label: 'Lời giới thiệu, Kinh Vô Lượng Thọ Giảng Giải', href: '/thu-vien/kinh-vo-luong-tho-giang-giai-quyen-1/loi-gioi-thieu' },
      { label: 'Phật tử Việt Nam, 27/9/2015', href: 'https://www.phattuvietnam.net/thai-binh-vong-tay-cu-si-chia-se-phat-phap/' },
    ],
  },
  'vien-dat': {
    workOnly: true,
    about: [
      'Viên Đạt cư sĩ cùng Vọng Tây cư sĩ dịch các bài giảng của Pháp sư Tịnh Không về Bát Nhã Tâm Kinh và Kinh Thập Thiện Nghiệp Đạo. Cư sĩ cũng dịch tập Trợ Niệm Vãng Sanh Cần Biết.',
    ],
    sources: [
      { label: 'Bát Nhã Ba La Mật Đa Tâm Kinh Giảng Giải', href: '/thu-vien/bat-nha-tam-kinh-giang-giai-tinh-khong' },
      { label: 'Nhà sách Tịnh Liên: sách của Pháp sư Tịnh Không', href: 'https://nhasachtinhlien.com/san-pham/tinh-khong/' },
    ],
  },
  'dieu-hien': {
    workOnly: true,
    about: [
      'Phật tử Diệu Hiền biên tập nhiều bản dịch của Vọng Tây cư sĩ, như Bát Nhã Tâm Kinh Giảng Giải, Nhận Thức Phật Giáo và Tư Lương Tịnh Độ.',
    ],
    sources: [
      { label: 'Nhận Thức Phật Giáo (truyenphatgiao.com)', href: 'https://truyenphatgiao.com/nhan-thuc-phat-giao-phap-su-tinh-khong/' },
      { label: 'Tư Lương Tịnh Độ (ph.tinhtong.vn)', href: 'https://ph.tinhtong.vn/Home/Doc/tu-luong-tinh-do-ht-phap-su-tinh-khong-000085' },
    ],
  },
  'ban-bien-tap-tinh-khong-phap-ngu': {
    workOnly: true,
    about: [
      'Ban biên tập Tịnh Không Pháp Ngữ biên tập bộ Kinh Vô Lượng Thọ Giảng Giải, 19 quyển, do Vọng Tây cư sĩ dịch.',
    ],
    sources: [
      { label: 'Kinh Vô Lượng Thọ Giảng Giải, quyển 1', href: '/thu-vien/kinh-vo-luong-tho-giang-giai-quyen-1' },
    ],
  },
  'phap-am-tuyen-luu': {
    workOnly: true,
    about: [
      'Pháp Âm Tuyên Lưu là nhóm chuyển ngữ các bài giảng của Pháp sư Tịnh Không. Trong Thư viện có Thập Thiện Nghiệp Đạo Kinh Giảng Ký, Liễu Phàm Tứ Huấn, Vấn Đáp Học Phật và 125 tập đầu của Tịnh Độ Đại Kinh Giải Diễn Nghĩa.',
    ],
    sources: [
      { label: 'Lời tựa, Thập Thiện Nghiệp Đạo Kinh Giảng Ký', href: '/thu-vien/thap-thien-nghiep-dao-kinh-giang-ky-quyen-1/loi-tua-1' },
      { label: 'Tịnh Tông Nhập Môn, bản dịch của Pháp Âm Tuyên Lưu (ph.tinhtong.vn)', href: 'https://ph.tinhtong.vn/Home/Doc/tinh-tong-nhap-mon-patl-ht-phap-su-tinh-khong-000101' },
    ],
  },
  'minh-tri': {
    workOnly: true,
    about: [
      'Minh Trí là chủ biên và người hiệu đính bộ Thập Thiện Nghiệp Đạo Kinh Giảng Ký của nhóm Pháp Âm Tuyên Lưu, và cùng Nhu Thuận dịch Nhận Thức Phật Giáo.',
    ],
    sources: [
      { label: 'Lời tựa, Thập Thiện Nghiệp Đạo Kinh Giảng Ký', href: '/thu-vien/thap-thien-nghiep-dao-kinh-giang-ky-quyen-1/loi-tua-1' },
      { label: 'Nhận Thức Phật Giáo', href: '/thu-vien/nhan-thuc-phat-giao' },
    ],
  },
  'nhu-thuan': {
    workOnly: true,
    about: [
      'Nhu Thuận là thành viên chuyển ngữ của bộ Thập Thiện Nghiệp Đạo Kinh Giảng Ký do nhóm Pháp Âm Tuyên Lưu thực hiện, và cùng Minh Trí dịch Nhận Thức Phật Giáo.',
    ],
    sources: [
      { label: 'Lời tựa, Thập Thiện Nghiệp Đạo Kinh Giảng Ký', href: '/thu-vien/thap-thien-nghiep-dao-kinh-giang-ky-quyen-1/loi-tua-1' },
      { label: 'Nhận Thức Phật Giáo', href: '/thu-vien/nhan-thuc-phat-giao' },
    ],
  },
  'nhom-dieu-am': {
    workOnly: true,
    about: [
      'Nhóm Diệu Âm là một nhóm cư sĩ tu Tịnh độ. Các vị kể rằng nhờ nghe băng giảng Kinh Địa Tạng mà hiểu thêm về bộ kinh, rồi thỉnh được sách ghi lại lời giảng của Pháp sư Tịnh Không ở Los Angeles và phát tâm dịch sang tiếng Việt để chia sẻ cho nhiều người.',
      'Nhóm hoàn thành bản dịch Tịnh Tông Nhập Môn năm 2003 và viết lời tựa cho Địa Tạng Bồ Tát Bổn Nguyện Kinh Giảng Ký năm 2005.',
    ],
    sources: [
      { label: 'Đôi lời bày tỏ, Địa Tạng Bồ Tát Bổn Nguyện Kinh Giảng Ký', href: '/thu-vien/dia-tang-bo-tat-bon-nguyen-kinh-giang-ky/doi-loi-bay-to' },
      { label: 'Lời cuối sách, Tịnh Tông Nhập Môn', href: '/thu-vien/tinh-tong-nhap-mon/phan-j' },
    ],
  },
  'ngo-chan-do': {
    workOnly: true,
    about: [
      'Cư sĩ Ngô Chân Độ ghi chép và chỉnh lý loạt bài Pháp sư Tịnh Không giảng tại Dallas, Hoa Kỳ, năm 1996, thành sách Tịnh Tông Nhập Môn.',
    ],
    sources: [
      { label: 'Tịnh Tông Nhập Môn (ph.tinhtong.vn)', href: 'https://ph.tinhtong.vn/Home/Doc/tinh-tong-nhap-mon-patl-ht-phap-su-tinh-khong-000101' },
      { label: 'Tịnh Tông Nhập Môn (chuaadida.com)', href: 'https://chuaadida.com/thu-vien-sach/tinh-tong-nhap-mon.html' },
    ],
  },
  'thanh-tri': {
    workOnly: true,
    about: [
      'Cư sĩ Thanh Trí chuyển ngữ loạt 29 tập Pháp sư Tịnh Không giảng Kinh Vô Lượng Thọ tại Cư Sĩ Lâm Singapore, tháng 11 năm 1994.',
    ],
    sources: [
      { label: 'Giảng Kinh Vô Lượng Thọ, 1994 (amtbvn.org)', href: 'https://amtbvn.org/tap-1-29-giang-kinh-vo-luong-tho-lan-2-1994/' },
    ],
  },
  'dieu-am-dieu-bao': {
    workOnly: true,
    about: [
      'Gia đình cư sĩ Diệu Âm Diệu Bảo biên soạn bản chữ của loạt 29 tập Kinh Vô Lượng Thọ giảng tại Singapore năm 1994, do cư sĩ Thanh Trí chuyển ngữ.',
    ],
    sources: [
      { label: 'Giảng Kinh Vô Lượng Thọ, 1994 (amtbvn.org)', href: 'https://amtbvn.org/tap-1-29-giang-kinh-vo-luong-tho-lan-2-1994/' },
    ],
  },
  'thien-duc': {
    workOnly: true,
    about: [
      'Cư sĩ Thiện Đức biên tập và hiệu đính bản chữ của loạt 29 tập Kinh Vô Lượng Thọ giảng tại Singapore năm 1994, do cư sĩ Thanh Trí chuyển ngữ.',
    ],
    sources: [
      { label: 'Giảng Kinh Vô Lượng Thọ, 1994 (amtbvn.org)', href: 'https://amtbvn.org/tap-1-29-giang-kinh-vo-luong-tho-lan-2-1994/' },
    ],
  },
  'minh-nhan': {
    workOnly: true,
    about: [
      'Pháp sư Minh Nhẫn dịch loạt 22 tập Kinh Vô Lượng Thọ Tinh Hoa, Pháp sư Tịnh Không giảng tại Giảng đường Hoa Nghiêm, Malaysia, từ ngày 19 tháng 12 năm 2009.',
    ],
    sources: [
      { label: 'Kinh Vô Lượng Thọ Tinh Hoa (sachphat.net)', href: 'https://sachphat.net/kinh-vo-luong-tho-tinh-hoa' },
      { label: 'Tập 1, Kinh Vô Lượng Thọ Tinh Hoa', href: '/thu-vien/kinh-vo-luong-tho-tinh-hoa/tap-1' },
    ],
  },
  'tich-minh': {
    workOnly: true,
    about: [
      'Tịch Minh chuyển ngữ bộ Những Lời Khai Thị Trí Huệ Trong Kinh Kim Cang: 1.109 chủ đề ngắn, trích từ loạt bài Pháp sư Tịnh Không giảng Kinh Kim Cang tại Singapore.',
    ],
    sources: [
      { label: 'Những Lời Khai Thị Trí Huệ Trong Kinh Kim Cang, quyển 1', href: '/thu-vien/khai-thi-tri-hue-trong-kinh-kim-cang-quyen-1' },
    ],
  },
  'thich-hang-dat': {
    workOnly: true,
    about: [
      'Tỳ kheo Thích Hằng Đạt dịch và sưu tầm nhiều sách về Hòa thượng Tuyên Hóa, trong đó có tiểu sử của Ngài.',
      'Thầy cũng dịch tự truyện của Hòa thượng Hư Vân từ bản chữ Hán, in trong cuốn Đường Mây Trên Đất Hoa cùng dịch giả Nguyên Phong.',
    ],
    sources: [
      { label: 'Nhà sách Tịnh Liên: sách về Hòa thượng Tuyên Hóa', href: 'https://nhasachtinhlien.com/san-pham/tuyen-hoa/' },
      { label: 'First News: Đường Mây Trên Đất Hoa', href: 'https://firstnews.com.vn/vi/tac-pham/duong-may-tren-dat-hoa-p1359.html' },
    ],
  },
  'thich-nhuan-nghi': {
    workOnly: true,
    about: [
      'Tỳ kheo Thích Nhuận Nghi dịch Quê Hương Cực Lạc, tập khai thị về pháp môn niệm Phật của Hòa thượng Tuyên Hóa, Nhà xuất bản Phương Đông in năm 2007. Vài trang mạng ghi tên dịch giả là Thích Thuận Nghi.',
    ],
    sources: [
      { label: 'Nhà sách Tịnh Liên: sách của Hòa thượng Tuyên Hóa', href: 'https://nhasachtinhlien.com/san-pham/tuyen-hoa/' },
      { label: 'Quê Hương Cực Lạc (buddhismtoday.com)', href: 'https://www.buddhismtoday.com/viet/phatphap/quehuongCucLac.htm' },
    ],
  },
  'ban-phien-dich-viet-ngu': {
    workOnly: true,
    about: [
      'Ban Phiên Dịch Việt Ngữ là nhóm dịch tiếng Việt của Vạn Phật Thánh Thành, đạo tràng do Hòa thượng Tuyên Hóa sáng lập ở California.',
      'Theo phần giới thiệu in trong sách, Viện Quốc Tế Dịch Kinh ra đời năm 1973 để dịch Tam tạng kinh điển ra nhiều thứ tiếng, trong đó có tiếng Việt, kèm lời giảng của Hòa thượng.',
    ],
    sources: [
      { label: 'Vài nét về Vạn Phật Thánh Thành, Kinh Kim Cang lược giảng', href: '/thu-vien/kinh-kim-cang-luoc-giang-tuyen-hoa/vai-net-ve-van-phat-thanh-thanh' },
      { label: 'Kinh Kim Cang Lược Giảng (adidaphat.net)', href: 'https://adidaphat.net/19045/Kinh-Kim-Cang-Luoc-Giang' },
    ],
  },
  'hanh-chon': {
    workOnly: true,
    about: [
      'Hạnh Chơn là người dịch nhiều nhất của bộ Tịnh Độ Đại Kinh Giải Diễn Nghĩa: 273 trong 600 tập Pháp sư Tịnh Không giảng từ tháng 4 năm 2010 đến tháng 9 năm 2011.',
      'Trong Thư viện còn có hai chương Niệm Phật Viên Thông và Nhĩ Căn Viên Thông của Kinh Lăng Nghiêm, dịch cùng Liên Hải, và 15 tập của Địa Tạng Kinh Huyền Nghĩa.',
    ],
    sources: [
      { label: 'Tập 67, Tịnh Độ Đại Kinh Giải Diễn Nghĩa', href: '/thu-vien/tinh-do-dai-kinh-giai-dien-nghia-quyen-3/tap-67' },
      { label: 'Địa Tạng Kinh Huyền Nghĩa', href: '/thu-vien/dia-tang-kinh-huyen-nghia' },
    ],
  },
  'lien-hai': {
    workOnly: true,
    about: [
      'Liên Hải dịch 83 trong 600 tập của bộ Tịnh Độ Đại Kinh Giải Diễn Nghĩa, do Pháp sư Tịnh Không giảng, và 11 tập của Địa Tạng Kinh Huyền Nghĩa.',
      'Liên Hải cũng cùng Hạnh Chơn dịch hai chương Niệm Phật Viên Thông và Nhĩ Căn Viên Thông của Kinh Lăng Nghiêm.',
    ],
    sources: [
      { label: 'Tập 151, Tịnh Độ Đại Kinh Giải Diễn Nghĩa', href: '/thu-vien/tinh-do-dai-kinh-giai-dien-nghia-quyen-6/tap-151' },
      { label: 'Địa Tạng Kinh Huyền Nghĩa', href: '/thu-vien/dia-tang-kinh-huyen-nghia' },
    ],
  },
  'khanh-hieu': {
    workOnly: true,
    about: [
      'Khánh Hiếu dịch tập 7 của Địa Tạng Kinh Huyền Nghĩa, loạt bài Pháp sư Tịnh Không giảng tại Tịnh Tông Học Hội Singapore.',
    ],
    sources: [
      { label: 'Tập 7, Địa Tạng Kinh Huyền Nghĩa', href: '/thu-vien/dia-tang-kinh-huyen-nghia/tap-7' },
    ],
  },
  'gioi-niem': {
    workOnly: true,
    about: [
      'Giới Niệm dịch tập 14 của Địa Tạng Kinh Huyền Nghĩa, loạt bài Pháp sư Tịnh Không giảng tại Tịnh Tông Học Hội Singapore.',
    ],
    sources: [
      { label: 'Tập 14, Địa Tạng Kinh Huyền Nghĩa', href: '/thu-vien/dia-tang-kinh-huyen-nghia/tap-14' },
    ],
  },
  'tu-ha': {
    workOnly: true,
    about: [
      'Tử Hà dịch 38 tập, trong đó có trọn các tập từ 31 đến 66, của bộ Tịnh Độ Đại Kinh Giải Diễn Nghĩa, loạt 600 tập Pháp sư Tịnh Không giảng trong hai năm 2010 và 2011.',
    ],
    sources: [
      { label: 'Tập 31, Tịnh Độ Đại Kinh Giải Diễn Nghĩa', href: '/thu-vien/tinh-do-dai-kinh-giai-dien-nghia-quyen-2/tap-31' },
    ],
  },
  'minh-tue': {
    workOnly: true,
    about: [
      'Minh Tuệ dịch 44 tập của bộ Tịnh Độ Đại Kinh Giải Diễn Nghĩa, loạt 600 tập Pháp sư Tịnh Không giảng trong hai năm 2010 và 2011.',
    ],
    sources: [
      { label: 'Tập 386, Tịnh Độ Đại Kinh Giải Diễn Nghĩa', href: '/thu-vien/tinh-do-dai-kinh-giai-dien-nghia-quyen-13/tap-386' },
    ],
  },
  'nguyen-thanh': {
    workOnly: true,
    about: [
      'Nguyên Thanh dịch 30 tập của bộ Tịnh Độ Đại Kinh Giải Diễn Nghĩa, loạt 600 tập Pháp sư Tịnh Không giảng trong hai năm 2010 và 2011.',
    ],
    sources: [
      { label: 'Tập 72, Tịnh Độ Đại Kinh Giải Diễn Nghĩa', href: '/thu-vien/tinh-do-dai-kinh-giai-dien-nghia-quyen-3/tap-72' },
    ],
  },
  'trung-tan': {
    workOnly: true,
    about: [
      'Trung Tấn dịch 14 tập của bộ Tịnh Độ Đại Kinh Giải Diễn Nghĩa, loạt 600 tập Pháp sư Tịnh Không giảng trong hai năm 2010 và 2011.',
    ],
    sources: [
      { label: 'Tập 378, Tịnh Độ Đại Kinh Giải Diễn Nghĩa', href: '/thu-vien/tinh-do-dai-kinh-giai-dien-nghia-quyen-13/tap-378' },
    ],
  },
  'minh-tien': {
    workOnly: true,
    about: [
      'Minh Tiến dịch 6 tập, từ tập 193 đến tập 198, của bộ Tịnh Độ Đại Kinh Giải Diễn Nghĩa, loạt 600 tập Pháp sư Tịnh Không giảng trong hai năm 2010 và 2011.',
      'Cuối năm 2003, Minh Tiến từ California gửi tặng dịch giả Như Hòa một bộ Ấn Quang Văn Tập trọn đủ, rồi về sau kiên trì giảo chánh bản dịch bộ Văn Sao.',
    ],
    sources: [
      { label: 'Lời giãi bày, Văn Sao Tăng Quảng Chánh Biên quyển 1', href: '/thu-vien/an-quang-van-sao-tang-quang-chanh-bien-quyen-1/loi-giai-bay' },
      { label: 'Tập 193, Tịnh Độ Đại Kinh Giải Diễn Nghĩa', href: '/thu-vien/tinh-do-dai-kinh-giai-dien-nghia-quyen-7/tap-193' },
    ],
  },
  'vo-mai-hoa': {
    workOnly: true,
    about: [
      'Võ Mai Hoa dịch 6 tập của bộ Tịnh Độ Đại Kinh Giải Diễn Nghĩa, loạt 600 tập Pháp sư Tịnh Không giảng trong hai năm 2010 và 2011.',
    ],
    sources: [
      { label: 'Tập 496, Tịnh Độ Đại Kinh Giải Diễn Nghĩa', href: '/thu-vien/tinh-do-dai-kinh-giai-dien-nghia-quyen-17/tap-496' },
    ],
  },
  'ly-huong': {
    workOnly: true,
    about: [
      'Lý Hương dịch 5 tập, từ tập 381 đến tập 385, của bộ Tịnh Độ Đại Kinh Giải Diễn Nghĩa, loạt 600 tập Pháp sư Tịnh Không giảng trong hai năm 2010 và 2011.',
    ],
    sources: [
      { label: 'Tập 381, Tịnh Độ Đại Kinh Giải Diễn Nghĩa', href: '/thu-vien/tinh-do-dai-kinh-giai-dien-nghia-quyen-13/tap-381' },
    ],
  },
  'van-chon': {
    workOnly: true,
    about: [
      'Vạn Chơn dịch 3 tập, từ tập 291 đến tập 293, của bộ Tịnh Độ Đại Kinh Giải Diễn Nghĩa, loạt 600 tập Pháp sư Tịnh Không giảng trong hai năm 2010 và 2011.',
    ],
    sources: [
      { label: 'Tập 291, Tịnh Độ Đại Kinh Giải Diễn Nghĩa', href: '/thu-vien/tinh-do-dai-kinh-giai-dien-nghia-quyen-10/tap-291' },
    ],
  },
  'tran-thi-giang-hien': {
    workOnly: true,
    about: [
      'Trần Thị Giang Hiền dịch 3 tập, 507, 510 và 515, của bộ Tịnh Độ Đại Kinh Giải Diễn Nghĩa, loạt 600 tập Pháp sư Tịnh Không giảng trong hai năm 2010 và 2011.',
    ],
    sources: [
      { label: 'Tập 507, Tịnh Độ Đại Kinh Giải Diễn Nghĩa', href: '/thu-vien/tinh-do-dai-kinh-giai-dien-nghia-quyen-17/tap-507' },
    ],
  },
  'nguyen-lien': {
    workOnly: true,
    about: [
      'Nguyên Liên dịch 3 tập, từ tập 543 đến tập 545, của bộ Tịnh Độ Đại Kinh Giải Diễn Nghĩa, loạt 600 tập Pháp sư Tịnh Không giảng trong hai năm 2010 và 2011.',
    ],
    sources: [
      { label: 'Tập 543, Tịnh Độ Đại Kinh Giải Diễn Nghĩa', href: '/thu-vien/tinh-do-dai-kinh-giai-dien-nghia-quyen-19/tap-543' },
    ],
  },
  'nhat-chi': {
    workOnly: true,
    about: [
      'Nhật Chí dịch tập 79 của bộ Tịnh Độ Đại Kinh Giải Diễn Nghĩa, loạt 600 tập Pháp sư Tịnh Không giảng trong hai năm 2010 và 2011.',
    ],
    sources: [
      { label: 'Tập 79, Tịnh Độ Đại Kinh Giải Diễn Nghĩa', href: '/thu-vien/tinh-do-dai-kinh-giai-dien-nghia-quyen-3/tap-79' },
    ],
  },
  'hanh-giai': {
    workOnly: true,
    about: [
      'Hạnh Giải dịch tập 590 của bộ Tịnh Độ Đại Kinh Giải Diễn Nghĩa, loạt 600 tập Pháp sư Tịnh Không giảng trong hai năm 2010 và 2011.',
    ],
    sources: [
      { label: 'Tập 590, Tịnh Độ Đại Kinh Giải Diễn Nghĩa', href: '/thu-vien/tinh-do-dai-kinh-giai-dien-nghia-quyen-20/tap-590' },
    ],
  },
  'la-hong-dao': {
    about: [
      'Cư sĩ La Hồng Đào (La Ung), người Thượng Ngu, là người biên tập bộ Ấn Quang Pháp Sư Văn Sao Tam Biên. Ông không được học trực tiếp với Ấn Quang Đại Sư, chỉ đọc Văn Sao rồi tu theo lời dạy của Ngài sau khi Ngài viên tịch, nên gọi mình là “tư thục đệ tử”.',
      'Tình cờ thấy hơn hai mươi lá thư chưa in trong Chánh Biên và Tục Biên, ông chép lại, rồi sưu tập tiếp được gần 700 bức thư và 130 bài tạp văn. Lời tựa của ông đề năm 1950, mười năm sau ngày Đại Sư viên tịch.',
    ],
    sources: [
      { label: 'Lời tựa, Văn Sao Tam Biên quyển 1', href: '/thu-vien/an-quang-van-sao-tam-bien-quyen-1/loi-tua-cho-bo-an-quang-phap-su-van-sao-tam-bien' },
    ],
  },
  'hue-trang': {
    workOnly: true,
    about: [
      'Giữa năm 2003, sau khi đọc và sửa bản dịch Gia Ngôn Lục, Huệ Trang cùng Vạn Từ tha thiết xin Như Hòa dịch trọn bộ Ấn Quang Văn Sao, vì chỉ đọc vài đoạn trích thì khó cảm nhận trọn ý Tổ.',
      'Huệ Trang sau đó giảo chánh bản dịch các bộ Văn Sao, và cũng có tên ở phần giảo chánh nhiều tập Tịnh Độ Đại Kinh Giải Diễn Nghĩa.',
    ],
    sources: [
      { label: 'Lời giãi bày, Văn Sao Tăng Quảng Chánh Biên quyển 1', href: '/thu-vien/an-quang-van-sao-tang-quang-chanh-bien-quyen-1/loi-giai-bay' },
      { label: 'Hồi hướng, Văn Sao Tục Biên quyển 3', href: '/thu-vien/an-quang-van-sao-tuc-bien-quyen-3/hoi-huong' },
      { label: 'Tập 193, Tịnh Độ Đại Kinh Giải Diễn Nghĩa', href: '/thu-vien/tinh-do-dai-kinh-giai-dien-nghia-quyen-7/tap-193' },
    ],
  },
  'duc-phong': {
    workOnly: true,
    about: [
      'Đức Phong giảo chánh bộ Ấn Quang Pháp Sư Văn Sao Tam Biên Bổ cùng Huệ Trang và Chúc Bảo, và cũng có tên ở phần giảo chánh nhiều tập Tịnh Độ Đại Kinh Giải Diễn Nghĩa.',
    ],
    sources: [
      { label: 'Ấn Quang Pháp Sư Văn Sao Tam Biên Bổ', href: '/thu-vien/an-quang-van-sao-tam-bien-bo' },
      { label: 'Tập 193, Tịnh Độ Đại Kinh Giải Diễn Nghĩa', href: '/thu-vien/tinh-do-dai-kinh-giai-dien-nghia-quyen-7/tap-193' },
    ],
  },
  'chuc-bao': {
    workOnly: true,
    about: [
      'Chúc Bảo giảo chánh bộ Ấn Quang Pháp Sư Văn Sao Tam Biên Bổ cùng Đức Phong và Huệ Trang.',
    ],
    sources: [{ label: 'Ấn Quang Pháp Sư Văn Sao Tam Biên Bổ', href: '/thu-vien/an-quang-van-sao-tam-bien-bo' }],
  },
  'lien-huong': {
    workOnly: true,
    about: [
      'Bửu Quang Tự đệ tử Liên Hương chuyển ngữ tập khai thị của Ấn Quang Đại Sư tại pháp hội Hộ Quốc Tức Tai ở Thượng Hải. Sách Dạy Tốt Con Cái trích dùng bản dịch này.',
    ],
    sources: [
      { label: 'Các sách được trích dẫn, Dạy Tốt Con Cái', href: '/thu-vien/day-tot-con-cai/an-quang-dai-su-gia-dinh-giao-duc-phap-ngu' },
    ],
  },
  'thien-tuong-khuyen': {
    workOnly: true,
    about: [
      'Thiện Tương Khuyến biên tập và chỉnh lý thành sách cuốn Dạy Tốt Con Cái, gom những lời khai thị của Ấn Quang Đại Sư về việc giáo dục trong gia đình.',
    ],
    sources: [
      { label: 'Các sách được trích dẫn, Dạy Tốt Con Cái', href: '/thu-vien/day-tot-con-cai/an-quang-dai-su-gia-dinh-giao-duc-phap-ngu' },
    ],
  },
}
