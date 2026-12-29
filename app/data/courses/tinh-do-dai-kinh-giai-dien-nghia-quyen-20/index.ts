import { createReadingBook } from '../reading-book'
import tap571 from './tap-571-580/tap-571'
import tap572 from './tap-571-580/tap-572'
import tap573 from './tap-571-580/tap-573'
import tap574 from './tap-571-580/tap-574'
import tap575 from './tap-571-580/tap-575'
import tap576 from './tap-571-580/tap-576'
import tap577 from './tap-571-580/tap-577'
import tap578 from './tap-571-580/tap-578'
import tap579 from './tap-571-580/tap-579'
import tap580 from './tap-571-580/tap-580'
import tap581 from './tap-581-590/tap-581'
import tap582 from './tap-581-590/tap-582'
import tap583 from './tap-581-590/tap-583'
import tap584 from './tap-581-590/tap-584'
import tap585 from './tap-581-590/tap-585'
import tap586 from './tap-581-590/tap-586'
import tap587 from './tap-581-590/tap-587'
import tap588 from './tap-581-590/tap-588'
import tap589 from './tap-581-590/tap-589'
import tap590 from './tap-581-590/tap-590'
import tap591 from './tap-591-600/tap-591'
import tap592 from './tap-591-600/tap-592'
import tap593 from './tap-591-600/tap-593'
import tap594 from './tap-591-600/tap-594'
import tap595 from './tap-591-600/tap-595'
import tap596 from './tap-591-600/tap-596'
import tap597 from './tap-591-600/tap-597'
import tap598 from './tap-591-600/tap-598'
import tap599 from './tap-591-600/tap-599'
import tap600 from './tap-591-600/tap-600'

export default createReadingBook(
  {
    slug: 'tinh-do-dai-kinh-giai-dien-nghia-quyen-20',
    title: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa – Quyển 20',
    excerpt: 'Pháp sư Tịnh Không giảng Tịnh Độ Đại Kinh Giải Diễn Nghĩa, tập 571–600, tại Hồng Kông tháng 9/2011; Hạnh Chơn, Minh Tuệ, Liên Hải và Hạnh Giải chuyển ngữ.',
    description: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa – Quyển 20: tập 571–600 trong 600 tập pháp sư Tịnh Không giảng Đại Thừa Vô Lượng Thọ Kinh Giải của lão cư sĩ Hoàng Niệm Tổ, tại Hồng Kông tháng 9/2011. Hạnh Chơn, Minh Tuệ, Liên Hải và Hạnh Giải chuyển ngữ; Bình Minh, Minh Tâm và Nguyên Tâm biên tập.',
    thumbnail: '/images/courses/tinh-do-dai-kinh-giai-dien-nghia.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['kinh-vo-luong-tho', 'tinh-do', 'phap-su-tinh-khong'],
    createdAt: '2026-12-29',
  },
  [
    {
      slug: 'tap-571-580',
      title: 'Tập 571 – 580',
      chapters: [tap571, tap572, tap573, tap574, tap575, tap576, tap577, tap578, tap579, tap580],
    },
    {
      slug: 'tap-581-590',
      title: 'Tập 581 – 590',
      chapters: [tap581, tap582, tap583, tap584, tap585, tap586, tap587, tap588, tap589, tap590],
    },
    {
      slug: 'tap-591-600',
      title: 'Tập 591 – 600',
      chapters: [tap591, tap592, tap593, tap594, tap595, tap596, tap597, tap598, tap599, tap600],
    },
  ],
)
