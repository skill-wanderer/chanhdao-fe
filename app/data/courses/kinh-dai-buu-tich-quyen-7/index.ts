import { createReadingBook } from '../reading-book'
import phamSaMonThuNhut from './phap-hoi-buu-luong-tu-thu-bon-muoi-bon/pham-sa-mon-thu-nhut'
import phamTyKheoThuHai from './phap-hoi-buu-luong-tu-thu-bon-muoi-bon/pham-ty-kheo-thu-hai'
import phamChienALaSaMonThuBa from './phap-hoi-buu-luong-tu-thu-bon-muoi-bon/pham-chien-a-la-sa-mon-thu-ba'
import phamDoanhSuTyKheoThuTu from './phap-hoi-buu-luong-tu-thu-bon-muoi-bon/pham-doanh-su-ty-kheo-thu-tu'
import phamALanNhaTyKheoThuNam from './phap-hoi-buu-luong-tu-thu-bon-muoi-bon/pham-a-lan-nha-ty-kheo-thu-nam'
import phamTyKheoKhatThucThuSau from './phap-hoi-buu-luong-tu-thu-bon-muoi-bon/pham-ty-kheo-khat-thuc-thu-sau'
import phamPhanTaoYTyKheoThuBay from './phap-hoi-buu-luong-tu-thu-bon-muoi-bon/pham-phan-tao-y-ty-kheo-thu-bay'
import phapHoiVoTanHueBoTatThuBonMuoiLam from './phap-hoi-vo-tan-hue-bo-tat-thu-bon-muoi-lam/phap-hoi-vo-tan-hue-bo-tat-thu-bon-muoi-lam'
import phapHoiVanThuThuyetBatNhaThuBonMuoiSau from './phap-hoi-van-thu-thuyet-bat-nha-thu-bon-muoi-sau/phap-hoi-van-thu-thuyet-bat-nha-thu-bon-muoi-sau'
import phapHoiBuuKeBoTatThuBonMuoiBayPhan1 from './phap-hoi-buu-ke-bo-tat-thu-bon-muoi-bay/phap-hoi-buu-ke-bo-tat-thu-bon-muoi-bay-phan-1'
import phapHoiBuuKeBoTatThuBonMuoiBayPhan2 from './phap-hoi-buu-ke-bo-tat-thu-bon-muoi-bay/phap-hoi-buu-ke-bo-tat-thu-bon-muoi-bay-phan-2'
import phapHoiBuuKeBoTatThuBonMuoiBayPhan3 from './phap-hoi-buu-ke-bo-tat-thu-bon-muoi-bay/phap-hoi-buu-ke-bo-tat-thu-bon-muoi-bay-phan-3'
import phapHoiThangManPhuNhonThuBonMuoiTam from './phap-hoi-thang-man-phu-nhon-thu-bon-muoi-tam/phap-hoi-thang-man-phu-nhon-thu-bon-muoi-tam'
import phapHoiQuangBacTienNhonThuBonMuoiChin from './phap-hoi-quang-bac-tien-nhon-thu-bon-muoi-chin/phap-hoi-quang-bac-tien-nhon-thu-bon-muoi-chin'
import phapHoiNhapPhatCanhGioiTriQuangMinhTrangNghiem from './phap-hoi-nhap-phat-canh-gioi-tri-quang-minh-trang-nghiem/phap-hoi-nhap-phat-canh-gioi-tri-quang-minh-trang-nghiem'
import phapHoiNhapPhatCanhGioiTriQuangMinhTrangNghiem2 from './phap-hoi-nhap-phat-canh-gioi-tri-quang-minh-trang-nghiem/phap-hoi-nhap-phat-canh-gioi-tri-quang-minh-trang-nghiem-2'
import phapHoiTuTaiVuongBoTatThuNamMuoiMotPhan1 from './phap-hoi-tu-tai-vuong-bo-tat-thu-nam-muoi-mot/phap-hoi-tu-tai-vuong-bo-tat-thu-nam-muoi-mot-phan-1'
import phapHoiTuTaiVuongBoTatThuNamMuoiMotPhan2 from './phap-hoi-tu-tai-vuong-bo-tat-thu-nam-muoi-mot/phap-hoi-tu-tai-vuong-bo-tat-thu-nam-muoi-mot-phan-2'
import phapHoiTuTaiVuongBoTatThuNamMuoiMotPhan3 from './phap-hoi-tu-tai-vuong-bo-tat-thu-nam-muoi-mot/phap-hoi-tu-tai-vuong-bo-tat-thu-nam-muoi-mot-phan-3'
import phapHoiTuTaiVuongBoTatThuNamMuoiMotPhan4 from './phap-hoi-tu-tai-vuong-bo-tat-thu-nam-muoi-mot/phap-hoi-tu-tai-vuong-bo-tat-thu-nam-muoi-mot-phan-4'
import phapHoiBuuNuThuNamMuoiHaiPhan1 from './phap-hoi-buu-nu-thu-nam-muoi-hai/phap-hoi-buu-nu-thu-nam-muoi-hai-phan-1'
import phapHoiBuuNuThuNamMuoiHaiPhan2 from './phap-hoi-buu-nu-thu-nam-muoi-hai/phap-hoi-buu-nu-thu-nam-muoi-hai-phan-2'

export default createReadingBook(
  {
    slug: 'kinh-dai-buu-tich-quyen-7',
    title: 'Kinh Đại Bửu Tích – Quyển 7',
    excerpt: 'Pháp hội thứ 44 đến thứ 52, từ Bửu Lương Tụ đến Bửu Nữ, có các hội Văn Thù Thuyết Bát Nhã và Thắng Man Phu Nhơn.',
    description: 'Kinh Đại Bửu Tích, Hòa thượng Thích Trí Tịnh Việt dịch, quyển 7 trong bộ 9 quyển.',
    thumbnail: '/images/courses/kinh-dai-buu-tich.jpg',
    instructor: 'Hòa thượng Thích Trí Tịnh',
    tags: ['kinh-dai-buu-tich', 'thich-tri-tinh'],
    createdAt: '2027-01-01',
  },
  [
    {
      slug: 'phap-hoi-buu-luong-tu-thu-bon-muoi-bon',
      title: 'Pháp Hội Bửu Lương Tụ Thứ Bốn Mươi Bốn',
      chapters: [phamSaMonThuNhut, phamTyKheoThuHai, phamChienALaSaMonThuBa, phamDoanhSuTyKheoThuTu, phamALanNhaTyKheoThuNam, phamTyKheoKhatThucThuSau, phamPhanTaoYTyKheoThuBay],
    },
    {
      slug: 'phap-hoi-vo-tan-hue-bo-tat-thu-bon-muoi-lam',
      title: 'Pháp Hội Vô Tận Huệ Bồ Tát Thứ Bốn Mươi Lăm',
      chapters: [phapHoiVoTanHueBoTatThuBonMuoiLam],
    },
    {
      slug: 'phap-hoi-van-thu-thuyet-bat-nha-thu-bon-muoi-sau',
      title: 'Pháp Hội Văn Thù Thuyết Bát Nhã Thứ Bốn Mươi Sáu',
      chapters: [phapHoiVanThuThuyetBatNhaThuBonMuoiSau],
    },
    {
      slug: 'phap-hoi-buu-ke-bo-tat-thu-bon-muoi-bay',
      title: 'Pháp Hội Bửu Kế Bồ Tát Thứ Bốn Mươi Bảy',
      chapters: [phapHoiBuuKeBoTatThuBonMuoiBayPhan1, phapHoiBuuKeBoTatThuBonMuoiBayPhan2, phapHoiBuuKeBoTatThuBonMuoiBayPhan3],
    },
    {
      slug: 'phap-hoi-thang-man-phu-nhon-thu-bon-muoi-tam',
      title: 'Pháp Hội Thắng Man Phu Nhơn Thứ Bốn Mươi Tám',
      chapters: [phapHoiThangManPhuNhonThuBonMuoiTam],
    },
    {
      slug: 'phap-hoi-quang-bac-tien-nhon-thu-bon-muoi-chin',
      title: 'Pháp Hội Quảng Bác Tiên Nhơn Thứ Bốn Mươi Chín',
      chapters: [phapHoiQuangBacTienNhonThuBonMuoiChin],
    },
    {
      slug: 'phap-hoi-nhap-phat-canh-gioi-tri-quang-minh-trang-nghiem',
      title: 'Pháp Hội Nhập Phật Cảnh Giới Trí Quang Minh Trang Nghiêm Thứ Năm Mươi',
      chapters: [phapHoiNhapPhatCanhGioiTriQuangMinhTrangNghiem, phapHoiNhapPhatCanhGioiTriQuangMinhTrangNghiem2],
    },
    {
      slug: 'phap-hoi-tu-tai-vuong-bo-tat-thu-nam-muoi-mot',
      title: 'Pháp Hội Tự Tại Vương Bồ Tát Thứ Năm Mươi Mốt',
      chapters: [phapHoiTuTaiVuongBoTatThuNamMuoiMotPhan1, phapHoiTuTaiVuongBoTatThuNamMuoiMotPhan2, phapHoiTuTaiVuongBoTatThuNamMuoiMotPhan3, phapHoiTuTaiVuongBoTatThuNamMuoiMotPhan4],
    },
    {
      slug: 'phap-hoi-buu-nu-thu-nam-muoi-hai',
      title: 'Pháp Hội Bửu Nữ Thứ Năm Mươi Hai',
      chapters: [phapHoiBuuNuThuNamMuoiHaiPhan1, phapHoiBuuNuThuNamMuoiHaiPhan2],
    },
  ],
)
