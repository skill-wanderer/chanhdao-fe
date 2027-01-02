import { createReadingBook } from '../reading-book'
import loiTua from './kinh-phat-danh-ton-thang-da-ra-ni/loi-tua'
import kinhPhatDanhTonThangDaRaNi from './kinh-phat-danh-ton-thang-da-ra-ni/kinh-phat-danh-ton-thang-da-ra-ni'
import loiSauCung from './kinh-phat-danh-ton-thang-da-ra-ni/loi-sau-cung'
import phuChu from './kinh-phat-danh-ton-thang-da-ra-ni/phu-chu'

export default createReadingBook(
  {
    slug: 'kinh-phat-danh-ton-thang-da-ra-ni',
    title: 'Kinh Phật Đảnh Tôn Thắng Đà Ra Ni',
    excerpt: 'Kinh và thần chú Phật Đảnh Tôn Thắng, cùng những chuyện linh ứng của người trì tụng.',
    description: 'Hòa thượng Thích Thiền Tâm dịch từ bản Hán của ngài Phật Đà Ba Lỵ: duyên khởi, kinh văn, thần chú âm Việt và Phạn, những chuyện linh ứng và phụ chú các tâm chú.',
    thumbnail: '/images/courses/kinh-phat-danh-ton-thang-da-ra-ni.jpg',
    instructor: 'Hòa thượng Thích Thiền Tâm',
    tags: ['kinh', 'mat-tong', 'thich-thien-tam'],
    createdAt: '2027-01-03',
  },
  [
    {
      slug: 'kinh-phat-danh-ton-thang-da-ra-ni',
      title: 'Kinh Phật Đảnh Tôn Thắng Đà Ra Ni',
      chapters: [loiTua, kinhPhatDanhTonThangDaRaNi, loiSauCung, phuChu],
    },
  ],
)
