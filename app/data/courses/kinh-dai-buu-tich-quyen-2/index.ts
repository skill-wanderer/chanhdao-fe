import { createReadingBook } from '../reading-book'
import phamThoKyTrangNghiemThuNhut from './phap-hoi-bat-dong-nhu-lai-thu-sau/pham-tho-ky-trang-nghiem-thu-nhut'
import phamPhatSatTrangNghiemThuHai from './phap-hoi-bat-dong-nhu-lai-thu-sau/pham-phat-sat-trang-nghiem-thu-hai'
import phamThanhVanChungThuBa from './phap-hoi-bat-dong-nhu-lai-thu-sau/pham-thanh-van-chung-thu-ba'
import phamBoTatChungThuTu from './phap-hoi-bat-dong-nhu-lai-thu-sau/pham-bo-tat-chung-thu-tu'
import phamNietBanCongDucTrangNghiemThuNam from './phap-hoi-bat-dong-nhu-lai-thu-sau/pham-niet-ban-cong-duc-trang-nghiem-thu-nam'
import phamNhonDuyenVangSanhThuSau from './phap-hoi-bat-dong-nhu-lai-thu-sau/pham-nhon-duyen-vang-sanh-thu-sau'
import phapHoiMacGiapTrangNghiemThuBayPhan1 from './phap-hoi-mac-giap-trang-nghiem-thu-bay/phap-hoi-mac-giap-trang-nghiem-thu-bay-phan-1'
import phapHoiMacGiapTrangNghiemThuBayPhan2 from './phap-hoi-mac-giap-trang-nghiem-thu-bay/phap-hoi-mac-giap-trang-nghiem-thu-bay-phan-2'
import phapHoiMacGiapTrangNghiemThuBayPhan3 from './phap-hoi-mac-giap-trang-nghiem-thu-bay/phap-hoi-mac-giap-trang-nghiem-thu-bay-phan-3'
import phapHoiMacGiapTrangNghiemThuBayPhan4 from './phap-hoi-mac-giap-trang-nghiem-thu-bay/phap-hoi-mac-giap-trang-nghiem-thu-bay-phan-4'
import phapHoiPhapGioiTheTanhVoPhanBietThuTam from './phap-hoi-phap-gioi-the-tanh-vo-phan-biet-thu-tam/phap-hoi-phap-gioi-the-tanh-vo-phan-biet-thu-tam'
import phapHoiDaiThuaThapPhapThuChin from './phap-hoi-dai-thua-thap-phap-thu-chin/phap-hoi-dai-thua-thap-phap-thu-chin'
import phapHoiVanThuSuLoiPhoMonThuMuoi from './phap-hoi-van-thu-su-loi-pho-mon-thu-muoi/phap-hoi-van-thu-su-loi-pho-mon-thu-muoi'
import phapHoiXuatHienQuangMinhThuMuoiMotPhan1 from './phap-hoi-xuat-hien-quang-minh-thu-muoi-mot/phap-hoi-xuat-hien-quang-minh-thu-muoi-mot-phan-1'
import phapHoiXuatHienQuangMinhThuMuoiMotPhan2 from './phap-hoi-xuat-hien-quang-minh-thu-muoi-mot/phap-hoi-xuat-hien-quang-minh-thu-muoi-mot-phan-2'
import phapHoiXuatHienQuangMinhThuMuoiMotPhan3 from './phap-hoi-xuat-hien-quang-minh-thu-muoi-mot/phap-hoi-xuat-hien-quang-minh-thu-muoi-mot-phan-3'
import phapHoiXuatHienQuangMinhThuMuoiMotPhan4 from './phap-hoi-xuat-hien-quang-minh-thu-muoi-mot/phap-hoi-xuat-hien-quang-minh-thu-muoi-mot-phan-4'

export default createReadingBook(
  {
    slug: 'kinh-dai-buu-tich-quyen-2',
    title: 'Kinh Đại Bửu Tích – Quyển 2',
    excerpt: 'Pháp hội thứ 6 đến thứ 11: Bất Động Như Lai, Mặc Giáp Trang Nghiêm, Pháp Giới Thể Tánh Vô Phân Biệt, Đại Thừa Thập Pháp, Văn Thù Sư Lợi Phổ Môn và Xuất Hiện Quang Minh.',
    description: 'Kinh Đại Bửu Tích, Hòa thượng Thích Trí Tịnh Việt dịch, quyển 2 trong bộ 9 quyển.',
    thumbnail: '/images/courses/kinh-dai-buu-tich.jpg',
    instructor: 'Hòa thượng Thích Trí Tịnh',
    tags: ['kinh-dai-buu-tich', 'thich-tri-tinh'],
    createdAt: '2027-01-01',
  },
  [
    {
      slug: 'phap-hoi-bat-dong-nhu-lai-thu-sau',
      title: 'Pháp Hội Bất Động Như Lai Thứ Sáu',
      chapters: [phamThoKyTrangNghiemThuNhut, phamPhatSatTrangNghiemThuHai, phamThanhVanChungThuBa, phamBoTatChungThuTu, phamNietBanCongDucTrangNghiemThuNam, phamNhonDuyenVangSanhThuSau],
    },
    {
      slug: 'phap-hoi-mac-giap-trang-nghiem-thu-bay',
      title: 'Pháp Hội Mặc Giáp Trang Nghiêm Thứ Bảy',
      chapters: [phapHoiMacGiapTrangNghiemThuBayPhan1, phapHoiMacGiapTrangNghiemThuBayPhan2, phapHoiMacGiapTrangNghiemThuBayPhan3, phapHoiMacGiapTrangNghiemThuBayPhan4],
    },
    {
      slug: 'phap-hoi-phap-gioi-the-tanh-vo-phan-biet-thu-tam',
      title: 'Pháp Hội Pháp Giới Thể Tánh Vô Phân Biệt Thứ Tám',
      chapters: [phapHoiPhapGioiTheTanhVoPhanBietThuTam],
    },
    {
      slug: 'phap-hoi-dai-thua-thap-phap-thu-chin',
      title: 'Pháp Hội Đại Thừa Thập Pháp Thứ Chín',
      chapters: [phapHoiDaiThuaThapPhapThuChin],
    },
    {
      slug: 'phap-hoi-van-thu-su-loi-pho-mon-thu-muoi',
      title: 'Pháp Hội Văn Thù Sư Lợi Phổ Môn Thứ Mười',
      chapters: [phapHoiVanThuSuLoiPhoMonThuMuoi],
    },
    {
      slug: 'phap-hoi-xuat-hien-quang-minh-thu-muoi-mot',
      title: 'Pháp Hội Xuất Hiện Quang Minh Thứ Mười Một',
      chapters: [phapHoiXuatHienQuangMinhThuMuoiMotPhan1, phapHoiXuatHienQuangMinhThuMuoiMotPhan2, phapHoiXuatHienQuangMinhThuMuoiMotPhan3, phapHoiXuatHienQuangMinhThuMuoiMotPhan4],
    },
  ],
)
