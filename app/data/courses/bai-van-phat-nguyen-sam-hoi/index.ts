import { createReadingBook } from '../reading-book'
import baiVan from './sam-hoi/bai-van'

export default createReadingBook(
  {
    slug: 'bai-van-phat-nguyen-sam-hoi',
    title: 'Bài Văn Phát Nguyện Sám Hối Với Tất Cả Oan Gia Trái Chủ',
    excerpt: 'Bài văn sám hối, xin lỗi oan gia trái chủ nhiều đời và phát nguyện niệm Phật cầu vãng sanh.',
    description: 'Bài văn phát nguyện sám hối với tất cả oan gia trái chủ của lão pháp sư Tịnh Không: lời xin lỗi, sám hối và phát nguyện đoạn ác tu thiện, niệm Phật cầu vãng sanh.',
    thumbnail: '/images/courses/bai-van-phat-nguyen-sam-hoi.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['sam-hoi', 'tinh-do', 'phap-su-tinh-khong'],
    createdAt: '2026-12-29',
  },
  [
    {
      slug: 'sam-hoi',
      title: 'Sám hối phát nguyện',
      chapters: [baiVan],
    },
  ],
)
