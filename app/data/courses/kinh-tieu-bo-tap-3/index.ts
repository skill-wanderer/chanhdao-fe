import { createReadingBook } from '../reading-book'
import gioiThieuTruongLaoTangKeVaTruongLaoNiKe from './gioi-thieu/gioi-thieu-truong-lao-tang-ke-va-truong-lao-ni-ke'
import chuongIPhamMot from './truong-lao-tang-ke-mot-ke/chuong-i-pham-mot'
import chuongIPhamHai from './truong-lao-tang-ke-mot-ke/chuong-i-pham-hai'
import chuongIPhamBa from './truong-lao-tang-ke-mot-ke/chuong-i-pham-ba'
import chuongIPhamBon from './truong-lao-tang-ke-mot-ke/chuong-i-pham-bon'
import chuongIPhamNam from './truong-lao-tang-ke-mot-ke/chuong-i-pham-nam'
import chuongIPhamSau from './truong-lao-tang-ke-mot-ke/chuong-i-pham-sau'
import chuongIPhamBay from './truong-lao-tang-ke-mot-ke/chuong-i-pham-bay'
import chuongIPhamTam from './truong-lao-tang-ke-mot-ke/chuong-i-pham-tam'
import chuongIPhamChin from './truong-lao-tang-ke-mot-ke/chuong-i-pham-chin'
import chuongIPhamMuoi from './truong-lao-tang-ke-mot-ke/chuong-i-pham-muoi'
import chuongIPhamMuoiMot from './truong-lao-tang-ke-mot-ke/chuong-i-pham-muoi-mot'
import chuongIPhamMuoiHai from './truong-lao-tang-ke-mot-ke/chuong-i-pham-muoi-hai'
import chuongIiPhamMot from './truong-lao-tang-ke-hai-ke/chuong-ii-pham-mot'
import chuongIiPhamHai from './truong-lao-tang-ke-hai-ke/chuong-ii-pham-hai'
import chuongIiPhamBa from './truong-lao-tang-ke-hai-ke/chuong-ii-pham-ba'
import chuongIiPhamBon from './truong-lao-tang-ke-hai-ke/chuong-ii-pham-bon'
import chuongIiPhamNam from './truong-lao-tang-ke-hai-ke/chuong-ii-pham-nam'
import chuongIiiPhamBaKe from './truong-lao-tang-ke-tu-ba-ke-tro-len/chuong-iii-pham-ba-ke'
import chuongIvPhamBonKe from './truong-lao-tang-ke-tu-ba-ke-tro-len/chuong-iv-pham-bon-ke'
import chuongVPhamNamKe from './truong-lao-tang-ke-tu-ba-ke-tro-len/chuong-v-pham-nam-ke'
import chuongViPhamSauKe from './truong-lao-tang-ke-tu-ba-ke-tro-len/chuong-vi-pham-sau-ke'
import chuongViiPhamBayKe from './truong-lao-tang-ke-tu-ba-ke-tro-len/chuong-vii-pham-bay-ke'
import chuongViiiPhamTamKe from './truong-lao-tang-ke-tu-ba-ke-tro-len/chuong-viii-pham-tam-ke'
import chuongIxPhamChinKe from './truong-lao-tang-ke-tu-ba-ke-tro-len/chuong-ix-pham-chin-ke'
import chuongXPhamMuoiKe from './truong-lao-tang-ke-tu-ba-ke-tro-len/chuong-x-pham-muoi-ke'
import chuongXiPhamMuoiMotKe from './truong-lao-tang-ke-tu-ba-ke-tro-len/chuong-xi-pham-muoi-mot-ke'
import chuongXiiPhamMuoiHaiKe from './truong-lao-tang-ke-tu-ba-ke-tro-len/chuong-xii-pham-muoi-hai-ke'
import chuongXiiiPhamMuoiBaKe from './truong-lao-tang-ke-tu-ba-ke-tro-len/chuong-xiii-pham-muoi-ba-ke'
import chuongXivPhamMuoiBonKe from './truong-lao-tang-ke-tu-ba-ke-tro-len/chuong-xiv-pham-muoi-bon-ke'
import chuongXvPhamMuoiLamKe from './truong-lao-tang-ke-tu-ba-ke-tro-len/chuong-xv-pham-muoi-lam-ke'
import chuongXviPhamHaiMuoiKe from './truong-lao-tang-ke-tu-ba-ke-tro-len/chuong-xvi-pham-hai-muoi-ke'
import chuongXviiPhamBaMuoiKe from './truong-lao-tang-ke-tu-ba-ke-tro-len/chuong-xvii-pham-ba-muoi-ke'
import chuongXviiiPhamBonMuoiKe from './truong-lao-tang-ke-tu-ba-ke-tro-len/chuong-xviii-pham-bon-muoi-ke'
import chuongXixPhamNamMuoiKe from './truong-lao-tang-ke-tu-ba-ke-tro-len/chuong-xix-pham-nam-muoi-ke'
import chuongXxPhamSauMuoiKe from './truong-lao-tang-ke-tu-ba-ke-tro-len/chuong-xx-pham-sau-muoi-ke'
import chuongXxiPhamBayMuoiKe from './truong-lao-tang-ke-tu-ba-ke-tro-len/chuong-xxi-pham-bay-muoi-ke'
import phamIMotKe from './truong-lao-ni-ke/pham-i-mot-ke'
import phamIiHaiKe from './truong-lao-ni-ke/pham-ii-hai-ke'
import phamIiiBaKe from './truong-lao-ni-ke/pham-iii-ba-ke'
import phamIvBonKe from './truong-lao-ni-ke/pham-iv-bon-ke'
import phamVNamKe from './truong-lao-ni-ke/pham-v-nam-ke'
import phamViSauKe from './truong-lao-ni-ke/pham-vi-sau-ke'
import phamViiBayKe from './truong-lao-ni-ke/pham-vii-bay-ke'
import phamViiiTamKe from './truong-lao-ni-ke/pham-viii-tam-ke'
import phamIxChinKe from './truong-lao-ni-ke/pham-ix-chin-ke'
import phamXMuoiKe from './truong-lao-ni-ke/pham-x-muoi-ke'
import phamXiMuoiHaiKe from './truong-lao-ni-ke/pham-xi-muoi-hai-ke'
import phamXiiMuoiSauKe from './truong-lao-ni-ke/pham-xii-muoi-sau-ke'
import phamXiiiHaiMuoiKe from './truong-lao-ni-ke/pham-xiii-hai-muoi-ke'
import phamXivBaMuoiKe from './truong-lao-ni-ke/pham-xiv-ba-muoi-ke'
import phamXvBonMuoiKe from './truong-lao-ni-ke/pham-xv-bon-muoi-ke'
import phamXviDaiPham from './truong-lao-ni-ke/pham-xvi-dai-pham'

export default createReadingBook(
  {
    slug: 'kinh-tieu-bo-tap-3',
    title: 'Kinh Tiểu Bộ – Tập 3',
    excerpt: 'Trưởng Lão Tăng Kệ (Theragāthā) và Trưởng Lão Ni Kệ (Therīgāthā). Việt dịch: Hòa thượng Thích Minh Châu.',
    description: 'Kinh Tiểu Bộ – Tập 3 (Khuddaka Nikāya)\n\nViệt dịch: Hòa thượng Thích Minh Châu.\n\nTập 3 gồm kệ của các vị Trưởng lão Tăng và Trưởng lão Ni, kèm tích truyện của từng vị và lời giới thiệu.',
    thumbnail: '/images/courses/kinh-tieu-bo.jpg',
    instructor: 'Hòa thượng Thích Minh Châu',
    tags: ['kinh-tieu-bo', 'khuddaka-nikaya', 'thich-minh-chau', 'kinh-tang-pali'],
    createdAt: '2026-12-31',
  },
  [
    {
      slug: 'gioi-thieu',
      title: 'Giới thiệu',
      chapters: [gioiThieuTruongLaoTangKeVaTruongLaoNiKe],
    },
    {
      slug: 'truong-lao-tang-ke-mot-ke',
      title: 'Trưởng Lão Tăng Kệ: Một Kệ',
      chapters: [chuongIPhamMot, chuongIPhamHai, chuongIPhamBa, chuongIPhamBon, chuongIPhamNam, chuongIPhamSau, chuongIPhamBay, chuongIPhamTam, chuongIPhamChin, chuongIPhamMuoi, chuongIPhamMuoiMot, chuongIPhamMuoiHai],
    },
    {
      slug: 'truong-lao-tang-ke-hai-ke',
      title: 'Trưởng Lão Tăng Kệ: Hai Kệ',
      chapters: [chuongIiPhamMot, chuongIiPhamHai, chuongIiPhamBa, chuongIiPhamBon, chuongIiPhamNam],
    },
    {
      slug: 'truong-lao-tang-ke-tu-ba-ke-tro-len',
      title: 'Trưởng Lão Tăng Kệ: từ Ba Kệ trở lên',
      chapters: [chuongIiiPhamBaKe, chuongIvPhamBonKe, chuongVPhamNamKe, chuongViPhamSauKe, chuongViiPhamBayKe, chuongViiiPhamTamKe, chuongIxPhamChinKe, chuongXPhamMuoiKe, chuongXiPhamMuoiMotKe, chuongXiiPhamMuoiHaiKe, chuongXiiiPhamMuoiBaKe, chuongXivPhamMuoiBonKe, chuongXvPhamMuoiLamKe, chuongXviPhamHaiMuoiKe, chuongXviiPhamBaMuoiKe, chuongXviiiPhamBonMuoiKe, chuongXixPhamNamMuoiKe, chuongXxPhamSauMuoiKe, chuongXxiPhamBayMuoiKe],
    },
    {
      slug: 'truong-lao-ni-ke',
      title: 'Trưởng Lão Ni Kệ',
      chapters: [phamIMotKe, phamIiHaiKe, phamIiiBaKe, phamIvBonKe, phamVNamKe, phamViSauKe, phamViiBayKe, phamViiiTamKe, phamIxChinKe, phamXMuoiKe, phamXiMuoiHaiKe, phamXiiMuoiSauKe, phamXiiiHaiMuoiKe, phamXivBaMuoiKe, phamXvBonMuoiKe, phamXviDaiPham],
    },
  ],
)
