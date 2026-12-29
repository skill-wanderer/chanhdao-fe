import { createReadingBook } from '../reading-book'
import tap421 from './tap-421-430/tap-421'
import tap422 from './tap-421-430/tap-422'
import tap423 from './tap-421-430/tap-423'
import tap424 from './tap-421-430/tap-424'
import tap425 from './tap-421-430/tap-425'
import tap426 from './tap-421-430/tap-426'
import tap427 from './tap-421-430/tap-427'
import tap428 from './tap-421-430/tap-428'
import tap429 from './tap-421-430/tap-429'
import tap430 from './tap-421-430/tap-430'
import tap431 from './tap-431-440/tap-431'
import tap432 from './tap-431-440/tap-432'
import tap433 from './tap-431-440/tap-433'
import tap434 from './tap-431-440/tap-434'
import tap435 from './tap-431-440/tap-435'
import tap436 from './tap-431-440/tap-436'
import tap437 from './tap-431-440/tap-437'
import tap438 from './tap-431-440/tap-438'
import tap439 from './tap-431-440/tap-439'
import tap440 from './tap-431-440/tap-440'
import tap441 from './tap-441-450/tap-441'
import tap442 from './tap-441-450/tap-442'
import tap443 from './tap-441-450/tap-443'
import tap444 from './tap-441-450/tap-444'
import tap445 from './tap-441-450/tap-445'
import tap446 from './tap-441-450/tap-446'
import tap447 from './tap-441-450/tap-447'
import tap448 from './tap-441-450/tap-448'
import tap449 from './tap-441-450/tap-449'
import tap450 from './tap-441-450/tap-450'

export default createReadingBook(
  {
    slug: 'tinh-do-dai-kinh-giai-dien-nghia-quyen-15',
    title: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa – Quyển 15',
    excerpt: 'Pháp sư Tịnh Không giảng Tịnh Độ Đại Kinh Giải Diễn Nghĩa, tập 421–450, tại Hồng Kông và Nhật Bản từ tháng 5 đến tháng 6/2011; Nguyên Thanh, Trung Tấn, Hạnh Chơn và Minh Tuệ chuyển ngữ.',
    description: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa – Quyển 15: tập 421–450 trong 600 tập pháp sư Tịnh Không giảng Đại Thừa Vô Lượng Thọ Kinh Giải của lão cư sĩ Hoàng Niệm Tổ, tại Hồng Kông và Nhật Bản từ tháng 5 đến tháng 6/2011. Nguyên Thanh, Trung Tấn, Hạnh Chơn và Minh Tuệ chuyển ngữ; Bình Minh, Minh Tâm, Liên Hải và Nguyên Tâm biên tập.',
    thumbnail: '/images/courses/tinh-do-dai-kinh-giai-dien-nghia.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['kinh-vo-luong-tho', 'tinh-do', 'phap-su-tinh-khong'],
    createdAt: '2026-12-29',
  },
  [
    {
      slug: 'tap-421-430',
      title: 'Tập 421 – 430',
      chapters: [tap421, tap422, tap423, tap424, tap425, tap426, tap427, tap428, tap429, tap430],
    },
    {
      slug: 'tap-431-440',
      title: 'Tập 431 – 440',
      chapters: [tap431, tap432, tap433, tap434, tap435, tap436, tap437, tap438, tap439, tap440],
    },
    {
      slug: 'tap-441-450',
      title: 'Tập 441 – 450',
      chapters: [tap441, tap442, tap443, tap444, tap445, tap446, tap447, tap448, tap449, tap450],
    },
  ],
)
