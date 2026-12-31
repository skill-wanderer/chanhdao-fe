import { createReadingBook } from '../reading-book'
import loiGioiThieu from './gioi-thieu/loi-gioi-thieu'
import c1KinhPhamVong from './kinh-1-8/1-kinh-pham-vong'
import c2KinhSaMonQua from './kinh-1-8/2-kinh-sa-mon-qua'
import c3KinhAmbatthaAMaTru from './kinh-1-8/3-kinh-ambattha-a-ma-tru'
import c4KinhSonadandaChungDuc from './kinh-1-8/4-kinh-sonadanda-chung-duc'
import c5KinhKutadantaCuuLaDanDau from './kinh-1-8/5-kinh-kutadanta-cuu-la-dan-dau'
import c6KinhMahali from './kinh-1-8/6-kinh-mahali'
import c7KinhJaliya from './kinh-1-8/7-kinh-jaliya'
import c8KinhCaDiepSuTuHong from './kinh-1-8/8-kinh-ca-diep-su-tu-hong'
import c9KinhPotthapadaBoSaBaLau from './kinh-9-16/9-kinh-potthapada-bo-sa-ba-lau'
import c10KinhSubhaTuBa from './kinh-9-16/10-kinh-subha-tu-ba'
import c11KinhKevaddhaKienCo from './kinh-9-16/11-kinh-kevaddha-kien-co'
import c12KinhLohiccaLoHiGia from './kinh-9-16/12-kinh-lohicca-lo-hi-gia'
import c13KinhTevijjaTamMinh from './kinh-9-16/13-kinh-tevijja-tam-minh'
import c14KinhDaiBon from './kinh-9-16/14-kinh-dai-bon'
import c15KinhDaiDuyen from './kinh-9-16/15-kinh-dai-duyen'
import c16KinhDaiBatNietBanTungPhamIIii from './kinh-9-16/16-kinh-dai-bat-niet-ban-tung-pham-i-iii'
import c16KinhDaiBatNietBanTungPhamIvVi from './kinh-9-16/16-kinh-dai-bat-niet-ban-tung-pham-iv-vi'

export default createReadingBook(
  {
    slug: 'kinh-truong-bo-tap-1',
    title: 'Kinh Trường Bộ – Tập 1',
    excerpt: 'Lời giới thiệu và 16 kinh đầu của Trường Bộ Kinh (Dīgha Nikāya, kinh 1–16), Việt dịch: Hòa thượng Thích Minh Châu.',
    description: 'Kinh Trường Bộ – Tập 1 (Dīgha Nikāya)\n\nViệt dịch: Hòa thượng Thích Minh Châu.\n\nTập 1 gồm Lời giới thiệu và 16 kinh, từ Kinh 1 – Phạm Võng đến Kinh 16 – Đại Bát Niết Bàn.',
    thumbnail: '/images/courses/kinh-truong-bo.jpg',
    instructor: 'Hòa thượng Thích Minh Châu',
    tags: ['kinh-truong-bo', 'digha-nikaya', 'thich-minh-chau', 'kinh-tang-pali'],
    createdAt: '2026-12-31',
  },
  [
    {
      slug: 'gioi-thieu',
      title: 'Giới thiệu',
      chapters: [loiGioiThieu],
    },
    {
      slug: 'kinh-1-8',
      title: 'Kinh 1–8',
      chapters: [c1KinhPhamVong, c2KinhSaMonQua, c3KinhAmbatthaAMaTru, c4KinhSonadandaChungDuc, c5KinhKutadantaCuuLaDanDau, c6KinhMahali, c7KinhJaliya, c8KinhCaDiepSuTuHong],
    },
    {
      slug: 'kinh-9-16',
      title: 'Kinh 9–16',
      chapters: [c9KinhPotthapadaBoSaBaLau, c10KinhSubhaTuBa, c11KinhKevaddhaKienCo, c12KinhLohiccaLoHiGia, c13KinhTevijjaTamMinh, c14KinhDaiBon, c15KinhDaiDuyen, c16KinhDaiBatNietBanTungPhamIIii, c16KinhDaiBatNietBanTungPhamIvVi],
    },
  ],
)
