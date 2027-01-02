import { createReadingBook } from '../reading-book'
import chanhKinh from './kinh-dai-bi-tam-da-ra-ni/chanh-kinh'
import thichNghia from './kinh-dai-bi-tam-da-ra-ni/thich-nghia'
import daiBiTriNghiem from './kinh-dai-bi-tam-da-ra-ni/dai-bi-tri-nghiem'
import loiBat from './kinh-dai-bi-tam-da-ra-ni/loi-bat'

export default createReadingBook(
  {
    slug: 'kinh-dai-bi-tam-da-ra-ni',
    title: 'Kinh Đại Bi Tâm Đà Ra Ni',
    excerpt: 'Kinh Quán Thế Âm nói chú Đại Bi, kèm thích nghĩa và chuyện trì chú linh nghiệm.',
    description: 'Bản dịch của Hòa thượng Thích Thiền Tâm: kinh Đại Bi Tâm Đà Ra Ni do ngài Dà Phạm Đạt Mạ dịch ra chữ Hán, phần thích nghĩa, những chuyện trì chú Đại Bi và lời bạt của dịch giả.',
    thumbnail: '/images/courses/kinh-dai-bi-tam-da-ra-ni.jpg',
    instructor: 'Hòa thượng Thích Thiền Tâm',
    tags: ['kinh-dien', 'mat-tong', 'thich-thien-tam'],
    createdAt: '2027-01-03',
  },
  [
    {
      slug: 'kinh-dai-bi-tam-da-ra-ni',
      title: 'Kinh Đại Bi Tâm Đà Ra Ni',
      chapters: [chanhKinh, thichNghia, daiBiTriNghiem, loiBat],
    },
  ],
)
