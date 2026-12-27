import { createReadingBook } from '../reading-book'
import pham25ThapHoiHuong from './quyen-23/pham-25-thap-hoi-huong'
import hoiHuongThuNhatCuuHoChungSinhLiaTuongChungSinhPhan1 from './quyen-23/hoi-huong-thu-nhat-cuu-ho-chung-sinh-lia-tuong-chung-sinh-phan-1'
import hoiHuongThuNhatCuuHoChungSinhLiaTuongChungSinhPhan2 from './quyen-23/hoi-huong-thu-nhat-cuu-ho-chung-sinh-lia-tuong-chung-sinh-phan-2'
import hoiHuongThuNhatCuuHoChungSinhLiaTuongChungSinhPhan3 from './quyen-23/hoi-huong-thu-nhat-cuu-ho-chung-sinh-lia-tuong-chung-sinh-phan-3'
import hoiHuongThuNhatCuuHoChungSinhLiaTuongChungSinhPhan4 from './quyen-23/hoi-huong-thu-nhat-cuu-ho-chung-sinh-lia-tuong-chung-sinh-phan-4'
import hoiHuongThuNhatCuuHoChungSinhLiaTuongChungSinhPhan5 from './quyen-23/hoi-huong-thu-nhat-cuu-ho-chung-sinh-lia-tuong-chung-sinh-phan-5'
import hoiHuongThuHaiBatHoaiPhan1 from './quyen-24/hoi-huong-thu-hai-bat-hoai-phan-1'
import hoiHuongThuHaiBatHoaiPhan2 from './quyen-24/hoi-huong-thu-hai-bat-hoai-phan-2'
import hoiHuongThuHaiBatHoaiPhan3 from './quyen-24/hoi-huong-thu-hai-bat-hoai-phan-3'
import hoiHuongThuHaiBatHoaiPhan4 from './quyen-24/hoi-huong-thu-hai-bat-hoai-phan-4'
import hoiHuongThuBaDangTatCaPhatPhan1 from './quyen-24/hoi-huong-thu-ba-dang-tat-ca-phat-phan-1'
import hoiHuongThuBaDangTatCaPhatPhan2 from './quyen-24/hoi-huong-thu-ba-dang-tat-ca-phat-phan-2'
import hoiHuongThuBaDangTatCaPhatPhan3 from './quyen-24/hoi-huong-thu-ba-dang-tat-ca-phat-phan-3'
import hoiHuongThuTuDenTatCaMoiNoiPhan1 from './quyen-24/hoi-huong-thu-tu-den-tat-ca-moi-noi-phan-1'
import hoiHuongThuTuDenTatCaMoiNoiPhan2 from './quyen-24/hoi-huong-thu-tu-den-tat-ca-moi-noi-phan-2'
import hoiHuongThuTuDenTatCaMoiNoiPhan3 from './quyen-24/hoi-huong-thu-tu-den-tat-ca-moi-noi-phan-3'
import hoiHuongThuNamVoTanCongDucTangPhan1 from './quyen-25/hoi-huong-thu-nam-vo-tan-cong-duc-tang-phan-1'
import hoiHuongThuNamVoTanCongDucTangPhan2 from './quyen-25/hoi-huong-thu-nam-vo-tan-cong-duc-tang-phan-2'
import hoiHuongThuNamVoTanCongDucTangPhan3 from './quyen-25/hoi-huong-thu-nam-vo-tan-cong-duc-tang-phan-3'
import hoiHuongThuNamVoTanCongDucTangPhan4 from './quyen-25/hoi-huong-thu-nam-vo-tan-cong-duc-tang-phan-4'
import hoiHuongThuNamVoTanCongDucTangPhan5 from './quyen-25/hoi-huong-thu-nam-vo-tan-cong-duc-tang-phan-5'
import hoiHuongCongDuc from './quyen-25/hoi-huong-cong-duc'

export default createReadingBook(
  {
    slug: 'kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-12',
    title: 'Kinh Hoa Nghiêm Giảng Giải – Tập 12',
    excerpt: 'Thập Hồi Hướng, phần đầu: từ hồi hướng cứu hộ chúng sinh đến hồi hướng vô tận công đức tạng.',
    description: 'Hòa thượng Tuyên Hóa giảng giải Kinh Đại Phương Quảng Phật Hoa Nghiêm, tập 12 trong bộ 25 tập, Tỳ kheo Thích Minh Định Việt dịch.',
    thumbnail: '/images/courses/kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-12.jpg',
    instructor: 'Hòa thượng Tuyên Hóa',
    tags: ['kinh-hoa-nghiem', 'tuyen-hoa'],
    createdAt: '2026-12-27',
  },
  [
    {
      slug: 'quyen-23',
      title: 'Quyển 23',
      chapters: [pham25ThapHoiHuong, hoiHuongThuNhatCuuHoChungSinhLiaTuongChungSinhPhan1, hoiHuongThuNhatCuuHoChungSinhLiaTuongChungSinhPhan2, hoiHuongThuNhatCuuHoChungSinhLiaTuongChungSinhPhan3, hoiHuongThuNhatCuuHoChungSinhLiaTuongChungSinhPhan4, hoiHuongThuNhatCuuHoChungSinhLiaTuongChungSinhPhan5],
    },
    {
      slug: 'quyen-24',
      title: 'Quyển 24',
      chapters: [hoiHuongThuHaiBatHoaiPhan1, hoiHuongThuHaiBatHoaiPhan2, hoiHuongThuHaiBatHoaiPhan3, hoiHuongThuHaiBatHoaiPhan4, hoiHuongThuBaDangTatCaPhatPhan1, hoiHuongThuBaDangTatCaPhatPhan2, hoiHuongThuBaDangTatCaPhatPhan3, hoiHuongThuTuDenTatCaMoiNoiPhan1, hoiHuongThuTuDenTatCaMoiNoiPhan2, hoiHuongThuTuDenTatCaMoiNoiPhan3],
    },
    {
      slug: 'quyen-25',
      title: 'Quyển 25',
      chapters: [hoiHuongThuNamVoTanCongDucTangPhan1, hoiHuongThuNamVoTanCongDucTangPhan2, hoiHuongThuNamVoTanCongDucTangPhan3, hoiHuongThuNamVoTanCongDucTangPhan4, hoiHuongThuNamVoTanCongDucTangPhan5, hoiHuongCongDuc],
    },
  ],
)
