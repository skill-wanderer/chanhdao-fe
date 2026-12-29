import { createReadingBook } from '../reading-book'
import tap511 from './tap-511-520/tap-511'
import tap512 from './tap-511-520/tap-512'
import tap513 from './tap-511-520/tap-513'
import tap514 from './tap-511-520/tap-514'
import tap515 from './tap-511-520/tap-515'
import tap516 from './tap-511-520/tap-516'
import tap517 from './tap-511-520/tap-517'
import tap518 from './tap-511-520/tap-518'
import tap519 from './tap-511-520/tap-519'
import tap520 from './tap-511-520/tap-520'
import tap521 from './tap-521-530/tap-521'
import tap522 from './tap-521-530/tap-522'
import tap523 from './tap-521-530/tap-523'
import tap524 from './tap-521-530/tap-524'
import tap525 from './tap-521-530/tap-525'
import tap526 from './tap-521-530/tap-526'
import tap527 from './tap-521-530/tap-527'
import tap528 from './tap-521-530/tap-528'
import tap529 from './tap-521-530/tap-529'
import tap530 from './tap-521-530/tap-530'
import tap531 from './tap-531-540/tap-531'
import tap532 from './tap-531-540/tap-532'
import tap533 from './tap-531-540/tap-533'
import tap534 from './tap-531-540/tap-534'
import tap535 from './tap-531-540/tap-535'
import tap536 from './tap-531-540/tap-536'
import tap537 from './tap-531-540/tap-537'
import tap538 from './tap-531-540/tap-538'
import tap539 from './tap-531-540/tap-539'
import tap540 from './tap-531-540/tap-540'

export default createReadingBook(
  {
    slug: 'tinh-do-dai-kinh-giai-dien-nghia-quyen-18',
    title: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa – Quyển 18',
    excerpt: 'Pháp sư Tịnh Không giảng Tịnh Độ Đại Kinh Giải Diễn Nghĩa, tập 511–540, tại Hồng Kông từ tháng 7 đến tháng 8/2011; Liên Hải, Võ Mai Hoa, Trần Thị Giang Hiền, Hạnh Chơn và Minh Tuệ chuyển ngữ.',
    description: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa – Quyển 18: tập 511–540 trong 600 tập pháp sư Tịnh Không giảng Đại Thừa Vô Lượng Thọ Kinh Giải của lão cư sĩ Hoàng Niệm Tổ, tại Hồng Kông từ tháng 7 đến tháng 8/2011. Liên Hải, Võ Mai Hoa, Trần Thị Giang Hiền, Hạnh Chơn và Minh Tuệ chuyển ngữ; Minh Tâm, Bình Minh và Nguyên Tâm biên tập.',
    thumbnail: '/images/courses/tinh-do-dai-kinh-giai-dien-nghia.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['kinh-vo-luong-tho', 'tinh-do', 'phap-su-tinh-khong'],
    createdAt: '2026-12-29',
  },
  [
    {
      slug: 'tap-511-520',
      title: 'Tập 511 – 520',
      chapters: [tap511, tap512, tap513, tap514, tap515, tap516, tap517, tap518, tap519, tap520],
    },
    {
      slug: 'tap-521-530',
      title: 'Tập 521 – 530',
      chapters: [tap521, tap522, tap523, tap524, tap525, tap526, tap527, tap528, tap529, tap530],
    },
    {
      slug: 'tap-531-540',
      title: 'Tập 531 – 540',
      chapters: [tap531, tap532, tap533, tap534, tap535, tap536, tap537, tap538, tap539, tap540],
    },
  ],
)
