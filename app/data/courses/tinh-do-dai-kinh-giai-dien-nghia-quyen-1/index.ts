import { createReadingBook } from '../reading-book'
import tap1 from './tap-1-10/tap-1'
import tap2 from './tap-1-10/tap-2'
import tap3 from './tap-1-10/tap-3'
import tap4 from './tap-1-10/tap-4'
import tap5 from './tap-1-10/tap-5'
import tap6 from './tap-1-10/tap-6'
import tap7 from './tap-1-10/tap-7'
import tap8 from './tap-1-10/tap-8'
import tap9 from './tap-1-10/tap-9'
import tap10 from './tap-1-10/tap-10'
import tap11 from './tap-11-20/tap-11'
import tap12 from './tap-11-20/tap-12'
import tap13 from './tap-11-20/tap-13'
import tap14 from './tap-11-20/tap-14'
import tap15 from './tap-11-20/tap-15'
import tap16 from './tap-11-20/tap-16'
import tap17 from './tap-11-20/tap-17'
import tap18 from './tap-11-20/tap-18'
import tap19 from './tap-11-20/tap-19'
import tap20 from './tap-11-20/tap-20'
import tap21 from './tap-21-30/tap-21'
import tap22 from './tap-21-30/tap-22'
import tap23 from './tap-21-30/tap-23'
import tap24 from './tap-21-30/tap-24'
import tap25 from './tap-21-30/tap-25'
import tap26 from './tap-21-30/tap-26'
import tap27 from './tap-21-30/tap-27'
import tap28 from './tap-21-30/tap-28'
import tap29 from './tap-21-30/tap-29'
import tap30 from './tap-21-30/tap-30'

export default createReadingBook(
  {
    slug: 'tinh-do-dai-kinh-giai-dien-nghia-quyen-1',
    title: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa – Quyển 1',
    excerpt: 'Pháp sư Tịnh Không giảng Tịnh Độ Đại Kinh Giải Diễn Nghĩa, tập 1–30, tại Hồng Kông từ tháng 4 đến tháng 5/2010; Như Hòa chuyển ngữ.',
    description: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa – Quyển 1: tập 1–30 trong 600 tập pháp sư Tịnh Không giảng Đại Thừa Vô Lượng Thọ Kinh Giải của lão cư sĩ Hoàng Niệm Tổ, tại Hồng Kông từ tháng 4 đến tháng 5/2010. Như Hòa chuyển ngữ.',
    thumbnail: '/images/courses/tinh-do-dai-kinh-giai-dien-nghia.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['kinh-vo-luong-tho', 'tinh-do', 'phap-su-tinh-khong'],
    createdAt: '2026-12-29',
  },
  [
    {
      slug: 'tap-1-10',
      title: 'Tập 1 – 10',
      chapters: [tap1, tap2, tap3, tap4, tap5, tap6, tap7, tap8, tap9, tap10],
    },
    {
      slug: 'tap-11-20',
      title: 'Tập 11 – 20',
      chapters: [tap11, tap12, tap13, tap14, tap15, tap16, tap17, tap18, tap19, tap20],
    },
    {
      slug: 'tap-21-30',
      title: 'Tập 21 – 30',
      chapters: [tap21, tap22, tap23, tap24, tap25, tap26, tap27, tap28, tap29, tap30],
    },
  ],
)
