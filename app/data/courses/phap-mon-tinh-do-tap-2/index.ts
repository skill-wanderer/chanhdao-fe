import { createReadingBook } from '../reading-book'
import { moDau, phuLuc } from '../phap-mon-tinh-do-chung'
import phan19 from './phan-19'
import phan20 from './phan-20'
import phan21 from './phan-21'
import phan22 from './phan-22'
import phan23 from './phan-23'
import phan24 from './phan-24'
import phan25 from './phan-25'
import phan26 from './phan-26'
import phan27 from './phan-27'
import phan28 from './phan-28'
import phan29 from './phan-29'
import phan30 from './phan-30'

export default createReadingBook(
  {
    slug: 'phap-mon-tinh-do-tap-2',
    title: 'Pháp Môn Tịnh Độ – Tập 2',
    excerpt: 'Bài giảng Pháp môn Tịnh Độ Phần 19 – 30 của Cố Hòa thượng Thích Giác Khang tại Tịnh xá Ngọc Vân và Chùa Phước Thành (Trà Vinh) trong năm Nhâm Thìn (2012).',
    description: 'Pháp Môn Tịnh Độ – Tập 2: Bài giảng Pháp môn Tịnh Độ Phần 19 – 30 của Cố Hòa thượng Thích Giác Khang tại Tịnh xá Ngọc Vân và Chùa Phước Thành (Trà Vinh) trong năm Nhâm Thìn (2012). Nhóm Pháp Âm Sư Khang gõ lại từ audio (2024). Sách gồm Lời Ngỏ, Lời Nói Đầu, 12 bài giảng (Phần 19 – 30) và phụ lục: 7 câu hỏi tìm hiểu về pháp môn Tịnh Độ, Quán Vô Thường – Vô Ngã, vài nét về cuộc đời Sư Thích Giác Khang, Khai Thị & Phát Nguyện Vãng Sanh.',
    thumbnail: '/images/courses/phap-mon-tinh-do-tap-2.jpg',
    instructor: 'Cố Hòa thượng Thích Giác Khang',
    tags: ['tinh-do', 'niem-phat', 'thich-giac-khang', 'phap-am-su-khang'],
    createdAt: '2026-12-26',
  },
  [
    moDau,
    {
      slug: 'bai-giang',
      title: 'Bài giảng',
      chapters: [phan19, phan20, phan21, phan22, phan23, phan24, phan25, phan26, phan27, phan28, phan29, phan30],
    },
    phuLuc,
  ],
)
