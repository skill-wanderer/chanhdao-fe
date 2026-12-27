import { createReadingBook } from '../reading-book'
import pham28ThapThong from './pham-28-32/pham-28-thap-thong'
import pham29ThapNhan from './pham-28-32/pham-29-thap-nhan'
import pham30ATangKy from './pham-28-32/pham-30-a-tang-ky'
import pham31ThoLuong from './pham-28-32/pham-31-tho-luong'
import pham32ChuBoTatTruXu from './pham-28-32/pham-32-chu-bo-tat-tru-xu'
import pham33PhatBatTuNghiPhapQuyen46 from './pham-33-36/pham-33-phat-bat-tu-nghi-phap-quyen-46'
import pham33PhatBatTuNghiPhapQuyen47 from './pham-33-36/pham-33-phat-bat-tu-nghi-phap-quyen-47'
import pham34NhuLaiThapThanTuongHai from './pham-33-36/pham-34-nhu-lai-thap-than-tuong-hai'
import pham35NhuLaiTuyHaoQuangMinhCongDuc from './pham-33-36/pham-35-nhu-lai-tuy-hao-quang-minh-cong-duc'
import pham36PhoHienHanh from './pham-33-36/pham-36-pho-hien-hanh'
import pham37NhuLaiXuatHienQuyen50 from './pham-37-nhu-lai-xuat-hien/pham-37-nhu-lai-xuat-hien-quyen-50'
import pham37NhuLaiXuatHienQuyen51 from './pham-37-nhu-lai-xuat-hien/pham-37-nhu-lai-xuat-hien-quyen-51'
import pham37NhuLaiXuatHienQuyen52 from './pham-37-nhu-lai-xuat-hien/pham-37-nhu-lai-xuat-hien-quyen-52'
import pham38LyTheGianQuyen53 from './pham-38-ly-the-gian/pham-38-ly-the-gian-quyen-53'
import pham38LyTheGianQuyen54 from './pham-38-ly-the-gian/pham-38-ly-the-gian-quyen-54'
import pham38LyTheGianQuyen55 from './pham-38-ly-the-gian/pham-38-ly-the-gian-quyen-55'
import pham38LyTheGianQuyen56 from './pham-38-ly-the-gian/pham-38-ly-the-gian-quyen-56'
import pham38LyTheGianQuyen57 from './pham-38-ly-the-gian/pham-38-ly-the-gian-quyen-57'
import pham38LyTheGianQuyen58Phan1 from './pham-38-ly-the-gian/pham-38-ly-the-gian-quyen-58-phan-1'
import pham38LyTheGianQuyen58Phan2 from './pham-38-ly-the-gian/pham-38-ly-the-gian-quyen-58-phan-2'
import pham38LyTheGianQuyen59 from './pham-38-ly-the-gian/pham-38-ly-the-gian-quyen-59'

export default createReadingBook(
  {
    slug: 'kinh-hoa-nghiem-tri-tinh-quyen-3',
    title: 'Kinh Hoa Nghiêm – Quyển 3',
    excerpt: 'Từ phẩm Thập Thông đến phẩm Ly Thế Gian, gồm Thập Nhẫn, Phổ Hiền Hạnh và Như Lai Xuất Hiện.',
    description: 'Kinh Đại Phương Quảng Phật Hoa Nghiêm, Hòa thượng Thích Trí Tịnh Việt dịch, quyển 3 trong bộ 4 quyển.',
    thumbnail: '/images/courses/kinh-hoa-nghiem-tri-tinh-quyen-3.jpg',
    instructor: 'Hòa thượng Thích Trí Tịnh',
    tags: ['kinh-hoa-nghiem', 'thich-tri-tinh'],
    createdAt: '2026-12-27',
  },
  [
    {
      slug: 'pham-28-32',
      title: 'Phẩm 28–32',
      chapters: [pham28ThapThong, pham29ThapNhan, pham30ATangKy, pham31ThoLuong, pham32ChuBoTatTruXu],
    },
    {
      slug: 'pham-33-36',
      title: 'Phẩm 33–36',
      chapters: [pham33PhatBatTuNghiPhapQuyen46, pham33PhatBatTuNghiPhapQuyen47, pham34NhuLaiThapThanTuongHai, pham35NhuLaiTuyHaoQuangMinhCongDuc, pham36PhoHienHanh],
    },
    {
      slug: 'pham-37-nhu-lai-xuat-hien',
      title: 'Phẩm 37: Như Lai Xuất Hiện',
      chapters: [pham37NhuLaiXuatHienQuyen50, pham37NhuLaiXuatHienQuyen51, pham37NhuLaiXuatHienQuyen52],
    },
    {
      slug: 'pham-38-ly-the-gian',
      title: 'Phẩm 38: Ly Thế Gian',
      chapters: [pham38LyTheGianQuyen53, pham38LyTheGianQuyen54, pham38LyTheGianQuyen55, pham38LyTheGianQuyen56, pham38LyTheGianQuyen57, pham38LyTheGianQuyen58Phan1, pham38LyTheGianQuyen58Phan2, pham38LyTheGianQuyen59],
    },
  ],
)
