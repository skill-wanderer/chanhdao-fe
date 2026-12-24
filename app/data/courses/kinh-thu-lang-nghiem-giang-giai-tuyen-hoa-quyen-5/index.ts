import { createReadingBook } from '../reading-book'
import khaiKinh from './mo-dau/khai-kinh'
import aNanXinChiCachMoNut from './mo-sau-nut/a-nan-xin-chi-cach-mo-nut'
import canVaTranCungMotNguon from './mo-sau-nut/can-va-tran-cung-mot-nguon'
import sauNutTrenChiecKhan from './mo-sau-nut/sau-nut-tren-chiec-khan'
import sauTranVienThong from './vien-thong/sau-tran-vien-thong'
import namCanVienThong from './vien-thong/nam-can-vien-thong'
import sauThucVienThong from './vien-thong/sau-thuc-vien-thong'
import hoaDiaThuyDaiVienThong from './vien-thong/hoa-dia-thuy-dai-vien-thong'
import phongKhongThucKienDaiVienThong from './vien-thong/phong-khong-thuc-kien-dai-vien-thong'

export default createReadingBook(
  {
    slug: 'kinh-thu-lang-nghiem-giang-giai-tuyen-hoa-quyen-5',
    title: 'Kinh Thủ Lăng Nghiêm Giảng Giải – Quyển 5',
    excerpt: 'Mở sáu nút trên chiếc khăn và hai mươi lăm pháp môn viên thông do các bậc Thánh trình bày.',
    description: 'Hòa thượng Tuyên Hóa giảng giải Kinh Thủ Lăng Nghiêm, quyển 5 trong bộ 10 quyển, Thích Nhuận Châu Việt dịch.',
    thumbnail: '/images/courses/kinh-thu-lang-nghiem-giang-giai-tuyen-hoa-quyen-5.jpg',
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
      slug: 'mo-sau-nut',
      title: 'Chương 1: Mở sáu nút',
      chapters: [aNanXinChiCachMoNut, canVaTranCungMotNguon, sauNutTrenChiecKhan],
    },
    {
      slug: 'vien-thong',
      title: 'Hai mươi lăm pháp môn viên thông',
      chapters: [sauTranVienThong, namCanVienThong, sauThucVienThong, hoaDiaThuyDaiVienThong, phongKhongThucKienDaiVienThong],
    },
  ],
)
