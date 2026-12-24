import { createReadingBook } from '../reading-book'
import khaiKinh from './mo-dau/khai-kinh'
import loiGioiThieu from './mo-dau/loi-gioi-thieu'
import nhungMaSuNhoNhiemKhiTuChiQuan from './ma-su/nhung-ma-su-nho-nhiem-khi-tu-chi-quan'
import sacAmCanhGioi16 from './sac-am/sac-am-canh-gioi-1-6'
import sacAmCanhGioi710 from './sac-am/sac-am-canh-gioi-7-10'
import thoAmCanhGioi15 from './tho-am/tho-am-canh-gioi-1-5'
import thoAmCanhGioi610 from './tho-am/tho-am-canh-gioi-6-10'
import tuongAmThienXaoVaDuLich from './tuong-am/tuong-am-thien-xao-va-du-lich'
import tuongAmKheHopHieuBietThamCam from './tuong-am/tuong-am-khe-hop-hieu-biet-tham-cam'
import tuongAmTinhLangTucMangThanLuc from './tuong-am/tuong-am-tinh-lang-tuc-mang-than-luc'
import tuongAmRongKhongSongLauVaLoiRan from './tuong-am/tuong-am-rong-khong-song-lau-va-loi-ran'

export default createReadingBook(
  {
    slug: 'kinh-thu-lang-nghiem-giang-giai-tuyen-hoa-quyen-9',
    title: 'Kinh Thủ Lăng Nghiêm Giảng Giải – Quyển 9',
    excerpt: 'Những ma sự phát sinh khi tu thiền định: phần sắc ấm, thọ ấm và tưởng ấm trong năm mươi ấm ma.',
    description: 'Hòa thượng Tuyên Hóa giảng giải Kinh Thủ Lăng Nghiêm, quyển 9 trong bộ 10 quyển, Thích Nhuận Châu Việt dịch.',
    thumbnail: '/images/courses/kinh-thu-lang-nghiem-giang-giai-tuyen-hoa-quyen-9.jpg',
    instructor: 'Hòa thượng Tuyên Hóa',
    tags: ['kinh-lang-nghiem', 'tuyen-hoa'],
    createdAt: '2026-12-24',
  },
  [
    {
      slug: 'mo-dau',
      title: 'Mở đầu',
      chapters: [khaiKinh, loiGioiThieu],
    },
    {
      slug: 'ma-su',
      title: 'Đức Phật dạy về ma sự',
      chapters: [nhungMaSuNhoNhiemKhiTuChiQuan],
    },
    {
      slug: 'sac-am',
      title: 'Sắc ấm',
      chapters: [sacAmCanhGioi16, sacAmCanhGioi710],
    },
    {
      slug: 'tho-am',
      title: 'Thọ ấm',
      chapters: [thoAmCanhGioi15, thoAmCanhGioi610],
    },
    {
      slug: 'tuong-am',
      title: 'Tưởng ấm',
      chapters: [tuongAmThienXaoVaDuLich, tuongAmKheHopHieuBietThamCam, tuongAmTinhLangTucMangThanLuc, tuongAmRongKhongSongLauVaLoiRan],
    },
  ],
)
