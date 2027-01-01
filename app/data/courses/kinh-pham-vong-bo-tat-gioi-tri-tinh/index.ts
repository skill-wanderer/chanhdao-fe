import { createReadingBook } from '../reading-book'
import ducPhatLoXaNa from './kinh-pham-vong-bo-tat-gioi/duc-phat-lo-xa-na'
import ducPhatThichCaMauNi from './kinh-pham-vong-bo-tat-gioi/duc-phat-thich-ca-mau-ni'
import ducPhatKietBoTatGioi from './kinh-pham-vong-bo-tat-gioi/duc-phat-kiet-bo-tat-gioi'
import muoiGioiTrong from './kinh-pham-vong-bo-tat-gioi/muoi-gioi-trong'
import ducPhatKetRan from './kinh-pham-vong-bo-tat-gioi/duc-phat-ket-ran'
import bonMuoiTamDieuGioiKhinh from './kinh-pham-vong-bo-tat-gioi/bon-muoi-tam-dieu-gioi-khinh'
import tongKetVaLuuThong from './kinh-pham-vong-bo-tat-gioi/tong-ket-va-luu-thong'
import thichNghia from './thich-nghia/thich-nghia'

export default createReadingBook(
  {
    slug: 'kinh-pham-vong-bo-tat-gioi-tri-tinh',
    title: 'Kinh Phạm Võng Bồ Tát Giới',
    excerpt: 'Mười giới trọng và bốn mươi tám giới khinh của Bồ tát trong kinh Phạm Võng, kèm phần thích nghĩa.',
    description: 'Kinh Phạm Võng Bồ Tát Giới, Pháp sư Cưu Ma La Thập dịch ra chữ Hán, Hòa thượng Thích Trí Tịnh Việt dịch, kèm phần thích nghĩa. Trích từ Trí Tịnh Toàn Tập.',
    thumbnail: '/images/courses/kinh-pham-vong-bo-tat-gioi-tri-tinh.jpg',
    instructor: 'Hòa thượng Thích Trí Tịnh',
    tags: ['luat', 'bo-tat-gioi', 'thich-tri-tinh', 'tri-tinh-toan-tap'],
    createdAt: '2027-01-01',
  },
  [
    {
      slug: 'kinh-pham-vong-bo-tat-gioi',
      title: 'Kinh Phạm Võng Bồ Tát Giới',
      chapters: [ducPhatLoXaNa, ducPhatThichCaMauNi, ducPhatKietBoTatGioi, muoiGioiTrong, ducPhatKetRan, bonMuoiTamDieuGioiKhinh, tongKetVaLuuThong],
    },
    {
      slug: 'thich-nghia',
      title: 'Thích nghĩa',
      chapters: [thichNghia],
    },
  ],
)
