import { createReadingBook } from '../reading-book'
import phapHoiBatThuanBoTatThuNamMuoiBa from './phap-hoi-bat-thuan-bo-tat-thu-nam-muoi-ba/phap-hoi-bat-thuan-bo-tat-thu-nam-muoi-ba'
import phapHoiHaiHueBoTatThuNamMuoiBonPhan1 from './phap-hoi-hai-hue-bo-tat-thu-nam-muoi-bon/phap-hoi-hai-hue-bo-tat-thu-nam-muoi-bon-phan-1'
import phapHoiHaiHueBoTatThuNamMuoiBonPhan2 from './phap-hoi-hai-hue-bo-tat-thu-nam-muoi-bon/phap-hoi-hai-hue-bo-tat-thu-nam-muoi-bon-phan-2'
import phapHoiHaiHueBoTatThuNamMuoiBonPhan3 from './phap-hoi-hai-hue-bo-tat-thu-nam-muoi-bon/phap-hoi-hai-hue-bo-tat-thu-nam-muoi-bon-phan-3'
import phapHoiHaiHueBoTatThuNamMuoiBonPhan4 from './phap-hoi-hai-hue-bo-tat-thu-nam-muoi-bon/phap-hoi-hai-hue-bo-tat-thu-nam-muoi-bon-phan-4'
import phapHoiHuKhongTangBoTatThuNamMuoiLamPhan1 from './phap-hoi-hu-khong-tang-bo-tat-thu-nam-muoi-lam/phap-hoi-hu-khong-tang-bo-tat-thu-nam-muoi-lam-phan-1'
import phapHoiHuKhongTangBoTatThuNamMuoiLamPhan2 from './phap-hoi-hu-khong-tang-bo-tat-thu-nam-muoi-lam/phap-hoi-hu-khong-tang-bo-tat-thu-nam-muoi-lam-phan-2'
import phapHoiHuKhongTangBoTatThuNamMuoiLamPhan3 from './phap-hoi-hu-khong-tang-bo-tat-thu-nam-muoi-lam/phap-hoi-hu-khong-tang-bo-tat-thu-nam-muoi-lam-phan-3'
import phapHoiHuKhongTangBoTatThuNamMuoiLamPhan4 from './phap-hoi-hu-khong-tang-bo-tat-thu-nam-muoi-lam/phap-hoi-hu-khong-tang-bo-tat-thu-nam-muoi-lam-phan-4'
import phapHoiHuKhongTangBoTatThuNamMuoiLamPhan5 from './phap-hoi-hu-khong-tang-bo-tat-thu-nam-muoi-lam/phap-hoi-hu-khong-tang-bo-tat-thu-nam-muoi-lam-phan-5'
import phapHoiVoNgonBoTatThuNamMuoiSau from './phap-hoi-vo-ngon-bo-tat-thu-nam-muoi-sau/phap-hoi-vo-ngon-bo-tat-thu-nam-muoi-sau'
import phapHoiBatKhaThuyetBoTatThuNamMuoiBay from './phap-hoi-bat-kha-thuyet-bo-tat-thu-nam-muoi-bay/phap-hoi-bat-kha-thuyet-bo-tat-thu-nam-muoi-bay'

export default createReadingBook(
  {
    slug: 'kinh-dai-buu-tich-quyen-8',
    title: 'Kinh Đại Bửu Tích – Quyển 8',
    excerpt: 'Pháp hội thứ 53 đến thứ 57: Bất Thuấn, Hải Huệ, Hư Không Tạng, Vô Ngôn và Bất Khả Thuyết Bồ Tát.',
    description: 'Kinh Đại Bửu Tích, Hòa thượng Thích Trí Tịnh Việt dịch, quyển 8 trong bộ 9 quyển.',
    thumbnail: '/images/courses/kinh-dai-buu-tich.jpg',
    instructor: 'Hòa thượng Thích Trí Tịnh',
    tags: ['kinh-dai-buu-tich', 'thich-tri-tinh'],
    createdAt: '2027-01-01',
  },
  [
    {
      slug: 'phap-hoi-bat-thuan-bo-tat-thu-nam-muoi-ba',
      title: 'Pháp Hội Bất Thuấn Bồ Tát Thứ Năm Mươi Ba',
      chapters: [phapHoiBatThuanBoTatThuNamMuoiBa],
    },
    {
      slug: 'phap-hoi-hai-hue-bo-tat-thu-nam-muoi-bon',
      title: 'Pháp Hội Hải Huệ Bồ Tát Thứ Năm Mươi Bốn',
      chapters: [phapHoiHaiHueBoTatThuNamMuoiBonPhan1, phapHoiHaiHueBoTatThuNamMuoiBonPhan2, phapHoiHaiHueBoTatThuNamMuoiBonPhan3, phapHoiHaiHueBoTatThuNamMuoiBonPhan4],
    },
    {
      slug: 'phap-hoi-hu-khong-tang-bo-tat-thu-nam-muoi-lam',
      title: 'Pháp Hội Hư Không Tạng Bồ Tát Thứ Năm Mươi Lăm',
      chapters: [phapHoiHuKhongTangBoTatThuNamMuoiLamPhan1, phapHoiHuKhongTangBoTatThuNamMuoiLamPhan2, phapHoiHuKhongTangBoTatThuNamMuoiLamPhan3, phapHoiHuKhongTangBoTatThuNamMuoiLamPhan4, phapHoiHuKhongTangBoTatThuNamMuoiLamPhan5],
    },
    {
      slug: 'phap-hoi-vo-ngon-bo-tat-thu-nam-muoi-sau',
      title: 'Pháp Hội Vô Ngôn Bồ Tát Thứ Năm Mươi Sáu',
      chapters: [phapHoiVoNgonBoTatThuNamMuoiSau],
    },
    {
      slug: 'phap-hoi-bat-kha-thuyet-bo-tat-thu-nam-muoi-bay',
      title: 'Pháp Hội Bất Khả Thuyết Bồ Tát Thứ Năm Mươi Bảy',
      chapters: [phapHoiBatKhaThuyetBoTatThuNamMuoiBay],
    },
  ],
)
