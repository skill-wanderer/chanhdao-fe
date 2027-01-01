import { createReadingBook } from '../reading-book'
import loiDauQuyen from './thien-tinh-quyet-nghi/loi-dau-quyen'
import tuThuat from './thien-tinh-quyet-nghi/tu-thuat'
import giaTriCuaPhapMonTinhDo from './thien-tinh-quyet-nghi/gia-tri-cua-phap-mon-tinh-do'
import demThienGanTinh from './thien-tinh-quyet-nghi/dem-thien-gan-tinh'
import tuLieuGianThienKhongBaoDamGiaiThoatBangTinh from './thien-tinh-quyet-nghi/tu-lieu-gian-thien-khong-bao-dam-giai-thoat-bang-tinh'
import chanhGiaiTuLieuGian from './thien-tinh-quyet-nghi/chanh-giai-tu-lieu-gian'
import luocSuNguonChieuDaiSu from './thien-tinh-quyet-nghi/luoc-su-nguon-chieu-dai-su'
import trichLucNhungKinhVeTayPhuongTinhDoTrongDaiTang from './thien-tinh-quyet-nghi/trich-luc-nhung-kinh-ve-tay-phuong-tinh-do-trong-dai-tang'

export default createReadingBook(
  {
    slug: 'thien-tinh-quyet-nghi',
    title: 'Thiền Tịnh Quyết Nghi',
    excerpt: 'Giải những nghi ngờ giữa Thiền và Tịnh, luận về bốn bài kệ liệu giản của Tổ Vĩnh Minh.',
    description: 'Thiền Tịnh Quyết Nghi của Ấn Quang Đại Sư, Hòa thượng Thích Trí Tịnh Việt dịch. Trích từ Trí Tịnh Toàn Tập.',
    thumbnail: '/images/courses/thien-tinh-quyet-nghi.jpg',
    instructor: 'Hòa thượng Thích Trí Tịnh',
    tags: ['tinh-do', 'thich-tri-tinh', 'tri-tinh-toan-tap'],
    createdAt: '2027-01-01',
  },
  [
    {
      slug: 'thien-tinh-quyet-nghi',
      title: 'Thiền Tịnh quyết nghi',
      chapters: [loiDauQuyen, tuThuat, giaTriCuaPhapMonTinhDo, demThienGanTinh, tuLieuGianThienKhongBaoDamGiaiThoatBangTinh, chanhGiaiTuLieuGian, luocSuNguonChieuDaiSu, trichLucNhungKinhVeTayPhuongTinhDoTrongDaiTang],
    },
  ],
)
