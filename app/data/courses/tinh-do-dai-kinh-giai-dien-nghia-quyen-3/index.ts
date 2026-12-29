import { createReadingBook } from '../reading-book'
import tap61 from './tap-61-70/tap-61'
import tap62 from './tap-61-70/tap-62'
import tap63 from './tap-61-70/tap-63'
import tap64 from './tap-61-70/tap-64'
import tap65 from './tap-61-70/tap-65'
import tap66 from './tap-61-70/tap-66'
import tap67 from './tap-61-70/tap-67'
import tap68 from './tap-61-70/tap-68'
import tap69 from './tap-61-70/tap-69'
import tap70 from './tap-61-70/tap-70'
import tap71 from './tap-71-80/tap-71'
import tap72 from './tap-71-80/tap-72'
import tap73 from './tap-71-80/tap-73'
import tap74 from './tap-71-80/tap-74'
import tap75 from './tap-71-80/tap-75'
import tap76 from './tap-71-80/tap-76'
import tap77 from './tap-71-80/tap-77'
import tap78 from './tap-71-80/tap-78'
import tap79 from './tap-71-80/tap-79'
import tap80 from './tap-71-80/tap-80'
import tap81 from './tap-81-90/tap-81'
import tap82 from './tap-81-90/tap-82'
import tap83 from './tap-81-90/tap-83'
import tap84 from './tap-81-90/tap-84'
import tap85 from './tap-81-90/tap-85'
import tap86 from './tap-81-90/tap-86'
import tap87 from './tap-81-90/tap-87'
import tap88 from './tap-81-90/tap-88'
import tap89 from './tap-81-90/tap-89'
import tap90 from './tap-81-90/tap-90'

export default createReadingBook(
  {
    slug: 'tinh-do-dai-kinh-giai-dien-nghia-quyen-3',
    title: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa – Quyển 3',
    excerpt: 'Pháp sư Tịnh Không giảng Tịnh Độ Đại Kinh Giải Diễn Nghĩa, tập 61–90, tại Hồng Kông từ tháng 6 đến tháng 7/2010; Tử Hà, Hạnh Chơn, Nguyên Thanh, Nhật Chí và Như Hòa chuyển ngữ.',
    description: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa – Quyển 3: tập 61–90 trong 600 tập pháp sư Tịnh Không giảng Đại Thừa Vô Lượng Thọ Kinh Giải của lão cư sĩ Hoàng Niệm Tổ, tại Hồng Kông từ tháng 6 đến tháng 7/2010. Tử Hà, Hạnh Chơn, Nguyên Thanh, Nhật Chí và Như Hòa chuyển ngữ; Bình Minh biên tập.',
    thumbnail: '/images/courses/tinh-do-dai-kinh-giai-dien-nghia.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['kinh-vo-luong-tho', 'tinh-do', 'phap-su-tinh-khong'],
    createdAt: '2026-12-29',
  },
  [
    {
      slug: 'tap-61-70',
      title: 'Tập 61 – 70',
      chapters: [tap61, tap62, tap63, tap64, tap65, tap66, tap67, tap68, tap69, tap70],
    },
    {
      slug: 'tap-71-80',
      title: 'Tập 71 – 80',
      chapters: [tap71, tap72, tap73, tap74, tap75, tap76, tap77, tap78, tap79, tap80],
    },
    {
      slug: 'tap-81-90',
      title: 'Tập 81 – 90',
      chapters: [tap81, tap82, tap83, tap84, tap85, tap86, tap87, tap88, tap89, tap90],
    },
  ],
)
