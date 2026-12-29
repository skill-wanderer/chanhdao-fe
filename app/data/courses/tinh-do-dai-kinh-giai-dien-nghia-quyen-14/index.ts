import { createReadingBook } from '../reading-book'
import tap391 from './tap-391-400/tap-391'
import tap392 from './tap-391-400/tap-392'
import tap393 from './tap-391-400/tap-393'
import tap394 from './tap-391-400/tap-394'
import tap395 from './tap-391-400/tap-395'
import tap396 from './tap-391-400/tap-396'
import tap397 from './tap-391-400/tap-397'
import tap398 from './tap-391-400/tap-398'
import tap399 from './tap-391-400/tap-399'
import tap400 from './tap-391-400/tap-400'
import tap401 from './tap-401-410/tap-401'
import tap402 from './tap-401-410/tap-402'
import tap403 from './tap-401-410/tap-403'
import tap404 from './tap-401-410/tap-404'
import tap405 from './tap-401-410/tap-405'
import tap406 from './tap-401-410/tap-406'
import tap407 from './tap-401-410/tap-407'
import tap408 from './tap-401-410/tap-408'
import tap409 from './tap-401-410/tap-409'
import tap410 from './tap-401-410/tap-410'
import tap411 from './tap-411-420/tap-411'
import tap412 from './tap-411-420/tap-412'
import tap413 from './tap-411-420/tap-413'
import tap414 from './tap-411-420/tap-414'
import tap415 from './tap-411-420/tap-415'
import tap416 from './tap-411-420/tap-416'
import tap417 from './tap-411-420/tap-417'
import tap418 from './tap-411-420/tap-418'
import tap419 from './tap-411-420/tap-419'
import tap420 from './tap-411-420/tap-420'

export default createReadingBook(
  {
    slug: 'tinh-do-dai-kinh-giai-dien-nghia-quyen-14',
    title: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa – Quyển 14',
    excerpt: 'Pháp sư Tịnh Không giảng Tịnh Độ Đại Kinh Giải Diễn Nghĩa, tập 391–420, tại Hồng Kông tháng 5/2011; Liên Hải, Trung Tấn, Nguyên Thanh, Hạnh Chơn và Minh Tuệ chuyển ngữ.',
    description: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa – Quyển 14: tập 391–420 trong 600 tập pháp sư Tịnh Không giảng Đại Thừa Vô Lượng Thọ Kinh Giải của lão cư sĩ Hoàng Niệm Tổ, tại Hồng Kông tháng 5/2011. Liên Hải, Trung Tấn, Nguyên Thanh, Hạnh Chơn và Minh Tuệ chuyển ngữ; Bình Minh, Nguyên Tâm và Minh Tâm biên tập.',
    thumbnail: '/images/courses/tinh-do-dai-kinh-giai-dien-nghia.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['kinh-vo-luong-tho', 'tinh-do', 'phap-su-tinh-khong'],
    createdAt: '2026-12-29',
  },
  [
    {
      slug: 'tap-391-400',
      title: 'Tập 391 – 400',
      chapters: [tap391, tap392, tap393, tap394, tap395, tap396, tap397, tap398, tap399, tap400],
    },
    {
      slug: 'tap-401-410',
      title: 'Tập 401 – 410',
      chapters: [tap401, tap402, tap403, tap404, tap405, tap406, tap407, tap408, tap409, tap410],
    },
    {
      slug: 'tap-411-420',
      title: 'Tập 411 – 420',
      chapters: [tap411, tap412, tap413, tap414, tap415, tap416, tap417, tap418, tap419, tap420],
    },
  ],
)
