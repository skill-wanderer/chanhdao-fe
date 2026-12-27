import { createReadingBook } from '../reading-book'
import pham05HoaTangTheGioiPhan1 from './quyen-8-10/pham-05-hoa-tang-the-gioi-phan-1'
import pham05HoaTangTheGioiPhan2 from './quyen-8-10/pham-05-hoa-tang-the-gioi-phan-2'
import pham05HoaTangTheGioiPhan3 from './quyen-8-10/pham-05-hoa-tang-the-gioi-phan-3'
import pham05HoaTangTheGioiPhan4 from './quyen-8-10/pham-05-hoa-tang-the-gioi-phan-4'
import pham05HoaTangTheGioiPhan5 from './quyen-8-10/pham-05-hoa-tang-the-gioi-phan-5'
import pham05HoaTangTheGioiPhan6 from './quyen-8-10/pham-05-hoa-tang-the-gioi-phan-6'
import pham05HoaTangTheGioiPhan7 from './quyen-8-10/pham-05-hoa-tang-the-gioi-phan-7'
import pham05HoaTangTheGioiPhan8 from './quyen-8-10/pham-05-hoa-tang-the-gioi-phan-8'
import pham05HoaTangTheGioiPhan9 from './quyen-8-10/pham-05-hoa-tang-the-gioi-phan-9'
import pham05HoaTangTheGioiPhan10 from './quyen-8-10/pham-05-hoa-tang-the-gioi-phan-10'
import pham05HoaTangTheGioiPhan11 from './quyen-8-10/pham-05-hoa-tang-the-gioi-phan-11'
import pham05HoaTangTheGioiPhan12 from './quyen-8-10/pham-05-hoa-tang-the-gioi-phan-12'
import pham05HoaTangTheGioiPhan13 from './quyen-8-10/pham-05-hoa-tang-the-gioi-phan-13'
import pham05HoaTangTheGioiPhan14 from './quyen-8-10/pham-05-hoa-tang-the-gioi-phan-14'
import pham06TyLoGiaNaPhan1 from './quyen-11/pham-06-ty-lo-gia-na-phan-1'
import pham06TyLoGiaNaPhan2 from './quyen-11/pham-06-ty-lo-gia-na-phan-2'
import pham06TyLoGiaNaPhan3 from './quyen-11/pham-06-ty-lo-gia-na-phan-3'
import hoiHuongCongDuc from './quyen-11/hoi-huong-cong-duc'

export default createReadingBook(
  {
    slug: 'kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-6',
    title: 'Kinh Hoa Nghiêm Giảng Giải – Tập 6',
    excerpt: 'Thế giới Hoa Tạng trang nghiêm và phẩm Tỳ Lô Giá Na.',
    description: 'Hòa thượng Tuyên Hóa giảng giải Kinh Đại Phương Quảng Phật Hoa Nghiêm, tập 6 trong bộ 25 tập, Tỳ kheo Thích Minh Định Việt dịch.',
    thumbnail: '/images/courses/kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-6.jpg',
    instructor: 'Hòa thượng Tuyên Hóa',
    tags: ['kinh-hoa-nghiem', 'tuyen-hoa'],
    createdAt: '2026-12-27',
  },
  [
    {
      slug: 'quyen-8-10',
      title: 'Quyển 8–10',
      chapters: [pham05HoaTangTheGioiPhan1, pham05HoaTangTheGioiPhan2, pham05HoaTangTheGioiPhan3, pham05HoaTangTheGioiPhan4, pham05HoaTangTheGioiPhan5, pham05HoaTangTheGioiPhan6, pham05HoaTangTheGioiPhan7, pham05HoaTangTheGioiPhan8, pham05HoaTangTheGioiPhan9, pham05HoaTangTheGioiPhan10, pham05HoaTangTheGioiPhan11, pham05HoaTangTheGioiPhan12, pham05HoaTangTheGioiPhan13, pham05HoaTangTheGioiPhan14],
    },
    {
      slug: 'quyen-11',
      title: 'Quyển 11',
      chapters: [pham06TyLoGiaNaPhan1, pham06TyLoGiaNaPhan2, pham06TyLoGiaNaPhan3, hoiHuongCongDuc],
    },
  ],
)
