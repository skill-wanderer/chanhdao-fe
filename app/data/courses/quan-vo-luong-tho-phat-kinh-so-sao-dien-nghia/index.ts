import { createReadingBook } from '../reading-book'
import tap1 from './bai-giang/tap-1'
import tap2 from './bai-giang/tap-2'
import tap3 from './bai-giang/tap-3'
import tap4 from './bai-giang/tap-4'
import tap5 from './bai-giang/tap-5'
import tap6 from './bai-giang/tap-6'
import tap7 from './bai-giang/tap-7'
import tap8 from './bai-giang/tap-8'
import tap9 from './bai-giang/tap-9'
import tap10 from './bai-giang/tap-10'
import tap11 from './bai-giang/tap-11'
import tap12 from './bai-giang/tap-12'
import tap13 from './bai-giang/tap-13'
import tap14 from './bai-giang/tap-14'
import tap15 from './bai-giang/tap-15'
import tap16 from './bai-giang/tap-16'
import tap17 from './bai-giang/tap-17'
import tap18 from './bai-giang/tap-18'
import tap19 from './bai-giang/tap-19'
import tap20 from './bai-giang/tap-20'
import tap21 from './bai-giang/tap-21'
import tap22 from './bai-giang/tap-22'
import tap23 from './bai-giang/tap-23'
import tap24 from './bai-giang/tap-24'
import tap25 from './bai-giang/tap-25'
import tap26 from './bai-giang/tap-26'
import tap27 from './bai-giang/tap-27'
import tap28 from './bai-giang/tap-28'

export default createReadingBook(
  {
    slug: 'quan-vo-luong-tho-phat-kinh-so-sao-dien-nghia',
    title: 'Quán Vô Lượng Thọ Phật Kinh Sớ Sao Diễn Nghĩa',
    excerpt: 'Pháp sư Tịnh Không giảng bộ Sớ Sao Diễn Nghĩa kinh Quán Vô Lượng Thọ tại Đài Loan từ cuối năm 1990, trọn 28 tập; Như Hòa chuyển ngữ.',
    description: 'Quán Vô Lượng Thọ Phật Kinh Sớ Sao Diễn Nghĩa 觀無量壽佛經疏鈔演義: 28 tập giảng của pháp sư Tịnh Không, khởi giảng ngày 1 tháng 12 năm 1990 tại Hoa Tạng Đồ Thư Quán, Cảnh Mỹ, Đài Loan. Bửu Quang Tự đệ tử Như Hòa chuyển ngữ; Minh Tiến, Đức Phong và Huệ Trang giảo chánh.',
    thumbnail: '/images/courses/quan-vo-luong-tho-phat-kinh-so-sao-dien-nghia.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['kinh-quan-vo-luong-tho', 'tinh-do', 'phap-su-tinh-khong'],
    createdAt: '2026-12-25',
  },
  [
    {
      slug: 'bai-giang',
      title: 'Các tập giảng',
      chapters: [tap1, tap2, tap3, tap4, tap5, tap6, tap7, tap8, tap9, tap10, tap11, tap12, tap13, tap14, tap15, tap16, tap17, tap18, tap19, tap20, tap21, tap22, tap23, tap24, tap25, tap26, tap27, tap28],
    },
  ],
)
