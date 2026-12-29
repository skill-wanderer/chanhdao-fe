import { createReadingBook } from '../reading-book'
import ky1 from './nam-2004/ky-1'
import ky2 from './nam-2004/ky-2'
import ky3 from './nam-2004/ky-3'
import ky4 from './nam-2004/ky-4'
import ky5 from './nam-2005/ky-5'
import ky6 from './nam-2005/ky-6'
import ky7 from './nam-2005/ky-7'
import ky8 from './nam-2005/ky-8'
import ky9 from './nam-2005/ky-9'
import ky10 from './nam-2005/ky-10'
import ky11 from './nam-2005/ky-11'
import ky12 from './nam-2005/ky-12'
import ky13 from './nam-2005/ky-13'
import ky14 from './nam-2005/ky-14'
import ky15 from './nam-2005/ky-15'
import ky16 from './nam-2005/ky-16'
import ky17 from './nam-2005/ky-17'
import ky18 from './nam-2005/ky-18'
import ky19 from './nam-2005/ky-19'
import ky20 from './nam-2005/ky-20'
import ky21 from './nam-2005/ky-21'

export default createReadingBook(
  {
    slug: 'van-dap-hoc-phat-tinh-khong-quyen-1',
    title: 'Vấn Đáp Học Phật – Quyển 1',
    excerpt: 'Pháp sư Tịnh Không trả lời câu hỏi của đồng tu học Phật, kỳ 1–21, từ tháng 7/2004 đến tháng 12/2005.',
    description: 'Vấn Đáp Học Phật – Quyển 1: kỳ 1–21 của các buổi pháp sư Tịnh Không giải đáp thắc mắc cho đồng tu tại Hiệp hội giáo dục Phật-đà Hồng Kông, từ tháng 7/2004 đến tháng 12/2005.',
    thumbnail: '/images/courses/van-dap-hoc-phat-tinh-khong.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['van-dap', 'phap-su-tinh-khong'],
    createdAt: '2026-12-29',
  },
  [
    {
      slug: 'nam-2004',
      title: 'Năm 2004',
      chapters: [ky1, ky2, ky3, ky4],
    },
    {
      slug: 'nam-2005',
      title: 'Năm 2005',
      chapters: [ky5, ky6, ky7, ky8, ky9, ky10, ky11, ky12, ky13, ky14, ky15, ky16, ky17, ky18, ky19, ky20, ky21],
    },
  ],
)
