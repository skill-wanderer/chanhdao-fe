import { createReadingBook } from '../reading-book'
import phamXaLoiThuBaMuoiBay from './chanh-kinh/pham-xa-loi-thu-ba-muoi-bay'
import phamPhapThiThuBaMuoiTamPhanTren from './chanh-kinh/pham-phap-thi-thu-ba-muoi-tam-phan-tren'
import phamTuongToThuBaMuoiTamPhanDuoi from './chanh-kinh/pham-tuong-to-thu-ba-muoi-tam-phan-duoi'
import phamTuyHyThuBaMuoiChin from './chanh-kinh/pham-tuy-hy-thu-ba-muoi-chin'
import phamChieuMinhThuBonMuoi from './chanh-kinh/pham-chieu-minh-thu-bon-muoi'
import phamTinHuyThuBonMuoiMot from './chanh-kinh/pham-tin-huy-thu-bon-muoi-mot'
import phamThanTinhThuBonMuoiHai from './chanh-kinh/pham-than-tinh-thu-bon-muoi-hai'
import phamVoTacThuBonMuoiBa from './chanh-kinh/pham-vo-tac-thu-bon-muoi-ba'
import phamKhapCaNgoiTramBaLaMatThuBonMuoiBon from './chanh-kinh/pham-khap-ca-ngoi-tram-ba-la-mat-thu-bon-muoi-bon'
import phamKinhNhiVanTriThuBonMuoiLam from './chanh-kinh/pham-kinh-nhi-van-tri-thu-bon-muoi-lam'
import phamMaSuThuBonMuoiSau from './chanh-kinh/pham-ma-su-thu-bon-muoi-sau'
import phamLuongBatHoaHiepQuaThuBonMuoiBay from './chanh-kinh/pham-luong-bat-hoa-hiep-qua-thu-bon-muoi-bay'
import phamPhatMauThuBonMuoiTam from './chanh-kinh/pham-phat-mau-thu-bon-muoi-tam'
import phamVanTuongThuBonMuoiChin from './chanh-kinh/pham-van-tuong-thu-bon-muoi-chin'
import phamThanhBienThuNamMuoi from './chanh-kinh/pham-thanh-bien-thu-nam-muoi'
import phamThiDuThuNamMuoiMot from './chanh-kinh/pham-thi-du-thu-nam-muoi-mot'
import phamThienTriThucThuNamMuoiHai from './chanh-kinh/pham-thien-tri-thuc-thu-nam-muoi-hai'
import phamXuHuongNhutThietTriThuNamMuoiBa from './chanh-kinh/pham-xu-huong-nhut-thiet-tri-thu-nam-muoi-ba'
import phamDaiNhuThuNamMuoiBon from './chanh-kinh/pham-dai-nhu-thu-nam-muoi-bon'
import phamBatThoiChuyenThuNamMuoiLam from './chanh-kinh/pham-bat-thoi-chuyen-thu-nam-muoi-lam'
import phamKienCoThuNamMuoiSau from './chanh-kinh/pham-kien-co-thu-nam-muoi-sau'
import phamThamAoThuNamMuoiBay from './chanh-kinh/pham-tham-ao-thu-nam-muoi-bay'
import phamMongHanhThuNamMuoiTam from './chanh-kinh/pham-mong-hanh-thu-nam-muoi-tam'
import phamHangGiaDeBaThuNamMuoiChin from './chanh-kinh/pham-hang-gia-de-ba-thu-nam-muoi-chin'
import phamHocKhongBatChungThuSauMuoi from './chanh-kinh/pham-hoc-khong-bat-chung-thu-sau-muoi'
import phamMongTrungBatChungThuSauMuoiMot from './chanh-kinh/pham-mong-trung-bat-chung-thu-sau-muoi-mot'

export default createReadingBook(
  {
    slug: 'kinh-ma-ha-bat-nha-ba-la-mat-quyen-2',
    title: 'Kinh Ma Ha Bát Nhã Ba La Mật – Quyển 2',
    excerpt: 'Từ phẩm Xá Lợi đến phẩm Mộng Trung Bất Chứng (phẩm 37–61): công đức thọ trì Bát Nhã, các ma sự, Bát Nhã là mẹ của chư Phật và địa vị bất thối chuyển.',
    description: 'Kinh Ma Ha Bát Nhã Ba La Mật, Pháp sư Cưu Ma La Thập dịch ra chữ Hán, Hòa thượng Thích Trí Tịnh Việt dịch, quyển 2 trong bộ 3 quyển.',
    thumbnail: '/images/courses/kinh-ma-ha-bat-nha-ba-la-mat.jpg',
    instructor: 'Hòa thượng Thích Trí Tịnh',
    tags: ['bat-nha', 'thich-tri-tinh'],
    createdAt: '2027-01-01',
  },
  [
    {
      slug: 'chanh-kinh',
      title: 'Chánh kinh',
      chapters: [phamXaLoiThuBaMuoiBay, phamPhapThiThuBaMuoiTamPhanTren, phamTuongToThuBaMuoiTamPhanDuoi, phamTuyHyThuBaMuoiChin, phamChieuMinhThuBonMuoi, phamTinHuyThuBonMuoiMot, phamThanTinhThuBonMuoiHai, phamVoTacThuBonMuoiBa, phamKhapCaNgoiTramBaLaMatThuBonMuoiBon, phamKinhNhiVanTriThuBonMuoiLam, phamMaSuThuBonMuoiSau, phamLuongBatHoaHiepQuaThuBonMuoiBay, phamPhatMauThuBonMuoiTam, phamVanTuongThuBonMuoiChin, phamThanhBienThuNamMuoi, phamThiDuThuNamMuoiMot, phamThienTriThucThuNamMuoiHai, phamXuHuongNhutThietTriThuNamMuoiBa, phamDaiNhuThuNamMuoiBon, phamBatThoiChuyenThuNamMuoiLam, phamKienCoThuNamMuoiSau, phamThamAoThuNamMuoiBay, phamMongHanhThuNamMuoiTam, phamHangGiaDeBaThuNamMuoiChin, phamHocKhongBatChungThuSauMuoi, phamMongTrungBatChungThuSauMuoiMot],
    },
  ],
)
