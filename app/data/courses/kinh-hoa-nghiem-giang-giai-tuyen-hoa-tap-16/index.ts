import { createReadingBook } from '../reading-book'
import pham26DiaThuTamBatDongPhan1 from './quyen-38/pham-26-dia-thu-tam-bat-dong-phan-1'
import pham26DiaThuTamBatDongPhan2 from './quyen-38/pham-26-dia-thu-tam-bat-dong-phan-2'
import pham26DiaThuTamBatDongPhan3 from './quyen-38/pham-26-dia-thu-tam-bat-dong-phan-3'
import pham26DiaThuTamBatDongPhan4 from './quyen-38/pham-26-dia-thu-tam-bat-dong-phan-4'
import diaThuChinThienHuePhan1 from './quyen-39/dia-thu-chin-thien-hue-phan-1'
import diaThuChinThienHuePhan2 from './quyen-39/dia-thu-chin-thien-hue-phan-2'
import diaThuChinThienHuePhan3 from './quyen-39/dia-thu-chin-thien-hue-phan-3'
import diaThuChinThienHuePhan4 from './quyen-39/dia-thu-chin-thien-hue-phan-4'
import diaThuChinThienHuePhan5 from './quyen-39/dia-thu-chin-thien-hue-phan-5'
import diaThuMuoiPhapVanPhan1 from './quyen-39/dia-thu-muoi-phap-van-phan-1'
import diaThuMuoiPhapVanPhan2 from './quyen-39/dia-thu-muoi-phap-van-phan-2'
import diaThuMuoiPhapVanPhan3 from './quyen-39/dia-thu-muoi-phap-van-phan-3'
import diaThuMuoiPhapVanPhan4 from './quyen-39/dia-thu-muoi-phap-van-phan-4'
import diaThuMuoiPhapVanPhan5 from './quyen-39/dia-thu-muoi-phap-van-phan-5'
import diaThuMuoiPhapVanPhan6 from './quyen-39/dia-thu-muoi-phap-van-phan-6'
import diaThuMuoiPhapVanPhan7 from './quyen-39/dia-thu-muoi-phap-van-phan-7'
import pham27ThapDinhPhan1 from './quyen-40/pham-27-thap-dinh-phan-1'
import pham27ThapDinhPhan2 from './quyen-40/pham-27-thap-dinh-phan-2'
import pham27ThapDinhPhan3 from './quyen-40/pham-27-thap-dinh-phan-3'
import pham27ThapDinhPhan4 from './quyen-40/pham-27-thap-dinh-phan-4'
import tamMuoiThuNhatPhoQuangMinh from './quyen-40/tam-muoi-thu-nhat-pho-quang-minh'
import tamMuoiThuHaiDieuQuangMinh from './quyen-40/tam-muoi-thu-hai-dieu-quang-minh'
import tamMuoiThuBaVaThuTu from './quyen-41/tam-muoi-thu-ba-va-thu-tu'
import tamMuoiThuNamBietQuaKhuTrangNghiemTang from './quyen-41/tam-muoi-thu-nam-biet-qua-khu-trang-nghiem-tang'
import tamMuoiThuSauTriQuangMinhTang from './quyen-41/tam-muoi-thu-sau-tri-quang-minh-tang'
import tamMuoiThuBayBietRoTatCaTheGioiPhatTrangNghiemPhan1 from './quyen-41/tam-muoi-thu-bay-biet-ro-tat-ca-the-gioi-phat-trang-nghiem-phan-1'
import tamMuoiThuBayBietRoTatCaTheGioiPhatTrangNghiemPhan2 from './quyen-41/tam-muoi-thu-bay-biet-ro-tat-ca-the-gioi-phat-trang-nghiem-phan-2'
import hoiHuongCongDuc from './quyen-41/hoi-huong-cong-duc'

export default createReadingBook(
  {
    slug: 'kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-16',
    title: 'Kinh Hoa Nghiêm Giảng Giải – Tập 16',
    excerpt: 'Ba địa cuối của Thập Địa và phần đầu phẩm Thập Định.',
    description: 'Hòa thượng Tuyên Hóa giảng giải Kinh Đại Phương Quảng Phật Hoa Nghiêm, tập 16 trong bộ 25 tập, Tỳ kheo Thích Minh Định Việt dịch.',
    thumbnail: '/images/courses/kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-16.jpg',
    instructor: 'Hòa thượng Tuyên Hóa',
    tags: ['kinh-hoa-nghiem', 'tuyen-hoa'],
    createdAt: '2026-12-27',
  },
  [
    {
      slug: 'quyen-38',
      title: 'Quyển 38',
      chapters: [pham26DiaThuTamBatDongPhan1, pham26DiaThuTamBatDongPhan2, pham26DiaThuTamBatDongPhan3, pham26DiaThuTamBatDongPhan4],
    },
    {
      slug: 'quyen-39',
      title: 'Quyển 39',
      chapters: [diaThuChinThienHuePhan1, diaThuChinThienHuePhan2, diaThuChinThienHuePhan3, diaThuChinThienHuePhan4, diaThuChinThienHuePhan5, diaThuMuoiPhapVanPhan1, diaThuMuoiPhapVanPhan2, diaThuMuoiPhapVanPhan3, diaThuMuoiPhapVanPhan4, diaThuMuoiPhapVanPhan5, diaThuMuoiPhapVanPhan6, diaThuMuoiPhapVanPhan7],
    },
    {
      slug: 'quyen-40',
      title: 'Quyển 40',
      chapters: [pham27ThapDinhPhan1, pham27ThapDinhPhan2, pham27ThapDinhPhan3, pham27ThapDinhPhan4, tamMuoiThuNhatPhoQuangMinh, tamMuoiThuHaiDieuQuangMinh],
    },
    {
      slug: 'quyen-41',
      title: 'Quyển 41',
      chapters: [tamMuoiThuBaVaThuTu, tamMuoiThuNamBietQuaKhuTrangNghiemTang, tamMuoiThuSauTriQuangMinhTang, tamMuoiThuBayBietRoTatCaTheGioiPhatTrangNghiemPhan1, tamMuoiThuBayBietRoTatCaTheGioiPhatTrangNghiemPhan2, hoiHuongCongDuc],
    },
  ],
)
