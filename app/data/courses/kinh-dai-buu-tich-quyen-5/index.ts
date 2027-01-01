import { createReadingBook } from '../reading-book'
import phamBoTatHanhThuNhut from './phap-hoi-phu-lau-na-thu-muoi-bay/pham-bo-tat-hanh-thu-nhut'
import phamDaVanThuHai from './phap-hoi-phu-lau-na-thu-muoi-bay/pham-da-van-thu-hai'
import phamBatThoiThuBa from './phap-hoi-phu-lau-na-thu-muoi-bay/pham-bat-thoi-thu-ba'
import phamCuThienCanThuTu from './phap-hoi-phu-lau-na-thu-muoi-bay/pham-cu-thien-can-thu-tu'
import phamThanThongLucThuNam from './phap-hoi-phu-lau-na-thu-muoi-bay/pham-than-thong-luc-thu-nam'
import phamDaiBiThuSau from './phap-hoi-phu-lau-na-thu-muoi-bay/pham-dai-bi-thu-sau'
import phamDapNanThuBay from './phap-hoi-phu-lau-na-thu-muoi-bay/pham-dap-nan-thu-bay'
import phamPhuLauNaThuTam from './phap-hoi-phu-lau-na-thu-muoi-bay/pham-phu-lau-na-thu-tam'
import phapHoiHoQuocBoTatThuMuoiTamPhan1 from './phap-hoi-ho-quoc-bo-tat-thu-muoi-tam/phap-hoi-ho-quoc-bo-tat-thu-muoi-tam-phan-1'
import phapHoiHoQuocBoTatThuMuoiTamPhan2 from './phap-hoi-ho-quoc-bo-tat-thu-muoi-tam/phap-hoi-ho-quoc-bo-tat-thu-muoi-tam-phan-2'
import phapHoiUcGiaTruongGiaThuMuoiChin from './phap-hoi-uc-gia-truong-gia-thu-muoi-chin/phap-hoi-uc-gia-truong-gia-thu-muoi-chin'
import phapHoiVoTanPhucTangThuHaiMuoi from './phap-hoi-vo-tan-phuc-tang-thu-hai-muoi/phap-hoi-vo-tan-phuc-tang-thu-hai-muoi'
import phapHoiThoKyAoSuBatDaLaThuHaiMuoiMot from './phap-hoi-tho-ky-ao-su-bat-da-la-thu-hai-muoi-mot/phap-hoi-tho-ky-ao-su-bat-da-la-thu-hai-muoi-mot'
import phapHoiDaiThanBienThuHaiMuoiHai from './phap-hoi-dai-than-bien-thu-hai-muoi-hai/phap-hoi-dai-than-bien-thu-hai-muoi-hai'
import phapHoiMaHaCaDiepThuHaiMuoiBaPhan1 from './phap-hoi-ma-ha-ca-diep-thu-hai-muoi-ba/phap-hoi-ma-ha-ca-diep-thu-hai-muoi-ba-phan-1'
import phapHoiMaHaCaDiepThuHaiMuoiBaPhan2 from './phap-hoi-ma-ha-ca-diep-thu-hai-muoi-ba/phap-hoi-ma-ha-ca-diep-thu-hai-muoi-ba-phan-2'
import phapHoiUuBaLyThuHaiMuoiBon from './phap-hoi-uu-ba-ly-thu-hai-muoi-bon/phap-hoi-uu-ba-ly-thu-hai-muoi-bon'
import phapHoiPhatThangChiNguyenThuHaiMuoiLam from './phap-hoi-phat-thang-chi-nguyen-thu-hai-muoi-lam/phap-hoi-phat-thang-chi-nguyen-thu-hai-muoi-lam'
import phapHoiThienTyBoTatThuHaiMuoiSau from './phap-hoi-thien-ty-bo-tat-thu-hai-muoi-sau/phap-hoi-thien-ty-bo-tat-thu-hai-muoi-sau'

export default createReadingBook(
  {
    slug: 'kinh-dai-buu-tich-quyen-5',
    title: 'Kinh Đại Bửu Tích – Quyển 5',
    excerpt: 'Pháp hội thứ 17 đến thứ 26, từ Phú Lâu Na đến Thiện Tý Bồ Tát, có các hội Hộ Quốc Bồ Tát, Úc Già Trưởng Giả, Ma Ha Ca Diếp và Ưu Ba Ly.',
    description: 'Kinh Đại Bửu Tích, Hòa thượng Thích Trí Tịnh Việt dịch, quyển 5 trong bộ 9 quyển.',
    thumbnail: '/images/courses/kinh-dai-buu-tich.jpg',
    instructor: 'Hòa thượng Thích Trí Tịnh',
    tags: ['kinh-dai-buu-tich', 'thich-tri-tinh'],
    createdAt: '2027-01-01',
  },
  [
    {
      slug: 'phap-hoi-phu-lau-na-thu-muoi-bay',
      title: 'Pháp Hội Phú Lâu Na Thứ Mười Bảy',
      chapters: [phamBoTatHanhThuNhut, phamDaVanThuHai, phamBatThoiThuBa, phamCuThienCanThuTu, phamThanThongLucThuNam, phamDaiBiThuSau, phamDapNanThuBay, phamPhuLauNaThuTam],
    },
    {
      slug: 'phap-hoi-ho-quoc-bo-tat-thu-muoi-tam',
      title: 'Pháp Hội Hộ Quốc Bồ Tát Thứ Mười Tám',
      chapters: [phapHoiHoQuocBoTatThuMuoiTamPhan1, phapHoiHoQuocBoTatThuMuoiTamPhan2],
    },
    {
      slug: 'phap-hoi-uc-gia-truong-gia-thu-muoi-chin',
      title: 'Pháp Hội Úc Già Trưởng Giả Thứ Mười Chín',
      chapters: [phapHoiUcGiaTruongGiaThuMuoiChin],
    },
    {
      slug: 'phap-hoi-vo-tan-phuc-tang-thu-hai-muoi',
      title: 'Pháp Hội Vô Tận Phục Tạng Thứ Hai Mươi',
      chapters: [phapHoiVoTanPhucTangThuHaiMuoi],
    },
    {
      slug: 'phap-hoi-tho-ky-ao-su-bat-da-la-thu-hai-muoi-mot',
      title: 'Pháp Hội Thọ Ký Ảo Sư Bạt Đà La Thứ Hai Mươi Mốt',
      chapters: [phapHoiThoKyAoSuBatDaLaThuHaiMuoiMot],
    },
    {
      slug: 'phap-hoi-dai-than-bien-thu-hai-muoi-hai',
      title: 'Pháp Hội Đại Thần Biến Thứ Hai Mươi Hai',
      chapters: [phapHoiDaiThanBienThuHaiMuoiHai],
    },
    {
      slug: 'phap-hoi-ma-ha-ca-diep-thu-hai-muoi-ba',
      title: 'Pháp Hội Ma Ha Ca Diếp Thứ Hai Mươi Ba',
      chapters: [phapHoiMaHaCaDiepThuHaiMuoiBaPhan1, phapHoiMaHaCaDiepThuHaiMuoiBaPhan2],
    },
    {
      slug: 'phap-hoi-uu-ba-ly-thu-hai-muoi-bon',
      title: 'Pháp Hội Ưu Ba Ly Thứ Hai Mươi Bốn',
      chapters: [phapHoiUuBaLyThuHaiMuoiBon],
    },
    {
      slug: 'phap-hoi-phat-thang-chi-nguyen-thu-hai-muoi-lam',
      title: 'Pháp Hội Phát Thắng Chí Nguyện Thứ Hai Mươi Lăm',
      chapters: [phapHoiPhatThangChiNguyenThuHaiMuoiLam],
    },
    {
      slug: 'phap-hoi-thien-ty-bo-tat-thu-hai-muoi-sau',
      title: 'Pháp Hội Thiện Tý Bồ Tát Thứ Hai Mươi Sáu',
      chapters: [phapHoiThienTyBoTatThuHaiMuoiSau],
    },
  ],
)
