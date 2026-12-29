import { createReadingBook } from '../reading-book'
import ky64 from './nam-2007/ky-64'
import ky65 from './nam-2007/ky-65'
import ky67 from './nam-2007/ky-67'
import ky76 from './nam-2007/ky-76'
import ky81 from './nam-2007/ky-81'
import ky83 from './nam-2007/ky-83'
import ky87 from './nam-2007/ky-87'
import ky89 from './nam-2008/ky-89'
import ky91 from './nam-2008/ky-91'
import ky92 from './nam-2008/ky-92'
import ky94 from './nam-2008/ky-94'
import ky95 from './nam-2008/ky-95'
import ky99 from './nam-2008/ky-99'
import ky103 from './nam-2008/ky-103'
import ky104 from './nam-2008/ky-104'
import ky105 from './nam-2008/ky-105'
import ky106 from './nam-2008/ky-106'
import ky107 from './nam-2009/ky-107'
import ky108 from './nam-2009/ky-108'
import ky109 from './nam-2009/ky-109'
import ky110 from './nam-2009/ky-110'

export default createReadingBook(
  {
    slug: 'van-dap-hoc-phat-tinh-khong-quyen-4',
    title: 'Vấn Đáp Học Phật – Quyển 4',
    excerpt: 'Pháp sư Tịnh Không trả lời câu hỏi của đồng tu học Phật, kỳ 64–110, từ tháng 2/2007 đến tháng 1/2009.',
    description: 'Vấn Đáp Học Phật – Quyển 4: kỳ 64–110 của các buổi pháp sư Tịnh Không giải đáp thắc mắc cho đồng tu tại Hiệp hội giáo dục Phật-đà Hồng Kông, từ tháng 2/2007 đến tháng 1/2009. Một số kỳ do Ban biên dịch Pháp Âm Tuyên Lưu chuyển ngữ.',
    thumbnail: '/images/courses/van-dap-hoc-phat-tinh-khong.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['van-dap', 'phap-su-tinh-khong'],
    createdAt: '2026-12-29',
  },
  [
    {
      slug: 'nam-2007',
      title: 'Năm 2007',
      chapters: [ky64, ky65, ky67, ky76, ky81, ky83, ky87],
    },
    {
      slug: 'nam-2008',
      title: 'Năm 2008',
      chapters: [ky89, ky91, ky92, ky94, ky95, ky99, ky103, ky104, ky105, ky106],
    },
    {
      slug: 'nam-2009',
      title: 'Năm 2009',
      chapters: [ky107, ky108, ky109, ky110],
    },
  ],
)
