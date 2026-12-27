import { createReadingBook } from '../reading-book'
import pham22MuoiTangVoTanPhan1 from './quyen-21/pham-22-muoi-tang-vo-tan-phan-1'
import pham22MuoiTangVoTanPhan2 from './quyen-21/pham-22-muoi-tang-vo-tan-phan-2'
import pham22MuoiTangVoTanPhan3 from './quyen-21/pham-22-muoi-tang-vo-tan-phan-3'
import pham22MuoiTangVoTanPhan4 from './quyen-21/pham-22-muoi-tang-vo-tan-phan-4'
import pham22MuoiTangVoTanPhan5 from './quyen-21/pham-22-muoi-tang-vo-tan-phan-5'
import pham23LenCungTroiDauSuatPhan1 from './quyen-22/pham-23-len-cung-troi-dau-suat-phan-1'
import pham23LenCungTroiDauSuatPhan2 from './quyen-22/pham-23-len-cung-troi-dau-suat-phan-2'
import pham23LenCungTroiDauSuatPhan3 from './quyen-22/pham-23-len-cung-troi-dau-suat-phan-3'
import pham23LenCungTroiDauSuatPhan4 from './quyen-22/pham-23-len-cung-troi-dau-suat-phan-4'
import pham23LenCungTroiDauSuatPhan5 from './quyen-22/pham-23-len-cung-troi-dau-suat-phan-5'
import pham23LenCungTroiDauSuatPhan6 from './quyen-22/pham-23-len-cung-troi-dau-suat-phan-6'
import pham23LenCungTroiDauSuatPhan7 from './quyen-22/pham-23-len-cung-troi-dau-suat-phan-7'
import pham23LenCungTroiDauSuatPhan8 from './quyen-22/pham-23-len-cung-troi-dau-suat-phan-8'
import pham23LenCungTroiDauSuatPhan9 from './quyen-22/pham-23-len-cung-troi-dau-suat-phan-9'
import pham24KeTanThanTrenCungTroiDauSuatPhan1 from './quyen-22/pham-24-ke-tan-than-tren-cung-troi-dau-suat-phan-1'
import pham24KeTanThanTrenCungTroiDauSuatPhan2 from './quyen-22/pham-24-ke-tan-than-tren-cung-troi-dau-suat-phan-2'
import pham24KeTanThanTrenCungTroiDauSuatPhan3 from './quyen-22/pham-24-ke-tan-than-tren-cung-troi-dau-suat-phan-3'
import pham24KeTanThanTrenCungTroiDauSuatPhan4 from './quyen-22/pham-24-ke-tan-than-tren-cung-troi-dau-suat-phan-4'
import pham24KeTanThanTrenCungTroiDauSuatPhan5 from './quyen-22/pham-24-ke-tan-than-tren-cung-troi-dau-suat-phan-5'
import hoiHuongCongDuc from './quyen-22/hoi-huong-cong-duc'

export default createReadingBook(
  {
    slug: 'kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-11',
    title: 'Kinh Hoa Nghiêm Giảng Giải – Tập 11',
    excerpt: 'Mười tạng vô tận và pháp hội trên cung trời Đâu Suất.',
    description: 'Hòa thượng Tuyên Hóa giảng giải Kinh Đại Phương Quảng Phật Hoa Nghiêm, tập 11 trong bộ 25 tập, Tỳ kheo Thích Minh Định Việt dịch.',
    thumbnail: '/images/courses/kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-11.jpg',
    instructor: 'Hòa thượng Tuyên Hóa',
    tags: ['kinh-hoa-nghiem', 'tuyen-hoa'],
    createdAt: '2026-12-27',
  },
  [
    {
      slug: 'quyen-21',
      title: 'Quyển 21',
      chapters: [pham22MuoiTangVoTanPhan1, pham22MuoiTangVoTanPhan2, pham22MuoiTangVoTanPhan3, pham22MuoiTangVoTanPhan4, pham22MuoiTangVoTanPhan5],
    },
    {
      slug: 'quyen-22',
      title: 'Quyển 22',
      chapters: [pham23LenCungTroiDauSuatPhan1, pham23LenCungTroiDauSuatPhan2, pham23LenCungTroiDauSuatPhan3, pham23LenCungTroiDauSuatPhan4, pham23LenCungTroiDauSuatPhan5, pham23LenCungTroiDauSuatPhan6, pham23LenCungTroiDauSuatPhan7, pham23LenCungTroiDauSuatPhan8, pham23LenCungTroiDauSuatPhan9, pham24KeTanThanTrenCungTroiDauSuatPhan1, pham24KeTanThanTrenCungTroiDauSuatPhan2, pham24KeTanThanTrenCungTroiDauSuatPhan3, pham24KeTanThanTrenCungTroiDauSuatPhan4, pham24KeTanThanTrenCungTroiDauSuatPhan5, hoiHuongCongDuc],
    },
  ],
)
