import { createReadingBook } from '../reading-book'
import ky43 from './nam-2006/ky-43'
import ky44 from './nam-2006/ky-44'
import ky45 from './nam-2006/ky-45'
import ky46 from './nam-2006/ky-46'
import ky47 from './nam-2006/ky-47'
import ky48 from './nam-2006/ky-48'
import ky49 from './nam-2006/ky-49'
import ky50 from './nam-2006/ky-50'
import ky51 from './nam-2006/ky-51'
import ky52 from './nam-2006/ky-52'
import ky53 from './nam-2006/ky-53'
import ky54 from './nam-2006/ky-54'
import ky55 from './nam-2006/ky-55'
import ky56 from './nam-2006/ky-56'
import ky57 from './nam-2006/ky-57'
import ky58 from './nam-2006/ky-58'
import ky59 from './nam-2007/ky-59'
import ky60 from './nam-2007/ky-60'
import ky61 from './nam-2007/ky-61'
import ky62 from './nam-2007/ky-62'
import ky63 from './nam-2007/ky-63'

export default createReadingBook(
  {
    slug: 'van-dap-hoc-phat-tinh-khong-quyen-3',
    title: 'Vấn Đáp Học Phật – Quyển 3',
    excerpt: 'Pháp sư Tịnh Không trả lời câu hỏi của đồng tu học Phật, kỳ 43–63, từ tháng 8/2006 đến tháng 2/2007.',
    description: 'Vấn Đáp Học Phật – Quyển 3: kỳ 43–63 của các buổi pháp sư Tịnh Không giải đáp thắc mắc cho đồng tu tại Hiệp hội giáo dục Phật-đà Hồng Kông, từ tháng 8/2006 đến tháng 2/2007. Một số kỳ do Ban biên dịch Pháp Âm Tuyên Lưu chuyển ngữ.',
    thumbnail: '/images/courses/van-dap-hoc-phat-tinh-khong.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['van-dap', 'phap-su-tinh-khong'],
    createdAt: '2026-12-29',
  },
  [
    {
      slug: 'nam-2006',
      title: 'Năm 2006',
      chapters: [ky43, ky44, ky45, ky46, ky47, ky48, ky49, ky50, ky51, ky52, ky53, ky54, ky55, ky56, ky57, ky58],
    },
    {
      slug: 'nam-2007',
      title: 'Năm 2007',
      chapters: [ky59, ky60, ky61, ky62, ky63],
    },
  ],
)
