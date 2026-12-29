import { createReadingBook } from '../reading-book'
import tap361 from './tap-361-370/tap-361'
import tap362 from './tap-361-370/tap-362'
import tap363 from './tap-361-370/tap-363'
import tap364 from './tap-361-370/tap-364'
import tap365 from './tap-361-370/tap-365'
import tap366 from './tap-361-370/tap-366'
import tap367 from './tap-361-370/tap-367'
import tap368 from './tap-361-370/tap-368'
import tap369 from './tap-361-370/tap-369'
import tap370 from './tap-361-370/tap-370'
import tap371 from './tap-371-380/tap-371'
import tap372 from './tap-371-380/tap-372'
import tap373 from './tap-371-380/tap-373'
import tap374 from './tap-371-380/tap-374'
import tap375 from './tap-371-380/tap-375'
import tap376 from './tap-371-380/tap-376'
import tap377 from './tap-371-380/tap-377'
import tap378 from './tap-371-380/tap-378'
import tap379 from './tap-371-380/tap-379'
import tap380 from './tap-371-380/tap-380'
import tap381 from './tap-381-390/tap-381'
import tap382 from './tap-381-390/tap-382'
import tap383 from './tap-381-390/tap-383'
import tap384 from './tap-381-390/tap-384'
import tap385 from './tap-381-390/tap-385'
import tap386 from './tap-381-390/tap-386'
import tap387 from './tap-381-390/tap-387'
import tap388 from './tap-381-390/tap-388'
import tap389 from './tap-381-390/tap-389'
import tap390 from './tap-381-390/tap-390'

export default createReadingBook(
  {
    slug: 'tinh-do-dai-kinh-giai-dien-nghia-quyen-13',
    title: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa – Quyển 13',
    excerpt: 'Pháp sư Tịnh Không giảng Tịnh Độ Đại Kinh Giải Diễn Nghĩa, tập 361–390, tại Úc Châu và Hồng Kông từ tháng 4 đến tháng 5/2011; Hạnh Chơn, Nguyên Thanh, Trung Tấn, Lý Hương và Minh Tuệ chuyển ngữ.',
    description: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa – Quyển 13: tập 361–390 trong 600 tập pháp sư Tịnh Không giảng Đại Thừa Vô Lượng Thọ Kinh Giải của lão cư sĩ Hoàng Niệm Tổ, tại Úc Châu và Hồng Kông từ tháng 4 đến tháng 5/2011. Hạnh Chơn, Nguyên Thanh, Trung Tấn, Lý Hương và Minh Tuệ chuyển ngữ; Bình Minh và Minh Tâm biên tập.',
    thumbnail: '/images/courses/tinh-do-dai-kinh-giai-dien-nghia.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['kinh-vo-luong-tho', 'tinh-do', 'phap-su-tinh-khong'],
    createdAt: '2026-12-29',
  },
  [
    {
      slug: 'tap-361-370',
      title: 'Tập 361 – 370',
      chapters: [tap361, tap362, tap363, tap364, tap365, tap366, tap367, tap368, tap369, tap370],
    },
    {
      slug: 'tap-371-380',
      title: 'Tập 371 – 380',
      chapters: [tap371, tap372, tap373, tap374, tap375, tap376, tap377, tap378, tap379, tap380],
    },
    {
      slug: 'tap-381-390',
      title: 'Tập 381 – 390',
      chapters: [tap381, tap382, tap383, tap384, tap385, tap386, tap387, tap388, tap389, tap390],
    },
  ],
)
