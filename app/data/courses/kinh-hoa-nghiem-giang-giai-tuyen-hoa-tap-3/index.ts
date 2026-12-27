import { createReadingBook } from '../reading-book'
import chuThanChuBanNgayPhan1 from './pham-01-the-chu-dieu-nghiem/chu-than-chu-ban-ngay-phan-1'
import chuThanChuBanNgayPhan2 from './pham-01-the-chu-dieu-nghiem/chu-than-chu-ban-ngay-phan-2'
import chuThanChuBanDemPhan1 from './pham-01-the-chu-dieu-nghiem/chu-than-chu-ban-dem-phan-1'
import chuThanChuBanDemPhan2 from './pham-01-the-chu-dieu-nghiem/chu-than-chu-ban-dem-phan-2'
import chuThanChuPhuongPhan1 from './pham-01-the-chu-dieu-nghiem/chu-than-chu-phuong-phan-1'
import chuThanChuPhuongPhan2 from './pham-01-the-chu-dieu-nghiem/chu-than-chu-phuong-phan-2'
import chuThanChuKhong from './pham-01-the-chu-dieu-nghiem/chu-than-chu-khong'
import chuThanChuGioPhan1 from './pham-01-the-chu-dieu-nghiem/chu-than-chu-gio-phan-1'
import chuThanChuGioPhan2 from './pham-01-the-chu-dieu-nghiem/chu-than-chu-gio-phan-2'
import chuThanChuLua from './pham-01-the-chu-dieu-nghiem/chu-than-chu-lua'
import chuThanChuNuoc from './pham-01-the-chu-dieu-nghiem/chu-than-chu-nuoc'
import chuThanChuBien from './pham-01-the-chu-dieu-nghiem/chu-than-chu-bien'
import chuThanChuSong from './pham-01-the-chu-dieu-nghiem/chu-than-chu-song'
import chuThanChuNguCocPhan1 from './pham-01-the-chu-dieu-nghiem/chu-than-chu-ngu-coc-phan-1'
import chuThanChuNguCocPhan2 from './pham-01-the-chu-dieu-nghiem/chu-than-chu-ngu-coc-phan-2'
import chuThanChuThuocPhan1 from './pham-01-the-chu-dieu-nghiem/chu-than-chu-thuoc-phan-1'
import chuThanChuThuocPhan2 from './pham-01-the-chu-dieu-nghiem/chu-than-chu-thuoc-phan-2'
import chuThanChuThuocPhan3 from './pham-01-the-chu-dieu-nghiem/chu-than-chu-thuoc-phan-3'
import chuThanChuRung from './pham-01-the-chu-dieu-nghiem/chu-than-chu-rung'
import hoiHuongCongDuc from './pham-01-the-chu-dieu-nghiem/hoi-huong-cong-duc'

export default createReadingBook(
  {
    slug: 'kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-3',
    title: 'Kinh Hoa Nghiêm Giảng Giải – Tập 3',
    excerpt: 'Phẩm Thế Chủ Diệu Nghiêm tiếp theo: các vị thần chủ ngày, đêm, phương, không, gió, lửa, nước, biển, sông, ngũ cốc, thuốc và rừng.',
    description: 'Hòa thượng Tuyên Hóa giảng giải Kinh Đại Phương Quảng Phật Hoa Nghiêm, tập 3 trong bộ 25 tập, Tỳ kheo Thích Minh Định Việt dịch.',
    thumbnail: '/images/courses/kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-3.jpg',
    instructor: 'Hòa thượng Tuyên Hóa',
    tags: ['kinh-hoa-nghiem', 'tuyen-hoa'],
    createdAt: '2026-12-27',
  },
  [
    {
      slug: 'pham-01-the-chu-dieu-nghiem',
      title: 'Phẩm 1: Thế Chủ Diệu Nghiêm',
      chapters: [chuThanChuBanNgayPhan1, chuThanChuBanNgayPhan2, chuThanChuBanDemPhan1, chuThanChuBanDemPhan2, chuThanChuPhuongPhan1, chuThanChuPhuongPhan2, chuThanChuKhong, chuThanChuGioPhan1, chuThanChuGioPhan2, chuThanChuLua, chuThanChuNuoc, chuThanChuBien, chuThanChuSong, chuThanChuNguCocPhan1, chuThanChuNguCocPhan2, chuThanChuThuocPhan1, chuThanChuThuocPhan2, chuThanChuThuocPhan3, chuThanChuRung, hoiHuongCongDuc],
    },
  ],
)
