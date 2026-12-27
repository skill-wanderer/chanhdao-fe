import { createReadingBook } from '../reading-book'
import moDeKinhHoaNghiem from './mo-dau/mo-de-kinh-hoa-nghiem'
import danNhap from './mo-dau/dan-nhap'
import daoTrangBoDePhan1 from './pham-01-the-chu-dieu-nghiem/dao-trang-bo-de-phan-1'
import daoTrangBoDePhan2 from './pham-01-the-chu-dieu-nghiem/dao-trang-bo-de-phan-2'
import ducTheTonTrenToaSuTuVaChungBoTatPhan1 from './pham-01-the-chu-dieu-nghiem/duc-the-ton-tren-toa-su-tu-va-chung-bo-tat-phan-1'
import ducTheTonTrenToaSuTuVaChungBoTatPhan2 from './pham-01-the-chu-dieu-nghiem/duc-the-ton-tren-toa-su-tu-va-chung-bo-tat-phan-2'
import chungHoiChuThanPhan1 from './pham-01-the-chu-dieu-nghiem/chung-hoi-chu-than-phan-1'
import chungHoiChuThanPhan2 from './pham-01-the-chu-dieu-nghiem/chung-hoi-chu-than-phan-2'
import chungHoiChuThanPhan3 from './pham-01-the-chu-dieu-nghiem/chung-hoi-chu-than-phan-3'
import chungHoiBatBoVaChuThienPhan1 from './pham-01-the-chu-dieu-nghiem/chung-hoi-bat-bo-va-chu-thien-phan-1'
import chungHoiBatBoVaChuThienPhan2 from './pham-01-the-chu-dieu-nghiem/chung-hoi-bat-bo-va-chu-thien-phan-2'
import chungHoiBatBoVaChuThienPhan3 from './pham-01-the-chu-dieu-nghiem/chung-hoi-bat-bo-va-chu-thien-phan-3'
import chungHoiBatBoVaChuThienPhan4 from './pham-01-the-chu-dieu-nghiem/chung-hoi-bat-bo-va-chu-thien-phan-4'
import chuThienVuongTroiDaiTuTaiPhan1 from './pham-01-the-chu-dieu-nghiem/chu-thien-vuong-troi-dai-tu-tai-phan-1'
import chuThienVuongTroiDaiTuTaiPhan2 from './pham-01-the-chu-dieu-nghiem/chu-thien-vuong-troi-dai-tu-tai-phan-2'
import chuThienVuongTroiQuangQuaPhan1 from './pham-01-the-chu-dieu-nghiem/chu-thien-vuong-troi-quang-qua-phan-1'
import chuThienVuongTroiQuangQuaPhan2 from './pham-01-the-chu-dieu-nghiem/chu-thien-vuong-troi-quang-qua-phan-2'
import chuThienVuongTroiBienTinhPhan1 from './pham-01-the-chu-dieu-nghiem/chu-thien-vuong-troi-bien-tinh-phan-1'
import chuThienVuongTroiBienTinhPhan2 from './pham-01-the-chu-dieu-nghiem/chu-thien-vuong-troi-bien-tinh-phan-2'
import hoiHuongCongDuc from './pham-01-the-chu-dieu-nghiem/hoi-huong-cong-duc'

export default createReadingBook(
  {
    slug: 'kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-1',
    title: 'Kinh Hoa Nghiêm Giảng Giải – Tập 1',
    excerpt: 'Đề kinh, duyên khởi và đạo tràng Bồ Đề; chúng hội vân tập và chư Thiên Vương tán thán đức Phật trong phẩm Thế Chủ Diệu Nghiêm.',
    description: 'Hòa thượng Tuyên Hóa giảng giải Kinh Đại Phương Quảng Phật Hoa Nghiêm, tập 1 trong bộ 25 tập, Tỳ kheo Thích Minh Định Việt dịch.',
    thumbnail: '/images/courses/kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-1.jpg',
    instructor: 'Hòa thượng Tuyên Hóa',
    tags: ['kinh-hoa-nghiem', 'tuyen-hoa'],
    createdAt: '2026-12-27',
  },
  [
    {
      slug: 'mo-dau',
      title: 'Mở đầu',
      chapters: [moDeKinhHoaNghiem, danNhap],
    },
    {
      slug: 'pham-01-the-chu-dieu-nghiem',
      title: 'Phẩm 1: Thế Chủ Diệu Nghiêm',
      chapters: [daoTrangBoDePhan1, daoTrangBoDePhan2, ducTheTonTrenToaSuTuVaChungBoTatPhan1, ducTheTonTrenToaSuTuVaChungBoTatPhan2, chungHoiChuThanPhan1, chungHoiChuThanPhan2, chungHoiChuThanPhan3, chungHoiBatBoVaChuThienPhan1, chungHoiBatBoVaChuThienPhan2, chungHoiBatBoVaChuThienPhan3, chungHoiBatBoVaChuThienPhan4, chuThienVuongTroiDaiTuTaiPhan1, chuThienVuongTroiDaiTuTaiPhan2, chuThienVuongTroiQuangQuaPhan1, chuThienVuongTroiQuangQuaPhan2, chuThienVuongTroiBienTinhPhan1, chuThienVuongTroiBienTinhPhan2, hoiHuongCongDuc],
    },
  ],
)
