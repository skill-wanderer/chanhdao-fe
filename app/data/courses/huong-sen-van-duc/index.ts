import { createReadingBook } from '../reading-book'
import loiDauSach from './loi-dau-sach/loi-dau-sach'
import duyenKhoiTaiBan from './loi-dau-sach/duyen-khoi-tai-ban'
import c1NgayKhanhTue1707NamQuiMui from './khuyen-tan-tu-hanh/1-ngay-khanh-tue-17-07-nam-qui-mui'
import c2NgayKhanhTue1707NamGiapThan from './khuyen-tan-tu-hanh/2-ngay-khanh-tue-17-07-nam-giap-than'
import c3NgayKhanhTue1707NamAtDau21082005 from './khuyen-tan-tu-hanh/3-ngay-khanh-tue-17-07-nam-at-dau-21-08-2005'
import c4Mung01TetNamBinhTuat from './khuyen-tan-tu-hanh/4-mung-01-tet-nam-binh-tuat'
import c5NgayKhanhTue177BinhTuat from './khuyen-tan-tu-hanh/5-ngay-khanh-tue-17-7-binh-tuat'
import c6Mung1TetDinhHoi from './khuyen-tan-tu-hanh/6-mung-1-tet-dinh-hoi'
import c7NgayKhanhTue177DinhHoi from './khuyen-tan-tu-hanh/7-ngay-khanh-tue-17-7-dinh-hoi'
import c8Mung1TetMauTy from './khuyen-tan-tu-hanh/8-mung-1-tet-mau-ty'
import c9NgayKhanhTue1707MauTy from './khuyen-tan-tu-hanh/9-ngay-khanh-tue-17-07-mau-ty'
import c10Mung1TetNamKySuu from './khuyen-tan-tu-hanh/10-mung-1-tet-nam-ky-suu'
import c11Mung1TetNamCanhDan from './khuyen-tan-tu-hanh/11-mung-1-tet-nam-canh-dan'
import c12NgayKhanhTue1707CanhDan from './khuyen-tan-tu-hanh/12-ngay-khanh-tue-17-07-canh-dan'
import c13Mung1TetNamTanMao from './khuyen-tan-tu-hanh/13-mung-1-tet-nam-tan-mao'
import c14NgayKhanhTue1707TanMao from './khuyen-tan-tu-hanh/14-ngay-khanh-tue-17-07-tan-mao'
import c15NgayKhanhTue177NhamThin from './khuyen-tan-tu-hanh/15-ngay-khanh-tue-17-7-nham-thin'
import c16NgayXuanNoiChuyenDichKinh from './khuyen-tan-tu-hanh/16-ngay-xuan-noi-chuyen-dich-kinh'
import c17DanDoDaiChung from './khuyen-tan-tu-hanh/17-dan-do-dai-chung'
import phapMonNiemPhatDonGianDeThucHanh from './khuyen-tan-tu-hanh/phap-mon-niem-phat-don-gian-de-thuc-hanh'
import niemPhatLaConDuongThoatKho from './khuyen-tan-tu-hanh/niem-phat-la-con-duong-thoat-kho'
import hoaGiaiNghiepDoiTruoc from './khuyen-tan-tu-hanh/hoa-giai-nghiep-doi-truoc'
import gangSucTuHanh from './khuyen-tan-tu-hanh/gang-suc-tu-hanh'
import chuyenCayTungBachTan from './khuyen-tan-tu-hanh/chuyen-cay-tung-bach-tan'
import taiSaoLaiNiemNamMoAMiDaPhat from './khai-thi-phap-mon-niem-phat/tai-sao-lai-niem-nam-mo-a-mi-da-phat'
import toaThienNiemPhat from './khai-thi-phap-mon-niem-phat/toa-thien-niem-phat'
import yeuChiPhapTriDanhNiemPhat from './khai-thi-phap-mon-niem-phat/yeu-chi-phap-tri-danh-niem-phat'
import keNiemPhatHaThuCongPhu from './khai-thi-phap-mon-niem-phat/ke-niem-phat-ha-thu-cong-phu'
import phapMonNiemPhatLaPhuongTienThuThangCuaNhuLai from './khai-thi-phap-mon-niem-phat/phap-mon-niem-phat-la-phuong-tien-thu-thang-cua-nhu-lai'
import nhungCanhSenTrang from './nhung-canh-sen-trang/nhung-canh-sen-trang'
import truyenVangSanhCoChungNghiem from './phu-luc/truyen-vang-sanh-co-chung-nghiem'
import c48DaiNguyenCuaDucPhatADiDa from './phu-luc/48-dai-nguyen-cua-duc-phat-a-di-da'
import loiSauCung from './phu-luc/loi-sau-cung'

export default createReadingBook(
  {
    slug: 'huong-sen-van-duc',
    title: 'Hương Sen Vạn Đức',
    excerpt: 'Lời khai thị niệm Phật của Hòa thượng tại chùa Vạn Đức, các pháp ngữ và truyện vãng sanh.',
    description: 'Tập lời khai thị pháp môn niệm Phật của Hòa thượng Thích Trí Tịnh tại đạo tràng Vạn Đức, kèm truyện vãng sanh và 48 đại nguyện. Trích từ Trí Tịnh Toàn Tập.',
    thumbnail: '/images/courses/huong-sen-van-duc.jpg',
    instructor: 'Hòa thượng Thích Trí Tịnh',
    tags: ['tinh-do', 'khai-thi', 'thich-tri-tinh', 'tri-tinh-toan-tap'],
    createdAt: '2027-01-01',
  },
  [
    {
      slug: 'loi-dau-sach',
      title: 'Lời đầu sách',
      chapters: [loiDauSach, duyenKhoiTaiBan],
    },
    {
      slug: 'khuyen-tan-tu-hanh',
      title: 'Khuyến tấn tu hành',
      chapters: [c1NgayKhanhTue1707NamQuiMui, c2NgayKhanhTue1707NamGiapThan, c3NgayKhanhTue1707NamAtDau21082005, c4Mung01TetNamBinhTuat, c5NgayKhanhTue177BinhTuat, c6Mung1TetDinhHoi, c7NgayKhanhTue177DinhHoi, c8Mung1TetMauTy, c9NgayKhanhTue1707MauTy, c10Mung1TetNamKySuu, c11Mung1TetNamCanhDan, c12NgayKhanhTue1707CanhDan, c13Mung1TetNamTanMao, c14NgayKhanhTue1707TanMao, c15NgayKhanhTue177NhamThin, c16NgayXuanNoiChuyenDichKinh, c17DanDoDaiChung, phapMonNiemPhatDonGianDeThucHanh, niemPhatLaConDuongThoatKho, hoaGiaiNghiepDoiTruoc, gangSucTuHanh, chuyenCayTungBachTan],
    },
    {
      slug: 'khai-thi-phap-mon-niem-phat',
      title: 'Khai thị pháp môn niệm Phật',
      chapters: [taiSaoLaiNiemNamMoAMiDaPhat, toaThienNiemPhat, yeuChiPhapTriDanhNiemPhat, keNiemPhatHaThuCongPhu, phapMonNiemPhatLaPhuongTienThuThangCuaNhuLai],
    },
    {
      slug: 'nhung-canh-sen-trang',
      title: 'Những cành sen trắng',
      chapters: [nhungCanhSenTrang],
    },
    {
      slug: 'phu-luc',
      title: 'Phụ lục',
      chapters: [truyenVangSanhCoChungNghiem, c48DaiNguyenCuaDucPhatADiDa, loiSauCung],
    },
  ],
)
