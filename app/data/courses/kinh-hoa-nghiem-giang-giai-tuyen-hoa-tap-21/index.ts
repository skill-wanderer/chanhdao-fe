import { createReadingBook } from '../reading-book'
import loiTua from './mo-dau/loi-tua'
import pham39VaoPhapGioiPhan1 from './quyen-60/pham-39-vao-phap-gioi-phan-1'
import pham39VaoPhapGioiPhan2 from './quyen-60/pham-39-vao-phap-gioi-phan-2'
import pham39VaoPhapGioiPhan3 from './quyen-60/pham-39-vao-phap-gioi-phan-3'
import pham39VaoPhapGioiPhan4 from './quyen-60/pham-39-vao-phap-gioi-phan-4'
import pham39VaoPhapGioiPhan5 from './quyen-60/pham-39-vao-phap-gioi-phan-5'
import pham39VaoPhapGioiPhan6 from './quyen-60/pham-39-vao-phap-gioi-phan-6'
import pham39VaoPhapGioiPhan7 from './quyen-61/pham-39-vao-phap-gioi-phan-7'
import pham39VaoPhapGioiPhan8 from './quyen-61/pham-39-vao-phap-gioi-phan-8'
import pham39VaoPhapGioiPhan9 from './quyen-61/pham-39-vao-phap-gioi-phan-9'
import pham39VaoPhapGioiPhan10 from './quyen-61/pham-39-vao-phap-gioi-phan-10'
import pham39VaoPhapGioiPhan11 from './quyen-62/pham-39-vao-phap-gioi-phan-11'
import pham39VaoPhapGioiPhan12 from './quyen-62/pham-39-vao-phap-gioi-phan-12'
import thienTriThuc1TyKheoDucVan from './quyen-62/thien-tri-thuc-1-ty-kheo-duc-van'
import thienTriThuc2TyKheoHaiVan from './quyen-62/thien-tri-thuc-2-ty-kheo-hai-van'
import thienTriThuc3TyKheoThienTru from './quyen-62/thien-tri-thuc-3-ty-kheo-thien-tru'
import thienTriThuc4DaiSiDiGia from './quyen-63/thien-tri-thuc-4-dai-si-di-gia'
import thienTriThuc5TruongGiaGiaiThoatPhan1 from './quyen-63/thien-tri-thuc-5-truong-gia-giai-thoat-phan-1'
import thienTriThuc5TruongGiaGiaiThoatPhan2 from './quyen-63/thien-tri-thuc-5-truong-gia-giai-thoat-phan-2'
import thienTriThuc6TyKheoHaiTrangPhan1 from './quyen-63/thien-tri-thuc-6-ty-kheo-hai-trang-phan-1'
import thienTriThuc6TyKheoHaiTrangPhan2 from './quyen-63/thien-tri-thuc-6-ty-kheo-hai-trang-phan-2'
import thienTriThuc6TyKheoHaiTrangPhan3 from './quyen-63/thien-tri-thuc-6-ty-kheo-hai-trang-phan-3'
import thienTriThuc7UuBaDiHuuXaPhan1 from './quyen-64/thien-tri-thuc-7-uu-ba-di-huu-xa-phan-1'
import thienTriThuc7UuBaDiHuuXaPhan2 from './quyen-64/thien-tri-thuc-7-uu-ba-di-huu-xa-phan-2'
import thienTriThuc8TienNhanTyMucCuSa from './quyen-64/thien-tri-thuc-8-tien-nhan-ty-muc-cu-sa'
import thienTriThuc9BaLaMonThangNhietPhan1 from './quyen-64/thien-tri-thuc-9-ba-la-mon-thang-nhiet-phan-1'
import thienTriThuc9BaLaMonThangNhietPhan2 from './quyen-64/thien-tri-thuc-9-ba-la-mon-thang-nhiet-phan-2'
import hoiHuongCongDuc from './quyen-64/hoi-huong-cong-duc'

export default createReadingBook(
  {
    slug: 'kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-21',
    title: 'Kinh Hoa Nghiêm Giảng Giải – Tập 21',
    excerpt: 'Mở đầu phẩm Vào Pháp Giới: Thiện Tài đồng tử phát tâm và tham vấn chín vị thiện tri thức đầu tiên.',
    description: 'Hòa thượng Tuyên Hóa giảng giải Kinh Đại Phương Quảng Phật Hoa Nghiêm, tập 21 trong bộ 25 tập, Tỳ kheo Thích Minh Định Việt dịch.',
    thumbnail: '/images/courses/kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-21.jpg',
    instructor: 'Hòa thượng Tuyên Hóa',
    tags: ['kinh-hoa-nghiem', 'tuyen-hoa'],
    createdAt: '2026-12-27',
  },
  [
    {
      slug: 'mo-dau',
      title: 'Mở đầu',
      chapters: [loiTua],
    },
    {
      slug: 'quyen-60',
      title: 'Quyển 60',
      chapters: [pham39VaoPhapGioiPhan1, pham39VaoPhapGioiPhan2, pham39VaoPhapGioiPhan3, pham39VaoPhapGioiPhan4, pham39VaoPhapGioiPhan5, pham39VaoPhapGioiPhan6],
    },
    {
      slug: 'quyen-61',
      title: 'Quyển 61',
      chapters: [pham39VaoPhapGioiPhan7, pham39VaoPhapGioiPhan8, pham39VaoPhapGioiPhan9, pham39VaoPhapGioiPhan10],
    },
    {
      slug: 'quyen-62',
      title: 'Quyển 62',
      chapters: [pham39VaoPhapGioiPhan11, pham39VaoPhapGioiPhan12, thienTriThuc1TyKheoDucVan, thienTriThuc2TyKheoHaiVan, thienTriThuc3TyKheoThienTru],
    },
    {
      slug: 'quyen-63',
      title: 'Quyển 63',
      chapters: [thienTriThuc4DaiSiDiGia, thienTriThuc5TruongGiaGiaiThoatPhan1, thienTriThuc5TruongGiaGiaiThoatPhan2, thienTriThuc6TyKheoHaiTrangPhan1, thienTriThuc6TyKheoHaiTrangPhan2, thienTriThuc6TyKheoHaiTrangPhan3],
    },
    {
      slug: 'quyen-64',
      title: 'Quyển 64',
      chapters: [thienTriThuc7UuBaDiHuuXaPhan1, thienTriThuc7UuBaDiHuuXaPhan2, thienTriThuc8TienNhanTyMucCuSa, thienTriThuc9BaLaMonThangNhietPhan1, thienTriThuc9BaLaMonThangNhietPhan2, hoiHuongCongDuc],
    },
  ],
)
