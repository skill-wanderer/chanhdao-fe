import { createReadingBook } from '../reading-book'
import chuThienVuongTroiQuangAm from './pham-01-the-chu-dieu-nghiem/chu-thien-vuong-troi-quang-am'
import chuThienVuongTroiDaiPham from './pham-01-the-chu-dieu-nghiem/chu-thien-vuong-troi-dai-pham'
import chuThienVuongTroiThaHoaTuTai from './pham-01-the-chu-dieu-nghiem/chu-thien-vuong-troi-tha-hoa-tu-tai'
import chuThienVuongTroiHoaLac from './pham-01-the-chu-dieu-nghiem/chu-thien-vuong-troi-hoa-lac'
import chuThienVuongTroiDauSuat from './pham-01-the-chu-dieu-nghiem/chu-thien-vuong-troi-dau-suat'
import chuThienVuongTroiDaMa from './pham-01-the-chu-dieu-nghiem/chu-thien-vuong-troi-da-ma'
import chuThienVuongTroiDaoLoi from './pham-01-the-chu-dieu-nghiem/chu-thien-vuong-troi-dao-loi'
import chuNhatThienTu from './pham-01-the-chu-dieu-nghiem/chu-nhat-thien-tu'
import chuNguyetThienTu from './pham-01-the-chu-dieu-nghiem/chu-nguyet-thien-tu'
import chuVuongCanThatBa from './pham-01-the-chu-dieu-nghiem/chu-vuong-can-that-ba'
import chuVuongCuuBanTra from './pham-01-the-chu-dieu-nghiem/chu-vuong-cuu-ban-tra'
import chuLongVuong from './pham-01-the-chu-dieu-nghiem/chu-long-vuong'
import chuVuongDaXoa from './pham-01-the-chu-dieu-nghiem/chu-vuong-da-xoa'
import chuVuongMaHauLaGia from './pham-01-the-chu-dieu-nghiem/chu-vuong-ma-hau-la-gia'
import chuVuongKhanNaLa from './pham-01-the-chu-dieu-nghiem/chu-vuong-khan-na-la'
import chuVuongCaLauLa from './pham-01-the-chu-dieu-nghiem/chu-vuong-ca-lau-la'
import chuVuongATuLa from './pham-01-the-chu-dieu-nghiem/chu-vuong-a-tu-la'
import hoiHuongCongDuc from './pham-01-the-chu-dieu-nghiem/hoi-huong-cong-duc'

export default createReadingBook(
  {
    slug: 'kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-2',
    title: 'Kinh Hoa Nghiêm Giảng Giải – Tập 2',
    excerpt: 'Phẩm Thế Chủ Diệu Nghiêm tiếp theo: môn giải thoát và kệ tụng của chư Thiên Vương từ trời Quang Âm đến các vua A Tu La.',
    description: 'Hòa thượng Tuyên Hóa giảng giải Kinh Đại Phương Quảng Phật Hoa Nghiêm, tập 2 trong bộ 25 tập, Tỳ kheo Thích Minh Định Việt dịch.',
    thumbnail: '/images/courses/kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-2.jpg',
    instructor: 'Hòa thượng Tuyên Hóa',
    tags: ['kinh-hoa-nghiem', 'tuyen-hoa'],
    createdAt: '2026-12-27',
  },
  [
    {
      slug: 'pham-01-the-chu-dieu-nghiem',
      title: 'Phẩm 1: Thế Chủ Diệu Nghiêm',
      chapters: [chuThienVuongTroiQuangAm, chuThienVuongTroiDaiPham, chuThienVuongTroiThaHoaTuTai, chuThienVuongTroiHoaLac, chuThienVuongTroiDauSuat, chuThienVuongTroiDaMa, chuThienVuongTroiDaoLoi, chuNhatThienTu, chuNguyetThienTu, chuVuongCanThatBa, chuVuongCuuBanTra, chuLongVuong, chuVuongDaXoa, chuVuongMaHauLaGia, chuVuongKhanNaLa, chuVuongCaLauLa, chuVuongATuLa, hoiHuongCongDuc],
    },
  ],
)
