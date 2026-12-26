import { createReadingBook } from '../reading-book'
import { moDau, phuLuc } from '../phap-mon-tinh-do-chung'
import phan1 from './phan-1'
import phan2 from './phan-2'
import phan3 from './phan-3'
import phan4 from './phan-4'
import phan5 from './phan-5'
import phan6 from './phan-6'
import phan7 from './phan-7'
import phan8 from './phan-8'
import phan9 from './phan-9'
import phan10 from './phan-10'
import phan11 from './phan-11'
import phan12 from './phan-12'
import phan13 from './phan-13'
import phan14 from './phan-14'
import phan15 from './phan-15'
import phan16 from './phan-16'
import phan17 from './phan-17'
import phan18 from './phan-18'

export default createReadingBook(
  {
    slug: 'phap-mon-tinh-do-tap-1',
    title: 'Pháp Môn Tịnh Độ – Tập 1',
    excerpt: 'Bài giảng Pháp môn Tịnh Độ Phần 1 – 18 của Cố Hòa thượng Thích Giác Khang tại Chùa Phước Thành (Trà Vinh) và Tịnh xá Ngọc Vân, từ tháng 8/2009 đến đầu năm Nhâm Thìn (2012).',
    description: 'Pháp Môn Tịnh Độ – Tập 1: Bài giảng Pháp môn Tịnh Độ Phần 1 – 18 của Cố Hòa thượng Thích Giác Khang tại Chùa Phước Thành (Trà Vinh) và Tịnh xá Ngọc Vân, từ tháng 8/2009 đến đầu năm Nhâm Thìn (2012). Nhóm Pháp Âm Sư Khang gõ lại từ audio (2024). Sách gồm Lời Ngỏ, Lời Nói Đầu, 18 bài giảng (Phần 1 – 18) và phụ lục: 7 câu hỏi tìm hiểu về pháp môn Tịnh Độ, Quán Vô Thường – Vô Ngã, vài nét về cuộc đời Sư Thích Giác Khang, Khai Thị & Phát Nguyện Vãng Sanh.',
    thumbnail: '/images/courses/phap-mon-tinh-do-tap-1.jpg',
    instructor: 'Cố Hòa thượng Thích Giác Khang',
    tags: ['tinh-do', 'niem-phat', 'thich-giac-khang', 'phap-am-su-khang'],
    createdAt: '2026-12-26',
  },
  [
    moDau,
    {
      slug: 'bai-giang',
      title: 'Bài giảng',
      chapters: [phan1, phan2, phan3, phan4, phan5, phan6, phan7, phan8, phan9, phan10, phan11, phan12, phan13, phan14, phan15, phan16, phan17, phan18],
    },
    phuLuc,
  ],
)
