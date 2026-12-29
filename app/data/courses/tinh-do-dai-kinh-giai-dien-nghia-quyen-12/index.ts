import { createReadingBook } from '../reading-book'
import tap331 from './tap-331-340/tap-331'
import tap332 from './tap-331-340/tap-332'
import tap333 from './tap-331-340/tap-333'
import tap334 from './tap-331-340/tap-334'
import tap335 from './tap-331-340/tap-335'
import tap336 from './tap-331-340/tap-336'
import tap337 from './tap-331-340/tap-337'
import tap338 from './tap-331-340/tap-338'
import tap339 from './tap-331-340/tap-339'
import tap340 from './tap-331-340/tap-340'
import tap341 from './tap-341-350/tap-341'
import tap342 from './tap-341-350/tap-342'
import tap343 from './tap-341-350/tap-343'
import tap344 from './tap-341-350/tap-344'
import tap345 from './tap-341-350/tap-345'
import tap346 from './tap-341-350/tap-346'
import tap347 from './tap-341-350/tap-347'
import tap348 from './tap-341-350/tap-348'
import tap349 from './tap-341-350/tap-349'
import tap350 from './tap-341-350/tap-350'
import tap351 from './tap-351-360/tap-351'
import tap352 from './tap-351-360/tap-352'
import tap353 from './tap-351-360/tap-353'
import tap354 from './tap-351-360/tap-354'
import tap355 from './tap-351-360/tap-355'
import tap356 from './tap-351-360/tap-356'
import tap357 from './tap-351-360/tap-357'
import tap358 from './tap-351-360/tap-358'
import tap359 from './tap-351-360/tap-359'
import tap360 from './tap-351-360/tap-360'

export default createReadingBook(
  {
    slug: 'tinh-do-dai-kinh-giai-dien-nghia-quyen-12',
    title: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa – Quyển 12',
    excerpt: 'Pháp sư Tịnh Không giảng Tịnh Độ Đại Kinh Giải Diễn Nghĩa, tập 331–360, tại Úc Châu từ tháng 3 đến tháng 4/2011; Hạnh Chơn, Liên Hải và Nguyên Thanh chuyển ngữ.',
    description: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa – Quyển 12: tập 331–360 trong 600 tập pháp sư Tịnh Không giảng Đại Thừa Vô Lượng Thọ Kinh Giải của lão cư sĩ Hoàng Niệm Tổ, tại Úc Châu từ tháng 3 đến tháng 4/2011. Hạnh Chơn, Liên Hải và Nguyên Thanh chuyển ngữ; Bình Minh và Minh Tâm biên tập.',
    thumbnail: '/images/courses/tinh-do-dai-kinh-giai-dien-nghia.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['kinh-vo-luong-tho', 'tinh-do', 'phap-su-tinh-khong'],
    createdAt: '2026-12-29',
  },
  [
    {
      slug: 'tap-331-340',
      title: 'Tập 331 – 340',
      chapters: [tap331, tap332, tap333, tap334, tap335, tap336, tap337, tap338, tap339, tap340],
    },
    {
      slug: 'tap-341-350',
      title: 'Tập 341 – 350',
      chapters: [tap341, tap342, tap343, tap344, tap345, tap346, tap347, tap348, tap349, tap350],
    },
    {
      slug: 'tap-351-360',
      title: 'Tập 351 – 360',
      chapters: [tap351, tap352, tap353, tap354, tap355, tap356, tap357, tap358, tap359, tap360],
    },
  ],
)
