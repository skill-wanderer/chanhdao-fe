import { createReadingBook } from '../reading-book'
import loiNoiDau from './mo-dau/loi-noi-dau'
import tanThanTinhDoThuThang from './mo-dau/tan-than-tinh-do-thu-thang'
import loiTuaSachLaiPhatTamThanhVinhTuTap from './mo-dau/loi-tua-sach-lai-phat-tam-thanh-vinh-tu-tap'
import chuong1TruocKhiXuatGia from './48-chuong/chuong-1-truoc-khi-xuat-gia'
import chuong2XuatGia from './48-chuong/chuong-2-xuat-gia'
import chuong3HieuThan from './48-chuong/chuong-3-hieu-than'
import chuong4PhungSuSuTruong from './48-chuong/chuong-4-phung-su-su-truong'
import chuong5NhungNamDauTrenNuiDongBach from './48-chuong/chuong-5-nhung-nam-dau-tren-nui-dong-bach'
import chuong6KetAmTranhCongTu from './48-chuong/chuong-6-ket-am-tranh-cong-tu'
import chuong7MauThanVangSanh from './48-chuong/chuong-7-mau-than-vang-sanh'
import chuong8LamDoiTruongDoiSanXuat from './48-chuong/chuong-8-lam-doi-truong-doi-san-xuat'
import chuong9HangPhucConBoLon from './48-chuong/chuong-9-hang-phuc-con-bo-lon'
import chuong10LaoHoaThuongVaMotConMangXa from './48-chuong/chuong-10-lao-hoa-thuong-va-mot-con-mang-xa'
import chuong11CauChuyenVeLaoHoaThuongVaChoSoi from './48-chuong/chuong-11-cau-chuyen-ve-lao-hoa-thuong-va-cho-soi'
import chuong12LaiPhatCoTu from './48-chuong/chuong-12-lai-phat-co-tu'
import chuong13MotNgayKhongLamMotNgayKhongAn from './48-chuong/chuong-13-mot-ngay-khong-lam-mot-ngay-khong-an'
import chuong14ViecGiCungBaoNguoiKhacHauHaVayThiThutLuiRoi from './48-chuong/chuong-14-viec-gi-cung-bao-nguoi-khac-hau-ha-vay-thi-thut-lui-roi'
import chuong15CoTheChiuKhoMoiCoTheHetKho from './48-chuong/chuong-15-co-the-chiu-kho-moi-co-the-het-kho'
import chuong16VuiLamViecThienHayBoThi from './48-chuong/chuong-16-vui-lam-viec-thien-hay-bo-thi'
import chuong17LatRauKhongVutPhanConNonHonHanTungKinhTang from './48-chuong/chuong-17-lat-rau-khong-vut-phan-con-non-hon-han-tung-kinh-tang'
import chuong18CungDuongALaHan from './48-chuong/chuong-18-cung-duong-a-la-han'
import chuong19TriHueCuaLaoHoaThuong from './48-chuong/chuong-19-tri-hue-cua-lao-hoa-thuong'
import chuong20DuongThaiTongTiecPhuoc from './48-chuong/chuong-20-duong-thai-tong-tiec-phuoc'
import chuong21TriGioiTinhNghiem from './48-chuong/chuong-21-tri-gioi-tinh-nghiem'
import chuong22NguoiKhamNhanTuDuocBinhAn from './48-chuong/chuong-22-nguoi-kham-nhan-tu-duoc-binh-an'
import chuong23OnHoaNhanHau from './48-chuong/chuong-23-on-hoa-nhan-hau'
import chuong24KhiemTonCungKinh from './48-chuong/chuong-24-khiem-ton-cung-kinh'
import chuong25ToiChuaTungHocBatCuDieuGiChiNiemADiDaPhat from './48-chuong/chuong-25-toi-chua-tung-hoc-bat-cu-dieu-gi-chi-niem-a-di-da-phat'
import chuong26CauChuyenCuaHoaThuongLaoDuc from './48-chuong/chuong-26-cau-chuyen-cua-hoa-thuong-lao-duc'
import chuong27LamViecKhongTroNgaiNiemPhat from './48-chuong/chuong-27-lam-viec-khong-tro-ngai-niem-phat'
import chuong28TrongTamCoPhatLamGiCungKhongMet from './48-chuong/chuong-28-trong-tam-co-phat-lam-gi-cung-khong-met'
import chuong29PhapMonNiemPhat from './48-chuong/chuong-29-phap-mon-niem-phat'
import chuong30PhuongPhapTuHocCuaTinhDoTong from './48-chuong/chuong-30-phuong-phap-tu-hoc-cua-tinh-do-tong'
import chuong31CanhGioiNiemPhatCuaLaoHoaThuong from './48-chuong/chuong-31-canh-gioi-niem-phat-cua-lao-hoa-thuong'
import chuong32LayPhatPhaiLayRaTuTanh from './48-chuong/chuong-32-lay-phat-phai-lay-ra-tu-tanh'
import chuong33ChamChiNiemPhat from './48-chuong/chuong-33-cham-chi-niem-phat'
import chuong34LaoHoaThuongVaCacDeTu from './48-chuong/chuong-34-lao-hoa-thuong-va-cac-de-tu'
import chuong35DiuDatDayBaoHauBoi from './48-chuong/chuong-35-diu-dat-day-bao-hau-boi'
import chuong36TuiPhanBonCheMua from './48-chuong/chuong-36-tui-phan-bon-che-mua'
import chuong37TrongThanhTaoCoViDieu from './48-chuong/chuong-37-trong-thanh-tao-co-vi-dieu'
import chuong38DoiSongGioiDinhHue from './48-chuong/chuong-38-doi-song-gioi-dinh-hue'
import chuong39LaoPhatGiaDeToiOTheGianBieuPhap from './48-chuong/chuong-39-lao-phat-gia-de-toi-o-the-gian-bieu-phap'
import chuong40TroNiemKhongDangTinCay from './48-chuong/chuong-40-tro-niem-khong-dang-tin-cay'
import chuong41BietTruocNgayGio from './48-chuong/chuong-41-biet-truoc-ngay-gio'
import chuong42LoiDanDoCuoiCung from './48-chuong/chuong-42-loi-dan-do-cuoi-cung'
import chuong43ChinMuoiHaiNamTruocSauVenToan from './48-chuong/chuong-43-chin-muoi-hai-nam-truoc-sau-ven-toan'
import chuong44TuongTotKhiVangSanh from './48-chuong/chuong-44-tuong-tot-khi-vang-sanh'
import chuong45AnTangTaiChuaLaiPhat from './48-chuong/chuong-45-an-tang-tai-chua-lai-phat'
import chuong46BieuPhapCuaHoaThuongHaiHien from './48-chuong/chuong-46-bieu-phap-cua-hoa-thuong-hai-hien'
import chuong47BieuPhapCuoiCung from './48-chuong/chuong-47-bieu-phap-cuoi-cung'
import chuong48NeuMuonPhatPhapHungChiTangTanThanTang from './48-chuong/chuong-48-neu-muon-phat-phap-hung-chi-tang-tan-than-tang'
import nhucThanBoTatPhapSuHaiKhanh from './phu-luc/nhuc-than-bo-tat-phap-su-hai-khanh'

export default createReadingBook(
  {
    slug: 'hoa-thuong-hai-hien',
    title: 'Hòa Thượng Hải Hiền',
    excerpt: 'Cuộc đời 92 năm một câu niệm Phật của Hòa thượng Hải Hiền chùa Lai Phật.',
    description: 'Bốn mươi tám chương về hành trạng Hòa thượng Hải Hiền: xuất gia, hiếu thân, lao tác, trì giới, niệm Phật và vãng sanh tự tại, theo bút ký của Diệu Âm.',
    thumbnail: '/images/courses/hoa-thuong-hai-hien.jpg',
    instructor: 'Diệu Âm',
    tags: ['tinh-do', 'tieu-su', 'hai-hien'],
    createdAt: '2027-01-03',
  },
  [
    {
      slug: 'mo-dau',
      title: 'Mở đầu',
      chapters: [loiNoiDau, tanThanTinhDoThuThang, loiTuaSachLaiPhatTamThanhVinhTuTap],
    },
    {
      slug: '48-chuong',
      title: '48 Chương',
      chapters: [chuong1TruocKhiXuatGia, chuong2XuatGia, chuong3HieuThan, chuong4PhungSuSuTruong, chuong5NhungNamDauTrenNuiDongBach, chuong6KetAmTranhCongTu, chuong7MauThanVangSanh, chuong8LamDoiTruongDoiSanXuat, chuong9HangPhucConBoLon, chuong10LaoHoaThuongVaMotConMangXa, chuong11CauChuyenVeLaoHoaThuongVaChoSoi, chuong12LaiPhatCoTu, chuong13MotNgayKhongLamMotNgayKhongAn, chuong14ViecGiCungBaoNguoiKhacHauHaVayThiThutLuiRoi, chuong15CoTheChiuKhoMoiCoTheHetKho, chuong16VuiLamViecThienHayBoThi, chuong17LatRauKhongVutPhanConNonHonHanTungKinhTang, chuong18CungDuongALaHan, chuong19TriHueCuaLaoHoaThuong, chuong20DuongThaiTongTiecPhuoc, chuong21TriGioiTinhNghiem, chuong22NguoiKhamNhanTuDuocBinhAn, chuong23OnHoaNhanHau, chuong24KhiemTonCungKinh, chuong25ToiChuaTungHocBatCuDieuGiChiNiemADiDaPhat, chuong26CauChuyenCuaHoaThuongLaoDuc, chuong27LamViecKhongTroNgaiNiemPhat, chuong28TrongTamCoPhatLamGiCungKhongMet, chuong29PhapMonNiemPhat, chuong30PhuongPhapTuHocCuaTinhDoTong, chuong31CanhGioiNiemPhatCuaLaoHoaThuong, chuong32LayPhatPhaiLayRaTuTanh, chuong33ChamChiNiemPhat, chuong34LaoHoaThuongVaCacDeTu, chuong35DiuDatDayBaoHauBoi, chuong36TuiPhanBonCheMua, chuong37TrongThanhTaoCoViDieu, chuong38DoiSongGioiDinhHue, chuong39LaoPhatGiaDeToiOTheGianBieuPhap, chuong40TroNiemKhongDangTinCay, chuong41BietTruocNgayGio, chuong42LoiDanDoCuoiCung, chuong43ChinMuoiHaiNamTruocSauVenToan, chuong44TuongTotKhiVangSanh, chuong45AnTangTaiChuaLaiPhat, chuong46BieuPhapCuaHoaThuongHaiHien, chuong47BieuPhapCuoiCung, chuong48NeuMuonPhatPhapHungChiTangTanThanTang],
    },
    {
      slug: 'phu-luc',
      title: 'Phụ lục',
      chapters: [nhucThanBoTatPhapSuHaiKhanh],
    },
  ],
)
