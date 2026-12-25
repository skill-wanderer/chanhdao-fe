import { createReadingBook } from '../reading-book'
import tap1 from './bai-giang/tap-1'
import tap2 from './bai-giang/tap-2'

export default createReadingBook(
  {
    slug: 'tinh-nghiep-tam-phuoc',
    title: 'Tịnh Nghiệp Tam Phước',
    excerpt: 'Hai buổi giảng của pháp sư Tịnh Không tại chùa Cực Lạc, Penang (Malaysia) tháng 9 năm 2000 về ba phước tịnh nghiệp trong kinh Quán Vô Lượng Thọ.',
    description: 'Tịnh Nghiệp Tam Phước: hai buổi giảng của pháp sư Tịnh Không tại chùa Cực Lạc, Penang (Malaysia) trong hai ngày 9 và 10 tháng 9 năm 2000, về đoạn kinh Quán Vô Lượng Thọ dạy tu ba phước làm chánh nhân tịnh nghiệp.',
    thumbnail: '/images/courses/tinh-nghiep-tam-phuoc.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['tinh-do', 'kinh-quan-vo-luong-tho', 'phap-su-tinh-khong'],
    createdAt: '2026-12-25',
  },
  [
    {
      slug: 'bai-giang',
      title: 'Các tập giảng',
      chapters: [tap1, tap2],
    },
  ],
)
