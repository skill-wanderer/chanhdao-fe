import { createReadingBook } from '../reading-book'
import tap1 from './tap-1-11/tap-1'
import tap2 from './tap-1-11/tap-2'
import tap3 from './tap-1-11/tap-3'
import tap4 from './tap-1-11/tap-4'
import tap5 from './tap-1-11/tap-5'
import tap6 from './tap-1-11/tap-6'
import tap7 from './tap-1-11/tap-7'
import tap8 from './tap-1-11/tap-8'
import tap9 from './tap-1-11/tap-9'
import tap10 from './tap-1-11/tap-10'
import tap11 from './tap-1-11/tap-11'
import tap12 from './tap-12-22/tap-12'
import tap13 from './tap-12-22/tap-13'
import tap14 from './tap-12-22/tap-14'
import tap15 from './tap-12-22/tap-15'
import tap16 from './tap-12-22/tap-16'
import tap17 from './tap-12-22/tap-17'
import tap18 from './tap-12-22/tap-18'
import tap19 from './tap-12-22/tap-19'
import tap20 from './tap-12-22/tap-20'
import tap21 from './tap-12-22/tap-21'
import tap22 from './tap-12-22/tap-22'

export default createReadingBook(
  {
    slug: 'kinh-vo-luong-tho-tinh-hoa',
    title: 'Kinh Vô Lượng Thọ Tinh Hoa',
    excerpt: 'Pháp sư Tịnh Không giảng sáu mươi đoạn trích tinh hoa của Kinh Vô Lượng Thọ tại Kuala Lumpur, 22 tập; pháp sư Minh Nhẫn chuyển ngữ.',
    description: 'Phật Thuyết Đại Thừa Vô Lượng Thọ Trang Nghiêm Thanh Tịnh Bình Đẳng Giác Kinh Tinh Hoa: 22 tập giảng của pháp sư Tịnh Không tại Giảng đường Hoa Nghiêm Malaysia (tháng 12 năm 2009) về những đoạn kinh trích lục từ kinh Vô Lượng Thọ. Bản kinh hội tập của lão cư sĩ Hạ Liên Cư; pháp sư Minh Nhẫn chuyển ngữ.',
    thumbnail: '/images/courses/kinh-vo-luong-tho-tinh-hoa.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['kinh-vo-luong-tho', 'tinh-do', 'phap-su-tinh-khong'],
    createdAt: '2026-12-29',
  },
  [
    {
      slug: 'tap-1-11',
      title: 'Tập 1 – 11',
      chapters: [tap1, tap2, tap3, tap4, tap5, tap6, tap7, tap8, tap9, tap10, tap11],
    },
    {
      slug: 'tap-12-22',
      title: 'Tập 12 – 22',
      chapters: [tap12, tap13, tap14, tap15, tap16, tap17, tap18, tap19, tap20, tap21, tap22],
    },
  ],
)
