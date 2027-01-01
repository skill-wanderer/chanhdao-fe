import { createReadingBook } from '../reading-book'
import phamKhaiHoaTruongGiaThuNhut from './phap-hoi-bo-tat-tang-thu-muoi-hai/pham-khai-hoa-truong-gia-thu-nhut'
import phamKimTyLaThienThoKyThuHai from './phap-hoi-bo-tat-tang-thu-muoi-hai/pham-kim-ty-la-thien-tho-ky-thu-hai'
import phamThiNghiemBoTatThuBa from './phap-hoi-bo-tat-tang-thu-muoi-hai/pham-thi-nghiem-bo-tat-thu-ba'
import phamNhuLaiBatTuNghiTanhThuTuPhan1 from './phap-hoi-bo-tat-tang-thu-muoi-hai/pham-nhu-lai-bat-tu-nghi-tanh-thu-tu-phan-1'
import phamNhuLaiBatTuNghiTanhThuTuPhan2 from './phap-hoi-bo-tat-tang-thu-muoi-hai/pham-nhu-lai-bat-tu-nghi-tanh-thu-tu-phan-2'
import phamNhuLaiBatTuNghiTanhThuTuPhan3 from './phap-hoi-bo-tat-tang-thu-muoi-hai/pham-nhu-lai-bat-tu-nghi-tanh-thu-tu-phan-3'
import phamNhuLaiBatTuNghiTanhThuTuPhan4 from './phap-hoi-bo-tat-tang-thu-muoi-hai/pham-nhu-lai-bat-tu-nghi-tanh-thu-tu-phan-4'
import phamTuVoLuongThuNam from './phap-hoi-bo-tat-tang-thu-muoi-hai/pham-tu-vo-luong-thu-nam'
import phamDanNaBaLaMatDaThuSau from './phap-hoi-bo-tat-tang-thu-muoi-hai/pham-dan-na-ba-la-mat-da-thu-sau'
import phamThiLaBaLaMatThuBayPhan1 from './phap-hoi-bo-tat-tang-thu-muoi-hai/pham-thi-la-ba-la-mat-thu-bay-phan-1'
import phamThiLaBaLaMatThuBayPhan2 from './phap-hoi-bo-tat-tang-thu-muoi-hai/pham-thi-la-ba-la-mat-thu-bay-phan-2'
import phamSanEBaLaMatThuTam from './phap-hoi-bo-tat-tang-thu-muoi-hai/pham-san-e-ba-la-mat-thu-tam'
import phamTyLeGiaBaLaMatThuChinPhan1 from './phap-hoi-bo-tat-tang-thu-muoi-hai/pham-ty-le-gia-ba-la-mat-thu-chin-phan-1'
import phamTyLeGiaBaLaMatThuChinPhan2 from './phap-hoi-bo-tat-tang-thu-muoi-hai/pham-ty-le-gia-ba-la-mat-thu-chin-phan-2'
import phamTyLeGiaBaLaMatThuChinPhan3 from './phap-hoi-bo-tat-tang-thu-muoi-hai/pham-ty-le-gia-ba-la-mat-thu-chin-phan-3'
import phamTinhLuBaLaMatThuMuoi from './phap-hoi-bo-tat-tang-thu-muoi-hai/pham-tinh-lu-ba-la-mat-thu-muoi'
import phamBatNhaBaLaMatThuMuoiMotPhan1 from './phap-hoi-bo-tat-tang-thu-muoi-hai/pham-bat-nha-ba-la-mat-thu-muoi-mot-phan-1'
import phamBatNhaBaLaMatThuMuoiMotPhan2 from './phap-hoi-bo-tat-tang-thu-muoi-hai/pham-bat-nha-ba-la-mat-thu-muoi-mot-phan-2'
import phamBatNhaBaLaMatThuMuoiMotPhan3 from './phap-hoi-bo-tat-tang-thu-muoi-hai/pham-bat-nha-ba-la-mat-thu-muoi-mot-phan-3'
import phamAiTuTaiThienThoKyThuMuoiHai from './phap-hoi-bo-tat-tang-thu-muoi-hai/pham-ai-tu-tai-thien-tho-ky-thu-muoi-hai'

export default createReadingBook(
  {
    slug: 'kinh-dai-buu-tich-quyen-3',
    title: 'Kinh Đại Bửu Tích – Quyển 3',
    excerpt: 'Pháp hội thứ 12, Bồ Tát Tạng, gồm mười hai phẩm, đi qua bốn tâm vô lượng và sáu ba la mật của Bồ tát.',
    description: 'Kinh Đại Bửu Tích, Hòa thượng Thích Trí Tịnh Việt dịch, quyển 3 trong bộ 9 quyển.',
    thumbnail: '/images/courses/kinh-dai-buu-tich.jpg',
    instructor: 'Hòa thượng Thích Trí Tịnh',
    tags: ['kinh-dai-buu-tich', 'thich-tri-tinh'],
    createdAt: '2027-01-01',
  },
  [
    {
      slug: 'phap-hoi-bo-tat-tang-thu-muoi-hai',
      title: 'Pháp Hội Bồ Tát Tạng Thứ Mười Hai',
      chapters: [phamKhaiHoaTruongGiaThuNhut, phamKimTyLaThienThoKyThuHai, phamThiNghiemBoTatThuBa, phamNhuLaiBatTuNghiTanhThuTuPhan1, phamNhuLaiBatTuNghiTanhThuTuPhan2, phamNhuLaiBatTuNghiTanhThuTuPhan3, phamNhuLaiBatTuNghiTanhThuTuPhan4, phamTuVoLuongThuNam, phamDanNaBaLaMatDaThuSau, phamThiLaBaLaMatThuBayPhan1, phamThiLaBaLaMatThuBayPhan2, phamSanEBaLaMatThuTam, phamTyLeGiaBaLaMatThuChinPhan1, phamTyLeGiaBaLaMatThuChinPhan2, phamTyLeGiaBaLaMatThuChinPhan3, phamTinhLuBaLaMatThuMuoi, phamBatNhaBaLaMatThuMuoiMotPhan1, phamBatNhaBaLaMatThuMuoiMotPhan2, phamBatNhaBaLaMatThuMuoiMotPhan3, phamAiTuTaiThienThoKyThuMuoiHai],
    },
  ],
)
