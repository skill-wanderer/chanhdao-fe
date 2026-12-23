import { createReadingBook } from '../reading-book'
import loiDauSach from './mo-dau/loi-dau-sach'
import giangDeKinh from './mo-dau/giang-de-kinh'
import pham01TuaPhan1 from './giang-giai/pham-01-tua-phan-1'
import pham01TuaPhan2 from './giang-giai/pham-01-tua-phan-2'
import pham02PhuongTienPhan1 from './giang-giai/pham-02-phuong-tien-phan-1'
import pham02PhuongTienPhan2 from './giang-giai/pham-02-phuong-tien-phan-2'
import pham03ThiDuPhan1 from './giang-giai/pham-03-thi-du-phan-1'
import pham03ThiDuPhan2 from './giang-giai/pham-03-thi-du-phan-2'
import pham03ThiDuPhan3 from './giang-giai/pham-03-thi-du-phan-3'
import pham04TinGiaiPhan1 from './giang-giai/pham-04-tin-giai-phan-1'
import pham04TinGiaiPhan2 from './giang-giai/pham-04-tin-giai-phan-2'
import pham05DuocThaoDu from './giang-giai/pham-05-duoc-thao-du'
import pham06ThoKy from './giang-giai/pham-06-tho-ky'
import pham07HoaThanhDuPhan1 from './giang-giai/pham-07-hoa-thanh-du-phan-1'
import pham07HoaThanhDuPhan2 from './giang-giai/pham-07-hoa-thanh-du-phan-2'
import pham08NguBaDeTuThoKy from './giang-giai/pham-08-ngu-ba-de-tu-tho-ky'
import pham09ThoHocVoHocNhanKy from './giang-giai/pham-09-tho-hoc-vo-hoc-nhan-ky'
import pham10PhapSu from './giang-giai/pham-10-phap-su'
import pham11HienBaoThap from './giang-giai/pham-11-hien-bao-thap'
import pham12DeBaDatDa from './giang-giai/pham-12-de-ba-dat-da'
import pham13Tri from './giang-giai/pham-13-tri'
import pham14AnLacHanhPhan1 from './giang-giai/pham-14-an-lac-hanh-phan-1'
import pham14AnLacHanhPhan2 from './giang-giai/pham-14-an-lac-hanh-phan-2'
import pham15TungDiaDungXuat from './giang-giai/pham-15-tung-dia-dung-xuat'
import pham16NhuLaiThoLuong from './giang-giai/pham-16-nhu-lai-tho-luong'
import pham17PhanBietCongDuc from './giang-giai/pham-17-phan-biet-cong-duc'
import pham18TuyHiCongDuc from './giang-giai/pham-18-tuy-hi-cong-duc'
import pham19PhapSuCongDuc from './giang-giai/pham-19-phap-su-cong-duc'
import pham20ThuongBatKhinhBoTat from './giang-giai/pham-20-thuong-bat-khinh-bo-tat'
import pham21NhuLaiThanLuc from './giang-giai/pham-21-nhu-lai-than-luc'
import pham22ChucLuy from './giang-giai/pham-22-chuc-luy'
import pham23DuocVuongBoTatBanSu from './giang-giai/pham-23-duoc-vuong-bo-tat-ban-su'
import pham24DieuAmBoTat from './giang-giai/pham-24-dieu-am-bo-tat'
import pham25QuanTheAmBoTatPhoMon from './giang-giai/pham-25-quan-the-am-bo-tat-pho-mon'
import pham26DaLaNi from './giang-giai/pham-26-da-la-ni'
import pham27DieuTrangNghiemVuongBanSu from './giang-giai/pham-27-dieu-trang-nghiem-vuong-ban-su'
import pham28PhoHienBoTatKhuyenPhat from './giang-giai/pham-28-pho-hien-bo-tat-khuyen-phat'
import toatYeuToanBo from './tong-ket/toat-yeu-toan-bo'
import vaiNetVeHoaThuongThichThanhTu from './phu-luc/vai-net-ve-hoa-thuong-thich-thanh-tu'

export default createReadingBook(
  {
    slug: 'kinh-phap-hoa-giang-giai-thanh-tu',
    title: 'Kinh Pháp Hoa Giảng Giải',
    excerpt: 'Hòa thượng Thích Thanh Từ giảng trọn 28 phẩm Kinh Pháp Hoa theo cái nhìn của Thiền tông, mở đầu bằng phần giảng đề kinh và kết bằng phần toát yếu toàn bộ.',
    description: 'Hòa thượng Thích Thanh Từ giảng trọn 28 phẩm Kinh Pháp Hoa theo cái nhìn của Thiền tông, mở đầu bằng phần giảng đề kinh và kết bằng phần toát yếu toàn bộ.',
    thumbnail: '/images/courses/kinh-phap-hoa-giang-giai-thanh-tu.jpg',
    instructor: 'Hòa thượng Thích Thanh Từ',
    tags: ['kinh-phap-hoa'],
  },
  [
    {
      slug: 'mo-dau',
      title: 'Mở đầu',
      chapters: [
        loiDauSach,
        giangDeKinh,
      ],
    },
    {
      slug: 'giang-giai',
      title: 'Giảng giải',
      chapters: [
        pham01TuaPhan1,
        pham01TuaPhan2,
        pham02PhuongTienPhan1,
        pham02PhuongTienPhan2,
        pham03ThiDuPhan1,
        pham03ThiDuPhan2,
        pham03ThiDuPhan3,
        pham04TinGiaiPhan1,
        pham04TinGiaiPhan2,
        pham05DuocThaoDu,
        pham06ThoKy,
        pham07HoaThanhDuPhan1,
        pham07HoaThanhDuPhan2,
        pham08NguBaDeTuThoKy,
        pham09ThoHocVoHocNhanKy,
        pham10PhapSu,
        pham11HienBaoThap,
        pham12DeBaDatDa,
        pham13Tri,
        pham14AnLacHanhPhan1,
        pham14AnLacHanhPhan2,
        pham15TungDiaDungXuat,
        pham16NhuLaiThoLuong,
        pham17PhanBietCongDuc,
        pham18TuyHiCongDuc,
        pham19PhapSuCongDuc,
        pham20ThuongBatKhinhBoTat,
        pham21NhuLaiThanLuc,
        pham22ChucLuy,
        pham23DuocVuongBoTatBanSu,
        pham24DieuAmBoTat,
        pham25QuanTheAmBoTatPhoMon,
        pham26DaLaNi,
        pham27DieuTrangNghiemVuongBanSu,
        pham28PhoHienBoTatKhuyenPhat,
      ],
    },
    {
      slug: 'tong-ket',
      title: 'Tổng kết',
      chapters: [
        toatYeuToanBo,
      ],
    },
    {
      slug: 'phu-luc',
      title: 'Phụ lục',
      chapters: [
        vaiNetVeHoaThuongThichThanhTu,
      ],
    },
  ],
)
