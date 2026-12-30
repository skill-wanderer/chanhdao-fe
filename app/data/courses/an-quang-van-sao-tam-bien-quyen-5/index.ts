import { createReadingBook } from '../reading-book'
import c1BiKyVeViecTauRuongChoNiemPhatDuongChuaBao from './bi-ky/1-bi-ky-ve-viec-tau-ruong-cho-niem-phat-duong-chua-bao'
import c2BiKyVeCongDucCungThinhDaiTangKinhCuaChuaTinh from './bi-ky/2-bi-ky-ve-cong-duc-cung-thinh-dai-tang-kinh-cua-chua-tinh'
import c3BaiKyVeChuyenChuaThachThanhOTanXuongTrungTu from './bi-ky/3-bai-ky-ve-chuyen-chua-thach-thanh-o-tan-xuong-trung-tu'
import c4BaiKyVeChuyenSanhTayCuaCuSiLaTuSanhOManHau from './bi-ky/4-bai-ky-ve-chuyen-sanh-tay-cua-cu-si-la-tu-sanh-o-man-hau'
import c5BaiKyVeSuVangSanhCuaThaiPhuNhanUongMeOng from './bi-ky/5-bai-ky-ve-su-vang-sanh-cua-thai-phu-nhan-uong-me-ong'
import c6BaiKyVeChuyenSanhTayCuaThienNuNhanVuongThanh from './bi-ky/6-bai-ky-ve-chuyen-sanh-tay-cua-thien-nu-nhan-vuong-thanh'
import c7BaiKyVeSuSanhTayCuaUuBaDiLacHueTinh from './bi-ky/7-bai-ky-ve-su-sanh-tay-cua-uu-ba-di-lac-hue-tinh'
import c8BaiKyVeChuyenCuSiDuongBoiVanDuocXaLoi from './bi-ky/8-bai-ky-ve-chuyen-cu-si-duong-boi-van-duoc-xa-loi'
import c9GhiChepSuThatVeThapThoXaLoiDucPhatTaiChuaA from './bi-ky/9-ghi-chep-su-that-ve-thap-tho-xa-loi-duc-phat-tai-chua-a'
import c10TuyenCaoThanhLapPhatGiaoCuSiLamOKhuKimSa from './bi-ky/10-tuyen-cao-thanh-lap-phat-giao-cu-si-lam-o-khu-kim-sa'
import keTungTanDuongDeTu12 from './ke-tung/ke-tung-tan-duong-de-tu-1-2'
import keTungTanDuongDeTu37 from './ke-tung/ke-tung-tan-duong-de-tu-3-7'
import keTungTanDuongDeTu810 from './ke-tung/ke-tung-tan-duong-de-tu-8-10'
import keTungTanDuongDeTu1113 from './ke-tung/ke-tung-tan-duong-de-tu-11-13'
import keTungTanDuongDeTu1417 from './ke-tung/ke-tung-tan-duong-de-tu-14-17'
import keTungTanDuongDeTu1821 from './ke-tung/ke-tung-tan-duong-de-tu-18-21'
import keTungTanDuongDeTu2223 from './ke-tung/ke-tung-tan-duong-de-tu-22-23'
import c24DeTuChoAnSiToanThu from './ke-tung/24-de-tu-cho-an-si-toan-thu'
import keTungTanDuongDeTu2527 from './ke-tung/ke-tung-tan-duong-de-tu-25-27'
import keTungTanDuongDeTu2830 from './ke-tung/ke-tung-tan-duong-de-tu-28-30'
import keTungTanDuongDeTu3133 from './ke-tung/ke-tung-tan-duong-de-tu-31-33'
import keTungTanDuongDeTu3436 from './ke-tung/ke-tung-tan-duong-de-tu-34-36'
import keTungTanDuongDeTu3739 from './ke-tung/ke-tung-tan-duong-de-tu-37-39'
import c1TinhDoPhapMonThuyetYeuGiangNhungDieuTrongYeu from './phap-ngu/1-tinh-do-phap-mon-thuyet-yeu-giang-nhung-dieu-trong-yeu'
import c2PhapNguKhaiThiSauCuocChienOVungGiangChiet from './phap-ngu/2-phap-ngu-khai-thi-sau-cuoc-chien-o-vung-giang-chiet'
import c3NamDoanKhaiThi from './phap-ngu/3-nam-doan-khai-thi'
import c4PhapNguKhaiThiTaiTinhNghiepXa from './phap-ngu/4-phap-ngu-khai-thi-tai-tinh-nghiep-xa'
import c5PhapNguKhaiThiTaiToThucDongDuyenXaHoiCungKet from './phap-ngu/5-phap-ngu-khai-thi-tai-to-thuc-dong-duyen-xa-hoi-cung-ket'
import c6PhapNguKhaiThiTaiPhatGiaoCuSiLamTheGioi from './phap-ngu/6-phap-ngu-khai-thi-tai-phat-giao-cu-si-lam-the-gioi'
import c7PhapNguKhaiThiTaiPhatGiaoCuSiLamTheGioiNgay from './phap-ngu/7-phap-ngu-khai-thi-tai-phat-giao-cu-si-lam-the-gioi-ngay'
import c8PhapNguKhaiThiNhanThanhDanDucPhatThichCaTai from './phap-ngu/8-phap-ngu-khai-thi-nhan-thanh-dan-duc-phat-thich-ca-tai'
import c9KhaiThiVeNiemPhatTaiChuaPhapTangThuongHai from './phap-ngu/9-khai-thi-ve-niem-phat-tai-chua-phap-tang-thuong-hai'
import c10KhaiThiVeQuyCuDaThatTaiLinhNhamNoiVoiHangDe from './phap-ngu/10-khai-thi-ve-quy-cu-da-that-tai-linh-nham-noi-voi-hang-de'
import c1SoQuyenMoDeChuocCaChuyenDoiAoPhongSanhTuTay from './so/1-so-quyen-mo-de-chuoc-ca-chuyen-doi-ao-phong-sanh-tu-tay'
import c2SoThuatDuyenKhoiTrungHungChuaThoLuongOCamChau from './so/2-so-thuat-duyen-khoi-trung-hung-chua-tho-luong-o-cam-chau'
import c3SoQuyenMoTuBoDaiDienThienTuHungGiaoTucTieu from './so/3-so-quyen-mo-tu-bo-dai-dien-thien-tu-hung-giao-tuc-tieu'
import c4SoQuyenMoTraiMeGaoChoTangChungAnSuotNamCua from './so/4-so-quyen-mo-trai-me-gao-cho-tang-chung-an-suot-nam-cua'
import c5SoQuyenMoTuBoDaiDienVaLieuPhongTaiCacVien from './so/5-so-quyen-mo-tu-bo-dai-dien-va-lieu-phong-tai-cac-vien'
import c6SoQuyenMoTuBoDaiDienCuaThienVienTucLaiNuiPho from './so/6-so-quyen-mo-tu-bo-dai-dien-cua-thien-vien-tuc-lai-nui-pho'
import c1LoiBatChoTamBienNgachHuongQuangTrangNghiem from './bat/1-loi-bat-cho-tam-bien-ngach-huong-quang-trang-nghiem'
import c2LoiBatChoTinhDoNguKinh from './bat/2-loi-bat-cho-tinh-do-ngu-kinh'
import c3LoiBatChoMaLoiChiThienDaLaNi from './bat/3-loi-bat-cho-ma-loi-chi-thien-da-la-ni'
import c4LoiBatChoTinhDoPhapHoiKhoaNghi from './bat/4-loi-bat-cho-tinh-do-phap-hoi-khoa-nghi'
import c5LoiBatChoSachSucChungTanLuong from './bat/5-loi-bat-cho-sach-suc-chung-tan-luong'
import c6LoiBatChoBaiGiangGiaiYNghiaTamDuDucDuong from './bat/6-loi-bat-cho-bai-giang-giai-y-nghia-tam-du-duc-duong'
import c7LoiBatChoKinhThuDuong from './bat/7-loi-bat-cho-kinh-thu-duong'
import c1NhungCanCuDeLamChoHetThayMoiNguoiNiemPhatDuoc from './bai-viet-khac/1-nhung-can-cu-de-lam-cho-het-thay-moi-nguoi-niem-phat-duoc'
import c2BienDinhNhamGiaiTruMoiNghiVeChuyenVangSanhTay from './bai-viet-khac/2-bien-dinh-nham-giai-tru-moi-nghi-ve-chuyen-vang-sanh-tay'
import c3ThongCaoTaTuyetTraoDoiThuTu from './bai-viet-khac/3-thong-cao-ta-tuyet-trao-doi-thu-tu'
import c4ThongCaoKhuyenKhapDongBaoToanCauCungNiemThanh from './bai-viet-khac/4-thong-cao-khuyen-khap-dong-bao-toan-cau-cung-niem-thanh'
import c5BienDinhSaiNgoaTrongLoiTuaTacPhamBachTruong from './bai-viet-khac/5-bien-dinh-sai-ngoa-trong-loi-tua-tac-pham-bach-truong'
import c6NhungNghiaLyTrongYeuDanhChoNgheThuocVaXemTuong from './bai-viet-khac/6-nhung-nghia-ly-trong-yeu-danh-cho-nghe-thuoc-va-xem-tuong'
import c7NhungChuyenThoatNan from './bai-viet-khac/7-nhung-chuyen-thoat-nan'
import c8HauThanCuaThiNhanTruongVinhPhu from './bai-viet-khac/8-hau-than-cua-thi-nhan-truong-vinh-phu'
import c9TraLoiCauHoiGiumBanCuaOngDinhPhuocBao from './bai-viet-khac/9-tra-loi-cau-hoi-gium-ban-cua-ong-dinh-phuoc-bao'
import c10LuocTruyenHoaThuongPhapTrang from './bai-viet-khac/10-luoc-truyen-hoa-thuong-phap-trang'
import c1DapLoiHoiCuaSuThienHuanLuocBoCauHoi from './van-dap/1-dap-loi-hoi-cua-su-thien-huan-luoc-bo-cau-hoi'
import c2DapLoiHoiCuaHoaThuongMoTay from './van-dap/2-dap-loi-hoi-cua-hoa-thuong-mo-tay'
import c3DapLoiHoiCuaCuSiNiemPhatTucCuSiChuManhDo from './van-dap/3-dap-loi-hoi-cua-cu-si-niem-phat-tuc-cu-si-chu-manh-do'
import c4DapLoiHoiCuaOngTracTriLap from './van-dap/4-dap-loi-hoi-cua-ong-trac-tri-lap'
import c5DapLoiHoiCuaCuSiThoiThuBinh from './van-dap/5-dap-loi-hoi-cua-cu-si-thoi-thu-binh'
import c6DapLoiHoiCuaHuyenTuHocNhan from './van-dap/6-dap-loi-hoi-cua-huyen-tu-hoc-nhan'
import c7DapLoiHoiCuaCuSiChuVanSan from './van-dap/7-dap-loi-hoi-cua-cu-si-chu-van-san'
import c8DapLoiHoiCuaCuSiDuDaiTich from './van-dap/8-dap-loi-hoi-cua-cu-si-du-dai-tich'
import c9DapLoiHoiCuaCuSiVuongTungBinhLuocCauHoiDi from './van-dap/9-dap-loi-hoi-cua-cu-si-vuong-tung-binh-luoc-cau-hoi-di'
import c10DapLoiHoiCuaCuSiDuyenTinh from './van-dap/10-dap-loi-hoi-cua-cu-si-duyen-tinh'
import c11LoiPheTrenLaThuCuaCuSiNiemPhat from './van-dap/11-loi-phe-tren-la-thu-cua-cu-si-niem-phat'
import c12KeTuTri from './van-dap/12-ke-tu-tri'
import c1VanSoDanhChoPhatThatNhamGieoPhuocCauCon from './van-so/1-van-so-danh-cho-phat-that-nham-gieo-phuoc-cau-con'
import c2VanSoCauSieuVongLinhVangSanhTayPhuongTrongPhat from './van-so/2-van-so-cau-sieu-vong-linh-vang-sanh-tay-phuong-trong-phat'
import c3VanSoDungTrongPhatThatNhamGieoPhuocTangTho from './van-so/3-van-so-dung-trong-phat-that-nham-gieo-phuoc-tang-tho'
import c4VanSoDungChoPhatThatSamHoiPhatNguyen from './van-so/4-van-so-dung-cho-phat-that-sam-hoi-phat-nguyen'
import c5VanSoDungTrongBuoiTungKinhLePhatNhamGieoPhuoc from './van-so/5-van-so-dung-trong-buoi-tung-kinh-le-phat-nham-gieo-phuoc'
import c6VanSoDungTrongPhatThatNhamGieoPhuocTangTho from './van-so/6-van-so-dung-trong-phat-that-nham-gieo-phuoc-tang-tho'
import c7DiepThinhVaVanSoChoPhapHoiPhoLoiThuyLuc from './van-so/7-diep-thinh-va-van-so-cho-phap-hoi-pho-loi-thuy-luc'
import c8VanSoLeBaiKinhDaiPhuongQuangPhatHoaNghiem from './van-so/8-van-so-le-bai-kinh-dai-phuong-quang-phat-hoa-nghiem'
import cauDoi18 from './cau-doi/cau-doi-1-8'
import c9TangCuSiDoiDichTranHaiBai from './cau-doi/9-tang-cu-si-doi-dich-tran-hai-bai'
import c1NgayThuNhatGiangNiemPhatAnChayLaCanBanDeHo from './ho-quoc-tuc-tai/1-ngay-thu-nhat-giang-niem-phat-an-chay-la-can-ban-de-ho'
import c2NgayThuHaiBanVeNhanQuaBaoUngVaSuGiaoDucTrong from './ho-quoc-tuc-tai/2-ngay-thu-hai-ban-ve-nhan-qua-bao-ung-va-su-giao-duc-trong'
import c3NgayThuBaTranThuatNguyenLyNhanQuaVaNeuNhungSu from './ho-quoc-tuc-tai/3-ngay-thu-ba-tran-thuat-nguyen-ly-nhan-qua-va-neu-nhung-su'
import c4NgayThuTuGiangVeNhanQuaLonLaoDeThanhPhatVa from './ho-quoc-tuc-tai/4-ngay-thu-tu-giang-ve-nhan-qua-lon-lao-de-thanh-phat-va'
import c5NgayThuNamGiaiThichSoLuocVeGiaoNghiaLucTucCua from './ho-quoc-tuc-tai/5-ngay-thu-nam-giai-thich-so-luoc-ve-giao-nghia-luc-tuc-cua'
import c6NgayThuSauDungChanDeVaTucDeDePhaTruKienChap from './ho-quoc-tuc-tai/6-ngay-thu-sau-dung-chan-de-va-tuc-de-de-pha-tru-kien-chap'
import c7NgayThuBayGiangVeToiDaiVongNguVaNhungSuNhu from './ho-quoc-tuc-tai/7-ngay-thu-bay-giang-ve-toi-dai-vong-ngu-va-nhung-su-nhu'
import c8NgayThuTamPhapHoiDaVienManGiangTamQuyNguGioi from './ho-quoc-tuc-tai/8-ngay-thu-tam-phap-hoi-da-vien-man-giang-tam-quy-ngu-gioi'
import khaiThiOLinhNham from './khai-thi-linh-nham/khai-thi-o-linh-nham'
import ducDucKhaiMong from './duc-duc-khai-mong/duc-duc-khai-mong'
import c1LoiBatThuNhat from './loi-bat/1-loi-bat-thu-nhat'
import c2LoiBatThuHai from './loi-bat/2-loi-bat-thu-hai'
import c3LoiBatThuBa from './loi-bat/3-loi-bat-thu-ba'
import c1TrungHungTinhTongAnQuangDaiSuHanhNghiepKy from './phu-luc/1-trung-hung-tinh-tong-an-quang-dai-su-hanh-nghiep-ky'
import c2ThuTraLoiCuSiVuongTamTramCuaPhapSuHoangNhat from './phu-luc/2-thu-tra-loi-cu-si-vuong-tam-tram-cua-phap-su-hoang-nhat'
import c3PhapNguBietLuc from './phu-luc/3-phap-ngu-biet-luc'
import thayLoiKetVaHoiHuong from './phu-luc/thay-loi-ket-va-hoi-huong'

export default createReadingBook(
  {
    slug: 'an-quang-van-sao-tam-bien-quyen-5',
    title: 'Ấn Quang Pháp Sư Văn Sao Tam Biên – Quyển 5',
    excerpt: 'Bi ký, kệ tụng, pháp ngữ, vấn đáp, câu đối và Đức Dục Khải Mông, quyển cuối của bộ Tam Biên.',
    description: 'Ấn Quang Pháp Sư Văn Sao, bộ Tam Biên, quyển 5. Bi ký, kệ tụng, pháp ngữ, sớ, bạt, vấn đáp, văn sớ, câu đối, pháp ngữ pháp hội Hộ Quốc Tức Tai ở Thượng Hải, Đức Dục Khải Mông và phụ lục. Quyển cuối của bộ Tam Biên.\n\nĐây là văn sao (thư từ và bài viết) của Ấn Quang Đại Sư, Tổ thứ mười ba của Tịnh độ tông, khuyên người tín nguyện niệm Phật, giữ vẹn luân thường, tin sâu nhân quả. Bửu Quang Tự đệ tử Như Hòa chuyển ngữ, Minh Tiến và Huệ Trang giảo chánh.',
    thumbnail: '/images/courses/an-quang-van-sao-tam-bien.jpg',
    instructor: 'Ấn Quang Đại Sư',
    tags: ['an-quang-dai-su', 'tinh-do'],
    createdAt: '2026-12-30',
  },
  [
    {
      slug: 'bi-ky',
      title: 'Bi ký',
      chapters: [c1BiKyVeViecTauRuongChoNiemPhatDuongChuaBao, c2BiKyVeCongDucCungThinhDaiTangKinhCuaChuaTinh, c3BaiKyVeChuyenChuaThachThanhOTanXuongTrungTu, c4BaiKyVeChuyenSanhTayCuaCuSiLaTuSanhOManHau, c5BaiKyVeSuVangSanhCuaThaiPhuNhanUongMeOng, c6BaiKyVeChuyenSanhTayCuaThienNuNhanVuongThanh, c7BaiKyVeSuSanhTayCuaUuBaDiLacHueTinh, c8BaiKyVeChuyenCuSiDuongBoiVanDuocXaLoi, c9GhiChepSuThatVeThapThoXaLoiDucPhatTaiChuaA, c10TuyenCaoThanhLapPhatGiaoCuSiLamOKhuKimSa],
    },
    {
      slug: 'ke-tung',
      title: 'Kệ tụng, tán dương, đề từ',
      chapters: [keTungTanDuongDeTu12, keTungTanDuongDeTu37, keTungTanDuongDeTu810, keTungTanDuongDeTu1113, keTungTanDuongDeTu1417, keTungTanDuongDeTu1821, keTungTanDuongDeTu2223, c24DeTuChoAnSiToanThu, keTungTanDuongDeTu2527, keTungTanDuongDeTu2830, keTungTanDuongDeTu3133, keTungTanDuongDeTu3436, keTungTanDuongDeTu3739],
    },
    {
      slug: 'phap-ngu',
      title: 'Pháp ngữ',
      chapters: [c1TinhDoPhapMonThuyetYeuGiangNhungDieuTrongYeu, c2PhapNguKhaiThiSauCuocChienOVungGiangChiet, c3NamDoanKhaiThi, c4PhapNguKhaiThiTaiTinhNghiepXa, c5PhapNguKhaiThiTaiToThucDongDuyenXaHoiCungKet, c6PhapNguKhaiThiTaiPhatGiaoCuSiLamTheGioi, c7PhapNguKhaiThiTaiPhatGiaoCuSiLamTheGioiNgay, c8PhapNguKhaiThiNhanThanhDanDucPhatThichCaTai, c9KhaiThiVeNiemPhatTaiChuaPhapTangThuongHai, c10KhaiThiVeQuyCuDaThatTaiLinhNhamNoiVoiHangDe],
    },
    {
      slug: 'so',
      title: 'Sớ',
      chapters: [c1SoQuyenMoDeChuocCaChuyenDoiAoPhongSanhTuTay, c2SoThuatDuyenKhoiTrungHungChuaThoLuongOCamChau, c3SoQuyenMoTuBoDaiDienThienTuHungGiaoTucTieu, c4SoQuyenMoTraiMeGaoChoTangChungAnSuotNamCua, c5SoQuyenMoTuBoDaiDienVaLieuPhongTaiCacVien, c6SoQuyenMoTuBoDaiDienCuaThienVienTucLaiNuiPho],
    },
    {
      slug: 'bat',
      title: 'Bạt',
      chapters: [c1LoiBatChoTamBienNgachHuongQuangTrangNghiem, c2LoiBatChoTinhDoNguKinh, c3LoiBatChoMaLoiChiThienDaLaNi, c4LoiBatChoTinhDoPhapHoiKhoaNghi, c5LoiBatChoSachSucChungTanLuong, c6LoiBatChoBaiGiangGiaiYNghiaTamDuDucDuong, c7LoiBatChoKinhThuDuong],
    },
    {
      slug: 'bai-viet-khac',
      title: 'Những bài viết khác',
      chapters: [c1NhungCanCuDeLamChoHetThayMoiNguoiNiemPhatDuoc, c2BienDinhNhamGiaiTruMoiNghiVeChuyenVangSanhTay, c3ThongCaoTaTuyetTraoDoiThuTu, c4ThongCaoKhuyenKhapDongBaoToanCauCungNiemThanh, c5BienDinhSaiNgoaTrongLoiTuaTacPhamBachTruong, c6NhungNghiaLyTrongYeuDanhChoNgheThuocVaXemTuong, c7NhungChuyenThoatNan, c8HauThanCuaThiNhanTruongVinhPhu, c9TraLoiCauHoiGiumBanCuaOngDinhPhuocBao, c10LuocTruyenHoaThuongPhapTrang],
    },
    {
      slug: 'van-dap',
      title: 'Vấn đáp',
      chapters: [c1DapLoiHoiCuaSuThienHuanLuocBoCauHoi, c2DapLoiHoiCuaHoaThuongMoTay, c3DapLoiHoiCuaCuSiNiemPhatTucCuSiChuManhDo, c4DapLoiHoiCuaOngTracTriLap, c5DapLoiHoiCuaCuSiThoiThuBinh, c6DapLoiHoiCuaHuyenTuHocNhan, c7DapLoiHoiCuaCuSiChuVanSan, c8DapLoiHoiCuaCuSiDuDaiTich, c9DapLoiHoiCuaCuSiVuongTungBinhLuocCauHoiDi, c10DapLoiHoiCuaCuSiDuyenTinh, c11LoiPheTrenLaThuCuaCuSiNiemPhat, c12KeTuTri],
    },
    {
      slug: 'van-so',
      title: 'Văn sớ',
      chapters: [c1VanSoDanhChoPhatThatNhamGieoPhuocCauCon, c2VanSoCauSieuVongLinhVangSanhTayPhuongTrongPhat, c3VanSoDungTrongPhatThatNhamGieoPhuocTangTho, c4VanSoDungChoPhatThatSamHoiPhatNguyen, c5VanSoDungTrongBuoiTungKinhLePhatNhamGieoPhuoc, c6VanSoDungTrongPhatThatNhamGieoPhuocTangTho, c7DiepThinhVaVanSoChoPhapHoiPhoLoiThuyLuc, c8VanSoLeBaiKinhDaiPhuongQuangPhatHoaNghiem],
    },
    {
      slug: 'cau-doi',
      title: 'Câu đối',
      chapters: [cauDoi18, c9TangCuSiDoiDichTranHaiBai],
    },
    {
      slug: 'ho-quoc-tuc-tai',
      title: 'Thượng Hải Hộ Quốc Tức Tai pháp ngữ',
      chapters: [c1NgayThuNhatGiangNiemPhatAnChayLaCanBanDeHo, c2NgayThuHaiBanVeNhanQuaBaoUngVaSuGiaoDucTrong, c3NgayThuBaTranThuatNguyenLyNhanQuaVaNeuNhungSu, c4NgayThuTuGiangVeNhanQuaLonLaoDeThanhPhatVa, c5NgayThuNamGiaiThichSoLuocVeGiaoNghiaLucTucCua, c6NgayThuSauDungChanDeVaTucDeDePhaTruKienChap, c7NgayThuBayGiangVeToiDaiVongNguVaNhungSuNhu, c8NgayThuTamPhapHoiDaVienManGiangTamQuyNguGioi],
    },
    {
      slug: 'khai-thi-linh-nham',
      title: 'Khai thị ở Linh Nham',
      chapters: [khaiThiOLinhNham],
    },
    {
      slug: 'duc-duc-khai-mong',
      title: 'Đức Dục Khải Mông',
      chapters: [ducDucKhaiMong],
    },
    {
      slug: 'loi-bat',
      title: 'Những lời bạt',
      chapters: [c1LoiBatThuNhat, c2LoiBatThuHai, c3LoiBatThuBa],
    },
    {
      slug: 'phu-luc',
      title: 'Phụ lục',
      chapters: [c1TrungHungTinhTongAnQuangDaiSuHanhNghiepKy, c2ThuTraLoiCuSiVuongTamTramCuaPhapSuHoangNhat, c3PhapNguBietLuc, thayLoiKetVaHoiHuong],
    },
  ],
)
