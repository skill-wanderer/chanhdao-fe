import { createReadingBook } from '../reading-book'
import tap181 from './tap-181-190/tap-181'
import tap182 from './tap-181-190/tap-182'
import tap183 from './tap-181-190/tap-183'
import tap184 from './tap-181-190/tap-184'
import tap185 from './tap-181-190/tap-185'
import tap186 from './tap-181-190/tap-186'
import tap187 from './tap-181-190/tap-187'
import tap188 from './tap-181-190/tap-188'
import tap189 from './tap-181-190/tap-189'
import tap190 from './tap-181-190/tap-190'
import tap191 from './tap-191-200/tap-191'
import tap192 from './tap-191-200/tap-192'
import tap193 from './tap-191-200/tap-193'
import tap194 from './tap-191-200/tap-194'
import tap195 from './tap-191-200/tap-195'
import tap196 from './tap-191-200/tap-196'
import tap197 from './tap-191-200/tap-197'
import tap198 from './tap-191-200/tap-198'
import tap199 from './tap-191-200/tap-199'
import tap200 from './tap-191-200/tap-200'
import tap201 from './tap-201-210/tap-201'
import tap202 from './tap-201-210/tap-202'
import tap203 from './tap-201-210/tap-203'
import tap204 from './tap-201-210/tap-204'
import tap205 from './tap-201-210/tap-205'
import tap206 from './tap-201-210/tap-206'
import tap207 from './tap-201-210/tap-207'
import tap208 from './tap-201-210/tap-208'
import tap209 from './tap-201-210/tap-209'
import tap210 from './tap-201-210/tap-210'

export default createReadingBook(
  {
    slug: 'tinh-do-dai-kinh-giai-dien-nghia-quyen-7',
    title: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa – Quyển 7',
    excerpt: 'Pháp sư Tịnh Không giảng Tịnh Độ Đại Kinh Giải Diễn Nghĩa, tập 181–210, tại Hồng Kông từ tháng 10 đến tháng 11/2010; Hạnh Chơn, Liên Hải và Minh Tiến chuyển ngữ.',
    description: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa – Quyển 7: tập 181–210 trong 600 tập pháp sư Tịnh Không giảng Đại Thừa Vô Lượng Thọ Kinh Giải của lão cư sĩ Hoàng Niệm Tổ, tại Hồng Kông từ tháng 10 đến tháng 11/2010. Hạnh Chơn, Liên Hải và Minh Tiến chuyển ngữ; Bình Minh và Minh Tâm biên tập.',
    thumbnail: '/images/courses/tinh-do-dai-kinh-giai-dien-nghia.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['kinh-vo-luong-tho', 'tinh-do', 'phap-su-tinh-khong'],
    createdAt: '2026-12-29',
  },
  [
    {
      slug: 'tap-181-190',
      title: 'Tập 181 – 190',
      chapters: [tap181, tap182, tap183, tap184, tap185, tap186, tap187, tap188, tap189, tap190],
    },
    {
      slug: 'tap-191-200',
      title: 'Tập 191 – 200',
      chapters: [tap191, tap192, tap193, tap194, tap195, tap196, tap197, tap198, tap199, tap200],
    },
    {
      slug: 'tap-201-210',
      title: 'Tập 201 – 210',
      chapters: [tap201, tap202, tap203, tap204, tap205, tap206, tap207, tap208, tap209, tap210],
    },
  ],
)
