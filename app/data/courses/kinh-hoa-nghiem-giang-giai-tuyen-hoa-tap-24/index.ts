import { createReadingBook } from '../reading-book'
import loiTua from './mo-dau/loi-tua'
import thienTriThuc41PhuNhanMaGiaPhan1 from './quyen-76/thien-tri-thuc-41-phu-nhan-ma-gia-phan-1'
import thienTriThuc41PhuNhanMaGiaPhan2 from './quyen-76/thien-tri-thuc-41-phu-nhan-ma-gia-phan-2'
import thienTriThuc41PhuNhanMaGiaPhan3 from './quyen-76/thien-tri-thuc-41-phu-nhan-ma-gia-phan-3'
import thienTriThuc42ThienNuThienChuQuang from './quyen-76/thien-tri-thuc-42-thien-nu-thien-chu-quang'
import thienTriThuc4344DongTuSuBienHuuVaThienTriChungNghe from './quyen-76/thien-tri-thuc-43-44-dong-tu-su-bien-huu-va-thien-tri-chung-nghe'
import thienTriThuc4549UuBaDiHienThangVaCacViTiepTheo from './quyen-76/thien-tri-thuc-45-49-uu-ba-di-hien-thang-va-cac-vi-tiep-theo'
import thienTriThuc50DongTuDucSinhVaDongNuHuuDucPhan1 from './quyen-77/thien-tri-thuc-50-dong-tu-duc-sinh-va-dong-nu-huu-duc-phan-1'
import thienTriThuc50DongTuDucSinhVaDongNuHuuDucPhan2 from './quyen-77/thien-tri-thuc-50-dong-tu-duc-sinh-va-dong-nu-huu-duc-phan-2'
import thienTriThuc51BoTatTuThiPhan1 from './quyen-77/thien-tri-thuc-51-bo-tat-tu-thi-phan-1'
import thienTriThuc51BoTatTuThiPhan2 from './quyen-77/thien-tri-thuc-51-bo-tat-tu-thi-phan-2'
import thienTriThuc51BoTatTuThiPhan3 from './quyen-77/thien-tri-thuc-51-bo-tat-tu-thi-phan-3'
import thienTriThuc51BoTatTuThiPhan4 from './quyen-77/thien-tri-thuc-51-bo-tat-tu-thi-phan-4'
import thienTriThuc51BoTatTuThiPhan5 from './quyen-77/thien-tri-thuc-51-bo-tat-tu-thi-phan-5'
import thienTriThuc51BoTatTuThiPhan6 from './quyen-78/thien-tri-thuc-51-bo-tat-tu-thi-phan-6'
import thienTriThuc51BoTatTuThiPhan7 from './quyen-78/thien-tri-thuc-51-bo-tat-tu-thi-phan-7'
import thienTriThuc51BoTatTuThiPhan8 from './quyen-78/thien-tri-thuc-51-bo-tat-tu-thi-phan-8'
import thienTriThuc51BoTatTuThiPhan9 from './quyen-78/thien-tri-thuc-51-bo-tat-tu-thi-phan-9'
import thienTriThuc51BoTatTuThiPhan10 from './quyen-78/thien-tri-thuc-51-bo-tat-tu-thi-phan-10'
import thienTriThuc51BoTatTuThiPhan11 from './quyen-79/thien-tri-thuc-51-bo-tat-tu-thi-phan-11'
import thienTriThuc51BoTatTuThiPhan12 from './quyen-79/thien-tri-thuc-51-bo-tat-tu-thi-phan-12'
import thienTriThuc51BoTatTuThiPhan13 from './quyen-79/thien-tri-thuc-51-bo-tat-tu-thi-phan-13'
import thienTriThuc51BoTatTuThiPhan14 from './quyen-79/thien-tri-thuc-51-bo-tat-tu-thi-phan-14'
import thienTriThuc52BoTatVanThuSuLoi from './quyen-80/thien-tri-thuc-52-bo-tat-van-thu-su-loi'
import thienTriThuc53BoTatPhoHienPhan1 from './quyen-80/thien-tri-thuc-53-bo-tat-pho-hien-phan-1'
import thienTriThuc53BoTatPhoHienPhan2 from './quyen-80/thien-tri-thuc-53-bo-tat-pho-hien-phan-2'
import thienTriThuc53BoTatPhoHienPhan3 from './quyen-80/thien-tri-thuc-53-bo-tat-pho-hien-phan-3'
import thienTriThuc53BoTatPhoHienPhan4 from './quyen-80/thien-tri-thuc-53-bo-tat-pho-hien-phan-4'
import thienTriThuc53BoTatPhoHienPhan5 from './quyen-80/thien-tri-thuc-53-bo-tat-pho-hien-phan-5'
import thienTriThuc53BoTatPhoHienPhan6 from './quyen-80/thien-tri-thuc-53-bo-tat-pho-hien-phan-6'
import hoiHuongCongDuc from './quyen-80/hoi-huong-cong-duc'

export default createReadingBook(
  {
    slug: 'kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-24',
    title: 'Kinh Hoa Nghiêm Giảng Giải – Tập 24',
    excerpt: 'Thiện Tài đồng tử tham vấn từ phu nhân Ma Gia đến Bồ Tát Di Lặc, Văn Thù và Phổ Hiền.',
    description: 'Hòa thượng Tuyên Hóa giảng giải Kinh Đại Phương Quảng Phật Hoa Nghiêm, tập 24 trong bộ 25 tập, Tỳ kheo Thích Minh Định Việt dịch.',
    thumbnail: '/images/courses/kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-24.jpg',
    instructor: 'Hòa thượng Tuyên Hóa',
    tags: ['kinh-hoa-nghiem', 'tuyen-hoa'],
    createdAt: '2026-12-27',
  },
  [
    {
      slug: 'mo-dau',
      title: 'Mở đầu',
      chapters: [loiTua],
    },
    {
      slug: 'quyen-76',
      title: 'Quyển 76',
      chapters: [thienTriThuc41PhuNhanMaGiaPhan1, thienTriThuc41PhuNhanMaGiaPhan2, thienTriThuc41PhuNhanMaGiaPhan3, thienTriThuc42ThienNuThienChuQuang, thienTriThuc4344DongTuSuBienHuuVaThienTriChungNghe, thienTriThuc4549UuBaDiHienThangVaCacViTiepTheo],
    },
    {
      slug: 'quyen-77',
      title: 'Quyển 77',
      chapters: [thienTriThuc50DongTuDucSinhVaDongNuHuuDucPhan1, thienTriThuc50DongTuDucSinhVaDongNuHuuDucPhan2, thienTriThuc51BoTatTuThiPhan1, thienTriThuc51BoTatTuThiPhan2, thienTriThuc51BoTatTuThiPhan3, thienTriThuc51BoTatTuThiPhan4, thienTriThuc51BoTatTuThiPhan5],
    },
    {
      slug: 'quyen-78',
      title: 'Quyển 78',
      chapters: [thienTriThuc51BoTatTuThiPhan6, thienTriThuc51BoTatTuThiPhan7, thienTriThuc51BoTatTuThiPhan8, thienTriThuc51BoTatTuThiPhan9, thienTriThuc51BoTatTuThiPhan10],
    },
    {
      slug: 'quyen-79',
      title: 'Quyển 79',
      chapters: [thienTriThuc51BoTatTuThiPhan11, thienTriThuc51BoTatTuThiPhan12, thienTriThuc51BoTatTuThiPhan13, thienTriThuc51BoTatTuThiPhan14],
    },
    {
      slug: 'quyen-80',
      title: 'Quyển 80',
      chapters: [thienTriThuc52BoTatVanThuSuLoi, thienTriThuc53BoTatPhoHienPhan1, thienTriThuc53BoTatPhoHienPhan2, thienTriThuc53BoTatPhoHienPhan3, thienTriThuc53BoTatPhoHienPhan4, thienTriThuc53BoTatPhoHienPhan5, thienTriThuc53BoTatPhoHienPhan6, hoiHuongCongDuc],
    },
  ],
)
