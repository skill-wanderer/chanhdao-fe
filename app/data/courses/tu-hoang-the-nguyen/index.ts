import { createReadingBook } from '../reading-book'
import chungSanhVoBienTheNguyenDo from './tu-hoang-the-nguyen/chung-sanh-vo-bien-the-nguyen-do'
import phienNaoVoTanTheNguyenDoan from './tu-hoang-the-nguyen/phien-nao-vo-tan-the-nguyen-doan'
import phapMonVoLuongTheNguyenHoc from './tu-hoang-the-nguyen/phap-mon-vo-luong-the-nguyen-hoc'
import phatDaoVoThuongTheNguyenThanh from './tu-hoang-the-nguyen/phat-dao-vo-thuong-the-nguyen-thanh'

export default createReadingBook(
  {
    slug: 'tu-hoang-the-nguyen',
    title: 'Tứ Hoằng Thệ Nguyện',
    excerpt: 'Bốn lời thệ nguyện rộng lớn của người phát tâm Bồ đề: độ sanh, đoạn phiền não, học pháp môn và thành Phật đạo.',
    description: 'Hòa thượng Thích Trí Tịnh giảng giải bốn lời thệ nguyện rộng lớn của người tu học Phật. Trích từ Trí Tịnh Toàn Tập.',
    thumbnail: '/images/courses/tu-hoang-the-nguyen.jpg',
    instructor: 'Hòa thượng Thích Trí Tịnh',
    tags: ['khai-thi', 'thich-tri-tinh', 'tri-tinh-toan-tap'],
    createdAt: '2027-01-01',
  },
  [
    {
      slug: 'tu-hoang-the-nguyen',
      title: 'Tứ hoằng thệ nguyện',
      chapters: [chungSanhVoBienTheNguyenDo, phienNaoVoTanTheNguyenDoan, phapMonVoLuongTheNguyenHoc, phatDaoVoThuongTheNguyenThanh],
    },
  ],
)
