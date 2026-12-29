import { createReadingBook } from '../reading-book'
import tap76 from './phan-11/tap-76'
import tap77 from './phan-11/tap-77'
import tap78 from './phan-11/tap-78'
import tap79 from './phan-11/tap-79'
import tap80 from './phan-11/tap-80'
import tap81 from './phan-11/tap-81'
import tap82 from './phan-12/tap-82'
import tap83 from './phan-12/tap-83'
import tap84 from './phan-12/tap-84'
import tap85 from './phan-12/tap-85'
import tap86 from './phan-12/tap-86'
import tap87 from './phan-12/tap-87'
import tap88 from './phan-12/tap-88'
import tap89 from './phan-12/tap-89'
import tap90 from './phan-12/tap-90'
import tap91 from './phan-12/tap-91'
import tap92 from './phan-12/tap-92'
import tap93 from './phan-12/tap-93'
import tap94 from './phan-12/tap-94'
import tap95 from './phan-13/tap-95'
import tap96 from './phan-13/tap-96'
import tap97 from './phan-13/tap-97'
import tap98 from './phan-13/tap-98'
import tap99 from './phan-13/tap-99'
import tap100 from './phan-13/tap-100'

export default createReadingBook(
  {
    slug: 'tinh-do-dai-kinh-giai-dien-nghia-phap-am-quyen-4',
    title: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa (Pháp Âm Tuyên Lưu) – Quyển 4',
    excerpt: 'Pháp sư Tịnh Không giảng Tịnh Độ Đại Kinh Giải Diễn Nghĩa, tập 76–100, từ tháng 7 đến tháng 8/2010; Ban biên dịch Pháp Âm Tuyên Lưu chuyển ngữ.',
    description: 'Bản dịch của Ban biên dịch Pháp Âm Tuyên Lưu, tập 76–100 của bộ Tịnh Độ Đại Kinh Giải Diễn Nghĩa, giảng tại Hồng Kông và Malaysia từ tháng 7 đến tháng 8/2010. Gồm các phần: Giải thích đề kinh; Phẩm 1: Pháp hội thánh chúng; Phẩm 2: Đức tuân Phổ Hiền.',
    thumbnail: '/images/courses/tinh-do-dai-kinh-giai-dien-nghia-phap-am.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['kinh-vo-luong-tho', 'tinh-do', 'phap-su-tinh-khong'],
    createdAt: '2026-12-29',
  },
  [
    {
      slug: 'phan-11',
      title: 'Giải thích đề kinh',
      chapters: [tap76, tap77, tap78, tap79, tap80, tap81],
    },
    {
      slug: 'phan-12',
      title: 'Phẩm 1: Pháp hội thánh chúng',
      chapters: [tap82, tap83, tap84, tap85, tap86, tap87, tap88, tap89, tap90, tap91, tap92, tap93, tap94],
    },
    {
      slug: 'phan-13',
      title: 'Phẩm 2: Đức tuân Phổ Hiền',
      chapters: [tap95, tap96, tap97, tap98, tap99, tap100],
    },
  ],
)
