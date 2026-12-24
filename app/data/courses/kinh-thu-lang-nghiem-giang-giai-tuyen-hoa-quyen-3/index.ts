import { createReadingBook } from '../reading-book'
import khaiKinh from './mo-dau/khai-kinh'
import sauNhapMatTaiMui from './sau-nhap/sau-nhap-mat-tai-mui'
import sauNhapLuoiThanY from './sau-nhap/sau-nhap-luoi-than-y'
import muoiHaiXuSacThanhHuong from './muoi-hai-xu/muoi-hai-xu-sac-thanh-huong'
import muoiHaiXuViXucPhap from './muoi-hai-xu/muoi-hai-xu-vi-xuc-phap'
import gioiCuaNhanThucNhiThucTiThuc from './muoi-tam-gioi/gioi-cua-nhan-thuc-nhi-thuc-ti-thuc'
import gioiCuaThietThucThanThucYThuc from './muoi-tam-gioi/gioi-cua-thiet-thuc-than-thuc-y-thuc'
import nhanDuyenTuNhienVaDiaDai from './bay-dai/nhan-duyen-tu-nhien-va-dia-dai'
import hoaDaiVaThuyDai from './bay-dai/hoa-dai-va-thuy-dai'
import phongDaiVaKhongDai from './bay-dai/phong-dai-va-khong-dai'
import kienDaiVaThucDai from './bay-dai/kien-dai-va-thuc-dai'
import aNanToNgoDocKeTanThanPhat from './bay-dai/a-nan-to-ngo-doc-ke-tan-than-phat'

export default createReadingBook(
  {
    slug: 'kinh-thu-lang-nghiem-giang-giai-tuyen-hoa-quyen-3',
    title: 'Kinh Thủ Lăng Nghiêm Giảng Giải – Quyển 3',
    excerpt: 'Sáu nhập, mười hai xứ, mười tám giới và bảy đại đều là Như Lai tạng; A-nan tỏ ngộ, đọc kệ tán thán Phật.',
    description: 'Hòa thượng Tuyên Hóa giảng giải Kinh Thủ Lăng Nghiêm, quyển 3 trong bộ 10 quyển, Thích Nhuận Châu Việt dịch.',
    thumbnail: '/images/courses/kinh-thu-lang-nghiem-giang-giai-tuyen-hoa-quyen-3.jpg',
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
      slug: 'sau-nhap',
      title: 'Sáu nhập',
      chapters: [sauNhapMatTaiMui, sauNhapLuoiThanY],
    },
    {
      slug: 'muoi-hai-xu',
      title: 'Mười hai xứ',
      chapters: [muoiHaiXuSacThanhHuong, muoiHaiXuViXucPhap],
    },
    {
      slug: 'muoi-tam-gioi',
      title: 'Mười tám giới',
      chapters: [gioiCuaNhanThucNhiThucTiThuc, gioiCuaThietThucThanThucYThuc],
    },
    {
      slug: 'bay-dai',
      title: 'Bảy đại',
      chapters: [nhanDuyenTuNhienVaDiaDai, hoaDaiVaThuyDai, phongDaiVaKhongDai, kienDaiVaThucDai, aNanToNgoDocKeTanThanPhat],
    },
  ],
)
