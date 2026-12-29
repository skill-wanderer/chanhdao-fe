import { createReadingBook } from '../reading-book'
import phan1 from './hoi-dap/phan-1'
import phan2 from './hoi-dap/phan-2'
import phan3 from './hoi-dap/phan-3'
import phan4 from './hoi-dap/phan-4'

export default createReadingBook(
  {
    slug: 'tuyen-chon-hoc-phat-van-dap',
    title: 'Tuyển Chọn Học Phật Vấn Đáp',
    excerpt: 'Những câu hỏi đáp chọn lọc từ các buổi khai thị của pháp sư Tịnh Không cho đồng tu học Phật, gồm 4 phần.',
    description: 'Tuyển Chọn Học Phật Vấn Đáp: những câu hỏi của người học Phật và lời giải đáp của pháp sư Tịnh Không, trích lục từ các buổi khai thị vấn đáp.',
    thumbnail: '/images/courses/tuyen-chon-hoc-phat-van-dap.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['van-dap', 'phap-su-tinh-khong'],
    createdAt: '2026-12-29',
  },
  [
    {
      slug: 'hoi-dap',
      title: 'Hỏi đáp',
      chapters: [phan1, phan2, phan3, phan4],
    },
  ],
)
