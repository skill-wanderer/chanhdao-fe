import { createReadingBook } from '../reading-book'
import pham13LenDinhNuiTuDi from './quyen-16/pham-13-len-dinh-nui-tu-di'
import pham14KeKhenNgoiTrenDinhTuDiPhan1 from './quyen-16/pham-14-ke-khen-ngoi-tren-dinh-tu-di-phan-1'
import pham14KeKhenNgoiTrenDinhTuDiPhan2 from './quyen-16/pham-14-ke-khen-ngoi-tren-dinh-tu-di-phan-2'
import pham14KeKhenNgoiTrenDinhTuDiPhan3 from './quyen-16/pham-14-ke-khen-ngoi-tren-dinh-tu-di-phan-3'
import pham14KeKhenNgoiTrenDinhTuDiPhan4 from './quyen-16/pham-14-ke-khen-ngoi-tren-dinh-tu-di-phan-4'
import pham14KeKhenNgoiTrenDinhTuDiPhan5 from './quyen-16/pham-14-ke-khen-ngoi-tren-dinh-tu-di-phan-5'
import pham15ThapTruPhan1 from './quyen-16/pham-15-thap-tru-phan-1'
import pham15ThapTruPhan2 from './quyen-16/pham-15-thap-tru-phan-2'
import pham15ThapTruPhan3 from './quyen-16/pham-15-thap-tru-phan-3'
import pham15ThapTruPhan4 from './quyen-16/pham-15-thap-tru-phan-4'
import pham15ThapTruPhan5 from './quyen-16/pham-15-thap-tru-phan-5'
import pham15ThapTruPhan6 from './quyen-16/pham-15-thap-tru-phan-6'
import pham15ThapTruPhan7 from './quyen-16/pham-15-thap-tru-phan-7'
import pham16PhamHanhPhan1 from './quyen-17/pham-16-pham-hanh-phan-1'
import pham16PhamHanhPhan2 from './quyen-17/pham-16-pham-hanh-phan-2'
import pham17CongDucBanDauPhatTamPhan1 from './quyen-17/pham-17-cong-duc-ban-dau-phat-tam-phan-1'
import pham17CongDucBanDauPhatTamPhan2 from './quyen-17/pham-17-cong-duc-ban-dau-phat-tam-phan-2'
import pham17CongDucBanDauPhatTamPhan3 from './quyen-17/pham-17-cong-duc-ban-dau-phat-tam-phan-3'
import pham17CongDucBanDauPhatTamPhan4 from './quyen-17/pham-17-cong-duc-ban-dau-phat-tam-phan-4'
import pham17CongDucBanDauPhatTamPhan5 from './quyen-17/pham-17-cong-duc-ban-dau-phat-tam-phan-5'
import pham17CongDucBanDauPhatTamPhan6 from './quyen-17/pham-17-cong-duc-ban-dau-phat-tam-phan-6'
import hoiHuongCongDuc from './quyen-17/hoi-huong-cong-duc'

export default createReadingBook(
  {
    slug: 'kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-9',
    title: 'Kinh Hoa Nghiêm Giảng Giải – Tập 9',
    excerpt: 'Lên đỉnh núi Tu Di: kệ khen ngợi, Thập Trụ, Phạm Hạnh và công đức ban đầu phát tâm.',
    description: 'Hòa thượng Tuyên Hóa giảng giải Kinh Đại Phương Quảng Phật Hoa Nghiêm, tập 9 trong bộ 25 tập, Tỳ kheo Thích Minh Định Việt dịch.',
    thumbnail: '/images/courses/kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-9.jpg',
    instructor: 'Hòa thượng Tuyên Hóa',
    tags: ['kinh-hoa-nghiem', 'tuyen-hoa'],
    createdAt: '2026-12-27',
  },
  [
    {
      slug: 'quyen-16',
      title: 'Quyển 16',
      chapters: [pham13LenDinhNuiTuDi, pham14KeKhenNgoiTrenDinhTuDiPhan1, pham14KeKhenNgoiTrenDinhTuDiPhan2, pham14KeKhenNgoiTrenDinhTuDiPhan3, pham14KeKhenNgoiTrenDinhTuDiPhan4, pham14KeKhenNgoiTrenDinhTuDiPhan5, pham15ThapTruPhan1, pham15ThapTruPhan2, pham15ThapTruPhan3, pham15ThapTruPhan4, pham15ThapTruPhan5, pham15ThapTruPhan6, pham15ThapTruPhan7],
    },
    {
      slug: 'quyen-17',
      title: 'Quyển 17',
      chapters: [pham16PhamHanhPhan1, pham16PhamHanhPhan2, pham17CongDucBanDauPhatTamPhan1, pham17CongDucBanDauPhatTamPhan2, pham17CongDucBanDauPhatTamPhan3, pham17CongDucBanDauPhatTamPhan4, pham17CongDucBanDauPhatTamPhan5, pham17CongDucBanDauPhatTamPhan6, hoiHuongCongDuc],
    },
  ],
)
