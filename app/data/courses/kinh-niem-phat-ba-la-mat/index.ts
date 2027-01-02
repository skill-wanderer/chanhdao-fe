import { createReadingBook } from '../reading-book'
import phamThuNhatDuyenKhoi from './kinh-niem-phat-ba-la-mat/pham-thu-nhat-duyen-khoi'
import phamThuHaiNiemPhatCongDuc from './kinh-niem-phat-ba-la-mat/pham-thu-hai-niem-phat-cong-duc'
import phamThuBaNiemPhatCongDuc from './kinh-niem-phat-ba-la-mat/pham-thu-ba-niem-phat-cong-duc'
import phamThuTuXungTanDanhHieu from './kinh-niem-phat-ba-la-mat/pham-thu-tu-xung-tan-danh-hieu'
import phamThuNamQuanTheAmBoTatNiemPhatVienThong from './kinh-niem-phat-ba-la-mat/pham-thu-nam-quan-the-am-bo-tat-niem-phat-vien-thong'
import phamThuSauNangLucBatTuNghiCuaDanhHieuPhat from './kinh-niem-phat-ba-la-mat/pham-thu-sau-nang-luc-bat-tu-nghi-cua-danh-hieu-phat'
import phamThuBayKhuyenPhatNiemPhatVaDocTungChonNgon from './kinh-niem-phat-ba-la-mat/pham-thu-bay-khuyen-phat-niem-phat-va-doc-tung-chon-ngon'

export default createReadingBook(
  {
    slug: 'kinh-niem-phat-ba-la-mat',
    title: 'Kinh Niệm Phật Ba La Mật',
    excerpt: 'Đức Phật dạy Trưởng giả Diệu Nguyệt pháp Niệm Phật Ba La Mật và mười thứ tâm thù thắng.',
    description: 'Kinh Niệm Phật Ba La Mật, ngài Cưu Ma La Thập dịch từ Phạn sang Hán, Hòa thượng Thích Thiền Tâm dịch sang tiếng Việt, gồm bảy phẩm.',
    thumbnail: '/images/courses/kinh-niem-phat-ba-la-mat.jpg',
    instructor: 'Hòa thượng Thích Thiền Tâm',
    tags: ['kinh', 'tinh-do', 'thich-thien-tam'],
    createdAt: '2027-01-03',
  },
  [
    {
      slug: 'kinh-niem-phat-ba-la-mat',
      title: 'Kinh Niệm Phật Ba La Mật',
      chapters: [phamThuNhatDuyenKhoi, phamThuHaiNiemPhatCongDuc, phamThuBaNiemPhatCongDuc, phamThuTuXungTanDanhHieu, phamThuNamQuanTheAmBoTatNiemPhatVienThong, phamThuSauNangLucBatTuNghiCuaDanhHieuPhat, phamThuBayKhuyenPhatNiemPhatVaDocTungChonNgon],
    },
  ],
)
