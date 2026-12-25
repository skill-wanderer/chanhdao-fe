import { createReadingBook } from '../reading-book'
import tap1 from './lap-mang/tap-1'
import tap2 from './lap-mang/tap-2'
import tap3 from './lap-mang/tap-3'
import tap4 from './lap-mang/tap-4'
import tap5 from './lap-mang/tap-5'
import tap6 from './lap-mang/tap-6'
import tap7 from './sua-loi/tap-7'
import tap8 from './sua-loi/tap-8'
import tap9 from './sua-loi/tap-9'
import tap10 from './sua-loi/tap-10'
import tap11 from './sua-loi/tap-11'
import tap12 from './tich-thien/tap-12'
import tap13 from './tich-thien/tap-13'
import tap14 from './tich-thien/tap-14'
import tap15 from './tich-thien/tap-15'
import tap16 from './tich-thien/tap-16'
import tap17 from './tich-thien/tap-17'
import tap18 from './tich-thien/tap-18'
import tap19 from './khiem-duc/tap-19'
import tap20 from './khiem-duc/tap-20'

export default createReadingBook(
  {
    slug: 'lieu-pham-tu-huan',
    title: 'Liễu Phàm Tứ Huấn',
    excerpt: 'Pháp sư Tịnh Không giảng Liễu Phàm Tứ Huấn qua 20 tập tại Đài Truyền Hình Phụng Hoàng: lập mạng, sửa lỗi, tích thiện và đức khiêm.',
    description: 'Liễu Phàm Tứ Huấn: 20 tập giảng của pháp sư Tịnh Không tại Đài Truyền Hình Phụng Hoàng, Thâm Quyến, Trung Quốc, về bốn bài gia huấn của tiên sinh Viên Liễu Phàm: học thuyết lập mạng, phương pháp sửa lỗi, phương pháp tích thiện và hiệu quả đức khiêm. Ban biên dịch Pháp Âm Tuyên Lưu chuyển ngữ.',
    thumbnail: '/images/courses/lieu-pham-tu-huan.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['lieu-pham-tu-huan', 'nhan-qua', 'phap-su-tinh-khong'],
    createdAt: '2026-12-25',
  },
  [
    {
      slug: 'lap-mang',
      title: 'Học thuyết lập mạng',
      chapters: [tap1, tap2, tap3, tap4, tap5, tap6],
    },
    {
      slug: 'sua-loi',
      title: 'Phương pháp sửa lỗi',
      chapters: [tap7, tap8, tap9, tap10, tap11],
    },
    {
      slug: 'tich-thien',
      title: 'Phương pháp tích thiện',
      chapters: [tap12, tap13, tap14, tap15, tap16, tap17, tap18],
    },
    {
      slug: 'khiem-duc',
      title: 'Hiệu quả đức khiêm',
      chapters: [tap19, tap20],
    },
  ],
)
