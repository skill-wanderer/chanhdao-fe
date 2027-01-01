import { createReadingBook } from '../reading-book'
import phamTuThuNhut from './chanh-kinh/pham-tu-thu-nhut'
import phamThuanDaThuHai from './chanh-kinh/pham-thuan-da-thu-hai'
import phamAiThanThuBa from './chanh-kinh/pham-ai-than-thu-ba'
import phamTruongThoThuTu from './chanh-kinh/pham-truong-tho-thu-tu'
import phamKimCangThanThuNam from './chanh-kinh/pham-kim-cang-than-thu-nam'
import phamDanhTuCongDucThuSau from './chanh-kinh/pham-danh-tu-cong-duc-thu-sau'
import phamTuTuongThuBayPhan1 from './chanh-kinh/pham-tu-tuong-thu-bay-phan-1'
import phamTuTuongThuBayPhan2 from './chanh-kinh/pham-tu-tuong-thu-bay-phan-2'
import phamTuYThuTam from './chanh-kinh/pham-tu-y-thu-tam'
import phamTaChanhThuChin from './chanh-kinh/pham-ta-chanh-thu-chin'
import phamTuDeThuMuoi from './chanh-kinh/pham-tu-de-thu-muoi'
import phamTuDaoThuMuoiMot from './chanh-kinh/pham-tu-dao-thu-muoi-mot'
import phamNhuLaiTanhThuMuoiHai from './chanh-kinh/pham-nhu-lai-tanh-thu-muoi-hai'
import phamVanTuThuMuoiBa from './chanh-kinh/pham-van-tu-thu-muoi-ba'
import phamDieuDuThuMuoiBon from './chanh-kinh/pham-dieu-du-thu-muoi-bon'
import phamNguyetDuThuMuoiLam from './chanh-kinh/pham-nguyet-du-thu-muoi-lam'
import phamBoTatThuMuoiSau from './chanh-kinh/pham-bo-tat-thu-muoi-sau'
import phamDaiChungSoVanThuMuoiBay from './chanh-kinh/pham-dai-chung-so-van-thu-muoi-bay'
import phamHienBenhThuMuoiTam from './chanh-kinh/pham-hien-benh-thu-muoi-tam'
import phamThanhHanhThuMuoiChinPhan1 from './chanh-kinh/pham-thanh-hanh-thu-muoi-chin-phan-1'
import phamThanhHanhThuMuoiChinPhan2 from './chanh-kinh/pham-thanh-hanh-thu-muoi-chin-phan-2'
import phamThanhHanhThuMuoiChinPhan3 from './chanh-kinh/pham-thanh-hanh-thu-muoi-chin-phan-3'
import phamPhamHanhThuHaiMuoiPhan1 from './chanh-kinh/pham-pham-hanh-thu-hai-muoi-phan-1'
import phamPhamHanhThuHaiMuoiPhan2 from './chanh-kinh/pham-pham-hanh-thu-hai-muoi-phan-2'
import phamPhamHanhThuHaiMuoiPhan3 from './chanh-kinh/pham-pham-hanh-thu-hai-muoi-phan-3'
import phamPhamHanhThuHaiMuoiPhan4 from './chanh-kinh/pham-pham-hanh-thu-hai-muoi-phan-4'
import phamPhamHanhThuHaiMuoiPhan5 from './chanh-kinh/pham-pham-hanh-thu-hai-muoi-phan-5'
import phamAnhNhiHanhThuHaiMuoiMot from './chanh-kinh/pham-anh-nhi-hanh-thu-hai-muoi-mot'

export default createReadingBook(
  {
    slug: 'kinh-dai-bat-niet-ban-quyen-1',
    title: 'Kinh Đại Bát Niết Bàn – Quyển 1',
    excerpt: 'Phẩm 1 đến phẩm 21, từ phẩm Tự đến phẩm Anh Nhi Hạnh: đức Phật sắp nhập Niết Bàn, giảng về Như Lai tánh, Thánh hạnh và Phạm hạnh.',
    description: 'Kinh Đại Bát Niết Bàn, Hòa thượng Thích Trí Tịnh Việt dịch, quyển 1 trong bộ 2 quyển.',
    thumbnail: '/images/courses/kinh-dai-bat-niet-ban.jpg',
    instructor: 'Hòa thượng Thích Trí Tịnh',
    tags: ['kinh-niet-ban', 'thich-tri-tinh'],
    createdAt: '2027-01-01',
  },
  [
    {
      slug: 'chanh-kinh',
      title: 'Chánh kinh',
      chapters: [phamTuThuNhut, phamThuanDaThuHai, phamAiThanThuBa, phamTruongThoThuTu, phamKimCangThanThuNam, phamDanhTuCongDucThuSau, phamTuTuongThuBayPhan1, phamTuTuongThuBayPhan2, phamTuYThuTam, phamTaChanhThuChin, phamTuDeThuMuoi, phamTuDaoThuMuoiMot, phamNhuLaiTanhThuMuoiHai, phamVanTuThuMuoiBa, phamDieuDuThuMuoiBon, phamNguyetDuThuMuoiLam, phamBoTatThuMuoiSau, phamDaiChungSoVanThuMuoiBay, phamHienBenhThuMuoiTam, phamThanhHanhThuMuoiChinPhan1, phamThanhHanhThuMuoiChinPhan2, phamThanhHanhThuMuoiChinPhan3, phamPhamHanhThuHaiMuoiPhan1, phamPhamHanhThuHaiMuoiPhan2, phamPhamHanhThuHaiMuoiPhan3, phamPhamHanhThuHaiMuoiPhan4, phamPhamHanhThuHaiMuoiPhan5, phamAnhNhiHanhThuHaiMuoiMot],
    },
  ],
)
