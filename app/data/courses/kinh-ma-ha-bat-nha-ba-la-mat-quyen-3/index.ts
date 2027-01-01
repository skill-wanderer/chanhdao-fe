import { createReadingBook } from '../reading-book'
import phamMaSauThuSauMuoiHai from './chanh-kinh/pham-ma-sau-thu-sau-muoi-hai'
import phamDangHocThuSauMuoiBa from './chanh-kinh/pham-dang-hoc-thu-sau-muoi-ba'
import phamTuyHyThuSauMuoiBon from './chanh-kinh/pham-tuy-hy-thu-sau-muoi-bon'
import phamHuKhongThuSauMuoiLam from './chanh-kinh/pham-hu-khong-thu-sau-muoi-lam'
import phamChucLuyThuSauMuoiSau from './chanh-kinh/pham-chuc-luy-thu-sau-muoi-sau'
import phamBatKhaTanThuSauMuoiBay from './chanh-kinh/pham-bat-kha-tan-thu-sau-muoi-bay'
import phamLucDoTuongNhiepThuSauMuoiTam from './chanh-kinh/pham-luc-do-tuong-nhiep-thu-sau-muoi-tam'
import phamDaiPhuongTienThuSauMuoiChin from './chanh-kinh/pham-dai-phuong-tien-thu-sau-muoi-chin'
import phamTamHueThuBayMuoi from './chanh-kinh/pham-tam-hue-thu-bay-muoi'
import phamDaoThoThuBayMuoiMot from './chanh-kinh/pham-dao-tho-thu-bay-muoi-mot'
import phamBoTatHanhThuBayMuoiHai from './chanh-kinh/pham-bo-tat-hanh-thu-bay-muoi-hai'
import phamChungThienCanThuBayMuoiBa from './chanh-kinh/pham-chung-thien-can-thu-bay-muoi-ba'
import phamBienHocThuBayMuoiBon from './chanh-kinh/pham-bien-hoc-thu-bay-muoi-bon'
import phamTamThuDeHanhThuBayMuoiLam from './chanh-kinh/pham-tam-thu-de-hanh-thu-bay-muoi-lam'
import phamNhutNiemThuBayMuoiSau from './chanh-kinh/pham-nhut-niem-thu-bay-muoi-sau'
import phamLucDuThuBayMuoiBay from './chanh-kinh/pham-luc-du-thu-bay-muoi-bay'
import phamTuNhiepThuBayMuoiTam from './chanh-kinh/pham-tu-nhiep-thu-bay-muoi-tam'
import phamThienDatThuBayMuoiChin from './chanh-kinh/pham-thien-dat-thu-bay-muoi-chin'
import phamThatTeThuTamMuoi from './chanh-kinh/pham-that-te-thu-tam-muoi'
import phamCuTucThuTamMuoiMot from './chanh-kinh/pham-cu-tuc-thu-tam-muoi-mot'
import phamTinhPhatQuocThuTamMuoiHai from './chanh-kinh/pham-tinh-phat-quoc-thu-tam-muoi-hai'
import phamQuyetDinhThuTamMuoiBa from './chanh-kinh/pham-quyet-dinh-thu-tam-muoi-ba'
import phamTuDeThuTamMuoiBon from './chanh-kinh/pham-tu-de-thu-tam-muoi-bon'
import phamThatDuThuTamMuoiLam from './chanh-kinh/pham-that-du-thu-tam-muoi-lam'
import phamBinhDangThuTamMuoiSau from './chanh-kinh/pham-binh-dang-thu-tam-muoi-sau'
import phamNhuHoaThuTamMuoiBay from './chanh-kinh/pham-nhu-hoa-thu-tam-muoi-bay'
import phamTatDaBaLuanThuTamMuoiTam from './chanh-kinh/pham-tat-da-ba-luan-thu-tam-muoi-tam'
import phamDamVoKietThuTamMuoiChin from './chanh-kinh/pham-dam-vo-kiet-thu-tam-muoi-chin'
import phamChucLuyThuChinMuoi from './chanh-kinh/pham-chuc-luy-thu-chin-muoi'

export default createReadingBook(
  {
    slug: 'kinh-ma-ha-bat-nha-ba-la-mat-quyen-3',
    title: 'Kinh Ma Ha Bát Nhã Ba La Mật – Quyển 3',
    excerpt: 'Từ phẩm Ma Sầu đến phẩm Chúc Lụy (phẩm 62–90): sáu độ dung nhiếp nhau, phương tiện lớn, thanh tịnh cõi Phật và chuyện Bồ tát Tát Đà Ba Luân cầu Bát Nhã.',
    description: 'Kinh Ma Ha Bát Nhã Ba La Mật, Pháp sư Cưu Ma La Thập dịch ra chữ Hán, Hòa thượng Thích Trí Tịnh Việt dịch, quyển 3 trong bộ 3 quyển.',
    thumbnail: '/images/courses/kinh-ma-ha-bat-nha-ba-la-mat.jpg',
    instructor: 'Hòa thượng Thích Trí Tịnh',
    tags: ['bat-nha', 'thich-tri-tinh'],
    createdAt: '2027-01-01',
  },
  [
    {
      slug: 'chanh-kinh',
      title: 'Chánh kinh',
      chapters: [phamMaSauThuSauMuoiHai, phamDangHocThuSauMuoiBa, phamTuyHyThuSauMuoiBon, phamHuKhongThuSauMuoiLam, phamChucLuyThuSauMuoiSau, phamBatKhaTanThuSauMuoiBay, phamLucDoTuongNhiepThuSauMuoiTam, phamDaiPhuongTienThuSauMuoiChin, phamTamHueThuBayMuoi, phamDaoThoThuBayMuoiMot, phamBoTatHanhThuBayMuoiHai, phamChungThienCanThuBayMuoiBa, phamBienHocThuBayMuoiBon, phamTamThuDeHanhThuBayMuoiLam, phamNhutNiemThuBayMuoiSau, phamLucDuThuBayMuoiBay, phamTuNhiepThuBayMuoiTam, phamThienDatThuBayMuoiChin, phamThatTeThuTamMuoi, phamCuTucThuTamMuoiMot, phamTinhPhatQuocThuTamMuoiHai, phamQuyetDinhThuTamMuoiBa, phamTuDeThuTamMuoiBon, phamThatDuThuTamMuoiLam, phamBinhDangThuTamMuoiSau, phamNhuHoaThuTamMuoiBay, phamTatDaBaLuanThuTamMuoiTam, phamDamVoKietThuTamMuoiChin, phamChucLuyThuChinMuoi],
    },
  ],
)
