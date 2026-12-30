import { createReadingBook } from '../reading-book'
import loiGiaiBay from './loi-dau/loi-giai-bay'
import c1ThuGoiHoaThuongTheAnChuaDaiHungThien from './thu-tu/1-thu-goi-hoa-thuong-the-an-chua-dai-hung-thien'
import c2ThuBanLuanCungBanHuuVeCuongYeuCuaViecGiao from './thu-tu/2-thu-ban-luan-cung-ban-huu-ve-cuong-yeu-cua-viec-giao'
import c3ThuGoiDaiSuDungMinh from './thu-tu/3-thu-goi-dai-su-dung-minh'
import c4ThuGoiSuNgoKhai from './thu-tu/4-thu-goi-su-ngo-khai'
import c5ThuTraLoiSuHaiThu from './thu-tu/5-thu-tra-loi-su-hai-thu'
import c6ThuGoiSuCanKyChuaTuMinhQuanTong from './thu-tu/6-thu-goi-su-can-ky-chua-tu-minh-quan-tong'
import c7ThuGoiToaBaoPhatHocLuocTrich from './thu-tu/7-thu-goi-toa-bao-phat-hoc-luoc-trich'
import c8ThuTraLoiCuSiBocDaiPham from './thu-tu/8-thu-tra-loi-cu-si-boc-dai-pham'
import c9ThuTraLoiCuSiTaDungThoatOThaiThuanThuThuNhat from './thu-tu/9-thu-tra-loi-cu-si-ta-dung-thoat-o-thai-thuan-thu-thu-nhat'
import c10ThuTraLoiCuSiTaDungThoatOThaiThuanThuThuHai from './thu-tu/10-thu-tra-loi-cu-si-ta-dung-thoat-o-thai-thuan-thu-thu-hai'
import c11ThuTraLoiCuSiDangBaThanhThuThuNhat from './thu-tu/11-thu-tra-loi-cu-si-dang-ba-thanh-thu-thu-nhat'
import c12ThuTraLoiCuSiDangBaThanhThuThuHai from './thu-tu/12-thu-tra-loi-cu-si-dang-ba-thanh-thu-thu-hai'
import c13ThuTraLoiCuSiDangTanAn from './thu-tu/13-thu-tra-loi-cu-si-dang-tan-an'
import c14ThuGoiCuSiLuuDinhThanhOPhuocKien from './thu-tu/14-thu-goi-cu-si-luu-dinh-thanh-o-phuoc-kien'
import c15ThuTraLoiCuSiCaoThieuLanThuThuNhat from './thu-tu/15-thu-tra-loi-cu-si-cao-thieu-lan-thu-thu-nhat'
import c16ThuTraLoiCuSiCaoThieuLanThuThuHai from './thu-tu/16-thu-tra-loi-cu-si-cao-thieu-lan-thu-thu-hai'
import c17ThuTraLoiCuSiCaoThieuLanThuThuBa from './thu-tu/17-thu-tra-loi-cu-si-cao-thieu-lan-thu-thu-ba'
import c18ThuTraLoiCuSiCaoThieuLanThuThuTu from './thu-tu/18-thu-tra-loi-cu-si-cao-thieu-lan-thu-thu-tu'
import c19ThuGoiCuSiTranTichChau from './thu-tu/19-thu-goi-cu-si-tran-tich-chau'
import c20ThuGoiCuSiTamNguyenVietThayChoBan from './thu-tu/20-thu-goi-cu-si-tam-nguyen-viet-thay-cho-ban'
import c21ThuGoiCuSiVeCamChau from './thu-tu/21-thu-goi-cu-si-ve-cam-chau'
import c22ThuTraLoiCuSiLamGioiSanhOThaiThuanThuThuNhat from './thu-tu/22-thu-tra-loi-cu-si-lam-gioi-sanh-o-thai-thuan-thu-thu-nhat'
import c23ThuTraLoiCuSiLamGioiSanhOThaiThuanThuThuHai from './thu-tu/23-thu-tra-loi-cu-si-lam-gioi-sanh-o-thai-thuan-thu-thu-hai'
import c24ThuGoiCuSiLamChiPhanOThaiThuanThuThuNhat from './thu-tu/24-thu-goi-cu-si-lam-chi-phan-o-thai-thuan-thu-thu-nhat'
import c25ThuGoiCuSiLamChiPhanOThaiThuanThuThuHai from './thu-tu/25-thu-goi-cu-si-lam-chi-phan-o-thai-thuan-thu-thu-hai'
import c26ThuTraLoiAnhEmCuSiXOVinhGia from './thu-tu/26-thu-tra-loi-anh-em-cu-si-x-o-vinh-gia'
import c27ThuTraLoiCuSiXOVinhGiaThuThuNhat from './thu-tu/27-thu-tra-loi-cu-si-x-o-vinh-gia-thu-thu-nhat'
import c28ThuTraLoiCuSiXOVinhGiaThuThuHai from './thu-tu/28-thu-tra-loi-cu-si-x-o-vinh-gia-thu-thu-hai'
import c29ThuTraLoiCuSiXOVinhGiaThuThuBa from './thu-tu/29-thu-tra-loi-cu-si-x-o-vinh-gia-thu-thu-ba'
import c30ThuTraLoiCuSiXOVinhGiaThuThuTu from './thu-tu/30-thu-tra-loi-cu-si-x-o-vinh-gia-thu-thu-tu'
import c31ThuTraLoiCuSiXOVinhGiaThuThuNam from './thu-tu/31-thu-tra-loi-cu-si-x-o-vinh-gia-thu-thu-nam'
import c32ThuTraLoiCuSiXOVinhGiaThuThuSau from './thu-tu/32-thu-tra-loi-cu-si-x-o-vinh-gia-thu-thu-sau'
import c33ThuGoiNuSiTuPhuocHien from './thu-tu/33-thu-goi-nu-si-tu-phuoc-hien'
import c34ThuGoiSuKhangTrach from './thu-tu/34-thu-goi-su-khang-trach'
import c35ThuGoiPhapSuDeNhan from './thu-tu/35-thu-goi-phap-su-de-nhan'
import c36ThuGoiSuNgocTru from './thu-tu/36-thu-goi-su-ngoc-tru'
import c37ThuGoiCuSiHuaKhoatNhienOQuangDongVietThayCho from './thu-tu/37-thu-goi-cu-si-hua-khoat-nhien-o-quang-dong-viet-thay-cho'
import c38ThuTraLoiCuSiDinhPhuocBaoLuanVeChuyenTyHuong from './thu-tu/38-thu-tra-loi-cu-si-dinh-phuoc-bao-luan-ve-chuyen-ty-huong'
import c39ThuGoiHieuLiemTieuVinhHoaOQuangDongVietThay from './thu-tu/39-thu-goi-hieu-liem-tieu-vinh-hoa-o-quang-dong-viet-thay'
import c40ThuGoiCuSiXVietThaySuLieuDu from './thu-tu/40-thu-goi-cu-si-x-viet-thay-su-lieu-du'
import c41ThuGoiPhuNhanXOHaiDiemVietThayThayNgoKhai from './thu-tu/41-thu-goi-phu-nhan-x-o-hai-diem-viet-thay-thay-ngo-khai'
import c42ThuGoiCoMauTuPhuNhanOHaiDiemVietThayThayNgo from './thu-tu/42-thu-goi-co-mau-tu-phu-nhan-o-hai-diem-viet-thay-thay-ngo'
import c43ThuTraLoiCuSiXOVinhGiaThuThuNhat from './thu-tu/43-thu-tra-loi-cu-si-x-o-vinh-gia-thu-thu-nhat'
import c44ThuTraLoiCuSiXOVinhGiaThuThuHai from './thu-tu/44-thu-tra-loi-cu-si-x-o-vinh-gia-thu-thu-hai'
import c45ThuTraLoiCuSiXOVinhGiaThuThuBa from './thu-tu/45-thu-tra-loi-cu-si-x-o-vinh-gia-thu-thu-ba'
import c46ThuTraLoiCuSiXOVinhGiaThuThuTu from './thu-tu/46-thu-tra-loi-cu-si-x-o-vinh-gia-thu-thu-tu'
import c47ThuTraLoiCuSiXOVinhGiaThuThuNam from './thu-tu/47-thu-tra-loi-cu-si-x-o-vinh-gia-thu-thu-nam'
import c48ThuTraLoiCuSiXOVinhGiaThuThuSau from './thu-tu/48-thu-tra-loi-cu-si-x-o-vinh-gia-thu-thu-sau'
import c49ThuTraLoiCuSiXOVinhGiaThuThuBay from './thu-tu/49-thu-tra-loi-cu-si-x-o-vinh-gia-thu-thu-bay'
import c50ThuTraLoiCuSiXOVinhGiaThuThuTam from './thu-tu/50-thu-tra-loi-cu-si-x-o-vinh-gia-thu-thu-tam'
import c51ThuTraLoiCuSiXOVinhGiaThuThuChin from './thu-tu/51-thu-tra-loi-cu-si-x-o-vinh-gia-thu-thu-chin'
import c52ThuTraLoiCuSiChuQuanTranhOVinhGia from './thu-tu/52-thu-tra-loi-cu-si-chu-quan-tranh-o-vinh-gia'
import c53ThuTraLoiSuHoangNhat from './thu-tu/53-thu-tra-loi-su-hoang-nhat'
import c54ThuTraLoiCuSiVuuTichAmOVoTich from './thu-tu/54-thu-tra-loi-cu-si-vuu-tich-am-o-vo-tich'
import c55ThuDuDinhTraLoiViCuSiX from './thu-tu/55-thu-du-dinh-tra-loi-vi-cu-si-x'
import c56ThuGoiCuSiCaoHacNien from './thu-tu/56-thu-goi-cu-si-cao-hac-nien'
import c57ThuHoiThamBenhPhapSuDeNhan from './thu-tu/57-thu-hoi-tham-benh-phap-su-de-nhan'
import c58ThuTraLoiThayHoangNhatThuThuNhat from './thu-tu/58-thu-tra-loi-thay-hoang-nhat-thu-thu-nhat'
import c59ThuTraLoiThayHoangNhatThuThuHai from './thu-tu/59-thu-tra-loi-thay-hoang-nhat-thu-thu-hai'
import c60ThuTraLoiCuSiUongMongTung from './thu-tu/60-thu-tra-loi-cu-si-uong-mong-tung'
import c61ThuTraLoiCuSiTranHueSieu from './thu-tu/61-thu-tra-loi-cu-si-tran-hue-sieu'
import c62ThuTraLoiOngLyAnTau from './thu-tu/62-thu-tra-loi-ong-ly-an-tau'
import c63ThuTraLoiCuSiVuuHoangNhu from './thu-tu/63-thu-tra-loi-cu-si-vuu-hoang-nhu'
import c64ThuTraLoiCuSiThichTriChauThuThuNhat from './thu-tu/64-thu-tra-loi-cu-si-thich-tri-chau-thu-thu-nhat'
import c65ThuTraLoiCuSiThichTriChauThuThuHai from './thu-tu/65-thu-tra-loi-cu-si-thich-tri-chau-thu-thu-hai'
import c66ThuTraLoiCuSiThichTriChauThuThuBa from './thu-tu/66-thu-tra-loi-cu-si-thich-tri-chau-thu-thu-ba'
import c67ThuTraLoiCuSiPhamCoNongThuThuNhat from './thu-tu/67-thu-tra-loi-cu-si-pham-co-nong-thu-thu-nhat'
import c68ThuTraLoiCuSiPhamCoNongThuThuHai from './thu-tu/68-thu-tra-loi-cu-si-pham-co-nong-thu-thu-hai'
import c69ThuTraLoiCuSiNgoHyChanThuThuNhat from './thu-tu/69-thu-tra-loi-cu-si-ngo-hy-chan-thu-thu-nhat'
import c70ThuTraLoiCuSiNgoHyChanThuThuHai from './thu-tu/70-thu-tra-loi-cu-si-ngo-hy-chan-thu-thu-hai'
import c71ThuTraLoiCuSiNgoHyChanThuThuBa from './thu-tu/71-thu-tra-loi-cu-si-ngo-hy-chan-thu-thu-ba'
import c72ThuTraLoiCuSiLucGiaHien from './thu-tu/72-thu-tra-loi-cu-si-luc-gia-hien'
import c73ThuTraLoiCuSiLuuTriKhong from './thu-tu/73-thu-tra-loi-cu-si-luu-tri-khong'
import c74ThuTraLoiCuSiChuTriMau from './thu-tu/74-thu-tra-loi-cu-si-chu-tri-mau'
import c75ThuTraLoiCuSiX from './thu-tu/75-thu-tra-loi-cu-si-x'
import c76ThuTraLoiCuSiHoangTriHai from './thu-tu/76-thu-tra-loi-cu-si-hoang-tri-hai'
import c77ThuTraLoiCuSiPhanDoiPhu from './thu-tu/77-thu-tra-loi-cu-si-phan-doi-phu'
import c78ThuGoiCuSiNhiepVanDai from './thu-tu/78-thu-goi-cu-si-nhiep-van-dai'
import c79ThuTraLoiCuSiKieuTriNhu from './thu-tu/79-thu-tra-loi-cu-si-kieu-tri-nhu'
import c80ThuTraLoiCuSiGiangDichVien from './thu-tu/80-thu-tra-loi-cu-si-giang-dich-vien'
import c81ThuTraLoiCuSiDuongDaiVien from './thu-tu/81-thu-tra-loi-cu-si-duong-dai-vien'
import c82ThuTraLoiCuSiUongVuMoc from './thu-tu/82-thu-tra-loi-cu-si-uong-vu-moc'
import c83ThuTraLoiSuThinhCo from './thu-tu/83-thu-tra-loi-su-thinh-co'
import c84ThuTraLoiCuSiPhuongVienPham from './thu-tu/84-thu-tra-loi-cu-si-phuong-vien-pham'
import c85ThuTraLoiCuSiHueLang from './thu-tu/85-thu-tra-loi-cu-si-hue-lang'
import c86ThuTraLoiBangKheTrinh from './thu-tu/86-thu-tra-loi-bang-khe-trinh'
import c87ThuTraLoiCuSiVienVanThuan from './thu-tu/87-thu-tra-loi-cu-si-vien-van-thuan'
import c88ThuTraLoiCuSiVienPhuocCau from './thu-tu/88-thu-tra-loi-cu-si-vien-phuoc-cau'
import c89ThuGoiChuPhapLoiDongTu from './thu-tu/89-thu-goi-chu-phap-loi-dong-tu'
import c90ThuGoiMaKheTay from './thu-tu/90-thu-goi-ma-khe-tay'

export default createReadingBook(
  {
    slug: 'an-quang-van-sao-tang-quang-chanh-bien-quyen-1',
    title: 'Ấn Quang Pháp Sư Văn Sao Tăng Quảng Chánh Biên – Quyển 1',
    excerpt: 'Lời giãi bày của dịch giả và 90 lá thư đầu tiên Ấn Quang Đại Sư gửi hàng đạo tục.',
    description: 'Ấn Quang Pháp Sư Văn Sao, bộ Chánh Biên, quyển 1. Lời giãi bày của dịch giả và phần đầu mục Thư từ, gồm thư số 1 đến 90.\n\nĐây là văn sao (thư từ và bài viết) của Ấn Quang Đại Sư, Tổ thứ mười ba của Tịnh độ tông, khuyên người tín nguyện niệm Phật, giữ vẹn luân thường, tin sâu nhân quả. Bửu Quang Tự đệ tử Như Hòa chuyển ngữ, Minh Tiến và Huệ Trang giảo chánh.',
    thumbnail: '/images/courses/an-quang-van-sao-tang-quang-chanh-bien.jpg',
    instructor: 'Ấn Quang Đại Sư',
    tags: ['an-quang-dai-su', 'tinh-do'],
    createdAt: '2026-12-30',
  },
  [
    {
      slug: 'loi-dau',
      title: 'Lời đầu sách',
      chapters: [loiGiaiBay],
    },
    {
      slug: 'thu-tu',
      title: 'Thư từ',
      chapters: [c1ThuGoiHoaThuongTheAnChuaDaiHungThien, c2ThuBanLuanCungBanHuuVeCuongYeuCuaViecGiao, c3ThuGoiDaiSuDungMinh, c4ThuGoiSuNgoKhai, c5ThuTraLoiSuHaiThu, c6ThuGoiSuCanKyChuaTuMinhQuanTong, c7ThuGoiToaBaoPhatHocLuocTrich, c8ThuTraLoiCuSiBocDaiPham, c9ThuTraLoiCuSiTaDungThoatOThaiThuanThuThuNhat, c10ThuTraLoiCuSiTaDungThoatOThaiThuanThuThuHai, c11ThuTraLoiCuSiDangBaThanhThuThuNhat, c12ThuTraLoiCuSiDangBaThanhThuThuHai, c13ThuTraLoiCuSiDangTanAn, c14ThuGoiCuSiLuuDinhThanhOPhuocKien, c15ThuTraLoiCuSiCaoThieuLanThuThuNhat, c16ThuTraLoiCuSiCaoThieuLanThuThuHai, c17ThuTraLoiCuSiCaoThieuLanThuThuBa, c18ThuTraLoiCuSiCaoThieuLanThuThuTu, c19ThuGoiCuSiTranTichChau, c20ThuGoiCuSiTamNguyenVietThayChoBan, c21ThuGoiCuSiVeCamChau, c22ThuTraLoiCuSiLamGioiSanhOThaiThuanThuThuNhat, c23ThuTraLoiCuSiLamGioiSanhOThaiThuanThuThuHai, c24ThuGoiCuSiLamChiPhanOThaiThuanThuThuNhat, c25ThuGoiCuSiLamChiPhanOThaiThuanThuThuHai, c26ThuTraLoiAnhEmCuSiXOVinhGia, c27ThuTraLoiCuSiXOVinhGiaThuThuNhat, c28ThuTraLoiCuSiXOVinhGiaThuThuHai, c29ThuTraLoiCuSiXOVinhGiaThuThuBa, c30ThuTraLoiCuSiXOVinhGiaThuThuTu, c31ThuTraLoiCuSiXOVinhGiaThuThuNam, c32ThuTraLoiCuSiXOVinhGiaThuThuSau, c33ThuGoiNuSiTuPhuocHien, c34ThuGoiSuKhangTrach, c35ThuGoiPhapSuDeNhan, c36ThuGoiSuNgocTru, c37ThuGoiCuSiHuaKhoatNhienOQuangDongVietThayCho, c38ThuTraLoiCuSiDinhPhuocBaoLuanVeChuyenTyHuong, c39ThuGoiHieuLiemTieuVinhHoaOQuangDongVietThay, c40ThuGoiCuSiXVietThaySuLieuDu, c41ThuGoiPhuNhanXOHaiDiemVietThayThayNgoKhai, c42ThuGoiCoMauTuPhuNhanOHaiDiemVietThayThayNgo, c43ThuTraLoiCuSiXOVinhGiaThuThuNhat, c44ThuTraLoiCuSiXOVinhGiaThuThuHai, c45ThuTraLoiCuSiXOVinhGiaThuThuBa, c46ThuTraLoiCuSiXOVinhGiaThuThuTu, c47ThuTraLoiCuSiXOVinhGiaThuThuNam, c48ThuTraLoiCuSiXOVinhGiaThuThuSau, c49ThuTraLoiCuSiXOVinhGiaThuThuBay, c50ThuTraLoiCuSiXOVinhGiaThuThuTam, c51ThuTraLoiCuSiXOVinhGiaThuThuChin, c52ThuTraLoiCuSiChuQuanTranhOVinhGia, c53ThuTraLoiSuHoangNhat, c54ThuTraLoiCuSiVuuTichAmOVoTich, c55ThuDuDinhTraLoiViCuSiX, c56ThuGoiCuSiCaoHacNien, c57ThuHoiThamBenhPhapSuDeNhan, c58ThuTraLoiThayHoangNhatThuThuNhat, c59ThuTraLoiThayHoangNhatThuThuHai, c60ThuTraLoiCuSiUongMongTung, c61ThuTraLoiCuSiTranHueSieu, c62ThuTraLoiOngLyAnTau, c63ThuTraLoiCuSiVuuHoangNhu, c64ThuTraLoiCuSiThichTriChauThuThuNhat, c65ThuTraLoiCuSiThichTriChauThuThuHai, c66ThuTraLoiCuSiThichTriChauThuThuBa, c67ThuTraLoiCuSiPhamCoNongThuThuNhat, c68ThuTraLoiCuSiPhamCoNongThuThuHai, c69ThuTraLoiCuSiNgoHyChanThuThuNhat, c70ThuTraLoiCuSiNgoHyChanThuThuHai, c71ThuTraLoiCuSiNgoHyChanThuThuBa, c72ThuTraLoiCuSiLucGiaHien, c73ThuTraLoiCuSiLuuTriKhong, c74ThuTraLoiCuSiChuTriMau, c75ThuTraLoiCuSiX, c76ThuTraLoiCuSiHoangTriHai, c77ThuTraLoiCuSiPhanDoiPhu, c78ThuGoiCuSiNhiepVanDai, c79ThuTraLoiCuSiKieuTriNhu, c80ThuTraLoiCuSiGiangDichVien, c81ThuTraLoiCuSiDuongDaiVien, c82ThuTraLoiCuSiUongVuMoc, c83ThuTraLoiSuThinhCo, c84ThuTraLoiCuSiPhuongVienPham, c85ThuTraLoiCuSiHueLang, c86ThuTraLoiBangKheTrinh, c87ThuTraLoiCuSiVienVanThuan, c88ThuTraLoiCuSiVienPhuocCau, c89ThuGoiChuPhapLoiDongTu, c90ThuGoiMaKheTay],
    },
  ],
)
