import { createReadingBook } from '../reading-book'
import pham07DanhHieuNhuLaiPhan1 from './quyen-12/pham-07-danh-hieu-nhu-lai-phan-1'
import pham07DanhHieuNhuLaiPhan2 from './quyen-12/pham-07-danh-hieu-nhu-lai-phan-2'
import pham07DanhHieuNhuLaiPhan3 from './quyen-12/pham-07-danh-hieu-nhu-lai-phan-3'
import pham07DanhHieuNhuLaiPhan4 from './quyen-12/pham-07-danh-hieu-nhu-lai-phan-4'
import pham08BonThanhDePhan1 from './quyen-12/pham-08-bon-thanh-de-phan-1'
import pham08BonThanhDePhan2 from './quyen-12/pham-08-bon-thanh-de-phan-2'
import pham08BonThanhDePhan3 from './quyen-12/pham-08-bon-thanh-de-phan-3'
import pham08BonThanhDePhan4 from './quyen-12/pham-08-bon-thanh-de-phan-4'
import pham09QuangMinhGiacPhan1 from './quyen-13/pham-09-quang-minh-giac-phan-1'
import pham09QuangMinhGiacPhan2 from './quyen-13/pham-09-quang-minh-giac-phan-2'
import pham09QuangMinhGiacPhan3 from './quyen-13/pham-09-quang-minh-giac-phan-3'
import pham09QuangMinhGiacPhan4 from './quyen-13/pham-09-quang-minh-giac-phan-4'
import pham09QuangMinhGiacPhan5 from './quyen-13/pham-09-quang-minh-giac-phan-5'
import pham09QuangMinhGiacPhan6 from './quyen-13/pham-09-quang-minh-giac-phan-6'
import pham09QuangMinhGiacPhan7 from './quyen-13/pham-09-quang-minh-giac-phan-7'
import pham09QuangMinhGiacPhan8 from './quyen-13/pham-09-quang-minh-giac-phan-8'
import pham10BoTatVanMinhPhan1 from './quyen-13/pham-10-bo-tat-van-minh-phan-1'
import pham10BoTatVanMinhPhan2 from './quyen-13/pham-10-bo-tat-van-minh-phan-2'
import pham10BoTatVanMinhPhan3 from './quyen-13/pham-10-bo-tat-van-minh-phan-3'
import pham10BoTatVanMinhPhan4 from './quyen-13/pham-10-bo-tat-van-minh-phan-4'
import pham10BoTatVanMinhPhan5 from './quyen-13/pham-10-bo-tat-van-minh-phan-5'
import pham10BoTatVanMinhPhan6 from './quyen-13/pham-10-bo-tat-van-minh-phan-6'
import pham10BoTatVanMinhPhan7 from './quyen-13/pham-10-bo-tat-van-minh-phan-7'
import hoiHuongCongDuc from './quyen-13/hoi-huong-cong-duc'

export default createReadingBook(
  {
    slug: 'kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-7',
    title: 'Kinh Hoa Nghiêm Giảng Giải – Tập 7',
    excerpt: 'Danh hiệu Như Lai, Bốn Thánh Đế, Quang Minh Giác và Bồ Tát Vấn Minh.',
    description: 'Hòa thượng Tuyên Hóa giảng giải Kinh Đại Phương Quảng Phật Hoa Nghiêm, tập 7 trong bộ 25 tập, Tỳ kheo Thích Minh Định Việt dịch.',
    thumbnail: '/images/courses/kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-7.jpg',
    instructor: 'Hòa thượng Tuyên Hóa',
    tags: ['kinh-hoa-nghiem', 'tuyen-hoa'],
    createdAt: '2026-12-27',
  },
  [
    {
      slug: 'quyen-12',
      title: 'Quyển 12',
      chapters: [pham07DanhHieuNhuLaiPhan1, pham07DanhHieuNhuLaiPhan2, pham07DanhHieuNhuLaiPhan3, pham07DanhHieuNhuLaiPhan4, pham08BonThanhDePhan1, pham08BonThanhDePhan2, pham08BonThanhDePhan3, pham08BonThanhDePhan4],
    },
    {
      slug: 'quyen-13',
      title: 'Quyển 13',
      chapters: [pham09QuangMinhGiacPhan1, pham09QuangMinhGiacPhan2, pham09QuangMinhGiacPhan3, pham09QuangMinhGiacPhan4, pham09QuangMinhGiacPhan5, pham09QuangMinhGiacPhan6, pham09QuangMinhGiacPhan7, pham09QuangMinhGiacPhan8, pham10BoTatVanMinhPhan1, pham10BoTatVanMinhPhan2, pham10BoTatVanMinhPhan3, pham10BoTatVanMinhPhan4, pham10BoTatVanMinhPhan5, pham10BoTatVanMinhPhan6, pham10BoTatVanMinhPhan7, hoiHuongCongDuc],
    },
  ],
)
