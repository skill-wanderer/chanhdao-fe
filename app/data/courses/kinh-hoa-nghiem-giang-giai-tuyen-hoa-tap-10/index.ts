import { createReadingBook } from '../reading-book'
import pham18MinhPhapPhan1 from './quyen-18/pham-18-minh-phap-phan-1'
import pham18MinhPhapPhan2 from './quyen-18/pham-18-minh-phap-phan-2'
import pham18MinhPhapPhan3 from './quyen-18/pham-18-minh-phap-phan-3'
import pham18MinhPhapPhan4 from './quyen-18/pham-18-minh-phap-phan-4'
import pham18MinhPhapPhan5 from './quyen-18/pham-18-minh-phap-phan-5'
import pham18MinhPhapPhan6 from './quyen-18/pham-18-minh-phap-phan-6'
import pham19LenCungTroiDaMa from './quyen-18/pham-19-len-cung-troi-da-ma'
import pham20KeKhenNgoiTrongCungDaMaPhan1 from './quyen-19/pham-20-ke-khen-ngoi-trong-cung-da-ma-phan-1'
import pham20KeKhenNgoiTrongCungDaMaPhan2 from './quyen-19/pham-20-ke-khen-ngoi-trong-cung-da-ma-phan-2'
import pham20KeKhenNgoiTrongCungDaMaPhan3 from './quyen-19/pham-20-ke-khen-ngoi-trong-cung-da-ma-phan-3'
import pham21ThapHanhPhan1 from './quyen-19/pham-21-thap-hanh-phan-1'
import pham21ThapHanhPhan2 from './quyen-19/pham-21-thap-hanh-phan-2'
import pham21ThapHanhPhan3 from './quyen-19/pham-21-thap-hanh-phan-3'
import pham21ThapHanhPhan4 from './quyen-19/pham-21-thap-hanh-phan-4'
import pham21ThapHanhPhan5 from './quyen-19/pham-21-thap-hanh-phan-5'
import pham21ThapHanhPhan6 from './quyen-19/pham-21-thap-hanh-phan-6'
import pham21ThapHanhPhan7 from './quyen-19/pham-21-thap-hanh-phan-7'
import pham21ThapHanhPhan8 from './quyen-19/pham-21-thap-hanh-phan-8'
import pham21ThapHanhPhan9 from './quyen-19/pham-21-thap-hanh-phan-9'
import pham21ThapHanhPhan10 from './quyen-19/pham-21-thap-hanh-phan-10'
import hoiHuongCongDuc from './quyen-19/hoi-huong-cong-duc'

export default createReadingBook(
  {
    slug: 'kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-10',
    title: 'Kinh Hoa Nghiêm Giảng Giải – Tập 10',
    excerpt: 'Phẩm Minh Pháp, pháp hội trên cung trời Dạ Ma và mười hạnh của Bồ Tát.',
    description: 'Hòa thượng Tuyên Hóa giảng giải Kinh Đại Phương Quảng Phật Hoa Nghiêm, tập 10 trong bộ 25 tập, Tỳ kheo Thích Minh Định Việt dịch.',
    thumbnail: '/images/courses/kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-10.jpg',
    instructor: 'Hòa thượng Tuyên Hóa',
    tags: ['kinh-hoa-nghiem', 'tuyen-hoa'],
    createdAt: '2026-12-27',
  },
  [
    {
      slug: 'quyen-18',
      title: 'Quyển 18',
      chapters: [pham18MinhPhapPhan1, pham18MinhPhapPhan2, pham18MinhPhapPhan3, pham18MinhPhapPhan4, pham18MinhPhapPhan5, pham18MinhPhapPhan6, pham19LenCungTroiDaMa],
    },
    {
      slug: 'quyen-19',
      title: 'Quyển 19',
      chapters: [pham20KeKhenNgoiTrongCungDaMaPhan1, pham20KeKhenNgoiTrongCungDaMaPhan2, pham20KeKhenNgoiTrongCungDaMaPhan3, pham21ThapHanhPhan1, pham21ThapHanhPhan2, pham21ThapHanhPhan3, pham21ThapHanhPhan4, pham21ThapHanhPhan5, pham21ThapHanhPhan6, pham21ThapHanhPhan7, pham21ThapHanhPhan8, pham21ThapHanhPhan9, pham21ThapHanhPhan10, hoiHuongCongDuc],
    },
  ],
)
