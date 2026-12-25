import { createReadingBook } from '../reading-book'
import tap1 from './bai-giang/tap-1'
import tap2 from './bai-giang/tap-2'
import tap3 from './bai-giang/tap-3'
import tap4 from './bai-giang/tap-4'
import tap5 from './bai-giang/tap-5'
import tap6 from './bai-giang/tap-6'
import tap7 from './bai-giang/tap-7'
import tap8 from './bai-giang/tap-8'

export default createReadingBook(
  {
    slug: 'dai-the-chi-bo-tat-niem-phat-vien-thong-chuong',
    title: 'Đại Thế Chí Bồ Tát Niệm Phật Viên Thông Chương',
    excerpt: 'Pháp sư Tịnh Không giảng chương Đại Thế Chí Bồ Tát Niệm Phật Viên Thông trong kinh Thủ Lăng Nghiêm, 8 tập; Hạnh Chơn và Liên Hải chuyển ngữ.',
    description: 'Đại Thế Chí Bồ Tát Niệm Phật Viên Thông Chương: 8 tập giảng của pháp sư Tịnh Không về pháp môn niệm Phật trong kinh Thủ Lăng Nghiêm. Hạnh Chơn chuyển ngữ tập 1–6, Liên Hải chuyển ngữ tập 7–8; Minh Tâm và Bình Minh biên tập.',
    thumbnail: '/images/courses/dai-the-chi-bo-tat-niem-phat-vien-thong-chuong.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['kinh-lang-nghiem', 'tinh-do', 'niem-phat', 'phap-su-tinh-khong'],
    createdAt: '2026-12-25',
  },
  [
    {
      slug: 'bai-giang',
      title: 'Các tập giảng',
      chapters: [tap1, tap2, tap3, tap4, tap5, tap6, tap7, tap8],
    },
  ],
)
