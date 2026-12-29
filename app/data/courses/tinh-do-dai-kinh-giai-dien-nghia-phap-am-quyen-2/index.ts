import { createReadingBook } from '../reading-book'
import tap26 from './phan-5/tap-26'
import tap27 from './phan-5/tap-27'
import tap28 from './phan-5/tap-28'
import tap29 from './phan-5/tap-29'
import tap30 from './phan-5/tap-30'
import tap31 from './phan-5/tap-31'
import tap32 from './phan-6/tap-32'
import tap33 from './phan-6/tap-33'
import tap34 from './phan-6/tap-34'
import tap35 from './phan-6/tap-35'
import tap36 from './phan-7/tap-36'
import tap37 from './phan-7/tap-37'
import tap38 from './phan-7/tap-38'
import tap39 from './phan-7/tap-39'
import tap40 from './phan-7/tap-40'
import tap41 from './phan-7/tap-41'
import tap42 from './phan-7/tap-42'
import tap43 from './phan-8/tap-43'
import tap44 from './phan-8/tap-44'
import tap45 from './phan-8/tap-45'
import tap46 from './phan-8/tap-46'
import tap47 from './phan-8/tap-47'
import tap48 from './phan-8/tap-48'
import tap49 from './phan-8/tap-49'
import tap50 from './phan-8/tap-50'

export default createReadingBook(
  {
    slug: 'tinh-do-dai-kinh-giai-dien-nghia-phap-am-quyen-2',
    title: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa (Pháp Âm Tuyên Lưu) – Quyển 2',
    excerpt: 'Pháp sư Tịnh Không giảng Tịnh Độ Đại Kinh Giải Diễn Nghĩa, tập 26–50, từ tháng 4 đến tháng 5/2010; Ban biên dịch Pháp Âm Tuyên Lưu chuyển ngữ.',
    description: 'Bản dịch của Ban biên dịch Pháp Âm Tuyên Lưu, tập 26–50 của bộ Tịnh Độ Đại Kinh Giải Diễn Nghĩa, giảng tại Hồng Kông và Úc Châu từ tháng 4 đến tháng 5/2010. Gồm các phần: Tông thú của kinh; Phương tiện lực dụng; Căn khí được độ; Tạng giáo sở nhiếp.',
    thumbnail: '/images/courses/tinh-do-dai-kinh-giai-dien-nghia-phap-am.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['kinh-vo-luong-tho', 'tinh-do', 'phap-su-tinh-khong'],
    createdAt: '2026-12-29',
  },
  [
    {
      slug: 'phan-5',
      title: 'Tông thú của kinh',
      chapters: [tap26, tap27, tap28, tap29, tap30, tap31],
    },
    {
      slug: 'phan-6',
      title: 'Phương tiện lực dụng',
      chapters: [tap32, tap33, tap34, tap35],
    },
    {
      slug: 'phan-7',
      title: 'Căn khí được độ',
      chapters: [tap36, tap37, tap38, tap39, tap40, tap41, tap42],
    },
    {
      slug: 'phan-8',
      title: 'Tạng giáo sở nhiếp',
      chapters: [tap43, tap44, tap45, tap46, tap47, tap48, tap49, tap50],
    },
  ],
)
