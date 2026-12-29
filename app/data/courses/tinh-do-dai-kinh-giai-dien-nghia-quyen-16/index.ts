import { createReadingBook } from '../reading-book'
import tap451 from './tap-451-460/tap-451'
import tap452 from './tap-451-460/tap-452'
import tap453 from './tap-451-460/tap-453'
import tap454 from './tap-451-460/tap-454'
import tap455 from './tap-451-460/tap-455'
import tap456 from './tap-451-460/tap-456'
import tap457 from './tap-451-460/tap-457'
import tap458 from './tap-451-460/tap-458'
import tap459 from './tap-451-460/tap-459'
import tap460 from './tap-451-460/tap-460'
import tap461 from './tap-461-470/tap-461'
import tap462 from './tap-461-470/tap-462'
import tap463 from './tap-461-470/tap-463'
import tap464 from './tap-461-470/tap-464'
import tap465 from './tap-461-470/tap-465'
import tap466 from './tap-461-470/tap-466'
import tap467 from './tap-461-470/tap-467'
import tap468 from './tap-461-470/tap-468'
import tap469 from './tap-461-470/tap-469'
import tap470 from './tap-461-470/tap-470'
import tap471 from './tap-471-480/tap-471'
import tap472 from './tap-471-480/tap-472'
import tap473 from './tap-471-480/tap-473'
import tap474 from './tap-471-480/tap-474'
import tap475 from './tap-471-480/tap-475'
import tap476 from './tap-471-480/tap-476'
import tap477 from './tap-471-480/tap-477'
import tap478 from './tap-471-480/tap-478'
import tap479 from './tap-471-480/tap-479'
import tap480 from './tap-471-480/tap-480'

export default createReadingBook(
  {
    slug: 'tinh-do-dai-kinh-giai-dien-nghia-quyen-16',
    title: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa – Quyển 16',
    excerpt: 'Pháp sư Tịnh Không giảng Tịnh Độ Đại Kinh Giải Diễn Nghĩa, tập 451–480, tại Nhật Bản, Đài Loan và Hồng Kông từ tháng 6 đến tháng 7/2011; Trung Tấn, Hạnh Chơn, Nguyên Thanh và Liên Hải chuyển ngữ.',
    description: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa – Quyển 16: tập 451–480 trong 600 tập pháp sư Tịnh Không giảng Đại Thừa Vô Lượng Thọ Kinh Giải của lão cư sĩ Hoàng Niệm Tổ, tại Nhật Bản, Đài Loan và Hồng Kông từ tháng 6 đến tháng 7/2011. Trung Tấn, Hạnh Chơn, Nguyên Thanh và Liên Hải chuyển ngữ; Nguyên Tâm, Bình Minh và Minh Tâm biên tập.',
    thumbnail: '/images/courses/tinh-do-dai-kinh-giai-dien-nghia.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['kinh-vo-luong-tho', 'tinh-do', 'phap-su-tinh-khong'],
    createdAt: '2026-12-29',
  },
  [
    {
      slug: 'tap-451-460',
      title: 'Tập 451 – 460',
      chapters: [tap451, tap452, tap453, tap454, tap455, tap456, tap457, tap458, tap459, tap460],
    },
    {
      slug: 'tap-461-470',
      title: 'Tập 461 – 470',
      chapters: [tap461, tap462, tap463, tap464, tap465, tap466, tap467, tap468, tap469, tap470],
    },
    {
      slug: 'tap-471-480',
      title: 'Tập 471 – 480',
      chapters: [tap471, tap472, tap473, tap474, tap475, tap476, tap477, tap478, tap479, tap480],
    },
  ],
)
