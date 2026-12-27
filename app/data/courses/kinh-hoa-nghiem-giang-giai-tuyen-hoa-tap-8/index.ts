import { createReadingBook } from '../reading-book'
import pham11TinhHanhPhan1 from './quyen-14/pham-11-tinh-hanh-phan-1'
import pham11TinhHanhPhan2 from './quyen-14/pham-11-tinh-hanh-phan-2'
import pham11TinhHanhPhan3 from './quyen-14/pham-11-tinh-hanh-phan-3'
import pham11TinhHanhPhan4 from './quyen-14/pham-11-tinh-hanh-phan-4'
import pham11TinhHanhPhan5 from './quyen-14/pham-11-tinh-hanh-phan-5'
import pham11TinhHanhPhan6 from './quyen-14/pham-11-tinh-hanh-phan-6'
import pham12HienThuPhan1 from './quyen-15/pham-12-hien-thu-phan-1'
import pham12HienThuPhan2 from './quyen-15/pham-12-hien-thu-phan-2'
import pham12HienThuPhan3 from './quyen-15/pham-12-hien-thu-phan-3'
import pham12HienThuPhan4 from './quyen-15/pham-12-hien-thu-phan-4'
import pham12HienThuPhan5 from './quyen-15/pham-12-hien-thu-phan-5'
import pham12HienThuPhan6 from './quyen-15/pham-12-hien-thu-phan-6'
import pham12HienThuPhan7 from './quyen-15/pham-12-hien-thu-phan-7'
import pham12HienThuPhan8 from './quyen-15/pham-12-hien-thu-phan-8'
import pham12HienThuPhan9 from './quyen-15/pham-12-hien-thu-phan-9'
import pham12HienThuPhan10 from './quyen-15/pham-12-hien-thu-phan-10'
import pham12HienThuPhan11 from './quyen-15/pham-12-hien-thu-phan-11'
import pham12HienThuPhan12 from './quyen-15/pham-12-hien-thu-phan-12'
import hoiHuongCongDuc from './quyen-15/hoi-huong-cong-duc'

export default createReadingBook(
  {
    slug: 'kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-8',
    title: 'Kinh Hoa Nghiêm Giảng Giải – Tập 8',
    excerpt: 'Phẩm Tịnh Hạnh với các nguyện trong sinh hoạt hằng ngày, và phẩm Hiền Thủ nói về công đức của tín tâm.',
    description: 'Hòa thượng Tuyên Hóa giảng giải Kinh Đại Phương Quảng Phật Hoa Nghiêm, tập 8 trong bộ 25 tập, Tỳ kheo Thích Minh Định Việt dịch.',
    thumbnail: '/images/courses/kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-8.jpg',
    instructor: 'Hòa thượng Tuyên Hóa',
    tags: ['kinh-hoa-nghiem', 'tuyen-hoa'],
    createdAt: '2026-12-27',
  },
  [
    {
      slug: 'quyen-14',
      title: 'Quyển 14',
      chapters: [pham11TinhHanhPhan1, pham11TinhHanhPhan2, pham11TinhHanhPhan3, pham11TinhHanhPhan4, pham11TinhHanhPhan5, pham11TinhHanhPhan6],
    },
    {
      slug: 'quyen-15',
      title: 'Quyển 15',
      chapters: [pham12HienThuPhan1, pham12HienThuPhan2, pham12HienThuPhan3, pham12HienThuPhan4, pham12HienThuPhan5, pham12HienThuPhan6, pham12HienThuPhan7, pham12HienThuPhan8, pham12HienThuPhan9, pham12HienThuPhan10, pham12HienThuPhan11, pham12HienThuPhan12, hoiHuongCongDuc],
    },
  ],
)
