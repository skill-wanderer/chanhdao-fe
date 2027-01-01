import { createReadingBook } from '../reading-book'
import phapHoiBuuTrangThuNamMuoiTamPhan1 from './phap-hoi-buu-trang-thu-nam-muoi-tam/phap-hoi-buu-trang-thu-nam-muoi-tam-phan-1'
import phapHoiBuuTrangThuNamMuoiTamPhan2 from './phap-hoi-buu-trang-thu-nam-muoi-tam/phap-hoi-buu-trang-thu-nam-muoi-tam-phan-2'
import phapHoiBuuTrangThuNamMuoiTamPhan3 from './phap-hoi-buu-trang-thu-nam-muoi-tam/phap-hoi-buu-trang-thu-nam-muoi-tam-phan-3'
import phapHoiHuKhongMucThuNamMuoiChinPhan1 from './phap-hoi-hu-khong-muc-thu-nam-muoi-chin/phap-hoi-hu-khong-muc-thu-nam-muoi-chin-phan-1'
import phapHoiHuKhongMucThuNamMuoiChinPhan2 from './phap-hoi-hu-khong-muc-thu-nam-muoi-chin/phap-hoi-hu-khong-muc-thu-nam-muoi-chin-phan-2'
import phapHoiHuKhongMucThuNamMuoiChinPhan3 from './phap-hoi-hu-khong-muc-thu-nam-muoi-chin/phap-hoi-hu-khong-muc-thu-nam-muoi-chin-phan-3'
import phapHoiHuKhongMucThuNamMuoiChinPhan4 from './phap-hoi-hu-khong-muc-thu-nam-muoi-chin/phap-hoi-hu-khong-muc-thu-nam-muoi-chin-phan-4'
import phapHoiNhutMatBoTatThuSauMuoiPhan1 from './phap-hoi-nhut-mat-bo-tat-thu-sau-muoi/phap-hoi-nhut-mat-bo-tat-thu-sau-muoi-phan-1'
import phapHoiNhutMatBoTatThuSauMuoiPhan2 from './phap-hoi-nhut-mat-bo-tat-thu-sau-muoi/phap-hoi-nhut-mat-bo-tat-thu-sau-muoi-phan-2'
import phapHoiNhutMatBoTatThuSauMuoiPhan3 from './phap-hoi-nhut-mat-bo-tat-thu-sau-muoi/phap-hoi-nhut-mat-bo-tat-thu-sau-muoi-phan-3'
import phapHoiVoTanYBoTatThuSauMuoiMotPhan1 from './phap-hoi-vo-tan-y-bo-tat-thu-sau-muoi-mot/phap-hoi-vo-tan-y-bo-tat-thu-sau-muoi-mot-phan-1'
import phapHoiVoTanYBoTatThuSauMuoiMotPhan2 from './phap-hoi-vo-tan-y-bo-tat-thu-sau-muoi-mot/phap-hoi-vo-tan-y-bo-tat-thu-sau-muoi-mot-phan-2'
import phapHoiVoTanYBoTatThuSauMuoiMotPhan3 from './phap-hoi-vo-tan-y-bo-tat-thu-sau-muoi-mot/phap-hoi-vo-tan-y-bo-tat-thu-sau-muoi-mot-phan-3'
import phapHoiVoTanYBoTatThuSauMuoiMotPhan4 from './phap-hoi-vo-tan-y-bo-tat-thu-sau-muoi-mot/phap-hoi-vo-tan-y-bo-tat-thu-sau-muoi-mot-phan-4'
import phapHoiQuanVoLuongThoPhatThuSauMuoiHai from './phap-hoi-quan-vo-luong-tho-phat-thu-sau-muoi-hai/phap-hoi-quan-vo-luong-tho-phat-thu-sau-muoi-hai'
import loiGhiNhanSauKinhCuaNguoiPhienDich from './loi-ghi-nhan-sau-kinh-cua-nguoi-phien-dich/loi-ghi-nhan-sau-kinh-cua-nguoi-phien-dich'

export default createReadingBook(
  {
    slug: 'kinh-dai-buu-tich-quyen-9',
    title: 'Kinh Đại Bửu Tích – Quyển 9',
    excerpt: 'Pháp hội thứ 58 đến thứ 62: Bửu Tràng, Hư Không Mục, Nhựt Mật Bồ Tát, Vô Tận Ý Bồ Tát và Quán Vô Lượng Thọ Phật, kèm lời ghi nhận sau kinh của dịch giả.',
    description: 'Kinh Đại Bửu Tích, Hòa thượng Thích Trí Tịnh Việt dịch, quyển 9 trong bộ 9 quyển.',
    thumbnail: '/images/courses/kinh-dai-buu-tich.jpg',
    instructor: 'Hòa thượng Thích Trí Tịnh',
    tags: ['kinh-dai-buu-tich', 'thich-tri-tinh'],
    createdAt: '2027-01-01',
  },
  [
    {
      slug: 'phap-hoi-buu-trang-thu-nam-muoi-tam',
      title: 'Pháp Hội Bửu Tràng Thứ Năm Mươi Tám',
      chapters: [phapHoiBuuTrangThuNamMuoiTamPhan1, phapHoiBuuTrangThuNamMuoiTamPhan2, phapHoiBuuTrangThuNamMuoiTamPhan3],
    },
    {
      slug: 'phap-hoi-hu-khong-muc-thu-nam-muoi-chin',
      title: 'Pháp Hội Hư Không Mục Thứ Năm Mươi Chín',
      chapters: [phapHoiHuKhongMucThuNamMuoiChinPhan1, phapHoiHuKhongMucThuNamMuoiChinPhan2, phapHoiHuKhongMucThuNamMuoiChinPhan3, phapHoiHuKhongMucThuNamMuoiChinPhan4],
    },
    {
      slug: 'phap-hoi-nhut-mat-bo-tat-thu-sau-muoi',
      title: 'Pháp Hội Nhựt Mật Bồ Tát Thứ Sáu Mươi',
      chapters: [phapHoiNhutMatBoTatThuSauMuoiPhan1, phapHoiNhutMatBoTatThuSauMuoiPhan2, phapHoiNhutMatBoTatThuSauMuoiPhan3],
    },
    {
      slug: 'phap-hoi-vo-tan-y-bo-tat-thu-sau-muoi-mot',
      title: 'Pháp Hội Vô Tận Ý Bồ Tát Thứ Sáu Mươi Mốt',
      chapters: [phapHoiVoTanYBoTatThuSauMuoiMotPhan1, phapHoiVoTanYBoTatThuSauMuoiMotPhan2, phapHoiVoTanYBoTatThuSauMuoiMotPhan3, phapHoiVoTanYBoTatThuSauMuoiMotPhan4],
    },
    {
      slug: 'phap-hoi-quan-vo-luong-tho-phat-thu-sau-muoi-hai',
      title: 'Pháp Hội Quán Vô Lượng Thọ Phật Thứ Sáu Mươi Hai',
      chapters: [phapHoiQuanVoLuongThoPhatThuSauMuoiHai],
    },
    {
      slug: 'loi-ghi-nhan-sau-kinh-cua-nguoi-phien-dich',
      title: 'Lời Ghi Nhận Sau Kinh Của Người Phiên Dịch',
      chapters: [loiGhiNhanSauKinhCuaNguoiPhienDich],
    },
  ],
)
