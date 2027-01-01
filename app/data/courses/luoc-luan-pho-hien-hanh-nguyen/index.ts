import { createReadingBook } from '../reading-book'
import yNghia from './luoc-luan/y-nghia'
import luanQuan from './luoc-luan/luan-quan'

export default createReadingBook(
  {
    slug: 'luoc-luan-pho-hien-hanh-nguyen',
    title: 'Lược Luận Phổ Hiền Hạnh Nguyện',
    excerpt: 'Ý nghĩa và phép quán hạnh nguyện Phổ Hiền trong pháp hội Hoa Nghiêm.',
    description: 'Bài luận ngắn của Hòa thượng Thích Trí Tịnh về hạnh nguyện của Bồ tát Phổ Hiền trong kinh Hoa Nghiêm. Trích từ Trí Tịnh Toàn Tập.',
    thumbnail: '/images/courses/luoc-luan-pho-hien-hanh-nguyen.jpg',
    instructor: 'Hòa thượng Thích Trí Tịnh',
    tags: ['kinh-hoa-nghiem', 'thich-tri-tinh', 'tri-tinh-toan-tap'],
    createdAt: '2027-01-01',
  },
  [
    {
      slug: 'luoc-luan',
      title: 'Lược luận',
      chapters: [yNghia, luanQuan],
    },
  ],
)
