import { createReadingBook } from '../reading-book'
import kinhVanVaGiaiThichDeKinh from './luoc-giang/kinh-van-va-giai-thich-de-kinh'
import bietGiaiVanNghia1Phan1 from './luoc-giang/biet-giai-van-nghia-1-phan-1'
import bietGiaiVanNghia1Phan2 from './luoc-giang/biet-giai-van-nghia-1-phan-2'
import bietGiaiVanNghia2Phan1 from './luoc-giang/biet-giai-van-nghia-2-phan-1'
import bietGiaiVanNghia2Phan2 from './luoc-giang/biet-giai-van-nghia-2-phan-2'
import bietGiaiVanNghia3Phan1 from './luoc-giang/biet-giai-van-nghia-3-phan-1'
import bietGiaiVanNghia3Phan2 from './luoc-giang/biet-giai-van-nghia-3-phan-2'
import bietGiaiVanNghia4Phan1 from './luoc-giang/biet-giai-van-nghia-4-phan-1'
import bietGiaiVanNghia4Phan2 from './luoc-giang/biet-giai-van-nghia-4-phan-2'

export default createReadingBook(
  {
    slug: 'bat-nha-tam-kinh-luoc-giang-tuyen-hoa',
    title: 'Bát Nhã Tâm Kinh Lược Giảng',
    excerpt: 'Hòa thượng Tuyên Hóa lược giảng Bát Nhã Tâm Kinh: giải thích đề kinh và bốn phần biệt giải văn nghĩa.',
    description: 'Hòa thượng Tuyên Hóa lược giảng Bát Nhã Ba La Mật Đa Tâm Kinh: chánh kinh, bài kệ, giải thích đề kinh, rồi bốn phần biệt giải từng câu kinh. Tỳ kheo Thích Hằng Đạt Việt dịch.',
    thumbnail: '/images/courses/bat-nha-tam-kinh-luoc-giang-tuyen-hoa.jpg',
    instructor: 'Hòa thượng Tuyên Hóa',
    tags: ['bat-nha', 'tuyen-hoa'],
    createdAt: '2026-12-28',
  },
  [
    {
      slug: 'luoc-giang',
      title: 'Lược giảng',
      chapters: [kinhVanVaGiaiThichDeKinh, bietGiaiVanNghia1Phan1, bietGiaiVanNghia1Phan2, bietGiaiVanNghia2Phan1, bietGiaiVanNghia2Phan2, bietGiaiVanNghia3Phan1, bietGiaiVanNghia3Phan2, bietGiaiVanNghia4Phan1, bietGiaiVanNghia4Phan2],
    },
  ],
)
