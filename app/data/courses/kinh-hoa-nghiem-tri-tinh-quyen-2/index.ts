import { createReadingBook } from '../reading-book'
import pham22ThapVoTanTang from './pham-22-24/pham-22-thap-vo-tan-tang'
import pham23ThangDauSuatThienCung from './pham-22-24/pham-23-thang-dau-suat-thien-cung'
import pham24DauSuatKeTan from './pham-22-24/pham-24-dau-suat-ke-tan'
import pham25ThapHoiHuongQuyen23 from './pham-25-thap-hoi-huong/pham-25-thap-hoi-huong-quyen-23'
import pham25ThapHoiHuongQuyen24 from './pham-25-thap-hoi-huong/pham-25-thap-hoi-huong-quyen-24'
import pham25ThapHoiHuongQuyen25 from './pham-25-thap-hoi-huong/pham-25-thap-hoi-huong-quyen-25'
import pham25ThapHoiHuongQuyen26 from './pham-25-thap-hoi-huong/pham-25-thap-hoi-huong-quyen-26'
import pham25ThapHoiHuongQuyen27 from './pham-25-thap-hoi-huong/pham-25-thap-hoi-huong-quyen-27'
import pham25ThapHoiHuongQuyen28Phan1 from './pham-25-thap-hoi-huong/pham-25-thap-hoi-huong-quyen-28-phan-1'
import pham25ThapHoiHuongQuyen28Phan2 from './pham-25-thap-hoi-huong/pham-25-thap-hoi-huong-quyen-28-phan-2'
import pham25ThapHoiHuongQuyen29 from './pham-25-thap-hoi-huong/pham-25-thap-hoi-huong-quyen-29'
import pham25ThapHoiHuongQuyen30 from './pham-25-thap-hoi-huong/pham-25-thap-hoi-huong-quyen-30'
import pham25ThapHoiHuongQuyen31 from './pham-25-thap-hoi-huong/pham-25-thap-hoi-huong-quyen-31'
import pham25ThapHoiHuongQuyen32 from './pham-25-thap-hoi-huong/pham-25-thap-hoi-huong-quyen-32'
import pham25ThapHoiHuongQuyen33 from './pham-25-thap-hoi-huong/pham-25-thap-hoi-huong-quyen-33'
import pham26ThapDiaQuyen34 from './pham-26-thap-dia/pham-26-thap-dia-quyen-34'
import pham26ThapDiaQuyen35 from './pham-26-thap-dia/pham-26-thap-dia-quyen-35'
import pham26ThapDiaQuyen36 from './pham-26-thap-dia/pham-26-thap-dia-quyen-36'
import pham26ThapDiaQuyen37 from './pham-26-thap-dia/pham-26-thap-dia-quyen-37'
import pham26ThapDiaQuyen38 from './pham-26-thap-dia/pham-26-thap-dia-quyen-38'
import pham26ThapDiaQuyen39 from './pham-26-thap-dia/pham-26-thap-dia-quyen-39'
import pham27ThapDinhQuyen40 from './pham-27-thap-dinh/pham-27-thap-dinh-quyen-40'
import pham27ThapDinhQuyen41 from './pham-27-thap-dinh/pham-27-thap-dinh-quyen-41'
import pham27ThapDinhQuyen42 from './pham-27-thap-dinh/pham-27-thap-dinh-quyen-42'
import pham27ThapDinhQuyen43 from './pham-27-thap-dinh/pham-27-thap-dinh-quyen-43'

export default createReadingBook(
  {
    slug: 'kinh-hoa-nghiem-tri-tinh-quyen-2',
    title: 'Kinh Hoa Nghiêm – Quyển 2',
    excerpt: 'Từ phẩm Thập Vô Tận Tạng đến phẩm Thập Định, trong đó có Thập Hồi Hướng và Thập Địa.',
    description: 'Kinh Đại Phương Quảng Phật Hoa Nghiêm, Hòa thượng Thích Trí Tịnh Việt dịch, quyển 2 trong bộ 4 quyển.',
    thumbnail: '/images/courses/kinh-hoa-nghiem-tri-tinh-quyen-2.jpg',
    instructor: 'Hòa thượng Thích Trí Tịnh',
    tags: ['kinh-hoa-nghiem', 'thich-tri-tinh'],
    createdAt: '2026-12-27',
  },
  [
    {
      slug: 'pham-22-24',
      title: 'Phẩm 22–24',
      chapters: [pham22ThapVoTanTang, pham23ThangDauSuatThienCung, pham24DauSuatKeTan],
    },
    {
      slug: 'pham-25-thap-hoi-huong',
      title: 'Phẩm 25: Thập Hồi Hướng',
      chapters: [pham25ThapHoiHuongQuyen23, pham25ThapHoiHuongQuyen24, pham25ThapHoiHuongQuyen25, pham25ThapHoiHuongQuyen26, pham25ThapHoiHuongQuyen27, pham25ThapHoiHuongQuyen28Phan1, pham25ThapHoiHuongQuyen28Phan2, pham25ThapHoiHuongQuyen29, pham25ThapHoiHuongQuyen30, pham25ThapHoiHuongQuyen31, pham25ThapHoiHuongQuyen32, pham25ThapHoiHuongQuyen33],
    },
    {
      slug: 'pham-26-thap-dia',
      title: 'Phẩm 26: Thập Địa',
      chapters: [pham26ThapDiaQuyen34, pham26ThapDiaQuyen35, pham26ThapDiaQuyen36, pham26ThapDiaQuyen37, pham26ThapDiaQuyen38, pham26ThapDiaQuyen39],
    },
    {
      slug: 'pham-27-thap-dinh',
      title: 'Phẩm 27: Thập Định',
      chapters: [pham27ThapDinhQuyen40, pham27ThapDinhQuyen41, pham27ThapDinhQuyen42, pham27ThapDinhQuyen43],
    },
  ],
)
