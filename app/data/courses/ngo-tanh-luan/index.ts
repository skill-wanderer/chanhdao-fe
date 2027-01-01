import { createReadingBook } from '../reading-book'
import thayLoiTua from './ngo-tanh-luan/thay-loi-tua'
import ngoTanhLuanNghiaIXvi from './ngo-tanh-luan/ngo-tanh-luan-nghia-i-xvi'
import ngoTanhLuanNghiaXviiXxxii from './ngo-tanh-luan/ngo-tanh-luan-nghia-xvii-xxxii'
import banDemNamCanhKietGiaPhuToa from './ngo-tanh-luan/ban-dem-nam-canh-kiet-gia-phu-toa'

export default createReadingBook(
  {
    slug: 'ngo-tanh-luan',
    title: 'Ngộ Tánh Luận',
    excerpt: 'Luận về tỏ ngộ bổn tâm tự tánh, tương truyền của Tổ Bồ Đề Đạt Ma, có chú giải.',
    description: 'Ngộ Tánh Luận, nguyên tác Tổ Bồ Đề Đạt Ma, Hòa thượng Thích Trí Tịnh dịch và chú giải. Trích từ Trí Tịnh Toàn Tập.',
    thumbnail: '/images/courses/ngo-tanh-luan.jpg',
    instructor: 'Hòa thượng Thích Trí Tịnh',
    tags: ['thien-tong', 'thich-tri-tinh', 'tri-tinh-toan-tap'],
    createdAt: '2027-01-01',
  },
  [
    {
      slug: 'ngo-tanh-luan',
      title: 'Ngộ Tánh Luận',
      chapters: [thayLoiTua, ngoTanhLuanNghiaIXvi, ngoTanhLuanNghiaXviiXxxii, banDemNamCanhKietGiaPhuToa],
    },
  ],
)
