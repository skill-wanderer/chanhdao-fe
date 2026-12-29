import { createReadingBook } from '../reading-book'
import ky22 from './nam-2005/ky-22'
import ky23 from './nam-2005/ky-23'
import ky24 from './nam-2006/ky-24'
import ky25 from './nam-2006/ky-25'
import ky26 from './nam-2006/ky-26'
import ky27 from './nam-2006/ky-27'
import ky28 from './nam-2006/ky-28'
import ky29 from './nam-2006/ky-29'
import ky30 from './nam-2006/ky-30'
import ky31 from './nam-2006/ky-31'
import ky32 from './nam-2006/ky-32'
import ky33 from './nam-2006/ky-33'
import ky34 from './nam-2006/ky-34'
import ky35 from './nam-2006/ky-35'
import ky36 from './nam-2006/ky-36'
import ky37 from './nam-2006/ky-37'
import ky38 from './nam-2006/ky-38'
import ky39 from './nam-2006/ky-39'
import ky40 from './nam-2006/ky-40'
import ky41 from './nam-2006/ky-41'
import ky42 from './nam-2006/ky-42'

export default createReadingBook(
  {
    slug: 'van-dap-hoc-phat-tinh-khong-quyen-2',
    title: 'Vấn Đáp Học Phật – Quyển 2',
    excerpt: 'Pháp sư Tịnh Không trả lời câu hỏi của đồng tu học Phật, kỳ 22–42, từ tháng 12/2005 đến tháng 7/2006.',
    description: 'Vấn Đáp Học Phật – Quyển 2: kỳ 22–42 của các buổi pháp sư Tịnh Không giải đáp thắc mắc cho đồng tu tại Hiệp hội giáo dục Phật-đà Hồng Kông, từ tháng 12/2005 đến tháng 7/2006. Một số kỳ do Ban biên dịch Pháp Âm Tuyên Lưu chuyển ngữ.',
    thumbnail: '/images/courses/van-dap-hoc-phat-tinh-khong.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['van-dap', 'phap-su-tinh-khong'],
    createdAt: '2026-12-29',
  },
  [
    {
      slug: 'nam-2005',
      title: 'Năm 2005',
      chapters: [ky22, ky23],
    },
    {
      slug: 'nam-2006',
      title: 'Năm 2006',
      chapters: [ky24, ky25, ky26, ky27, ky28, ky29, ky30, ky31, ky32, ky33, ky34, ky35, ky36, ky37, ky38, ky39, ky40, ky41, ky42],
    },
  ],
)
