import { createReadingBook } from '../reading-book'
import tap31 from './tap-31-40/tap-31'
import tap32 from './tap-31-40/tap-32'
import tap33 from './tap-31-40/tap-33'
import tap34 from './tap-31-40/tap-34'
import tap35 from './tap-31-40/tap-35'
import tap36 from './tap-31-40/tap-36'
import tap37 from './tap-31-40/tap-37'
import tap38 from './tap-31-40/tap-38'
import tap39 from './tap-31-40/tap-39'
import tap40 from './tap-31-40/tap-40'
import tap41 from './tap-41-50/tap-41'
import tap42 from './tap-41-50/tap-42'
import tap43 from './tap-41-50/tap-43'
import tap44 from './tap-41-50/tap-44'
import tap45 from './tap-41-50/tap-45'
import tap46 from './tap-41-50/tap-46'
import tap47 from './tap-41-50/tap-47'
import tap48 from './tap-41-50/tap-48'
import tap49 from './tap-41-50/tap-49'
import tap50 from './tap-41-50/tap-50'
import tap51 from './tap-51-60/tap-51'
import tap52 from './tap-51-60/tap-52'
import tap53 from './tap-51-60/tap-53'
import tap54 from './tap-51-60/tap-54'
import tap55 from './tap-51-60/tap-55'
import tap56 from './tap-51-60/tap-56'
import tap57 from './tap-51-60/tap-57'
import tap58 from './tap-51-60/tap-58'
import tap59 from './tap-51-60/tap-59'
import tap60 from './tap-51-60/tap-60'

export default createReadingBook(
  {
    slug: 'tinh-do-dai-kinh-giai-dien-nghia-quyen-2',
    title: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa – Quyển 2',
    excerpt: 'Pháp sư Tịnh Không giảng Tịnh Độ Đại Kinh Giải Diễn Nghĩa, tập 31–60, tại Úc Châu và Hồng Kông từ tháng 5 đến tháng 6/2010; Tử Hà chuyển ngữ.',
    description: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa – Quyển 2: tập 31–60 trong 600 tập pháp sư Tịnh Không giảng Đại Thừa Vô Lượng Thọ Kinh Giải của lão cư sĩ Hoàng Niệm Tổ, tại Úc Châu và Hồng Kông từ tháng 5 đến tháng 6/2010. Tử Hà chuyển ngữ; Bình Minh biên tập.',
    thumbnail: '/images/courses/tinh-do-dai-kinh-giai-dien-nghia.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['kinh-vo-luong-tho', 'tinh-do', 'phap-su-tinh-khong'],
    createdAt: '2026-12-29',
  },
  [
    {
      slug: 'tap-31-40',
      title: 'Tập 31 – 40',
      chapters: [tap31, tap32, tap33, tap34, tap35, tap36, tap37, tap38, tap39, tap40],
    },
    {
      slug: 'tap-41-50',
      title: 'Tập 41 – 50',
      chapters: [tap41, tap42, tap43, tap44, tap45, tap46, tap47, tap48, tap49, tap50],
    },
    {
      slug: 'tap-51-60',
      title: 'Tập 51 – 60',
      chapters: [tap51, tap52, tap53, tap54, tap55, tap56, tap57, tap58, tap59, tap60],
    },
  ],
)
