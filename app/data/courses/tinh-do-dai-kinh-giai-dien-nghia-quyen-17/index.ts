import { createReadingBook } from '../reading-book'
import tap481 from './tap-481-490/tap-481'
import tap482 from './tap-481-490/tap-482'
import tap483 from './tap-481-490/tap-483'
import tap484 from './tap-481-490/tap-484'
import tap485 from './tap-481-490/tap-485'
import tap486 from './tap-481-490/tap-486'
import tap487 from './tap-481-490/tap-487'
import tap488 from './tap-481-490/tap-488'
import tap489 from './tap-481-490/tap-489'
import tap490 from './tap-481-490/tap-490'
import tap491 from './tap-491-500/tap-491'
import tap492 from './tap-491-500/tap-492'
import tap493 from './tap-491-500/tap-493'
import tap494 from './tap-491-500/tap-494'
import tap495 from './tap-491-500/tap-495'
import tap496 from './tap-491-500/tap-496'
import tap497 from './tap-491-500/tap-497'
import tap498 from './tap-491-500/tap-498'
import tap499 from './tap-491-500/tap-499'
import tap500 from './tap-491-500/tap-500'
import tap501 from './tap-501-510/tap-501'
import tap502 from './tap-501-510/tap-502'
import tap503 from './tap-501-510/tap-503'
import tap504 from './tap-501-510/tap-504'
import tap505 from './tap-501-510/tap-505'
import tap506 from './tap-501-510/tap-506'
import tap507 from './tap-501-510/tap-507'
import tap508 from './tap-501-510/tap-508'
import tap509 from './tap-501-510/tap-509'
import tap510 from './tap-501-510/tap-510'

export default createReadingBook(
  {
    slug: 'tinh-do-dai-kinh-giai-dien-nghia-quyen-17',
    title: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa – Quyển 17',
    excerpt: 'Pháp sư Tịnh Không giảng Tịnh Độ Đại Kinh Giải Diễn Nghĩa, tập 481–510, tại Hồng Kông tháng 7/2011; Hạnh Chơn, Võ Mai Hoa, Liên Hải, Minh Tuệ và Trần Thị Giang Hiền chuyển ngữ.',
    description: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa – Quyển 17: tập 481–510 trong 600 tập pháp sư Tịnh Không giảng Đại Thừa Vô Lượng Thọ Kinh Giải của lão cư sĩ Hoàng Niệm Tổ, tại Hồng Kông tháng 7/2011. Hạnh Chơn, Võ Mai Hoa, Liên Hải, Minh Tuệ và Trần Thị Giang Hiền chuyển ngữ; Bình Minh, Minh Tâm và Nguyên Tâm biên tập.',
    thumbnail: '/images/courses/tinh-do-dai-kinh-giai-dien-nghia.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['kinh-vo-luong-tho', 'tinh-do', 'phap-su-tinh-khong'],
    createdAt: '2026-12-29',
  },
  [
    {
      slug: 'tap-481-490',
      title: 'Tập 481 – 490',
      chapters: [tap481, tap482, tap483, tap484, tap485, tap486, tap487, tap488, tap489, tap490],
    },
    {
      slug: 'tap-491-500',
      title: 'Tập 491 – 500',
      chapters: [tap491, tap492, tap493, tap494, tap495, tap496, tap497, tap498, tap499, tap500],
    },
    {
      slug: 'tap-501-510',
      title: 'Tập 501 – 510',
      chapters: [tap501, tap502, tap503, tap504, tap505, tap506, tap507, tap508, tap509, tap510],
    },
  ],
)
