import { createReadingBook } from '../reading-book'
import tap51 from './phan-8/tap-51'
import tap52 from './phan-8/tap-52'
import tap53 from './phan-8/tap-53'
import tap54 from './phan-8/tap-54'
import tap55 from './phan-8/tap-55'
import tap56 from './phan-8/tap-56'
import tap57 from './phan-8/tap-57'
import tap58 from './phan-8/tap-58'
import tap59 from './phan-8/tap-59'
import tap60 from './phan-8/tap-60'
import tap61 from './phan-8/tap-61'
import tap62 from './phan-8/tap-62'
import tap63 from './phan-8/tap-63'
import tap64 from './phan-8/tap-64'
import tap65 from './phan-8/tap-65'
import tap66 from './phan-8/tap-66'
import tap67 from './phan-8/tap-67'
import tap68 from './phan-8/tap-68'
import tap69 from './phan-8/tap-69'
import tap70 from './phan-8/tap-70'
import tap71 from './phan-9/tap-71'
import tap72 from './phan-10/tap-72'
import tap73 from './phan-11/tap-73'
import tap74 from './phan-11/tap-74'
import tap75 from './phan-11/tap-75'

export default createReadingBook(
  {
    slug: 'tinh-do-dai-kinh-giai-dien-nghia-phap-am-quyen-3',
    title: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa (Pháp Âm Tuyên Lưu) – Quyển 3',
    excerpt: 'Pháp sư Tịnh Không giảng Tịnh Độ Đại Kinh Giải Diễn Nghĩa, tập 51–75, từ tháng 5 đến tháng 7/2010; Ban biên dịch Pháp Âm Tuyên Lưu chuyển ngữ.',
    description: 'Bản dịch của Ban biên dịch Pháp Âm Tuyên Lưu, tập 51–75 của bộ Tịnh Độ Đại Kinh Giải Diễn Nghĩa, giảng tại Hồng Kông từ tháng 5 đến tháng 7/2010. Gồm các phần: Tạng giáo sở nhiếp; Bộ loại khác biệt; Dịch hội hiệu thích; Giải thích đề kinh.',
    thumbnail: '/images/courses/tinh-do-dai-kinh-giai-dien-nghia-phap-am.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['kinh-vo-luong-tho', 'tinh-do', 'phap-su-tinh-khong'],
    createdAt: '2026-12-29',
  },
  [
    {
      slug: 'phan-8',
      title: 'Tạng giáo sở nhiếp',
      chapters: [tap51, tap52, tap53, tap54, tap55, tap56, tap57, tap58, tap59, tap60, tap61, tap62, tap63, tap64, tap65, tap66, tap67, tap68, tap69, tap70],
    },
    {
      slug: 'phan-9',
      title: 'Bộ loại khác biệt',
      chapters: [tap71],
    },
    {
      slug: 'phan-10',
      title: 'Dịch hội hiệu thích',
      chapters: [tap72],
    },
    {
      slug: 'phan-11',
      title: 'Giải thích đề kinh',
      chapters: [tap73, tap74, tap75],
    },
  ],
)
