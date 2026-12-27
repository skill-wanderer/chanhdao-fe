import { createReadingBook } from '../reading-book'
import pham38LiaTheGianPhan1 from './quyen-55/pham-38-lia-the-gian-phan-1'
import traLoiPhapThapHoiHuongPhan1 from './quyen-55/tra-loi-phap-thap-hoi-huong-phan-1'
import traLoiPhapThapHoiHuongPhan2 from './quyen-55/tra-loi-phap-thap-hoi-huong-phan-2'
import pham38LiaTheGianPhan2 from './quyen-56/pham-38-lia-the-gian-phan-2'
import pham38LiaTheGianPhan3 from './quyen-56/pham-38-lia-the-gian-phan-3'
import pham38LiaTheGianPhan4 from './quyen-56/pham-38-lia-the-gian-phan-4'
import pham38LiaTheGianPhan5 from './quyen-56/pham-38-lia-the-gian-phan-5'
import pham38LiaTheGianPhan6 from './quyen-56/pham-38-lia-the-gian-phan-6'
import pham38LiaTheGianPhan7 from './quyen-57/pham-38-lia-the-gian-phan-7'
import pham38LiaTheGianPhan8 from './quyen-57/pham-38-lia-the-gian-phan-8'
import pham38LiaTheGianPhan9 from './quyen-57/pham-38-lia-the-gian-phan-9'
import pham38LiaTheGianPhan10 from './quyen-57/pham-38-lia-the-gian-phan-10'
import traLoiPhapNhanVienCuuCanhBacDangGiac from './quyen-57/tra-loi-phap-nhan-vien-cuu-canh-bac-dang-giac'
import pham38LiaTheGianPhan11 from './quyen-58/pham-38-lia-the-gian-phan-11'
import pham38LiaTheGianPhan12 from './quyen-58/pham-38-lia-the-gian-phan-12'
import pham38LiaTheGianPhan13 from './quyen-58/pham-38-lia-the-gian-phan-13'
import pham38LiaTheGianPhan14 from './quyen-58/pham-38-lia-the-gian-phan-14'
import pham38LiaTheGianPhan15 from './quyen-58/pham-38-lia-the-gian-phan-15'
import pham38LiaTheGianPhan16 from './quyen-58/pham-38-lia-the-gian-phan-16'
import traLoiPhapQuaDungVienManBacDieuGiac from './quyen-58/tra-loi-phap-qua-dung-vien-man-bac-dieu-giac'
import pham38LiaTheGianPhan17 from './quyen-59/pham-38-lia-the-gian-phan-17'
import pham38LiaTheGianPhan18 from './quyen-59/pham-38-lia-the-gian-phan-18'
import pham38LiaTheGianPhan19 from './quyen-59/pham-38-lia-the-gian-phan-19'
import pham38LiaTheGianPhan20 from './quyen-59/pham-38-lia-the-gian-phan-20'
import pham38LiaTheGianPhan21 from './quyen-59/pham-38-lia-the-gian-phan-21'
import pham38LiaTheGianPhan22 from './quyen-59/pham-38-lia-the-gian-phan-22'
import hoiHuongCongDuc from './quyen-59/hoi-huong-cong-duc'

export default createReadingBook(
  {
    slug: 'kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-20',
    title: 'Kinh Hoa Nghiêm Giảng Giải – Tập 20',
    excerpt: 'Phẩm Lìa Thế Gian tiếp theo: Bồ Tát Phổ Hiền giải đáp các pháp hành từ Thập Hồi Hướng đến quả dụng viên mãn.',
    description: 'Hòa thượng Tuyên Hóa giảng giải Kinh Đại Phương Quảng Phật Hoa Nghiêm, tập 20 trong bộ 25 tập, Tỳ kheo Thích Minh Định Việt dịch.',
    thumbnail: '/images/courses/kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-20.jpg',
    instructor: 'Hòa thượng Tuyên Hóa',
    tags: ['kinh-hoa-nghiem', 'tuyen-hoa'],
    createdAt: '2026-12-27',
  },
  [
    {
      slug: 'quyen-55',
      title: 'Quyển 55',
      chapters: [pham38LiaTheGianPhan1, traLoiPhapThapHoiHuongPhan1, traLoiPhapThapHoiHuongPhan2],
    },
    {
      slug: 'quyen-56',
      title: 'Quyển 56',
      chapters: [pham38LiaTheGianPhan2, pham38LiaTheGianPhan3, pham38LiaTheGianPhan4, pham38LiaTheGianPhan5, pham38LiaTheGianPhan6],
    },
    {
      slug: 'quyen-57',
      title: 'Quyển 57',
      chapters: [pham38LiaTheGianPhan7, pham38LiaTheGianPhan8, pham38LiaTheGianPhan9, pham38LiaTheGianPhan10, traLoiPhapNhanVienCuuCanhBacDangGiac],
    },
    {
      slug: 'quyen-58',
      title: 'Quyển 58',
      chapters: [pham38LiaTheGianPhan11, pham38LiaTheGianPhan12, pham38LiaTheGianPhan13, pham38LiaTheGianPhan14, pham38LiaTheGianPhan15, pham38LiaTheGianPhan16, traLoiPhapQuaDungVienManBacDieuGiac],
    },
    {
      slug: 'quyen-59',
      title: 'Quyển 59',
      chapters: [pham38LiaTheGianPhan17, pham38LiaTheGianPhan18, pham38LiaTheGianPhan19, pham38LiaTheGianPhan20, pham38LiaTheGianPhan21, pham38LiaTheGianPhan22, hoiHuongCongDuc],
    },
  ],
)
