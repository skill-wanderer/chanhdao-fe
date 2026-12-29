import { createReadingBook } from '../reading-book'
import tap1 from './phan-1/tap-1'
import tap2 from './phan-2/tap-2'
import tap3 from './phan-2/tap-3'
import tap4 from './phan-2/tap-4'
import tap5 from './phan-2/tap-5'
import tap6 from './phan-2/tap-6'
import tap7 from './phan-2/tap-7'
import tap8 from './phan-2/tap-8'
import tap9 from './phan-2/tap-9'
import tap10 from './phan-3/tap-10'
import tap11 from './phan-3/tap-11'
import tap12 from './phan-3/tap-12'
import tap13 from './phan-3/tap-13'
import tap14 from './phan-3/tap-14'
import tap15 from './phan-3/tap-15'
import tap16 from './phan-3/tap-16'
import tap17 from './phan-4/tap-17'
import tap18 from './phan-4/tap-18'
import tap19 from './phan-4/tap-19'
import tap20 from './phan-4/tap-20'
import tap21 from './phan-4/tap-21'
import tap22 from './phan-5/tap-22'
import tap23 from './phan-5/tap-23'
import tap24 from './phan-5/tap-24'
import tap25 from './phan-5/tap-25'

export default createReadingBook(
  {
    slug: 'tinh-do-dai-kinh-giai-dien-nghia-phap-am-quyen-1',
    title: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa (Pháp Âm Tuyên Lưu) – Quyển 1',
    excerpt: 'Pháp sư Tịnh Không giảng Tịnh Độ Đại Kinh Giải Diễn Nghĩa, tập 1–25, tháng 4/2010; Ban biên dịch Pháp Âm Tuyên Lưu chuyển ngữ.',
    description: 'Bản dịch của Ban biên dịch Pháp Âm Tuyên Lưu, tập 1–25 của bộ Tịnh Độ Đại Kinh Giải Diễn Nghĩa, giảng tại Hồng Kông tháng 4/2010. Gồm các phần: Duyên khởi; Lời mở đầu; Giáo khởi nhân duyên; Thể tánh của kinh; Tông thú của kinh.',
    thumbnail: '/images/courses/tinh-do-dai-kinh-giai-dien-nghia-phap-am.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['kinh-vo-luong-tho', 'tinh-do', 'phap-su-tinh-khong'],
    createdAt: '2026-12-29',
  },
  [
    {
      slug: 'phan-1',
      title: 'Duyên khởi',
      chapters: [tap1],
    },
    {
      slug: 'phan-2',
      title: 'Lời mở đầu',
      chapters: [tap2, tap3, tap4, tap5, tap6, tap7, tap8, tap9],
    },
    {
      slug: 'phan-3',
      title: 'Giáo khởi nhân duyên',
      chapters: [tap10, tap11, tap12, tap13, tap14, tap15, tap16],
    },
    {
      slug: 'phan-4',
      title: 'Thể tánh của kinh',
      chapters: [tap17, tap18, tap19, tap20, tap21],
    },
    {
      slug: 'phan-5',
      title: 'Tông thú của kinh',
      chapters: [tap22, tap23, tap24, tap25],
    },
  ],
)
