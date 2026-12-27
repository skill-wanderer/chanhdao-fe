import { createReadingBook } from '../reading-book'
import chuThanChuNui from './pham-01-the-chu-dieu-nghiem/chu-than-chu-nui'
import chuThanChuDat from './pham-01-the-chu-dieu-nghiem/chu-than-chu-dat'
import chuThanChuThanh from './pham-01-the-chu-dieu-nghiem/chu-than-chu-thanh'
import chuThanDaoTrang from './pham-01-the-chu-dieu-nghiem/chu-than-dao-trang'
import chuThanTucHanh from './pham-01-the-chu-dieu-nghiem/chu-than-tuc-hanh'
import chuThanThanChung from './pham-01-the-chu-dieu-nghiem/chu-than-than-chung'
import chuThanChapKimCang from './pham-01-the-chu-dieu-nghiem/chu-than-chap-kim-cang'
import monGiaiThoatCuaCacDaiBoTatPhan1 from './pham-01-the-chu-dieu-nghiem/mon-giai-thoat-cua-cac-dai-bo-tat-phan-1'
import monGiaiThoatCuaCacDaiBoTatPhan2 from './pham-01-the-chu-dieu-nghiem/mon-giai-thoat-cua-cac-dai-bo-tat-phan-2'
import monGiaiThoatCuaCacDaiBoTatPhan3 from './pham-01-the-chu-dieu-nghiem/mon-giai-thoat-cua-cac-dai-bo-tat-phan-3'
import monGiaiThoatCuaCacDaiBoTatPhan4 from './pham-01-the-chu-dieu-nghiem/mon-giai-thoat-cua-cac-dai-bo-tat-phan-4'
import monGiaiThoatCuaCacDaiBoTatPhan5 from './pham-01-the-chu-dieu-nghiem/mon-giai-thoat-cua-cac-dai-bo-tat-phan-5'
import monGiaiThoatCuaCacDaiBoTatPhan6 from './pham-01-the-chu-dieu-nghiem/mon-giai-thoat-cua-cac-dai-bo-tat-phan-6'
import monGiaiThoatCuaCacDaiBoTatPhan7 from './pham-01-the-chu-dieu-nghiem/mon-giai-thoat-cua-cac-dai-bo-tat-phan-7'
import monGiaiThoatCuaCacDaiBoTatPhan8 from './pham-01-the-chu-dieu-nghiem/mon-giai-thoat-cua-cac-dai-bo-tat-phan-8'
import hoiHuongCongDuc from './pham-01-the-chu-dieu-nghiem/hoi-huong-cong-duc'

export default createReadingBook(
  {
    slug: 'kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-4',
    title: 'Kinh Hoa Nghiêm Giảng Giải – Tập 4',
    excerpt: 'Phần cuối phẩm Thế Chủ Diệu Nghiêm: thần núi, đất, thành, đạo tràng, Chấp Kim Cang và môn giải thoát của các đại Bồ Tát.',
    description: 'Hòa thượng Tuyên Hóa giảng giải Kinh Đại Phương Quảng Phật Hoa Nghiêm, tập 4 trong bộ 25 tập, Tỳ kheo Thích Minh Định Việt dịch.',
    thumbnail: '/images/courses/kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-4.jpg',
    instructor: 'Hòa thượng Tuyên Hóa',
    tags: ['kinh-hoa-nghiem', 'tuyen-hoa'],
    createdAt: '2026-12-27',
  },
  [
    {
      slug: 'pham-01-the-chu-dieu-nghiem',
      title: 'Phẩm 1: Thế Chủ Diệu Nghiêm',
      chapters: [chuThanChuNui, chuThanChuDat, chuThanChuThanh, chuThanDaoTrang, chuThanTucHanh, chuThanThanChung, chuThanChapKimCang, monGiaiThoatCuaCacDaiBoTatPhan1, monGiaiThoatCuaCacDaiBoTatPhan2, monGiaiThoatCuaCacDaiBoTatPhan3, monGiaiThoatCuaCacDaiBoTatPhan4, monGiaiThoatCuaCacDaiBoTatPhan5, monGiaiThoatCuaCacDaiBoTatPhan6, monGiaiThoatCuaCacDaiBoTatPhan7, monGiaiThoatCuaCacDaiBoTatPhan8, hoiHuongCongDuc],
    },
  ],
)
