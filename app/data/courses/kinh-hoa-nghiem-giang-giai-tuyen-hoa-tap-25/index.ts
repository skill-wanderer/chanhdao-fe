import { createReadingBook } from '../reading-book'
import loiTua from './mo-dau/loi-tua'
import phamPhoHienHanhNguyenPhan1 from './quyen-81/pham-pho-hien-hanh-nguyen-phan-1'
import phamPhoHienHanhNguyenPhan2 from './quyen-81/pham-pho-hien-hanh-nguyen-phan-2'
import phamPhoHienHanhNguyenPhan3 from './quyen-81/pham-pho-hien-hanh-nguyen-phan-3'
import phamPhoHienHanhNguyenPhan4 from './quyen-81/pham-pho-hien-hanh-nguyen-phan-4'
import phamPhoHienHanhNguyenPhan5 from './quyen-81/pham-pho-hien-hanh-nguyen-phan-5'
import phamPhoHienHanhNguyenPhan6 from './quyen-81/pham-pho-hien-hanh-nguyen-phan-6'
import phamPhoHienHanhNguyenPhan7 from './quyen-81/pham-pho-hien-hanh-nguyen-phan-7'
import phamPhoHienHanhNguyenPhan8 from './quyen-81/pham-pho-hien-hanh-nguyen-phan-8'
import phamPhoHienHanhNguyenPhan9 from './quyen-81/pham-pho-hien-hanh-nguyen-phan-9'
import phamPhoHienHanhNguyenPhan10 from './quyen-81/pham-pho-hien-hanh-nguyen-phan-10'
import phamPhoHienHanhNguyenPhan11 from './quyen-81/pham-pho-hien-hanh-nguyen-phan-11'
import phamPhoHienHanhNguyenPhan12 from './quyen-81/pham-pho-hien-hanh-nguyen-phan-12'
import phamPhoHienHanhNguyenPhan13 from './quyen-81/pham-pho-hien-hanh-nguyen-phan-13'
import hoiHuongCongDuc from './quyen-81/hoi-huong-cong-duc'

export default createReadingBook(
  {
    slug: 'kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-25',
    title: 'Kinh Hoa Nghiêm Giảng Giải – Tập 25',
    excerpt: 'Quyển 81, phẩm Phổ Hiền Hạnh Nguyện: các hạnh nguyện rộng lớn của Bồ Tát Phổ Hiền, khép lại bộ kinh.',
    description: 'Hòa thượng Tuyên Hóa giảng giải Kinh Đại Phương Quảng Phật Hoa Nghiêm, tập 25 trong bộ 25 tập, Tỳ kheo Thích Minh Định Việt dịch.',
    thumbnail: '/images/courses/kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-25.jpg',
    instructor: 'Hòa thượng Tuyên Hóa',
    tags: ['kinh-hoa-nghiem', 'tuyen-hoa'],
    createdAt: '2026-12-27',
  },
  [
    {
      slug: 'mo-dau',
      title: 'Mở đầu',
      chapters: [loiTua],
    },
    {
      slug: 'quyen-81',
      title: 'Quyển 81',
      chapters: [phamPhoHienHanhNguyenPhan1, phamPhoHienHanhNguyenPhan2, phamPhoHienHanhNguyenPhan3, phamPhoHienHanhNguyenPhan4, phamPhoHienHanhNguyenPhan5, phamPhoHienHanhNguyenPhan6, phamPhoHienHanhNguyenPhan7, phamPhoHienHanhNguyenPhan8, phamPhoHienHanhNguyenPhan9, phamPhoHienHanhNguyenPhan10, phamPhoHienHanhNguyenPhan11, phamPhoHienHanhNguyenPhan12, phamPhoHienHanhNguyenPhan13, hoiHuongCongDuc],
    },
  ],
)
