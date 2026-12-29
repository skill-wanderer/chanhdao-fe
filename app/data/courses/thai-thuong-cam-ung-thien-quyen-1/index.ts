import { createReadingBook } from '../reading-book'
import tap1 from './tap-1-16/tap-1'
import tap2 from './tap-1-16/tap-2'
import tap3 from './tap-1-16/tap-3'
import tap4 from './tap-1-16/tap-4'
import tap5 from './tap-1-16/tap-5'
import tap6 from './tap-1-16/tap-6'
import tap7 from './tap-1-16/tap-7'
import tap8 from './tap-1-16/tap-8'
import tap9 from './tap-1-16/tap-9'
import tap10 from './tap-1-16/tap-10'
import tap11 from './tap-1-16/tap-11'
import tap12 from './tap-1-16/tap-12'
import tap13 from './tap-1-16/tap-13'
import tap14 from './tap-1-16/tap-14'
import tap15 from './tap-1-16/tap-15'
import tap16 from './tap-1-16/tap-16'
import tap17 from './tap-17-32/tap-17'
import tap18 from './tap-17-32/tap-18'
import tap19 from './tap-17-32/tap-19'
import tap20 from './tap-17-32/tap-20'
import tap21 from './tap-17-32/tap-21'
import tap22 from './tap-17-32/tap-22'
import tap23 from './tap-17-32/tap-23'
import tap24 from './tap-17-32/tap-24'
import tap25 from './tap-17-32/tap-25'
import tap26 from './tap-17-32/tap-26'
import tap27 from './tap-17-32/tap-27'
import tap28 from './tap-17-32/tap-28'
import tap29 from './tap-17-32/tap-29'
import tap30 from './tap-17-32/tap-30'
import tap31 from './tap-17-32/tap-31'
import tap32 from './tap-17-32/tap-32'
import tap33 from './tap-33-48/tap-33'
import tap34 from './tap-33-48/tap-34'
import tap35 from './tap-33-48/tap-35'
import tap36 from './tap-33-48/tap-36'
import tap37 from './tap-33-48/tap-37'
import tap38 from './tap-33-48/tap-38'
import tap39 from './tap-33-48/tap-39'
import tap40 from './tap-33-48/tap-40'
import tap41 from './tap-33-48/tap-41'
import tap42 from './tap-33-48/tap-42'
import tap43 from './tap-33-48/tap-43'
import tap44 from './tap-33-48/tap-44'
import tap45 from './tap-33-48/tap-45'
import tap46 from './tap-33-48/tap-46'
import tap47 from './tap-33-48/tap-47'
import tap48 from './tap-33-48/tap-48'
import tap49 from './tap-49-64/tap-49'
import tap50 from './tap-49-64/tap-50'
import tap51 from './tap-49-64/tap-51'
import tap52 from './tap-49-64/tap-52'
import tap53 from './tap-49-64/tap-53'
import tap54 from './tap-49-64/tap-54'
import tap55 from './tap-49-64/tap-55'
import tap56 from './tap-49-64/tap-56'
import tap57 from './tap-49-64/tap-57'
import tap58 from './tap-49-64/tap-58'
import tap59 from './tap-49-64/tap-59'
import tap60 from './tap-49-64/tap-60'
import tap61 from './tap-49-64/tap-61'
import tap62 from './tap-49-64/tap-62'
import tap63 from './tap-49-64/tap-63'
import tap64 from './tap-49-64/tap-64'

export default createReadingBook(
  {
    slug: 'thai-thuong-cam-ung-thien-quyen-1',
    title: 'Thái Thượng Cảm Ứng Thiên Giảng Giải – Quyển 1',
    excerpt: 'Pháp sư Tịnh Không giảng Thái Thượng Cảm Ứng Thiên, tập 1–64.',
    description: 'Thái Thượng Cảm Ứng Thiên Giảng Giải – Quyển 1: tập 1–64 trong 128 buổi giảng của pháp sư Tịnh Không về Thái Thượng Cảm Ứng Thiên, bài văn dạy nhân quả thiện ác mà Ấn Quang đại sư đề xướng.',
    thumbnail: '/images/courses/thai-thuong-cam-ung-thien.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['nhan-qua', 'phap-su-tinh-khong'],
    createdAt: '2026-12-29',
  },
  [
    {
      slug: 'tap-1-16',
      title: 'Tập 1 – 16',
      chapters: [tap1, tap2, tap3, tap4, tap5, tap6, tap7, tap8, tap9, tap10, tap11, tap12, tap13, tap14, tap15, tap16],
    },
    {
      slug: 'tap-17-32',
      title: 'Tập 17 – 32',
      chapters: [tap17, tap18, tap19, tap20, tap21, tap22, tap23, tap24, tap25, tap26, tap27, tap28, tap29, tap30, tap31, tap32],
    },
    {
      slug: 'tap-33-48',
      title: 'Tập 33 – 48',
      chapters: [tap33, tap34, tap35, tap36, tap37, tap38, tap39, tap40, tap41, tap42, tap43, tap44, tap45, tap46, tap47, tap48],
    },
    {
      slug: 'tap-49-64',
      title: 'Tập 49 – 64',
      chapters: [tap49, tap50, tap51, tap52, tap53, tap54, tap55, tap56, tap57, tap58, tap59, tap60, tap61, tap62, tap63, tap64],
    },
  ],
)
