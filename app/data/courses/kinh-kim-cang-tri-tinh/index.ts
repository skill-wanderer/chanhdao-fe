import { createReadingBook } from '../reading-book'
import nghiThucTruocKhiTungKinh from './dich-nghia/nghi-thuc-truoc-khi-tung-kinh'
import phatNoiKinhKimCang from './dich-nghia/phat-noi-kinh-kim-cang'
import tamKinhVaHoiHuong from './dich-nghia/tam-kinh-va-hoi-huong'
import nghiThucDichAm from './dich-am/nghi-thuc-dich-am'
import phatThuyetKimCangKinh from './dich-am/phat-thuyet-kim-cang-kinh'
import tamKinhDichAm from './dich-am/tam-kinh-dich-am'

export default createReadingBook(
  {
    slug: 'kinh-kim-cang-tri-tinh',
    title: 'Kinh Kim Cang',
    excerpt: 'Kinh Kim Cang Bát Nhã Ba La Mật do Hòa thượng Thích Trí Tịnh Việt dịch, dùng để trì tụng: nghi thức trước khi tụng, chánh kinh, Tâm Kinh và hồi hướng, có cả phần dịch nghĩa và phần âm Hán Việt.',
    description: 'Kinh Kim Cang Bát Nhã Ba La Mật do Hòa thượng Thích Trí Tịnh Việt dịch, dùng để trì tụng: nghi thức trước khi tụng, chánh kinh, Tâm Kinh và hồi hướng, có cả phần dịch nghĩa và phần âm Hán Việt.',
    thumbnail: '/images/courses/kinh-kim-cang-tri-tinh.jpg',
    instructor: 'Hòa thượng Thích Trí Tịnh',
    tags: ['kinh-kim-cang', 'bat-nha'],
  },
  [
    {
      slug: 'dich-nghia',
      title: 'Phần dịch nghĩa',
      chapters: [
        nghiThucTruocKhiTungKinh,
        phatNoiKinhKimCang,
        tamKinhVaHoiHuong,
      ],
    },
    {
      slug: 'dich-am',
      title: 'Phần dịch âm',
      chapters: [
        nghiThucDichAm,
        phatThuyetKimCangKinh,
        tamKinhDichAm,
      ],
    },
  ],
)
