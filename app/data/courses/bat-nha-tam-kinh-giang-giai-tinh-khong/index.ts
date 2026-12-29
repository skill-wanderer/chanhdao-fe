import { createReadingBook } from '../reading-book'
import tap1 from './bai-giang/tap-1'
import tap2 from './bai-giang/tap-2'
import tap3 from './bai-giang/tap-3'
import tap4 from './bai-giang/tap-4'
import tap5 from './bai-giang/tap-5'
import tap6 from './bai-giang/tap-6'
import tap7 from './bai-giang/tap-7'

export default createReadingBook(
  {
    slug: 'bat-nha-tam-kinh-giang-giai-tinh-khong',
    title: 'Bát Nhã Ba La Mật Đa Tâm Kinh Giảng Giải',
    excerpt: 'Pháp sư Tịnh Không giảng Tâm Kinh Bát Nhã cho Học Hội Tịnh Tông Hoa Kỳ, 7 tập; Vọng Tây và Viên Đạt cư sĩ cẩn dịch.',
    description: 'Bát Nhã Ba La Mật Đa Tâm Kinh: 7 tập giảng của pháp sư Tịnh Không theo bản dịch của đại sư Huyền Trang, tại Thánh Hà Tây. Vọng Tây cư sĩ và Viên Đạt cư sĩ cẩn dịch, Phật tử Diệu Hiền biên tập.',
    thumbnail: '/images/courses/bat-nha-tam-kinh-giang-giai-tinh-khong.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['bat-nha', 'phap-su-tinh-khong'],
    createdAt: '2026-12-29',
  },
  [
    {
      slug: 'bai-giang',
      title: 'Các tập giảng',
      chapters: [tap1, tap2, tap3, tap4, tap5, tap6, tap7],
    },
  ],
)
