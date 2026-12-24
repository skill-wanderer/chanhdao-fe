import { createReadingBook } from '../reading-book'
import khaiKinh from './mo-dau/khai-kinh'
import baTiemThuTuHanh from './dia-vi/ba-tiem-thu-tu-hanh'
import thapTinThapTruThapHanh from './dia-vi/thap-tin-thap-tru-thap-hanh'
import tuThapHoiHuongDenDieuGiac from './dia-vi/tu-thap-hoi-huong-den-dieu-giac'
import tenKinhTinhVaTuong from './that-thu/ten-kinh-tinh-va-tuong'
import muoiTapNhan from './that-thu/muoi-tap-nhan'
import sauGiaoBao from './that-thu/sau-giao-bao'
import phanQuyVaPhanThu from './that-thu/phan-quy-va-phan-thu'
import phanNguoiVaPhanThanTien from './that-thu/phan-nguoi-va-phan-than-tien'
import phanChuThien from './that-thu/phan-chu-thien'

export default createReadingBook(
  {
    slug: 'kinh-thu-lang-nghiem-giang-giai-tuyen-hoa-quyen-8',
    title: 'Kinh Thủ Lăng Nghiêm Giảng Giải – Quyển 8',
    excerpt: 'Ba tiệm thứ tu hành, các địa vị Bồ-tát, tên kinh, và nhân quả đưa đến bảy nẻo luân hồi.',
    description: 'Hòa thượng Tuyên Hóa giảng giải Kinh Thủ Lăng Nghiêm, quyển 8 trong bộ 10 quyển, Thích Nhuận Châu Việt dịch.',
    thumbnail: '/images/courses/kinh-thu-lang-nghiem-giang-giai-tuyen-hoa-quyen-8.jpg',
    instructor: 'Hòa thượng Tuyên Hóa',
    tags: ['kinh-lang-nghiem', 'tuyen-hoa'],
    createdAt: '2026-12-24',
  },
  [
    {
      slug: 'mo-dau',
      title: 'Mở đầu',
      chapters: [khaiKinh],
    },
    {
      slug: 'dia-vi',
      title: 'Các địa vị tu chứng',
      chapters: [baTiemThuTuHanh, thapTinThapTruThapHanh, tuThapHoiHuongDenDieuGiac],
    },
    {
      slug: 'that-thu',
      title: 'Bảy nẻo luân hồi',
      chapters: [tenKinhTinhVaTuong, muoiTapNhan, sauGiaoBao, phanQuyVaPhanThu, phanNguoiVaPhanThanTien, phanChuThien],
    },
  ],
)
