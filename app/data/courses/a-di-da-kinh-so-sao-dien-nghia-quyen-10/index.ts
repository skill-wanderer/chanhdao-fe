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
import tap281 from './tap-281-289/tap-281'
import tap282 from './tap-281-289/tap-282'
import tap283 from './tap-281-289/tap-283'
import tap284 from './tap-281-289/tap-284'
import tap285 from './tap-281-289/tap-285'
import tap286 from './tap-281-289/tap-286'
import tap287 from './tap-281-289/tap-287'
import tap288 from './tap-281-289/tap-288'
import tap289 from './tap-281-289/tap-289'

export default createReadingBook(
  {
    slug: 'a-di-da-kinh-so-sao-dien-nghia-quyen-10',
    title: 'A Di Đà Kinh Sớ Sao Diễn Nghĩa – Quyển 10',
    excerpt: 'Pháp sư Tịnh Không giảng Phật Thuyết A Di Đà Kinh Sớ Sao Diễn Nghĩa, tập 271–289.',
    description: 'A Di Đà Kinh Sớ Sao Diễn Nghĩa – Quyển 10: tập 271–289 trong 289 tập pháp sư Tịnh Không giảng bộ Sớ Sao Kinh A Di Đà của Liên Trì đại sư cùng phần Diễn Nghĩa của pháp sư Cổ Đức.',
    thumbnail: '/images/courses/a-di-da-kinh-so-sao-dien-nghia.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['kinh-a-di-da', 'tinh-do', 'phap-su-tinh-khong'],
    createdAt: '2026-12-29',
  },
  [
    {
      slug: 'tap-271-280',
      title: 'Tập 271 – 280',
      chapters: [tap271, tap272, tap273, tap274, tap275, tap276, tap277, tap278, tap279, tap280],
    },
    {
      slug: 'tap-281-289',
      title: 'Tập 281 – 289',
      chapters: [tap281, tap282, tap283, tap284, tap285, tap286, tap287, tap288, tap289],
    },
  ],
)
