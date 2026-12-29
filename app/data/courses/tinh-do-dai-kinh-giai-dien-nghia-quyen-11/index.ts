import { createReadingBook } from '../reading-book'
import tap301 from './tap-301-310/tap-301'
import tap302 from './tap-301-310/tap-302'
import tap303 from './tap-301-310/tap-303'
import tap304 from './tap-301-310/tap-304'
import tap305 from './tap-301-310/tap-305'
import tap306 from './tap-301-310/tap-306'
import tap307 from './tap-301-310/tap-307'
import tap308 from './tap-301-310/tap-308'
import tap309 from './tap-301-310/tap-309'
import tap310 from './tap-301-310/tap-310'
import tap311 from './tap-311-320/tap-311'
import tap312 from './tap-311-320/tap-312'
import tap313 from './tap-311-320/tap-313'
import tap314 from './tap-311-320/tap-314'
import tap315 from './tap-311-320/tap-315'
import tap316 from './tap-311-320/tap-316'
import tap317 from './tap-311-320/tap-317'
import tap318 from './tap-311-320/tap-318'
import tap319 from './tap-311-320/tap-319'
import tap320 from './tap-311-320/tap-320'
import tap321 from './tap-321-330/tap-321'
import tap322 from './tap-321-330/tap-322'
import tap323 from './tap-321-330/tap-323'
import tap324 from './tap-321-330/tap-324'
import tap325 from './tap-321-330/tap-325'
import tap326 from './tap-321-330/tap-326'
import tap327 from './tap-321-330/tap-327'
import tap328 from './tap-321-330/tap-328'
import tap329 from './tap-321-330/tap-329'
import tap330 from './tap-321-330/tap-330'

export default createReadingBook(
  {
    slug: 'tinh-do-dai-kinh-giai-dien-nghia-quyen-11',
    title: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa – Quyển 11',
    excerpt: 'Pháp sư Tịnh Không giảng Tịnh Độ Đại Kinh Giải Diễn Nghĩa, tập 301–330, tại Úc Châu từ tháng 2 đến tháng 3/2011; Hạnh Chơn và Nguyên Thanh chuyển ngữ.',
    description: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa – Quyển 11: tập 301–330 trong 600 tập pháp sư Tịnh Không giảng Đại Thừa Vô Lượng Thọ Kinh Giải của lão cư sĩ Hoàng Niệm Tổ, tại Úc Châu từ tháng 2 đến tháng 3/2011. Hạnh Chơn và Nguyên Thanh chuyển ngữ; Bình Minh và Minh Tâm biên tập.',
    thumbnail: '/images/courses/tinh-do-dai-kinh-giai-dien-nghia.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['kinh-vo-luong-tho', 'tinh-do', 'phap-su-tinh-khong'],
    createdAt: '2026-12-29',
  },
  [
    {
      slug: 'tap-301-310',
      title: 'Tập 301 – 310',
      chapters: [tap301, tap302, tap303, tap304, tap305, tap306, tap307, tap308, tap309, tap310],
    },
    {
      slug: 'tap-311-320',
      title: 'Tập 311 – 320',
      chapters: [tap311, tap312, tap313, tap314, tap315, tap316, tap317, tap318, tap319, tap320],
    },
    {
      slug: 'tap-321-330',
      title: 'Tập 321 – 330',
      chapters: [tap321, tap322, tap323, tap324, tap325, tap326, tap327, tap328, tap329, tap330],
    },
  ],
)
