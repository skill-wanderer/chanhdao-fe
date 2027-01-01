import { createReadingBook } from '../reading-book'
import phamTuThuNhut from './chanh-kinh/pham-tu-thu-nhut'
import phamPhungBatThuHai from './chanh-kinh/pham-phung-bat-thu-hai'
import phamTuTapDungThuBa from './chanh-kinh/pham-tu-tap-dung-thu-ba'
import phamVangSanhThuTu from './chanh-kinh/pham-vang-sanh-thu-tu'
import phamTanThanBaLaMatThuNam from './chanh-kinh/pham-tan-than-ba-la-mat-thu-nam'
import phamTuongLuoiThuSau from './chanh-kinh/pham-tuong-luoi-thu-sau'
import phamTamGiaThuBay from './chanh-kinh/pham-tam-gia-thu-bay'
import phamKhuyenHocThuTam from './chanh-kinh/pham-khuyen-hoc-thu-tam'
import phamTapTanThuChin from './chanh-kinh/pham-tap-tan-thu-chin'
import phamHanhTuongThuMuoi from './chanh-kinh/pham-hanh-tuong-thu-muoi'
import phamAoHocThuMuoiMot from './chanh-kinh/pham-ao-hoc-thu-muoi-mot'
import phamCuNghiaThuMuoiHai from './chanh-kinh/pham-cu-nghia-thu-muoi-hai'
import phamKimCangThuMuoiBa from './chanh-kinh/pham-kim-cang-thu-muoi-ba'
import phamDoanChuKienThuMuoiBon from './chanh-kinh/pham-doan-chu-kien-thu-muoi-bon'
import phamPhuLauNaThuMuoiLam from './chanh-kinh/pham-phu-lau-na-thu-muoi-lam'
import phamThuaDaiThuaThuMuoiSau from './chanh-kinh/pham-thua-dai-thua-thu-muoi-sau'
import phamTrangNghiemThuMuoiBay from './chanh-kinh/pham-trang-nghiem-thu-muoi-bay'
import phamVanThuaThuMuoiTam from './chanh-kinh/pham-van-thua-thu-muoi-tam'
import phamQuangThuaThuMuoiChin from './chanh-kinh/pham-quang-thua-thu-muoi-chin'
import phamPhatThuThuHaiMuoi from './chanh-kinh/pham-phat-thu-thu-hai-muoi'
import phamXuatDaoThuHaiMuoiMot from './chanh-kinh/pham-xuat-dao-thu-hai-muoi-mot'
import phamThangXuatThuHaiMuoiHai from './chanh-kinh/pham-thang-xuat-thu-hai-muoi-hai'
import phamDangKhongThuHaiMuoiBa from './chanh-kinh/pham-dang-khong-thu-hai-muoi-ba'
import phamHoiTongThuHaiMuoiBon from './chanh-kinh/pham-hoi-tong-thu-hai-muoi-bon'
import phamThapVoThuHaiMuoiLam from './chanh-kinh/pham-thap-vo-thu-hai-muoi-lam'
import phamVoSanhThuHaiMuoiSau from './chanh-kinh/pham-vo-sanh-thu-hai-muoi-sau'
import phamThienVuongThuHaiMuoiBay from './chanh-kinh/pham-thien-vuong-thu-hai-muoi-bay'
import phamAoNhonThinhPhapThuHaiMuoiTam from './chanh-kinh/pham-ao-nhon-thinh-phap-thu-hai-muoi-tam'
import phamTanHoaThuHaiMuoiChin from './chanh-kinh/pham-tan-hoa-thu-hai-muoi-chin'
import phamTamThanThuBaMuoi from './chanh-kinh/pham-tam-than-thu-ba-muoi'
import phamDietTranhThuBaMuoiMot from './chanh-kinh/pham-diet-tranh-thu-ba-muoi-mot'
import phamBuuPhapDaiMinhThuBaMuoiHai from './chanh-kinh/pham-buu-phap-dai-minh-thu-ba-muoi-hai'
import phamThuatThanhThuBaMuoiBa from './chanh-kinh/pham-thuat-thanh-thu-ba-muoi-ba'
import phamKhuyenTriThuBaMuoiBon from './chanh-kinh/pham-khuyen-tri-thu-ba-muoi-bon'
import phamKhienTruMaNgoaiThuBaMuoiLam from './chanh-kinh/pham-khien-tru-ma-ngoai-thu-ba-muoi-lam'
import phamTonDaoThuBaMuoiSau from './chanh-kinh/pham-ton-dao-thu-ba-muoi-sau'

export default createReadingBook(
  {
    slug: 'kinh-ma-ha-bat-nha-ba-la-mat-quyen-1',
    title: 'Kinh Ma Ha Bát Nhã Ba La Mật – Quyển 1',
    excerpt: 'Từ phẩm Tự đến phẩm Tôn Đạo (phẩm 1–36): pháp tu Bát Nhã ba la mật, Đại thừa của Bồ tát, các địa tu chứng và sự tôn quý của Bát Nhã.',
    description: 'Kinh Ma Ha Bát Nhã Ba La Mật, Pháp sư Cưu Ma La Thập dịch ra chữ Hán, Hòa thượng Thích Trí Tịnh Việt dịch, quyển 1 trong bộ 3 quyển.',
    thumbnail: '/images/courses/kinh-ma-ha-bat-nha-ba-la-mat.jpg',
    instructor: 'Hòa thượng Thích Trí Tịnh',
    tags: ['bat-nha', 'thich-tri-tinh'],
    createdAt: '2027-01-01',
  },
  [
    {
      slug: 'chanh-kinh',
      title: 'Chánh kinh',
      chapters: [phamTuThuNhut, phamPhungBatThuHai, phamTuTapDungThuBa, phamVangSanhThuTu, phamTanThanBaLaMatThuNam, phamTuongLuoiThuSau, phamTamGiaThuBay, phamKhuyenHocThuTam, phamTapTanThuChin, phamHanhTuongThuMuoi, phamAoHocThuMuoiMot, phamCuNghiaThuMuoiHai, phamKimCangThuMuoiBa, phamDoanChuKienThuMuoiBon, phamPhuLauNaThuMuoiLam, phamThuaDaiThuaThuMuoiSau, phamTrangNghiemThuMuoiBay, phamVanThuaThuMuoiTam, phamQuangThuaThuMuoiChin, phamPhatThuThuHaiMuoi, phamXuatDaoThuHaiMuoiMot, phamThangXuatThuHaiMuoiHai, phamDangKhongThuHaiMuoiBa, phamHoiTongThuHaiMuoiBon, phamThapVoThuHaiMuoiLam, phamVoSanhThuHaiMuoiSau, phamThienVuongThuHaiMuoiBay, phamAoNhonThinhPhapThuHaiMuoiTam, phamTanHoaThuHaiMuoiChin, phamTamThanThuBaMuoi, phamDietTranhThuBaMuoiMot, phamBuuPhapDaiMinhThuBaMuoiHai, phamThuatThanhThuBaMuoiBa, phamKhuyenTriThuBaMuoiBon, phamKhienTruMaNgoaiThuBaMuoiLam, phamTonDaoThuBaMuoiSau],
    },
  ],
)
