import { createReadingBook } from '../reading-book'
import gioiThieuKinhTuongUngBo from './gioi-thieu/gioi-thieu-kinh-tuong-ung-bo'
import c1IPhamCayLau from './1-tuong-ung-chu-thien/1-i-pham-cay-lau'
import c1IiPhamVuonHoanHy from './1-tuong-ung-chu-thien/1-ii-pham-vuon-hoan-hy'
import c1IiiPhamKiem from './1-tuong-ung-chu-thien/1-iii-pham-kiem'
import c1IvPhamQuanTien from './1-tuong-ung-chu-thien/1-iv-pham-quan-tien'
import c1VPhamThieuChay from './1-tuong-ung-chu-thien/1-v-pham-thieu-chay'
import c1ViPhamGia from './1-tuong-ung-chu-thien/1-vi-pham-gia'
import c1ViiPhamThang from './1-tuong-ung-chu-thien/1-vii-pham-thang'
import c1ViiiPhamDoan from './1-tuong-ung-chu-thien/1-viii-pham-doan'
import c2IPhamThuNhat from './2-tuong-ung-thien-tu/2-i-pham-thu-nhat'
import c2IiPhamCapCoDoc from './2-tuong-ung-thien-tu/2-ii-pham-cap-co-doc'
import c2IiiPhamCacNgoaiDao from './2-tuong-ung-thien-tu/2-iii-pham-cac-ngoai-dao'
import c3IPhamThuNhat from './3-tuong-ung-kosala/3-i-pham-thu-nhat'
import c3IiPhamThuHai from './3-tuong-ung-kosala/3-ii-pham-thu-hai'
import c3IiiPhamThuBa from './3-tuong-ung-kosala/3-iii-pham-thu-ba'
import c4IPhamThuNhat from './4-tuong-ung-ac-ma/4-i-pham-thu-nhat'
import c4IiPhamThuHai from './4-tuong-ung-ac-ma/4-ii-pham-thu-hai'
import c4IiiPhamThuBaThemNamKinh from './4-tuong-ung-ac-ma/4-iii-pham-thu-ba-them-nam-kinh'
import c5TuongUngTyKheoNi from './5-tuong-ung-ty-kheo-ni/5-tuong-ung-ty-kheo-ni'
import c6IPhamThuNhat from './6-tuong-ung-pham-thien/6-i-pham-thu-nhat'
import c6IiPhamThuHai from './6-tuong-ung-pham-thien/6-ii-pham-thu-hai'
import c7IPhamALaHanThuNhat from './7-tuong-ung-ba-la-mon/7-i-pham-a-la-han-thu-nhat'
import c7IiPhamCuSi from './7-tuong-ung-ba-la-mon/7-ii-pham-cu-si'
import c8TuongUngTruongLaoVangisa from './8-tuong-ung-truong-lao-vangisa/8-tuong-ung-truong-lao-vangisa'
import c9TuongUngRung from './9-tuong-ung-rung/9-tuong-ung-rung'
import c10TuongUngDaXoa from './10-tuong-ung-da-xoa/10-tuong-ung-da-xoa'
import c11IPhamThuNhat from './11-tuong-ung-sakka/11-i-pham-thu-nhat'
import c11IiPhamThuHai from './11-tuong-ung-sakka/11-ii-pham-thu-hai'
import c11IiiPhamThuBaHaySakkaNamKinh from './11-tuong-ung-sakka/11-iii-pham-thu-ba-hay-sakka-nam-kinh'

export default createReadingBook(
  {
    slug: 'kinh-tuong-ung-bo-tap-1',
    title: 'Kinh Tương Ưng Bộ – Tập 1',
    excerpt: 'Thiên Có Kệ: 11 tương ưng của Tương Ưng Bộ Kinh (Saṃyutta Nikāya), Việt dịch: Hòa thượng Thích Minh Châu.',
    description: 'Kinh Tương Ưng Bộ – Tập 1 (Saṃyutta Nikāya)\n\nViệt dịch: Hòa thượng Thích Minh Châu.\n\nTập 1 là Thiên Có Kệ, gồm Lời giới thiệu và 11 tương ưng, từ Tương Ưng Chư Thiên đến Tương Ưng Sakka (tương ưng 1–11).',
    thumbnail: '/images/courses/kinh-tuong-ung-bo.jpg',
    instructor: 'Hòa thượng Thích Minh Châu',
    tags: ['kinh-tuong-ung-bo', 'samyutta-nikaya', 'thich-minh-chau', 'kinh-tang-pali'],
    createdAt: '2026-12-31',
  },
  [
    {
      slug: 'gioi-thieu',
      title: 'Giới thiệu',
      chapters: [gioiThieuKinhTuongUngBo],
    },
    {
      slug: '1-tuong-ung-chu-thien',
      title: '1. Tương Ưng Chư Thiên',
      chapters: [c1IPhamCayLau, c1IiPhamVuonHoanHy, c1IiiPhamKiem, c1IvPhamQuanTien, c1VPhamThieuChay, c1ViPhamGia, c1ViiPhamThang, c1ViiiPhamDoan],
    },
    {
      slug: '2-tuong-ung-thien-tu',
      title: '2. Tương Ưng Thiên Tử',
      chapters: [c2IPhamThuNhat, c2IiPhamCapCoDoc, c2IiiPhamCacNgoaiDao],
    },
    {
      slug: '3-tuong-ung-kosala',
      title: '3. Tương Ưng Kosala',
      chapters: [c3IPhamThuNhat, c3IiPhamThuHai, c3IiiPhamThuBa],
    },
    {
      slug: '4-tuong-ung-ac-ma',
      title: '4. Tương Ưng Ác Ma',
      chapters: [c4IPhamThuNhat, c4IiPhamThuHai, c4IiiPhamThuBaThemNamKinh],
    },
    {
      slug: '5-tuong-ung-ty-kheo-ni',
      title: '5. Tương Ưng Tỷ Kheo Ni',
      chapters: [c5TuongUngTyKheoNi],
    },
    {
      slug: '6-tuong-ung-pham-thien',
      title: '6. Tương Ưng Phạm Thiên',
      chapters: [c6IPhamThuNhat, c6IiPhamThuHai],
    },
    {
      slug: '7-tuong-ung-ba-la-mon',
      title: '7. Tương Ưng Bà La Môn',
      chapters: [c7IPhamALaHanThuNhat, c7IiPhamCuSi],
    },
    {
      slug: '8-tuong-ung-truong-lao-vangisa',
      title: '8. Tương Ưng Trưởng Lão Vangìsa',
      chapters: [c8TuongUngTruongLaoVangisa],
    },
    {
      slug: '9-tuong-ung-rung',
      title: '9. Tương Ưng Rừng',
      chapters: [c9TuongUngRung],
    },
    {
      slug: '10-tuong-ung-da-xoa',
      title: '10. Tương Ưng Dạ Xoa',
      chapters: [c10TuongUngDaXoa],
    },
    {
      slug: '11-tuong-ung-sakka',
      title: '11. Tương Ưng Sakka',
      chapters: [c11IPhamThuNhat, c11IiPhamThuHai, c11IiiPhamThuBaHaySakkaNamKinh],
    },
  ],
)
