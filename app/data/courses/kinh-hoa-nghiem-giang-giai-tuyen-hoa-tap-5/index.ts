import { createReadingBook } from '../reading-book'
import pham02NhuLaiHienTuongPhan1 from './quyen-6/pham-02-nhu-lai-hien-tuong-phan-1'
import pham02NhuLaiHienTuongPhan2 from './quyen-6/pham-02-nhu-lai-hien-tuong-phan-2'
import pham02NhuLaiHienTuongPhan3 from './quyen-6/pham-02-nhu-lai-hien-tuong-phan-3'
import pham02NhuLaiHienTuongPhan4 from './quyen-6/pham-02-nhu-lai-hien-tuong-phan-4'
import pham02NhuLaiHienTuongPhan5 from './quyen-6/pham-02-nhu-lai-hien-tuong-phan-5'
import pham02NhuLaiHienTuongPhan6 from './quyen-6/pham-02-nhu-lai-hien-tuong-phan-6'
import pham02NhuLaiHienTuongPhan7 from './quyen-6/pham-02-nhu-lai-hien-tuong-phan-7'
import pham02NhuLaiHienTuongPhan8 from './quyen-6/pham-02-nhu-lai-hien-tuong-phan-8'
import pham03PhoHienTamMuoi from './quyen-7/pham-03-pho-hien-tam-muoi'
import pham04TheGioiThanhTuuPhan1 from './quyen-7/pham-04-the-gioi-thanh-tuu-phan-1'
import pham04TheGioiThanhTuuPhan2 from './quyen-7/pham-04-the-gioi-thanh-tuu-phan-2'
import pham04TheGioiThanhTuuPhan3 from './quyen-7/pham-04-the-gioi-thanh-tuu-phan-3'
import pham04TheGioiThanhTuuPhan4 from './quyen-7/pham-04-the-gioi-thanh-tuu-phan-4'
import pham04TheGioiThanhTuuPhan5 from './quyen-7/pham-04-the-gioi-thanh-tuu-phan-5'
import pham04TheGioiThanhTuuPhan6 from './quyen-7/pham-04-the-gioi-thanh-tuu-phan-6'
import hoiHuongCongDuc from './quyen-7/hoi-huong-cong-duc'

export default createReadingBook(
  {
    slug: 'kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-5',
    title: 'Kinh Hoa Nghiêm Giảng Giải – Tập 5',
    excerpt: 'Phẩm Như Lai Hiện Tướng, Phổ Hiền Tam Muội và Thế Giới Thành Tựu: Phật phóng quang, Bồ Tát Phổ Hiền nhập định và nói về các thế giới.',
    description: 'Hòa thượng Tuyên Hóa giảng giải Kinh Đại Phương Quảng Phật Hoa Nghiêm, tập 5 trong bộ 25 tập, Tỳ kheo Thích Minh Định Việt dịch.',
    thumbnail: '/images/courses/kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-5.jpg',
    instructor: 'Hòa thượng Tuyên Hóa',
    tags: ['kinh-hoa-nghiem', 'tuyen-hoa'],
    createdAt: '2026-12-27',
  },
  [
    {
      slug: 'quyen-6',
      title: 'Quyển 6',
      chapters: [pham02NhuLaiHienTuongPhan1, pham02NhuLaiHienTuongPhan2, pham02NhuLaiHienTuongPhan3, pham02NhuLaiHienTuongPhan4, pham02NhuLaiHienTuongPhan5, pham02NhuLaiHienTuongPhan6, pham02NhuLaiHienTuongPhan7, pham02NhuLaiHienTuongPhan8],
    },
    {
      slug: 'quyen-7',
      title: 'Quyển 7',
      chapters: [pham03PhoHienTamMuoi, pham04TheGioiThanhTuuPhan1, pham04TheGioiThanhTuuPhan2, pham04TheGioiThanhTuuPhan3, pham04TheGioiThanhTuuPhan4, pham04TheGioiThanhTuuPhan5, pham04TheGioiThanhTuuPhan6, hoiHuongCongDuc],
    },
  ],
)
