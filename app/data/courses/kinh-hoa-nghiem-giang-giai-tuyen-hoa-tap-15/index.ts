import { createReadingBook } from '../reading-book'
import pham26DiaThuNhatHoanHyPhan1 from './quyen-34/pham-26-dia-thu-nhat-hoan-hy-phan-1'
import pham26DiaThuNhatHoanHyPhan2 from './quyen-34/pham-26-dia-thu-nhat-hoan-hy-phan-2'
import pham26DiaThuNhatHoanHyPhan3 from './quyen-34/pham-26-dia-thu-nhat-hoan-hy-phan-3'
import pham26DiaThuNhatHoanHyPhan4 from './quyen-34/pham-26-dia-thu-nhat-hoan-hy-phan-4'
import pham26DiaThuNhatHoanHyPhan5 from './quyen-34/pham-26-dia-thu-nhat-hoan-hy-phan-5'
import pham26DiaThuNhatHoanHyPhan6 from './quyen-34/pham-26-dia-thu-nhat-hoan-hy-phan-6'
import diaThuHaiLyCauPhan1 from './quyen-35/dia-thu-hai-ly-cau-phan-1'
import diaThuHaiLyCauPhan2 from './quyen-35/dia-thu-hai-ly-cau-phan-2'
import diaThuHaiLyCauPhan3 from './quyen-35/dia-thu-hai-ly-cau-phan-3'
import diaThuHaiLyCauPhan4 from './quyen-35/dia-thu-hai-ly-cau-phan-4'
import diaThuBaPhatQuangPhan1 from './quyen-35/dia-thu-ba-phat-quang-phan-1'
import diaThuBaPhatQuangPhan2 from './quyen-35/dia-thu-ba-phat-quang-phan-2'
import diaThuBaPhatQuangPhan3 from './quyen-35/dia-thu-ba-phat-quang-phan-3'
import diaThuTuDiemHuePhan1 from './quyen-36/dia-thu-tu-diem-hue-phan-1'
import diaThuTuDiemHuePhan2 from './quyen-36/dia-thu-tu-diem-hue-phan-2'
import diaThuNamNanThangPhan1 from './quyen-36/dia-thu-nam-nan-thang-phan-1'
import diaThuNamNanThangPhan2 from './quyen-36/dia-thu-nam-nan-thang-phan-2'
import diaThuNamNanThangPhan3 from './quyen-36/dia-thu-nam-nan-thang-phan-3'
import diaThuSauHienTienPhan1 from './quyen-37/dia-thu-sau-hien-tien-phan-1'
import diaThuSauHienTienPhan2 from './quyen-37/dia-thu-sau-hien-tien-phan-2'
import diaThuSauHienTienPhan3 from './quyen-37/dia-thu-sau-hien-tien-phan-3'
import diaThuBayVienHanhPhan1 from './quyen-38/dia-thu-bay-vien-hanh-phan-1'
import diaThuBayVienHanhPhan2 from './quyen-38/dia-thu-bay-vien-hanh-phan-2'
import diaThuBayVienHanhPhan3 from './quyen-38/dia-thu-bay-vien-hanh-phan-3'
import hoiHuongCongDuc from './quyen-38/hoi-huong-cong-duc'

export default createReadingBook(
  {
    slug: 'kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-15',
    title: 'Kinh Hoa Nghiêm Giảng Giải – Tập 15',
    excerpt: 'Thập Địa, phần đầu: từ Hoan Hỷ địa đến Viễn Hành địa.',
    description: 'Hòa thượng Tuyên Hóa giảng giải Kinh Đại Phương Quảng Phật Hoa Nghiêm, tập 15 trong bộ 25 tập, Tỳ kheo Thích Minh Định Việt dịch.',
    thumbnail: '/images/courses/kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-15.jpg',
    instructor: 'Hòa thượng Tuyên Hóa',
    tags: ['kinh-hoa-nghiem', 'tuyen-hoa'],
    createdAt: '2026-12-27',
  },
  [
    {
      slug: 'quyen-34',
      title: 'Quyển 34',
      chapters: [pham26DiaThuNhatHoanHyPhan1, pham26DiaThuNhatHoanHyPhan2, pham26DiaThuNhatHoanHyPhan3, pham26DiaThuNhatHoanHyPhan4, pham26DiaThuNhatHoanHyPhan5, pham26DiaThuNhatHoanHyPhan6],
    },
    {
      slug: 'quyen-35',
      title: 'Quyển 35',
      chapters: [diaThuHaiLyCauPhan1, diaThuHaiLyCauPhan2, diaThuHaiLyCauPhan3, diaThuHaiLyCauPhan4, diaThuBaPhatQuangPhan1, diaThuBaPhatQuangPhan2, diaThuBaPhatQuangPhan3],
    },
    {
      slug: 'quyen-36',
      title: 'Quyển 36',
      chapters: [diaThuTuDiemHuePhan1, diaThuTuDiemHuePhan2, diaThuNamNanThangPhan1, diaThuNamNanThangPhan2, diaThuNamNanThangPhan3],
    },
    {
      slug: 'quyen-37',
      title: 'Quyển 37',
      chapters: [diaThuSauHienTienPhan1, diaThuSauHienTienPhan2, diaThuSauHienTienPhan3],
    },
    {
      slug: 'quyen-38',
      title: 'Quyển 38',
      chapters: [diaThuBayVienHanhPhan1, diaThuBayVienHanhPhan2, diaThuBayVienHanhPhan3, hoiHuongCongDuc],
    },
  ],
)
