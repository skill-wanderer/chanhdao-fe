import { createReadingBook } from '../reading-book'
import tua from './mo-dau/tua'
import mayLoiBayTo from './mo-dau/may-loi-bay-to'
import loiBat from './mo-dau/loi-bat'
import c1ThoDapChoCuSiDangBaThanhIIi from './cac-la-tho/1-tho-dap-cho-cu-si-dang-ba-thanh-i-ii'
import c2ThoDapCuSiDangTanAn from './cac-la-tho/2-tho-dap-cu-si-dang-tan-an'
import c3ThoDapCuSiCaoThieuLan12 from './cac-la-tho/3-tho-dap-cu-si-cao-thieu-lan-1-2'
import c4ThoGuiCuSiTranTichChau from './cac-la-tho/4-tho-gui-cu-si-tran-tich-chau'
import c5ThoDapCuSiLamGioiSanh from './cac-la-tho/5-tho-dap-cu-si-lam-gioi-sanh'
import c6ThoDapAnhEmMotViCuSiOVinhGia from './cac-la-tho/6-tho-dap-anh-em-mot-vi-cu-si-o-vinh-gia'
import c7ThoDapCuSiBocDaiPham from './cac-la-tho/7-tho-dap-cu-si-boc-dai-pham'
import c8ThoGoiCuSiVeCamChau from './cac-la-tho/8-tho-goi-cu-si-ve-cam-chau'
import c9ThoDapMotCuSiOVinhGia from './cac-la-tho/9-tho-dap-mot-cu-si-o-vinh-gia'
import c10ThoGoiNuSiTuPhuocHien from './cac-la-tho/10-tho-goi-nu-si-tu-phuoc-hien'
import c11ThoGoiDeNhanPhapSu from './cac-la-tho/11-tho-goi-de-nhan-phap-su'
import c12ThoDapMotCuSiOVinhGia from './cac-la-tho/12-tho-dap-mot-cu-si-o-vinh-gia'
import c13ThoDapMotCuSiPhuNguyenTho from './cac-la-tho/13-tho-dap-mot-cu-si-phu-nguyen-tho'
import c14ThoDapCuSiTranHueSieu from './cac-la-tho/14-tho-dap-cu-si-tran-hue-sieu'
import c15ThoDapLyAnTau from './cac-la-tho/15-tho-dap-ly-an-tau'
import c16ThoDapCuSiPhamCoNong from './cac-la-tho/16-tho-dap-cu-si-pham-co-nong'
import c17ThoDapCuSiNgoHiChan from './cac-la-tho/17-tho-dap-cu-si-ngo-hi-chan'
import c18ThoDapCuSiLuuTriKhong from './cac-la-tho/18-tho-dap-cu-si-luu-tri-khong'
import c19ThoDapCuSiChauTriMau13 from './cac-la-tho/19-tho-dap-cu-si-chau-tri-mau-1-3'
import c20ThoDapChoCuSiUongVoMoc from './cac-la-tho/20-tho-dap-cho-cu-si-uong-vo-moc'
import c21ThoDapMotCuSiONinhBa from './cac-la-tho/21-tho-dap-mot-cu-si-o-ninh-ba'
import c22ThoDapNhacTienKieu from './cac-la-tho/22-tho-dap-nhac-tien-kieu'
import c23ThoDapCuSiTruongVanLoi from './cac-la-tho/23-tho-dap-cu-si-truong-van-loi'
import c24ThoGoiCuSiTaDungThoat from './cac-la-tho/24-tho-goi-cu-si-ta-dung-thoat'
import c25ThoDapChoCuSiTaThanhMinh from './cac-la-tho/25-tho-dap-cho-cu-si-ta-thanh-minh'
import c26ThoDapCuSiMaKheTay13 from './cac-la-tho/26-tho-dap-cu-si-ma-khe-tay-1-3'
import c27ThoDapMotCuSiODongGiang from './cac-la-tho/27-tho-dap-mot-cu-si-o-dong-giang'
import c28ThoDapHaiCuSiNganNhuDatNhu from './cac-la-tho/28-tho-dap-hai-cu-si-ngan-nhu-dat-nhu'
import c29ThoDapCuSiBaoSuHien from './cac-la-tho/29-tho-dap-cu-si-bao-su-hien'
import c30ThoDapPhapHaiDaiSu from './cac-la-tho/30-tho-dap-phap-hai-dai-su'
import c31ThoDapCuSiHoangHamChi from './cac-la-tho/31-tho-dap-cu-si-hoang-ham-chi'
import c32ThoDapCuSiHaHueChieu from './cac-la-tho/32-tho-dap-cu-si-ha-hue-chieu'
import c33ThoDapCuSiUcTriLang from './cac-la-tho/33-tho-dap-cu-si-uc-tri-lang'
import c34ThoDapMotViCuSi from './cac-la-tho/34-tho-dap-mot-vi-cu-si'
import c35ThoDapCuSiChauManhDo110 from './cac-la-tho/35-tho-dap-cu-si-chau-manh-do-1-10'
import c36ThoDapCuSiCuuBoiKhanh12 from './cac-la-tho/36-tho-dap-cu-si-cuu-boi-khanh-1-2'
import c37ThoKhuyenDayMotViTyKheoNi from './cac-la-tho/37-tho-khuyen-day-mot-vi-ty-kheo-ni'
import c38ThoDapCuSiPhamCoNong from './cac-la-tho/38-tho-dap-cu-si-pham-co-nong'
import c39ThoKhuyenNguoiMoiPhatTamHocPhat from './cac-la-tho/39-tho-khuyen-nguoi-moi-phat-tam-hoc-phat'
import c40ThoDapCuSiChauTungNghieuPhuNguyenTho from './cac-la-tho/40-tho-dap-cu-si-chau-tung-nghieu-phu-nguyen-tho'
import c41ThoDapCuSiDuongDucQuan from './cac-la-tho/41-tho-dap-cu-si-duong-duc-quan'
import c42ThoDapCuSiPhatDien from './cac-la-tho/42-tho-dap-cu-si-phat-dien'
import c43ThoDapCuSiHoangTungBinh from './cac-la-tho/43-tho-dap-cu-si-hoang-tung-binh'
import c44ThoDapCuSiTrachPham from './cac-la-tho/44-tho-dap-cu-si-trach-pham'
import c45Dap20CauHoiCuaCuSiKhucThienDuong from './cac-la-tho/45-dap-20-cau-hoi-cua-cu-si-khuc-thien-duong'
import c46MotBucThoPhucDapKhapNoi from './cac-la-tho/46-mot-buc-tho-phuc-dap-khap-noi'
import vuonThoTinhDo from './phu-luc/vuon-tho-tinh-do'

export default createReadingBook(
  {
    slug: 'la-thu-tinh-do',
    title: 'Lá Thư Tịnh Độ',
    excerpt: 'Thư của Đại sư Ấn Quang chỉ dạy người niệm Phật, Hòa thượng Thích Thiền Tâm trích dịch.',
    description: 'Bốn mươi sáu lá thư của Đại sư Ấn Quang, vị Tổ thứ mười ba tông Tịnh độ, giải đáp cho cư sĩ về niệm Phật, sám hối, nhân quả và việc tu giữa đời thường; kèm vườn thơ Tịnh độ.',
    thumbnail: '/images/courses/la-thu-tinh-do.jpg',
    instructor: 'Đại sư Ấn Quang',
    tags: ['tinh-do', 'niem-phat', 'an-quang'],
    createdAt: '2027-01-03',
  },
  [
    {
      slug: 'mo-dau',
      title: 'Mở đầu',
      chapters: [tua, mayLoiBayTo, loiBat],
    },
    {
      slug: 'cac-la-tho',
      title: 'Các Lá Thơ',
      chapters: [c1ThoDapChoCuSiDangBaThanhIIi, c2ThoDapCuSiDangTanAn, c3ThoDapCuSiCaoThieuLan12, c4ThoGuiCuSiTranTichChau, c5ThoDapCuSiLamGioiSanh, c6ThoDapAnhEmMotViCuSiOVinhGia, c7ThoDapCuSiBocDaiPham, c8ThoGoiCuSiVeCamChau, c9ThoDapMotCuSiOVinhGia, c10ThoGoiNuSiTuPhuocHien, c11ThoGoiDeNhanPhapSu, c12ThoDapMotCuSiOVinhGia, c13ThoDapMotCuSiPhuNguyenTho, c14ThoDapCuSiTranHueSieu, c15ThoDapLyAnTau, c16ThoDapCuSiPhamCoNong, c17ThoDapCuSiNgoHiChan, c18ThoDapCuSiLuuTriKhong, c19ThoDapCuSiChauTriMau13, c20ThoDapChoCuSiUongVoMoc, c21ThoDapMotCuSiONinhBa, c22ThoDapNhacTienKieu, c23ThoDapCuSiTruongVanLoi, c24ThoGoiCuSiTaDungThoat, c25ThoDapChoCuSiTaThanhMinh, c26ThoDapCuSiMaKheTay13, c27ThoDapMotCuSiODongGiang, c28ThoDapHaiCuSiNganNhuDatNhu, c29ThoDapCuSiBaoSuHien, c30ThoDapPhapHaiDaiSu, c31ThoDapCuSiHoangHamChi, c32ThoDapCuSiHaHueChieu, c33ThoDapCuSiUcTriLang, c34ThoDapMotViCuSi, c35ThoDapCuSiChauManhDo110, c36ThoDapCuSiCuuBoiKhanh12, c37ThoKhuyenDayMotViTyKheoNi, c38ThoDapCuSiPhamCoNong, c39ThoKhuyenNguoiMoiPhatTamHocPhat, c40ThoDapCuSiChauTungNghieuPhuNguyenTho, c41ThoDapCuSiDuongDucQuan, c42ThoDapCuSiPhatDien, c43ThoDapCuSiHoangTungBinh, c44ThoDapCuSiTrachPham, c45Dap20CauHoiCuaCuSiKhucThienDuong, c46MotBucThoPhucDapKhapNoi],
    },
    {
      slug: 'phu-luc',
      title: 'Phụ lục',
      chapters: [vuonThoTinhDo],
    },
  ],
)
