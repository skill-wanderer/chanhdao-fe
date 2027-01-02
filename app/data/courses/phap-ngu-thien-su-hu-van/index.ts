import { createReadingBook } from '../reading-book'
import loiGioiThieu from './mo-dau/loi-gioi-thieu'
import iQuyCuSiTaiThuongHaiThinhGiangNam1911 from './khai-thi-va-thu-tu-1911-1953/i-quy-cu-si-tai-thuong-hai-thinh-giang-nam-1911'
import iiKhaiThiTrongKyPhatThatTaiPhuocKienCongDucLamNam1933 from './khai-thi-va-thu-tu-1911-1953/ii-khai-thi-trong-ky-phat-that-tai-phuoc-kien-cong-duc-lam-nam-1933'
import iiiThuDapTuongTuongGioiThach from './khai-thi-va-thu-tu-1911-1953/iii-thu-dap-tuong-tuong-gioi-thach'
import ivKhaiThiTaiChuaTuVanOTrungKhanhVaoNgayMuoiBayThangGiengNam1943 from './khai-thi-va-thu-tu-1911-1953/iv-khai-thi-tai-chua-tu-van-o-trung-khanh-vao-ngay-muoi-bay-thang-gieng-nam-1943'
import vKhaiThiTaiChuaTuVanOTrungKhanhVaoNgayMuoiTamThangGiengNam1943 from './khai-thi-va-thu-tu-1911-1953/v-khai-thi-tai-chua-tu-van-o-trung-khanh-vao-ngay-muoi-tam-thang-gieng-nam-1943'
import viKhaiThiTaiChuaTuVanOTrungKhanhVaoNgayMuoiChinThangGiengNam194 from './khai-thi-va-thu-tu-1911-1953/vi-khai-thi-tai-chua-tu-van-o-trung-khanh-vao-ngay-muoi-chin-thang-gieng-nam-194'
import viiKhaiThiTaiChuaKiemMinhQuyDuongVaoMongMotThangHaiNam1943 from './khai-thi-va-thu-tu-1911-1953/vii-khai-thi-tai-chua-kiem-minh-quy-duong-vao-mong-mot-thang-hai-nam-1943'
import viiiKhaiThiTaiDaiHoiHoanNghinhCacGioiChucTaiHoiQuanTrungSonOQua from './khai-thi-va-thu-tu-1911-1953/viii-khai-thi-tai-dai-hoi-hoan-nghinh-cac-gioi-chuc-tai-hoi-quan-trung-son-o-qua'
import ixKhaiThiTaiDongLienGiacUyenHongKongNam1947 from './khai-thi-va-thu-tu-1911-1953/ix-khai-thi-tai-dong-lien-giac-uyen-hong-kong-nam-1947'
import xKhaiThiTaiAoMonHyVienBinhAnVao181947 from './khai-thi-va-thu-tu-1911-1953/x-khai-thi-tai-ao-mon-hy-vien-binh-an-vao-1-8-1947'
import xiBaiDienThuyetTaiXaLienNghiaOQuangChauVaoNgayHaiMuoiBayThangCh from './khai-thi-va-thu-tu-1911-1953/xi-bai-dien-thuyet-tai-xa-lien-nghia-o-quang-chau-vao-ngay-hai-muoi-bay-thang-ch'
import xiiBaiGiangTaiBenhVienChiDucHoiPhatGiaoTinhQuangChau from './khai-thi-va-thu-tu-1911-1953/xii-bai-giang-tai-benh-vien-chi-duc-hoi-phat-giao-tinh-quang-chau'
import xiiiThamThienCungNiemPhat from './khai-thi-va-thu-tu-1911-1953/xiii-tham-thien-cung-niem-phat'
import xivNhungDieuKienTienQuyetKhiThamThien from './khai-thi-va-thu-tu-1911-1953/xiv-nhung-dieu-kien-tien-quyet-khi-tham-thien'
import xvKhaiThiTaiThienDuong from './khai-thi-va-thu-tu-1911-1953/xv-khai-thi-tai-thien-duong'
import xviThamThienCanhNguLoiRanNhacNguoiTuThien from './khai-thi-va-thu-tu-1911-1953/xvi-tham-thien-canh-ngu-loi-ran-nhac-nguoi-tu-thien'
import xviiTuCungKhongTu from './khai-thi-va-thu-tu-1911-1953/xvii-tu-cung-khong-tu'
import xviiiKhaiThiTrongPhapHoiThuyLucKhongTaiThuongHai from './khai-thi-va-thu-tu-1911-1953/xviii-khai-thi-trong-phap-hoi-thuy-luc-khong-tai-thuong-hai'
import xixBaiPhaiHieuRoSuNiemPhatNhanNgayGioThuMuoiHaiCuaToAnQuangNam from './khai-thi-va-thu-tu-1911-1953/xix-bai-phai-hieu-ro-su-niem-phat-nhan-ngay-gio-thu-muoi-hai-cua-to-an-quang-nam'
import thienThatLanThuNhatNgayThuNhat222 from './hai-ky-thien-that-tai-chua-ngoc-phat-1953/thien-that-lan-thu-nhat-ngay-thu-nhat-22-2'
import thienThatLanThuNhatNgayThuHai232 from './hai-ky-thien-that-tai-chua-ngoc-phat-1953/thien-that-lan-thu-nhat-ngay-thu-hai-23-2'
import thienThatLanThuNhatNgayThuBa242 from './hai-ky-thien-that-tai-chua-ngoc-phat-1953/thien-that-lan-thu-nhat-ngay-thu-ba-24-2'
import thienThatLanThuNhatNgayThuTu252 from './hai-ky-thien-that-tai-chua-ngoc-phat-1953/thien-that-lan-thu-nhat-ngay-thu-tu-25-2'
import thienThatLanThuNhatNgayThuNam262 from './hai-ky-thien-that-tai-chua-ngoc-phat-1953/thien-that-lan-thu-nhat-ngay-thu-nam-26-2'
import thienThatLanThuNhatNgayThuSau272 from './hai-ky-thien-that-tai-chua-ngoc-phat-1953/thien-that-lan-thu-nhat-ngay-thu-sau-27-2'
import thienThatLanThuNhatNgayThuBay282 from './hai-ky-thien-that-tai-chua-ngoc-phat-1953/thien-that-lan-thu-nhat-ngay-thu-bay-28-2'
import xxiThienThatKhaiThiLanThuHai from './hai-ky-thien-that-tai-chua-ngoc-phat-1953/xxi-thien-that-khai-thi-lan-thu-hai'
import c1NgayMuoiMotThangBa from './khai-thi-tai-nui-van-cu-1955/1-ngay-muoi-mot-thang-ba'
import c2NgayMuoiHaiThangBa from './khai-thi-tai-nui-van-cu-1955/2-ngay-muoi-hai-thang-ba'
import c3NgayMuoiBaThangBa from './khai-thi-tai-nui-van-cu-1955/3-ngay-muoi-ba-thang-ba'
import c4NgayMuoiBonThangBa from './khai-thi-tai-nui-van-cu-1955/4-ngay-muoi-bon-thang-ba'
import c5NgayHaiMuoiMotThangBa from './khai-thi-tai-nui-van-cu-1955/5-ngay-hai-muoi-mot-thang-ba'
import c6NgayHaiMuoiBonThangBa from './khai-thi-tai-nui-van-cu-1955/6-ngay-hai-muoi-bon-thang-ba'
import c7NgayHaiMuoiSauThangBa from './khai-thi-tai-nui-van-cu-1955/7-ngay-hai-muoi-sau-thang-ba'
import c8NgayBaMuoiThangBa from './khai-thi-tai-nui-van-cu-1955/8-ngay-ba-muoi-thang-ba'
import c9MongBaThangTu from './khai-thi-tai-nui-van-cu-1955/9-mong-ba-thang-tu'
import c10MongNamThangTu from './khai-thi-tai-nui-van-cu-1955/10-mong-nam-thang-tu'
import c11MongChinThangTu from './khai-thi-tai-nui-van-cu-1955/11-mong-chin-thang-tu'
import c12NgayMuoiMotThangTu from './khai-thi-tai-nui-van-cu-1955/12-ngay-muoi-mot-thang-tu'
import c13NgayMuoiLamThangTuKhaiThiNhanDipKietHaAnCu from './khai-thi-tai-nui-van-cu-1955/13-ngay-muoi-lam-thang-tu-khai-thi-nhan-dip-kiet-ha-an-cu'
import c14NgayMuoiSauThangTu from './khai-thi-tai-nui-van-cu-1955/14-ngay-muoi-sau-thang-tu'
import c15NgayMuoiBayThangTu from './khai-thi-tai-nui-van-cu-1955/15-ngay-muoi-bay-thang-tu'
import c16NgayHaiMuoiMotThangTu from './khai-thi-tai-nui-van-cu-1955/16-ngay-hai-muoi-mot-thang-tu'
import c17NgayHaiMuoiHaiThangTu from './khai-thi-tai-nui-van-cu-1955/17-ngay-hai-muoi-hai-thang-tu'
import c18NgayHaiMuoiBaThangTu from './khai-thi-tai-nui-van-cu-1955/18-ngay-hai-muoi-ba-thang-tu'
import c19NgayHaiMuoiLamThangTu from './khai-thi-tai-nui-van-cu-1955/19-ngay-hai-muoi-lam-thang-tu'
import c20NgayHaiMuoiSauThangTu from './khai-thi-tai-nui-van-cu-1955/20-ngay-hai-muoi-sau-thang-tu'
import c21NgayHaiMuoiBayThangTu from './khai-thi-tai-nui-van-cu-1955/21-ngay-hai-muoi-bay-thang-tu'
import c22NgayHaiMuoiTamThangTu from './khai-thi-tai-nui-van-cu-1955/22-ngay-hai-muoi-tam-thang-tu'
import c23NgayHaiMuoiChinThangTu from './khai-thi-tai-nui-van-cu-1955/23-ngay-hai-muoi-chin-thang-tu'
import c24KhaiThiTrongNgayTetGiuaNam from './khai-thi-tai-nui-van-cu-1955/24-khai-thi-trong-ngay-tet-giua-nam'
import c25RamThangNam from './khai-thi-tai-nui-van-cu-1955/25-ram-thang-nam'
import c26NgayMuoiSauThangNam from './khai-thi-tai-nui-van-cu-1955/26-ngay-muoi-sau-thang-nam'
import c27NgayMuoiBayThangNam from './khai-thi-tai-nui-van-cu-1955/27-ngay-muoi-bay-thang-nam'
import c28NgayMuoiTamThangNam from './khai-thi-tai-nui-van-cu-1955/28-ngay-muoi-tam-thang-nam'
import c29NgayHaiMuoiThangNam from './khai-thi-tai-nui-van-cu-1955/29-ngay-hai-muoi-thang-nam'
import c30NgayHaiMuoiMotThangNam from './khai-thi-tai-nui-van-cu-1955/30-ngay-hai-muoi-mot-thang-nam'
import c31NgayHaiMuoiBaThangNam from './khai-thi-tai-nui-van-cu-1955/31-ngay-hai-muoi-ba-thang-nam'
import c32NgayHaiMuoiSauThangNam from './khai-thi-tai-nui-van-cu-1955/32-ngay-hai-muoi-sau-thang-nam'
import c33MongHaiThangSau from './khai-thi-tai-nui-van-cu-1955/33-mong-hai-thang-sau'
import c34MongBaThangSau from './khai-thi-tai-nui-van-cu-1955/34-mong-ba-thang-sau'
import c35NgayMuoiSauThangSau from './khai-thi-tai-nui-van-cu-1955/35-ngay-muoi-sau-thang-sau'
import c36NgayHaiMuoiBaThangSau from './khai-thi-tai-nui-van-cu-1955/36-ngay-hai-muoi-ba-thang-sau'
import c37NgayHaiMuoiLamThangSau from './khai-thi-tai-nui-van-cu-1955/37-ngay-hai-muoi-lam-thang-sau'
import c38NgayHaiMuoiBayThangSau from './khai-thi-tai-nui-van-cu-1955/38-ngay-hai-muoi-bay-thang-sau'
import c39MongTamThangBay from './khai-thi-tai-nui-van-cu-1955/39-mong-tam-thang-bay'
import c40MongMuoiThangBay from './khai-thi-tai-nui-van-cu-1955/40-mong-muoi-thang-bay'
import c41NgayMuoiMotThangBay from './khai-thi-tai-nui-van-cu-1955/41-ngay-muoi-mot-thang-bay'
import xxiiiKhaiThiTrongKyTruyenGioiNuiVanCuThang101955 from './truyen-gioi-va-nhung-loi-day-cuoi-doi/xxiii-khai-thi-trong-ky-truyen-gioi-nui-van-cu-thang-10-1955'
import xxivThienTongCungTinhDoTong from './truyen-gioi-va-nhung-loi-day-cuoi-doi/xxiv-thien-tong-cung-tinh-do-tong'
import xxvPhuongTienKhaiThiThuyetPhapVaoNgay19101958 from './truyen-gioi-va-nhung-loi-day-cuoi-doi/xxv-phuong-tien-khai-thi-thuyet-phap-vao-ngay-19-10-1958'
import xxviBieuTuongCuaTangDoTrongDoiMatPhap from './truyen-gioi-va-nhung-loi-day-cuoi-doi/xxvi-bieu-tuong-cua-tang-do-trong-doi-mat-phap'
import xxviiMuoiHaiBaiKeThamThien from './truyen-gioi-va-nhung-loi-day-cuoi-doi/xxvii-muoi-hai-bai-ke-tham-thien'
import xxviiiBaiCaDiDungNamNgoi from './truyen-gioi-va-nhung-loi-day-cuoi-doi/xxviii-bai-ca-di-dung-nam-ngoi'
import phuChu from './truyen-gioi-va-nhung-loi-day-cuoi-doi/phu-chu'

export default createReadingBook(
  {
    slug: 'phap-ngu-thien-su-hu-van',
    title: 'Pháp Ngữ Của Thiền Sư Hư Vân',
    excerpt: 'Khai thị, thư từ và lời dạy trong các kỳ thiền thất của Hòa thượng Hư Vân.',
    description: 'Bản dịch của Tỳ kheo Thích Hằng Đạt: những bài khai thị và thư từ của Hòa thượng Hư Vân từ năm 1911, hai kỳ thiền thất tại chùa Ngọc Phật, bốn mươi mốt ngày khai thị ở núi Vân Cư và lời dạy về giới luật, thiền và Tịnh Độ.',
    thumbnail: '/images/courses/phap-ngu-thien-su-hu-van.jpg',
    instructor: 'Hòa thượng Hư Vân',
    tags: ['khai-thi', 'thien', 'hu-van'],
    createdAt: '2027-01-03',
  },
  [
    {
      slug: 'mo-dau',
      title: 'Mở đầu',
      chapters: [loiGioiThieu],
    },
    {
      slug: 'khai-thi-va-thu-tu-1911-1953',
      title: 'Khai Thị Và Thư Từ, 1911–1953',
      chapters: [iQuyCuSiTaiThuongHaiThinhGiangNam1911, iiKhaiThiTrongKyPhatThatTaiPhuocKienCongDucLamNam1933, iiiThuDapTuongTuongGioiThach, ivKhaiThiTaiChuaTuVanOTrungKhanhVaoNgayMuoiBayThangGiengNam1943, vKhaiThiTaiChuaTuVanOTrungKhanhVaoNgayMuoiTamThangGiengNam1943, viKhaiThiTaiChuaTuVanOTrungKhanhVaoNgayMuoiChinThangGiengNam194, viiKhaiThiTaiChuaKiemMinhQuyDuongVaoMongMotThangHaiNam1943, viiiKhaiThiTaiDaiHoiHoanNghinhCacGioiChucTaiHoiQuanTrungSonOQua, ixKhaiThiTaiDongLienGiacUyenHongKongNam1947, xKhaiThiTaiAoMonHyVienBinhAnVao181947, xiBaiDienThuyetTaiXaLienNghiaOQuangChauVaoNgayHaiMuoiBayThangCh, xiiBaiGiangTaiBenhVienChiDucHoiPhatGiaoTinhQuangChau, xiiiThamThienCungNiemPhat, xivNhungDieuKienTienQuyetKhiThamThien, xvKhaiThiTaiThienDuong, xviThamThienCanhNguLoiRanNhacNguoiTuThien, xviiTuCungKhongTu, xviiiKhaiThiTrongPhapHoiThuyLucKhongTaiThuongHai, xixBaiPhaiHieuRoSuNiemPhatNhanNgayGioThuMuoiHaiCuaToAnQuangNam],
    },
    {
      slug: 'hai-ky-thien-that-tai-chua-ngoc-phat-1953',
      title: 'Hai Kỳ Thiền Thất Tại Chùa Ngọc Phật, 1953',
      chapters: [thienThatLanThuNhatNgayThuNhat222, thienThatLanThuNhatNgayThuHai232, thienThatLanThuNhatNgayThuBa242, thienThatLanThuNhatNgayThuTu252, thienThatLanThuNhatNgayThuNam262, thienThatLanThuNhatNgayThuSau272, thienThatLanThuNhatNgayThuBay282, xxiThienThatKhaiThiLanThuHai],
    },
    {
      slug: 'khai-thi-tai-nui-van-cu-1955',
      title: 'Khai Thị Tại Núi Vân Cư, 1955',
      chapters: [c1NgayMuoiMotThangBa, c2NgayMuoiHaiThangBa, c3NgayMuoiBaThangBa, c4NgayMuoiBonThangBa, c5NgayHaiMuoiMotThangBa, c6NgayHaiMuoiBonThangBa, c7NgayHaiMuoiSauThangBa, c8NgayBaMuoiThangBa, c9MongBaThangTu, c10MongNamThangTu, c11MongChinThangTu, c12NgayMuoiMotThangTu, c13NgayMuoiLamThangTuKhaiThiNhanDipKietHaAnCu, c14NgayMuoiSauThangTu, c15NgayMuoiBayThangTu, c16NgayHaiMuoiMotThangTu, c17NgayHaiMuoiHaiThangTu, c18NgayHaiMuoiBaThangTu, c19NgayHaiMuoiLamThangTu, c20NgayHaiMuoiSauThangTu, c21NgayHaiMuoiBayThangTu, c22NgayHaiMuoiTamThangTu, c23NgayHaiMuoiChinThangTu, c24KhaiThiTrongNgayTetGiuaNam, c25RamThangNam, c26NgayMuoiSauThangNam, c27NgayMuoiBayThangNam, c28NgayMuoiTamThangNam, c29NgayHaiMuoiThangNam, c30NgayHaiMuoiMotThangNam, c31NgayHaiMuoiBaThangNam, c32NgayHaiMuoiSauThangNam, c33MongHaiThangSau, c34MongBaThangSau, c35NgayMuoiSauThangSau, c36NgayHaiMuoiBaThangSau, c37NgayHaiMuoiLamThangSau, c38NgayHaiMuoiBayThangSau, c39MongTamThangBay, c40MongMuoiThangBay, c41NgayMuoiMotThangBay],
    },
    {
      slug: 'truyen-gioi-va-nhung-loi-day-cuoi-doi',
      title: 'Truyền Giới Và Những Lời Dạy Cuối Đời',
      chapters: [xxiiiKhaiThiTrongKyTruyenGioiNuiVanCuThang101955, xxivThienTongCungTinhDoTong, xxvPhuongTienKhaiThiThuyetPhapVaoNgay19101958, xxviBieuTuongCuaTangDoTrongDoiMatPhap, xxviiMuoiHaiBaiKeThamThien, xxviiiBaiCaDiDungNamNgoi, phuChu],
    },
  ],
)
