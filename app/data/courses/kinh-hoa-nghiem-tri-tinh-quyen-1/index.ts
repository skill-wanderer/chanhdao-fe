import { createReadingBook } from '../reading-book'
import tanDuongCongDuc from './mo-dau/tan-duong-cong-duc'
import loiKhaiBach from './mo-dau/loi-khai-bach'
import tieuSuHoaThuongThichTriTinh from './mo-dau/tieu-su-hoa-thuong-thich-tri-tinh'
import daiHoiVanTap from './pham-01-the-chu-dieu-nghiem/dai-hoi-van-tap'
import chuThienVuongGiaiThoatMon from './pham-01-the-chu-dieu-nghiem/chu-thien-vuong-giai-thoat-mon'
import chuThanVuongGiaiThoatMon from './pham-01-the-chu-dieu-nghiem/chu-than-vuong-giai-thoat-mon'
import chuThanChuGiaiThoatMonPhan1 from './pham-01-the-chu-dieu-nghiem/chu-than-chu-giai-thoat-mon-phan-1'
import chuThanChuGiaiThoatMonPhan2 from './pham-01-the-chu-dieu-nghiem/chu-than-chu-giai-thoat-mon-phan-2'
import daiBoTatGiaiThoatMon from './pham-01-the-chu-dieu-nghiem/dai-bo-tat-giai-thoat-mon'
import chuBoTatCungDuongTanThan from './pham-01-the-chu-dieu-nghiem/chu-bo-tat-cung-duong-tan-than'
import pham02NhuLaiHienTuong from './pham-02-6/pham-02-nhu-lai-hien-tuong'
import pham03PhoHienTamMuoi from './pham-02-6/pham-03-pho-hien-tam-muoi'
import pham04TheGioiThanhTuu from './pham-02-6/pham-04-the-gioi-thanh-tuu'
import pham05HoaTangTheGioiQuyen8 from './pham-02-6/pham-05-hoa-tang-the-gioi-quyen-8'
import pham05HoaTangTheGioiQuyen9 from './pham-02-6/pham-05-hoa-tang-the-gioi-quyen-9'
import pham05HoaTangTheGioiQuyen10 from './pham-02-6/pham-05-hoa-tang-the-gioi-quyen-10'
import pham06TyLoGiaNa from './pham-02-6/pham-06-ty-lo-gia-na'
import pham07NhuLaiDanhHieu from './pham-07-12/pham-07-nhu-lai-danh-hieu'
import pham08TuThanhDe from './pham-07-12/pham-08-tu-thanh-de'
import pham09QuangMinhGiac from './pham-07-12/pham-09-quang-minh-giac'
import pham10BoTatVanMinh from './pham-07-12/pham-10-bo-tat-van-minh'
import pham11TinhHanh from './pham-07-12/pham-11-tinh-hanh'
import pham12HienThuQuyen14 from './pham-07-12/pham-12-hien-thu-quyen-14'
import pham12HienThuQuyen15 from './pham-07-12/pham-12-hien-thu-quyen-15'
import pham13ThangTuDiSonDanh from './pham-13-18/pham-13-thang-tu-di-son-danh'
import pham14TuDiDanhKeTan from './pham-13-18/pham-14-tu-di-danh-ke-tan'
import pham15ThapTru from './pham-13-18/pham-15-thap-tru'
import pham16PhamHanh from './pham-13-18/pham-16-pham-hanh'
import pham17SoPhatTamCongDuc from './pham-13-18/pham-17-so-phat-tam-cong-duc'
import pham18MinhPhap from './pham-13-18/pham-18-minh-phap'
import pham19ThangDaMaThienCung from './pham-19-21/pham-19-thang-da-ma-thien-cung'
import pham20DaMaCungKeTan from './pham-19-21/pham-20-da-ma-cung-ke-tan'
import pham21ThapHanhQuyen19 from './pham-19-21/pham-21-thap-hanh-quyen-19'
import pham21ThapHanhQuyen20 from './pham-19-21/pham-21-thap-hanh-quyen-20'

export default createReadingBook(
  {
    slug: 'kinh-hoa-nghiem-tri-tinh-quyen-1',
    title: 'Kinh Hoa Nghiêm – Quyển 1',
    excerpt: 'Từ phẩm Thế Chủ Diệu Nghiêm đến phẩm Thập Hạnh, gồm đạo tràng Bồ Đề, thế giới Hoa Tạng, Tịnh Hạnh và Thập Trụ.',
    description: 'Kinh Đại Phương Quảng Phật Hoa Nghiêm, Hòa thượng Thích Trí Tịnh Việt dịch, quyển 1 trong bộ 4 quyển.',
    thumbnail: '/images/courses/kinh-hoa-nghiem-tri-tinh-quyen-1.jpg',
    instructor: 'Hòa thượng Thích Trí Tịnh',
    tags: ['kinh-hoa-nghiem', 'thich-tri-tinh'],
    createdAt: '2026-12-27',
  },
  [
    {
      slug: 'mo-dau',
      title: 'Mở đầu',
      chapters: [tanDuongCongDuc, loiKhaiBach, tieuSuHoaThuongThichTriTinh],
    },
    {
      slug: 'pham-01-the-chu-dieu-nghiem',
      title: 'Phẩm 1: Thế Chủ Diệu Nghiêm',
      chapters: [daiHoiVanTap, chuThienVuongGiaiThoatMon, chuThanVuongGiaiThoatMon, chuThanChuGiaiThoatMonPhan1, chuThanChuGiaiThoatMonPhan2, daiBoTatGiaiThoatMon, chuBoTatCungDuongTanThan],
    },
    {
      slug: 'pham-02-6',
      title: 'Phẩm 2–6',
      chapters: [pham02NhuLaiHienTuong, pham03PhoHienTamMuoi, pham04TheGioiThanhTuu, pham05HoaTangTheGioiQuyen8, pham05HoaTangTheGioiQuyen9, pham05HoaTangTheGioiQuyen10, pham06TyLoGiaNa],
    },
    {
      slug: 'pham-07-12',
      title: 'Phẩm 7–12',
      chapters: [pham07NhuLaiDanhHieu, pham08TuThanhDe, pham09QuangMinhGiac, pham10BoTatVanMinh, pham11TinhHanh, pham12HienThuQuyen14, pham12HienThuQuyen15],
    },
    {
      slug: 'pham-13-18',
      title: 'Phẩm 13–18',
      chapters: [pham13ThangTuDiSonDanh, pham14TuDiDanhKeTan, pham15ThapTru, pham16PhamHanh, pham17SoPhatTamCongDuc, pham18MinhPhap],
    },
    {
      slug: 'pham-19-21',
      title: 'Phẩm 19–21',
      chapters: [pham19ThangDaMaThienCung, pham20DaMaCungKeTan, pham21ThapHanhQuyen19, pham21ThapHanhQuyen20],
    },
  ],
)
