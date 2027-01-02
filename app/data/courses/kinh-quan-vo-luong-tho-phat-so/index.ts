import { createReadingBook } from '../reading-book'
import loiTua from './kinh-quan-vo-luong-tho-phat-so/loi-tua'
import phatThuyetQuanVoLuongThoKinhSo from './kinh-quan-vo-luong-tho-phat-so/phat-thuyet-quan-vo-luong-tho-kinh-so'
import iPhanTu from './kinh-quan-vo-luong-tho-phat-so/i-phan-tu'
import iiPhanChanhTong from './kinh-quan-vo-luong-tho-phat-so/ii-phan-chanh-tong'
import muoiSauPhepQuan from './kinh-quan-vo-luong-tho-phat-so/muoi-sau-phep-quan'
import iiiPhanLuuThong from './kinh-quan-vo-luong-tho-phat-so/iii-phan-luu-thong'

export default createReadingBook(
  {
    slug: 'kinh-quan-vo-luong-tho-phat-so',
    title: 'Kinh Quán Vô Lượng Thọ Phật Sớ',
    excerpt: 'Lời sớ giải kinh Quán Vô Lượng Thọ, trích từ sớ của ba vị tổ sư Tịnh Độ.',
    description: 'Hòa thượng Thích Thiền Tâm trích lục lời sớ của các tổ Thiên Thai, Thiện Đạo và Nguyên Chiếu để giải kinh Quán Vô Lượng Thọ. Bản in giảng tám trong mười sáu phép quán.',
    thumbnail: '/images/courses/kinh-quan-vo-luong-tho-phat-so.jpg',
    instructor: 'Hòa thượng Thích Thiền Tâm',
    tags: ['kinh', 'tinh-do', 'thich-thien-tam'],
    createdAt: '2027-01-03',
  },
  [
    {
      slug: 'kinh-quan-vo-luong-tho-phat-so',
      title: 'Kinh Quán Vô Lượng Thọ Phật Sớ',
      chapters: [loiTua, phatThuyetQuanVoLuongThoKinhSo, iPhanTu, iiPhanChanhTong, muoiSauPhepQuan, iiiPhanLuuThong],
    },
  ],
)
