import { createReadingBook } from '../reading-book'
import tap91 from './tap-91-100/tap-91'
import tap92 from './tap-91-100/tap-92'
import tap93 from './tap-91-100/tap-93'
import tap94 from './tap-91-100/tap-94'
import tap95 from './tap-91-100/tap-95'
import tap96 from './tap-91-100/tap-96'
import tap97 from './tap-91-100/tap-97'
import tap98 from './tap-91-100/tap-98'
import tap99 from './tap-91-100/tap-99'
import tap100 from './tap-91-100/tap-100'
import tap101 from './tap-101-110/tap-101'
import tap102 from './tap-101-110/tap-102'
import tap103 from './tap-101-110/tap-103'
import tap104 from './tap-101-110/tap-104'
import tap105 from './tap-101-110/tap-105'
import tap106 from './tap-101-110/tap-106'
import tap107 from './tap-101-110/tap-107'
import tap108 from './tap-101-110/tap-108'
import tap109 from './tap-101-110/tap-109'
import tap110 from './tap-101-110/tap-110'
import tap111 from './tap-111-120/tap-111'
import tap112 from './tap-111-120/tap-112'
import tap113 from './tap-111-120/tap-113'
import tap114 from './tap-111-120/tap-114'
import tap115 from './tap-111-120/tap-115'
import tap116 from './tap-111-120/tap-116'
import tap117 from './tap-111-120/tap-117'
import tap118 from './tap-111-120/tap-118'
import tap119 from './tap-111-120/tap-119'
import tap120 from './tap-111-120/tap-120'

export default createReadingBook(
  {
    slug: 'tinh-do-dai-kinh-giai-dien-nghia-quyen-4',
    title: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa – Quyển 4',
    excerpt: 'Pháp sư Tịnh Không giảng Tịnh Độ Đại Kinh Giải Diễn Nghĩa, tập 91–120, tại Hồng Kông và Malaysia từ tháng 7 đến tháng 8/2010; Như Hòa chuyển ngữ.',
    description: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa – Quyển 4: tập 91–120 trong 600 tập pháp sư Tịnh Không giảng Đại Thừa Vô Lượng Thọ Kinh Giải của lão cư sĩ Hoàng Niệm Tổ, tại Hồng Kông và Malaysia từ tháng 7 đến tháng 8/2010. Như Hòa chuyển ngữ.',
    thumbnail: '/images/courses/tinh-do-dai-kinh-giai-dien-nghia.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['kinh-vo-luong-tho', 'tinh-do', 'phap-su-tinh-khong'],
    createdAt: '2026-12-29',
  },
  [
    {
      slug: 'tap-91-100',
      title: 'Tập 91 – 100',
      chapters: [tap91, tap92, tap93, tap94, tap95, tap96, tap97, tap98, tap99, tap100],
    },
    {
      slug: 'tap-101-110',
      title: 'Tập 101 – 110',
      chapters: [tap101, tap102, tap103, tap104, tap105, tap106, tap107, tap108, tap109, tap110],
    },
    {
      slug: 'tap-111-120',
      title: 'Tập 111 – 120',
      chapters: [tap111, tap112, tap113, tap114, tap115, tap116, tap117, tap118, tap119, tap120],
    },
  ],
)
