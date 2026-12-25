import { createReadingBook } from '../reading-book'
import tap1 from './bai-giang/tap-1'
import tap2 from './bai-giang/tap-2'
import tap3 from './bai-giang/tap-3'
import tap4 from './bai-giang/tap-4'
import tap5 from './bai-giang/tap-5'
import tap6 from './bai-giang/tap-6'
import tap7 from './bai-giang/tap-7'
import tap8 from './bai-giang/tap-8'
import tap9 from './bai-giang/tap-9'
import tap10 from './bai-giang/tap-10'
import tap11 from './bai-giang/tap-11'
import tap12 from './bai-giang/tap-12'
import tap13 from './bai-giang/tap-13'
import tap14 from './bai-giang/tap-14'
import tap15 from './bai-giang/tap-15'
import tap16 from './bai-giang/tap-16'
import tap17 from './bai-giang/tap-17'
import tap18 from './bai-giang/tap-18'

export default createReadingBook(
  {
    slug: 'quan-the-am-bo-tat-nhi-can-vien-thong-chuong',
    title: 'Quán Thế Âm Bồ Tát Nhĩ Căn Viên Thông Chương',
    excerpt: 'Pháp sư Tịnh Không giảng chương Quán Thế Âm Bồ Tát Nhĩ Căn Viên Thông trong kinh Thủ Lăng Nghiêm, 18 tập; Hạnh Chơn và Liên Hải chuyển ngữ.',
    description: 'Kinh Thủ Lăng Nghiêm – Quán Thế Âm Bồ Tát Nhĩ Căn Viên Thông Chương: 18 tập giảng của pháp sư Tịnh Không. Hạnh Chơn chuyển ngữ tập 1–10, Liên Hải chuyển ngữ tập 11–18; Minh Tâm, Bình Minh và Nguyên Tâm biên tập.',
    thumbnail: '/images/courses/quan-the-am-bo-tat-nhi-can-vien-thong-chuong.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['kinh-lang-nghiem', 'quan-am', 'phap-su-tinh-khong'],
    createdAt: '2026-12-25',
  },
  [
    {
      slug: 'bai-giang',
      title: 'Các tập giảng',
      chapters: [tap1, tap2, tap3, tap4, tap5, tap6, tap7, tap8, tap9, tap10, tap11, tap12, tap13, tap14, tap15, tap16, tap17, tap18],
    },
  ],
)
