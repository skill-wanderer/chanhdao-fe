import { createReadingBook } from '../reading-book'
import khaiKinh from './mo-dau/khai-kinh'
import quanTheAmVaoDuocDongTanhNghe from './nhi-can/quan-the-am-vao-duoc-dong-tanh-nghe'
import baMuoiHaiUngThan from './nhi-can/ba-muoi-hai-ung-than'
import congDucVoUyVaBonDieuDung from './nhi-can/cong-duc-vo-uy-va-bon-dieu-dung'
import baiKeChonCanTranCanThucDai from './chon-can/bai-ke-chon-can-tran-can-thuc-dai'
import khenChonCaiNgheChanThat from './chon-can/khen-chon-cai-nghe-chan-that'
import daiChungNgheKeDuocKhaiNgo from './chon-can/dai-chung-nghe-ke-duoc-khai-ngo'
import doanTruTamDam from './thanh-tinh/doan-tru-tam-dam'
import doanTruTamSat from './thanh-tinh/doan-tru-tam-sat'
import doanTruTamTromCap from './thanh-tinh/doan-tru-tam-trom-cap'
import doanTruVongNgu from './thanh-tinh/doan-tru-vong-ngu'

export default createReadingBook(
  {
    slug: 'kinh-thu-lang-nghiem-giang-giai-tuyen-hoa-quyen-6',
    title: 'Kinh Thủ Lăng Nghiêm Giảng Giải – Quyển 6',
    excerpt: 'Bồ-tát Quán Thế Âm trình bày nhĩ căn viên thông, Bồ-tát Văn-thù chọn căn, và bốn lời dạy thanh tịnh: đoạn dâm, sát, trộm, vọng.',
    description: 'Hòa thượng Tuyên Hóa giảng giải Kinh Thủ Lăng Nghiêm, quyển 6 trong bộ 10 quyển, Thích Nhuận Châu Việt dịch.',
    thumbnail: '/images/courses/kinh-thu-lang-nghiem-giang-giai-tuyen-hoa-quyen-6.jpg',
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
      slug: 'nhi-can',
      title: 'Nhĩ căn viên thông',
      chapters: [quanTheAmVaoDuocDongTanhNghe, baMuoiHaiUngThan, congDucVoUyVaBonDieuDung],
    },
    {
      slug: 'chon-can',
      title: 'Văn-thù chọn căn viên thông',
      chapters: [baiKeChonCanTranCanThucDai, khenChonCaiNgheChanThat, daiChungNgheKeDuocKhaiNgo],
    },
    {
      slug: 'thanh-tinh',
      title: 'Bốn lời dạy thanh tịnh',
      chapters: [doanTruTamDam, doanTruTamSat, doanTruTamTromCap, doanTruVongNgu],
    },
  ],
)
