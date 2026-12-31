import { createReadingBook } from '../reading-book'
import c17KinhDaiThienKienVuong from './kinh-17-25/17-kinh-dai-thien-kien-vuong'
import c18KinhXaNiSa from './kinh-17-25/18-kinh-xa-ni-sa'
import c19KinhDaiDienTon from './kinh-17-25/19-kinh-dai-dien-ton'
import c20KinhDaiHoi from './kinh-17-25/20-kinh-dai-hoi'
import c21KinhDeThichSoVan from './kinh-17-25/21-kinh-de-thich-so-van'
import c22KinhDaiNiemXu from './kinh-17-25/22-kinh-dai-niem-xu'
import c23KinhTeTuc from './kinh-17-25/23-kinh-te-tuc'
import c24KinhBaLe from './kinh-17-25/24-kinh-ba-le'
import c25KinhUuDamBaLaSuTuHong from './kinh-17-25/25-kinh-uu-dam-ba-la-su-tu-hong'
import c26KinhChuyenLuanThanhVuongSuTuHong from './kinh-26-34/26-kinh-chuyen-luan-thanh-vuong-su-tu-hong'
import c27KinhKhoiTheNhanBon from './kinh-26-34/27-kinh-khoi-the-nhan-bon'
import c28KinhTuHoanHy from './kinh-26-34/28-kinh-tu-hoan-hy'
import c29KinhThanhTinh from './kinh-26-34/29-kinh-thanh-tinh'
import c30KinhTuong from './kinh-26-34/30-kinh-tuong'
import c31KinhGiaoThoThiCaLaViet from './kinh-26-34/31-kinh-giao-tho-thi-ca-la-viet'
import c32KinhASaNangChi from './kinh-26-34/32-kinh-a-sa-nang-chi'
import c33KinhPhungTung from './kinh-26-34/33-kinh-phung-tung'
import c34KinhThapThuong from './kinh-26-34/34-kinh-thap-thuong'

export default createReadingBook(
  {
    slug: 'kinh-truong-bo-tap-2',
    title: 'Kinh Trường Bộ – Tập 2',
    excerpt: '18 kinh tiếp theo của Trường Bộ Kinh (Dīgha Nikāya, kinh 17–34), Việt dịch: Hòa thượng Thích Minh Châu.',
    description: 'Kinh Trường Bộ – Tập 2 (Dīgha Nikāya)\n\nViệt dịch: Hòa thượng Thích Minh Châu.\n\nTập 2 gồm 18 kinh, từ Kinh 17 – Đại Thiện Kiến Vương đến Kinh 34 – Thập Thượng.',
    thumbnail: '/images/courses/kinh-truong-bo.jpg',
    instructor: 'Hòa thượng Thích Minh Châu',
    tags: ['kinh-truong-bo', 'digha-nikaya', 'thich-minh-chau', 'kinh-tang-pali'],
    createdAt: '2026-12-31',
  },
  [
    {
      slug: 'kinh-17-25',
      title: 'Kinh 17–25',
      chapters: [c17KinhDaiThienKienVuong, c18KinhXaNiSa, c19KinhDaiDienTon, c20KinhDaiHoi, c21KinhDeThichSoVan, c22KinhDaiNiemXu, c23KinhTeTuc, c24KinhBaLe, c25KinhUuDamBaLaSuTuHong],
    },
    {
      slug: 'kinh-26-34',
      title: 'Kinh 26–34',
      chapters: [c26KinhChuyenLuanThanhVuongSuTuHong, c27KinhKhoiTheNhanBon, c28KinhTuHoanHy, c29KinhThanhTinh, c30KinhTuong, c31KinhGiaoThoThiCaLaViet, c32KinhASaNangChi, c33KinhPhungTung, c34KinhThapThuong],
    },
  ],
)
