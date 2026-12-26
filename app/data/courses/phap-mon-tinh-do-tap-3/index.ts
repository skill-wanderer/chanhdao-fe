import { createReadingBook } from '../reading-book'
import { moDau, phuLuc } from '../phap-mon-tinh-do-chung'
import phan31 from './phan-31'
import phan32 from './phan-32'
import phan33 from './phan-33'
import phan34 from './phan-34'
import phan35 from './phan-35'
import phan36 from './phan-36'
import phan37 from './phan-37'

export default createReadingBook(
  {
    slug: 'phap-mon-tinh-do-tap-3',
    title: 'Pháp Môn Tịnh Độ – Tập 3',
    excerpt: 'Bài giảng Pháp môn Tịnh Độ Phần 31 – 37 của Cố Hòa thượng Thích Giác Khang tại Tịnh xá Ngọc Vân, từ cuối năm 2012 đến tháng 3/2013: những buổi giảng cuối cùng và lời kết.',
    description: 'Pháp Môn Tịnh Độ – Tập 3: Bài giảng Pháp môn Tịnh Độ Phần 31 – 37 của Cố Hòa thượng Thích Giác Khang tại Tịnh xá Ngọc Vân, từ cuối năm 2012 đến tháng 3/2013: những buổi giảng cuối cùng và lời kết. Nhóm Pháp Âm Sư Khang gõ lại từ audio (2024). Sách gồm Lời Ngỏ, Lời Nói Đầu, 7 bài giảng (Phần 31 – 37) và phụ lục: 7 câu hỏi tìm hiểu về pháp môn Tịnh Độ, Quán Vô Thường – Vô Ngã, vài nét về cuộc đời Sư Thích Giác Khang, Khai Thị & Phát Nguyện Vãng Sanh.',
    thumbnail: '/images/courses/phap-mon-tinh-do-tap-3.jpg',
    instructor: 'Cố Hòa thượng Thích Giác Khang',
    tags: ['tinh-do', 'niem-phat', 'thich-giac-khang', 'phap-am-su-khang'],
    createdAt: '2026-12-26',
  },
  [
    moDau,
    {
      slug: 'bai-giang',
      title: 'Bài giảng',
      chapters: [phan31, phan32, phan33, phan34, phan35, phan36, phan37],
    },
    phuLuc,
  ],
)
