import { createReadingBook } from '../reading-book'
import tap271 from './tap-271-280/tap-271'
import tap272 from './tap-271-280/tap-272'
import tap273 from './tap-271-280/tap-273'
import tap274 from './tap-271-280/tap-274'
import tap275 from './tap-271-280/tap-275'
import tap276 from './tap-271-280/tap-276'
import tap277 from './tap-271-280/tap-277'
import tap278 from './tap-271-280/tap-278'
import tap279 from './tap-271-280/tap-279'
import tap280 from './tap-271-280/tap-280'
import tap281 from './tap-281-290/tap-281'
import tap282 from './tap-281-290/tap-282'
import tap283 from './tap-281-290/tap-283'
import tap284 from './tap-281-290/tap-284'
import tap285 from './tap-281-290/tap-285'
import tap286 from './tap-281-290/tap-286'
import tap287 from './tap-281-290/tap-287'
import tap288 from './tap-281-290/tap-288'
import tap289 from './tap-281-290/tap-289'
import tap290 from './tap-281-290/tap-290'
import tap291 from './tap-291-300/tap-291'
import tap292 from './tap-291-300/tap-292'
import tap293 from './tap-291-300/tap-293'
import tap294 from './tap-291-300/tap-294'
import tap295 from './tap-291-300/tap-295'
import tap296 from './tap-291-300/tap-296'
import tap297 from './tap-291-300/tap-297'
import tap298 from './tap-291-300/tap-298'
import tap299 from './tap-291-300/tap-299'
import tap300 from './tap-291-300/tap-300'

export default createReadingBook(
  {
    slug: 'tinh-do-dai-kinh-giai-dien-nghia-quyen-10',
    title: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa – Quyển 10',
    excerpt: 'Pháp sư Tịnh Không giảng Tịnh Độ Đại Kinh Giải Diễn Nghĩa, tập 271–300, tại Úc Châu tháng 2/2011; Hạnh Chơn, Liên Hải và Vạn Chơn chuyển ngữ.',
    description: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa – Quyển 10: tập 271–300 trong 600 tập pháp sư Tịnh Không giảng Đại Thừa Vô Lượng Thọ Kinh Giải của lão cư sĩ Hoàng Niệm Tổ, tại Úc Châu tháng 2/2011. Hạnh Chơn, Liên Hải và Vạn Chơn chuyển ngữ; Minh Tâm và Bình Minh biên tập.',
    thumbnail: '/images/courses/tinh-do-dai-kinh-giai-dien-nghia.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['kinh-vo-luong-tho', 'tinh-do', 'phap-su-tinh-khong'],
    createdAt: '2026-12-29',
  },
  [
    {
      slug: 'tap-271-280',
      title: 'Tập 271 – 280',
      chapters: [tap271, tap272, tap273, tap274, tap275, tap276, tap277, tap278, tap279, tap280],
    },
    {
      slug: 'tap-281-290',
      title: 'Tập 281 – 290',
      chapters: [tap281, tap282, tap283, tap284, tap285, tap286, tap287, tap288, tap289, tap290],
    },
    {
      slug: 'tap-291-300',
      title: 'Tập 291 – 300',
      chapters: [tap291, tap292, tap293, tap294, tap295, tap296, tap297, tap298, tap299, tap300],
    },
  ],
)
