import { createReadingBook } from '../reading-book'
import phapHoiThienThuanBoTatThuHaiMuoiBay from './phap-hoi-thien-thuan-bo-tat-thu-hai-muoi-bay/phap-hoi-thien-thuan-bo-tat-thu-hai-muoi-bay'
import phapHoiDungManhThoTruongGiaThuHaiMuoiTam from './phap-hoi-dung-manh-tho-truong-gia-thu-hai-muoi-tam/phap-hoi-dung-manh-tho-truong-gia-thu-hai-muoi-tam'
import phapHoiUuDaDienVuongThuHaiMuoiChin from './phap-hoi-uu-da-dien-vuong-thu-hai-muoi-chin/phap-hoi-uu-da-dien-vuong-thu-hai-muoi-chin'
import phapHoiDieuHueDongNuThuBaMuoi from './phap-hoi-dieu-hue-dong-nu-thu-ba-muoi/phap-hoi-dieu-hue-dong-nu-thu-ba-muoi'
import phapHoiHangHaThuongUuBaDiThuBaMuoiMot from './phap-hoi-hang-ha-thuong-uu-ba-di-thu-ba-muoi-mot/phap-hoi-hang-ha-thuong-uu-ba-di-thu-ba-muoi-mot'
import phapHoiVoUyDucBoTatThuBaMuoiHai from './phap-hoi-vo-uy-duc-bo-tat-thu-ba-muoi-hai/phap-hoi-vo-uy-duc-bo-tat-thu-ba-muoi-hai'
import phamTuThuNhat from './phap-hoi-vo-cau-thi-bo-tat-ung-bien-thu-ba-muoi-ba/pham-tu-thu-nhat'
import phamThanhVanThuHai from './phap-hoi-vo-cau-thi-bo-tat-ung-bien-thu-ba-muoi-ba/pham-thanh-van-thu-hai'
import phamBoTatThuBa from './phap-hoi-vo-cau-thi-bo-tat-ung-bien-thu-ba-muoi-ba/pham-bo-tat-thu-ba'
import phamBoTatHanhThuTu from './phap-hoi-vo-cau-thi-bo-tat-ung-bien-thu-ba-muoi-ba/pham-bo-tat-hanh-thu-tu'
import phamThoKyThuNam from './phap-hoi-vo-cau-thi-bo-tat-ung-bien-thu-ba-muoi-ba/pham-tho-ky-thu-nam'
import phapHoiCongDucBuuHoaPhuBoTatThuBaMuoiBon from './phap-hoi-cong-duc-buu-hoa-phu-bo-tat-thu-ba-muoi-bon/phap-hoi-cong-duc-buu-hoa-phu-bo-tat-thu-ba-muoi-bon'
import phapHoiThienDucThienTuThuBaMuoiLam from './phap-hoi-thien-duc-thien-tu-thu-ba-muoi-lam/phap-hoi-thien-duc-thien-tu-thu-ba-muoi-lam'
import phamDuyenKhoiThuNhut from './phap-hoi-thien-tru-y-thien-tu-thu-ba-muoi-sau/pham-duyen-khoi-thu-nhut'
import phamKhaiThatNghiaThuHai from './phap-hoi-thien-tru-y-thien-tu-thu-ba-muoi-sau/pham-khai-that-nghia-thu-hai'
import phamVanThuThanBienThuBa from './phap-hoi-thien-tru-y-thien-tu-thu-ba-muoi-sau/pham-van-thu-than-bien-thu-ba'
import phamPhaMaThuTu from './phap-hoi-thien-tru-y-thien-tu-thu-ba-muoi-sau/pham-pha-ma-thu-tu'
import phamBoTatThanHanhThuNam from './phap-hoi-thien-tru-y-thien-tu-thu-ba-muoi-sau/pham-bo-tat-than-hanh-thu-nam'
import phamPhaBoTatTuongThuSau from './phap-hoi-thien-tru-y-thien-tu-thu-ba-muoi-sau/pham-pha-bo-tat-tuong-thu-sau'
import phamPhaNhiThuaTuongThuBay from './phap-hoi-thien-tru-y-thien-tu-thu-ba-muoi-sau/pham-pha-nhi-thua-tuong-thu-bay'
import phamPhaPhamPhuTuongThuTam from './phap-hoi-thien-tru-y-thien-tu-thu-ba-muoi-sau/pham-pha-pham-phu-tuong-thu-tam'
import phamThanThongChungThuyetThuChin from './phap-hoi-thien-tru-y-thien-tu-thu-ba-muoi-sau/pham-than-thong-chung-thuyet-thu-chin'
import phamXungTanPhoPhapThuMuoi from './phap-hoi-thien-tru-y-thien-tu-thu-ba-muoi-sau/pham-xung-tan-pho-phap-thu-muoi'
import phapHoiAXaTheVuongTuThuBaMuoiBay from './phap-hoi-a-xa-the-vuong-tu-thu-ba-muoi-bay/phap-hoi-a-xa-the-vuong-tu-thu-ba-muoi-bay'
import phapHoiDaiThuaPhuongTienThuBaMuoiTamPhan1 from './phap-hoi-dai-thua-phuong-tien-thu-ba-muoi-tam/phap-hoi-dai-thua-phuong-tien-thu-ba-muoi-tam-phan-1'
import phapHoiDaiThuaPhuongTienThuBaMuoiTamPhan2 from './phap-hoi-dai-thua-phuong-tien-thu-ba-muoi-tam/phap-hoi-dai-thua-phuong-tien-thu-ba-muoi-tam-phan-2'
import phapHoiHienHoTruongGiaThuBaMuoiChin from './phap-hoi-hien-ho-truong-gia-thu-ba-muoi-chin/phap-hoi-hien-ho-truong-gia-thu-ba-muoi-chin'
import phapHoiTinhTinDongNuThuBonMuoi from './phap-hoi-tinh-tin-dong-nu-thu-bon-muoi/phap-hoi-tinh-tin-dong-nu-thu-bon-muoi'
import phapHoiDiLacBoTatVanBatPhapThuBonMuoiMot from './phap-hoi-di-lac-bo-tat-van-bat-phap-thu-bon-muoi-mot/phap-hoi-di-lac-bo-tat-van-bat-phap-thu-bon-muoi-mot'
import phapHoiDiLacBoTatSoVanThuBonMuoiHai from './phap-hoi-di-lac-bo-tat-so-van-thu-bon-muoi-hai/phap-hoi-di-lac-bo-tat-so-van-thu-bon-muoi-hai'
import phapHoiPhoMinhBoTatThuBonMuoiBa from './phap-hoi-pho-minh-bo-tat-thu-bon-muoi-ba/phap-hoi-pho-minh-bo-tat-thu-bon-muoi-ba'

export default createReadingBook(
  {
    slug: 'kinh-dai-buu-tich-quyen-6',
    title: 'Kinh Đại Bửu Tích – Quyển 6',
    excerpt: 'Pháp hội thứ 27 đến thứ 43, từ Thiện Thuận Bồ Tát đến Phổ Minh Bồ Tát, có các hội Diệu Huệ Đồng Nữ, Thiện Trụ Ý Thiên Tử và Đại Thừa Phương Tiện.',
    description: 'Kinh Đại Bửu Tích, Hòa thượng Thích Trí Tịnh Việt dịch, quyển 6 trong bộ 9 quyển.',
    thumbnail: '/images/courses/kinh-dai-buu-tich.jpg',
    instructor: 'Hòa thượng Thích Trí Tịnh',
    tags: ['kinh-dai-buu-tich', 'thich-tri-tinh'],
    createdAt: '2027-01-01',
  },
  [
    {
      slug: 'phap-hoi-thien-thuan-bo-tat-thu-hai-muoi-bay',
      title: 'Pháp Hội Thiện Thuận Bồ Tát Thứ Hai Mươi Bảy',
      chapters: [phapHoiThienThuanBoTatThuHaiMuoiBay],
    },
    {
      slug: 'phap-hoi-dung-manh-tho-truong-gia-thu-hai-muoi-tam',
      title: 'Pháp Hội Dũng Mãnh Thọ Trưởng Giả Thứ Hai Mươi Tám',
      chapters: [phapHoiDungManhThoTruongGiaThuHaiMuoiTam],
    },
    {
      slug: 'phap-hoi-uu-da-dien-vuong-thu-hai-muoi-chin',
      title: 'Pháp Hội Ưu Đà Diên Vương Thứ Hai Mươi Chín',
      chapters: [phapHoiUuDaDienVuongThuHaiMuoiChin],
    },
    {
      slug: 'phap-hoi-dieu-hue-dong-nu-thu-ba-muoi',
      title: 'Pháp Hội Diệu Huệ Đồng Nữ Thứ Ba Mươi',
      chapters: [phapHoiDieuHueDongNuThuBaMuoi],
    },
    {
      slug: 'phap-hoi-hang-ha-thuong-uu-ba-di-thu-ba-muoi-mot',
      title: 'Pháp Hội Hằng Hà Thượng Ưu Bà Di Thứ Ba Mươi Mốt',
      chapters: [phapHoiHangHaThuongUuBaDiThuBaMuoiMot],
    },
    {
      slug: 'phap-hoi-vo-uy-duc-bo-tat-thu-ba-muoi-hai',
      title: 'Pháp Hội Vô Úy Đức Bồ Tát Thứ Ba Mươi Hai',
      chapters: [phapHoiVoUyDucBoTatThuBaMuoiHai],
    },
    {
      slug: 'phap-hoi-vo-cau-thi-bo-tat-ung-bien-thu-ba-muoi-ba',
      title: 'Pháp Hội Vô Cấu Thí Bồ Tát Ứng Biện Thứ Ba Mươi Ba',
      chapters: [phamTuThuNhat, phamThanhVanThuHai, phamBoTatThuBa, phamBoTatHanhThuTu, phamThoKyThuNam],
    },
    {
      slug: 'phap-hoi-cong-duc-buu-hoa-phu-bo-tat-thu-ba-muoi-bon',
      title: 'Pháp Hội Công Đức Bửu Hoa Phu Bồ Tát Thứ Ba Mươi Bốn',
      chapters: [phapHoiCongDucBuuHoaPhuBoTatThuBaMuoiBon],
    },
    {
      slug: 'phap-hoi-thien-duc-thien-tu-thu-ba-muoi-lam',
      title: 'Pháp Hội Thiện Đức Thiên Tử Thứ Ba Mươi Lăm',
      chapters: [phapHoiThienDucThienTuThuBaMuoiLam],
    },
    {
      slug: 'phap-hoi-thien-tru-y-thien-tu-thu-ba-muoi-sau',
      title: 'Pháp Hội Thiện Trụ Ý Thiên Tử Thứ Ba Mươi Sáu',
      chapters: [phamDuyenKhoiThuNhut, phamKhaiThatNghiaThuHai, phamVanThuThanBienThuBa, phamPhaMaThuTu, phamBoTatThanHanhThuNam, phamPhaBoTatTuongThuSau, phamPhaNhiThuaTuongThuBay, phamPhaPhamPhuTuongThuTam, phamThanThongChungThuyetThuChin, phamXungTanPhoPhapThuMuoi],
    },
    {
      slug: 'phap-hoi-a-xa-the-vuong-tu-thu-ba-muoi-bay',
      title: 'Pháp Hội A Xà Thế Vương Tử Thứ Ba Mươi Bảy',
      chapters: [phapHoiAXaTheVuongTuThuBaMuoiBay],
    },
    {
      slug: 'phap-hoi-dai-thua-phuong-tien-thu-ba-muoi-tam',
      title: 'Pháp Hội Đại Thừa Phương Tiện Thứ Ba Mươi Tám',
      chapters: [phapHoiDaiThuaPhuongTienThuBaMuoiTamPhan1, phapHoiDaiThuaPhuongTienThuBaMuoiTamPhan2],
    },
    {
      slug: 'phap-hoi-hien-ho-truong-gia-thu-ba-muoi-chin',
      title: 'Pháp Hội Hiền Hộ Trưởng Giả Thứ Ba Mươi Chín',
      chapters: [phapHoiHienHoTruongGiaThuBaMuoiChin],
    },
    {
      slug: 'phap-hoi-tinh-tin-dong-nu-thu-bon-muoi',
      title: 'Pháp Hội Tịnh Tín Đồng Nữ Thứ Bốn Mươi',
      chapters: [phapHoiTinhTinDongNuThuBonMuoi],
    },
    {
      slug: 'phap-hoi-di-lac-bo-tat-van-bat-phap-thu-bon-muoi-mot',
      title: 'Pháp Hội Di Lặc Bồ Tát Vấn Bát Pháp Thứ Bốn Mươi Mốt',
      chapters: [phapHoiDiLacBoTatVanBatPhapThuBonMuoiMot],
    },
    {
      slug: 'phap-hoi-di-lac-bo-tat-so-van-thu-bon-muoi-hai',
      title: 'Pháp Hội Di Lặc Bồ Tát Sở Vấn Thứ Bốn Mươi Hai',
      chapters: [phapHoiDiLacBoTatSoVanThuBonMuoiHai],
    },
    {
      slug: 'phap-hoi-pho-minh-bo-tat-thu-bon-muoi-ba',
      title: 'Pháp Hội Phổ Minh Bồ Tát Thứ Bốn Mươi Ba',
      chapters: [phapHoiPhoMinhBoTatThuBonMuoiBa],
    },
  ],
)
