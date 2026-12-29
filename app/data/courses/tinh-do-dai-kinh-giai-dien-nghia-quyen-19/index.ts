import { createReadingBook } from '../reading-book'
import tap541 from './tap-541-550/tap-541'
import tap542 from './tap-541-550/tap-542'
import tap543 from './tap-541-550/tap-543'
import tap544 from './tap-541-550/tap-544'
import tap545 from './tap-541-550/tap-545'
import tap546 from './tap-541-550/tap-546'
import tap547 from './tap-541-550/tap-547'
import tap548 from './tap-541-550/tap-548'
import tap549 from './tap-541-550/tap-549'
import tap550 from './tap-541-550/tap-550'
import tap551 from './tap-551-560/tap-551'
import tap552 from './tap-551-560/tap-552'
import tap553 from './tap-551-560/tap-553'
import tap554 from './tap-551-560/tap-554'
import tap555 from './tap-551-560/tap-555'
import tap556 from './tap-551-560/tap-556'
import tap557 from './tap-551-560/tap-557'
import tap558 from './tap-551-560/tap-558'
import tap559 from './tap-551-560/tap-559'
import tap560 from './tap-551-560/tap-560'
import tap561 from './tap-561-570/tap-561'
import tap562 from './tap-561-570/tap-562'
import tap563 from './tap-561-570/tap-563'
import tap564 from './tap-561-570/tap-564'
import tap565 from './tap-561-570/tap-565'
import tap566 from './tap-561-570/tap-566'
import tap567 from './tap-561-570/tap-567'
import tap568 from './tap-561-570/tap-568'
import tap569 from './tap-561-570/tap-569'
import tap570 from './tap-561-570/tap-570'

export default createReadingBook(
  {
    slug: 'tinh-do-dai-kinh-giai-dien-nghia-quyen-19',
    title: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa – Quyển 19',
    excerpt: 'Pháp sư Tịnh Không giảng Tịnh Độ Đại Kinh Giải Diễn Nghĩa, tập 541–570, tại Hồng Kông từ tháng 8 đến tháng 9/2011; Hạnh Chơn, Nguyên Liên, Minh Tuệ và Liên Hải chuyển ngữ.',
    description: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa – Quyển 19: tập 541–570 trong 600 tập pháp sư Tịnh Không giảng Đại Thừa Vô Lượng Thọ Kinh Giải của lão cư sĩ Hoàng Niệm Tổ, tại Hồng Kông từ tháng 8 đến tháng 9/2011. Hạnh Chơn, Nguyên Liên, Minh Tuệ và Liên Hải chuyển ngữ; Bình Minh, Nguyên Tâm và Minh Tâm biên tập.',
    thumbnail: '/images/courses/tinh-do-dai-kinh-giai-dien-nghia.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['kinh-vo-luong-tho', 'tinh-do', 'phap-su-tinh-khong'],
    createdAt: '2026-12-29',
  },
  [
    {
      slug: 'tap-541-550',
      title: 'Tập 541 – 550',
      chapters: [tap541, tap542, tap543, tap544, tap545, tap546, tap547, tap548, tap549, tap550],
    },
    {
      slug: 'tap-551-560',
      title: 'Tập 551 – 560',
      chapters: [tap551, tap552, tap553, tap554, tap555, tap556, tap557, tap558, tap559, tap560],
    },
    {
      slug: 'tap-561-570',
      title: 'Tập 561 – 570',
      chapters: [tap561, tap562, tap563, tap564, tap565, tap566, tap567, tap568, tap569, tap570],
    },
  ],
)
