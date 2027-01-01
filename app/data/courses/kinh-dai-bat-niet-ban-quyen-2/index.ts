import { createReadingBook } from '../reading-book'
import phamQuangMinhBienChieuCaoQuyDucVuongBoTatThuHai from './chanh-kinh/pham-quang-minh-bien-chieu-cao-quy-duc-vuong-bo-tat-thu-hai'
import phamQuangMinhBienChieuCaoQuyDucVuongBoTatThuHai2 from './chanh-kinh/pham-quang-minh-bien-chieu-cao-quy-duc-vuong-bo-tat-thu-hai-2'
import phamQuangMinhBienChieuCaoQuyDucVuongBoTatThuHai3 from './chanh-kinh/pham-quang-minh-bien-chieu-cao-quy-duc-vuong-bo-tat-thu-hai-3'
import phamQuangMinhBienChieuCaoQuyDucVuongBoTatThuHai4 from './chanh-kinh/pham-quang-minh-bien-chieu-cao-quy-duc-vuong-bo-tat-thu-hai-4'
import phamQuangMinhBienChieuCaoQuyDucVuongBoTatThuHai5 from './chanh-kinh/pham-quang-minh-bien-chieu-cao-quy-duc-vuong-bo-tat-thu-hai-5'
import phamSuTuHongBoTatThuHaiMuoiBaPhan1 from './chanh-kinh/pham-su-tu-hong-bo-tat-thu-hai-muoi-ba-phan-1'
import phamSuTuHongBoTatThuHaiMuoiBaPhan2 from './chanh-kinh/pham-su-tu-hong-bo-tat-thu-hai-muoi-ba-phan-2'
import phamSuTuHongBoTatThuHaiMuoiBaPhan3 from './chanh-kinh/pham-su-tu-hong-bo-tat-thu-hai-muoi-ba-phan-3'
import phamSuTuHongBoTatThuHaiMuoiBaPhan4 from './chanh-kinh/pham-su-tu-hong-bo-tat-thu-hai-muoi-ba-phan-4'
import phamSuTuHongBoTatThuHaiMuoiBaPhan5 from './chanh-kinh/pham-su-tu-hong-bo-tat-thu-hai-muoi-ba-phan-5'
import phamSuTuHongBoTatThuHaiMuoiBaPhan6 from './chanh-kinh/pham-su-tu-hong-bo-tat-thu-hai-muoi-ba-phan-6'
import phamCaDiepBoTatThuHaiMuoiBonPhan1 from './chanh-kinh/pham-ca-diep-bo-tat-thu-hai-muoi-bon-phan-1'
import phamCaDiepBoTatThuHaiMuoiBonPhan2 from './chanh-kinh/pham-ca-diep-bo-tat-thu-hai-muoi-bon-phan-2'
import phamCaDiepBoTatThuHaiMuoiBonPhan3 from './chanh-kinh/pham-ca-diep-bo-tat-thu-hai-muoi-bon-phan-3'
import phamCaDiepBoTatThuHaiMuoiBonPhan4 from './chanh-kinh/pham-ca-diep-bo-tat-thu-hai-muoi-bon-phan-4'
import phamKieuTranNhuThuHaiMuoiLamPhan1 from './chanh-kinh/pham-kieu-tran-nhu-thu-hai-muoi-lam-phan-1'
import phamKieuTranNhuThuHaiMuoiLamPhan2 from './chanh-kinh/pham-kieu-tran-nhu-thu-hai-muoi-lam-phan-2'
import phamDiGiaoThuHaiMuoiSau from './chanh-kinh/pham-di-giao-thu-hai-muoi-sau'
import phamUngTanHuonNguyenThuHaiMuoiBay from './chanh-kinh/pham-ung-tan-huon-nguyen-thu-hai-muoi-bay'
import phamTraTyThuHaiMuoiTam from './chanh-kinh/pham-tra-ty-thu-hai-muoi-tam'
import phamCungDuongXaLoiThuHaiMuoiChin from './chanh-kinh/pham-cung-duong-xa-loi-thu-hai-muoi-chin'

export default createReadingBook(
  {
    slug: 'kinh-dai-bat-niet-ban-quyen-2',
    title: 'Kinh Đại Bát Niết Bàn – Quyển 2',
    excerpt: 'Phẩm 22 đến phẩm 29: công đức của kinh Đại Niết Bàn, Bồ tát Sư Tử Hống và Ca Diếp thưa hỏi, lời di giáo, lễ trà tỳ và cúng dường xá lợi.',
    description: 'Kinh Đại Bát Niết Bàn, Hòa thượng Thích Trí Tịnh Việt dịch, quyển 2 trong bộ 2 quyển.',
    thumbnail: '/images/courses/kinh-dai-bat-niet-ban.jpg',
    instructor: 'Hòa thượng Thích Trí Tịnh',
    tags: ['kinh-niet-ban', 'thich-tri-tinh'],
    createdAt: '2027-01-01',
  },
  [
    {
      slug: 'chanh-kinh',
      title: 'Chánh kinh',
      chapters: [phamQuangMinhBienChieuCaoQuyDucVuongBoTatThuHai, phamQuangMinhBienChieuCaoQuyDucVuongBoTatThuHai2, phamQuangMinhBienChieuCaoQuyDucVuongBoTatThuHai3, phamQuangMinhBienChieuCaoQuyDucVuongBoTatThuHai4, phamQuangMinhBienChieuCaoQuyDucVuongBoTatThuHai5, phamSuTuHongBoTatThuHaiMuoiBaPhan1, phamSuTuHongBoTatThuHaiMuoiBaPhan2, phamSuTuHongBoTatThuHaiMuoiBaPhan3, phamSuTuHongBoTatThuHaiMuoiBaPhan4, phamSuTuHongBoTatThuHaiMuoiBaPhan5, phamSuTuHongBoTatThuHaiMuoiBaPhan6, phamCaDiepBoTatThuHaiMuoiBonPhan1, phamCaDiepBoTatThuHaiMuoiBonPhan2, phamCaDiepBoTatThuHaiMuoiBonPhan3, phamCaDiepBoTatThuHaiMuoiBonPhan4, phamKieuTranNhuThuHaiMuoiLamPhan1, phamKieuTranNhuThuHaiMuoiLamPhan2, phamDiGiaoThuHaiMuoiSau, phamUngTanHuonNguyenThuHaiMuoiBay, phamTraTyThuHaiMuoiTam, phamCungDuongXaLoiThuHaiMuoiChin],
    },
  ],
)
