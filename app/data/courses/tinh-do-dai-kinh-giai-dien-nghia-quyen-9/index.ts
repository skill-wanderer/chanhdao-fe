import { createReadingBook } from '../reading-book'
import tap241 from './tap-241-250/tap-241'
import tap242 from './tap-241-250/tap-242'
import tap243 from './tap-241-250/tap-243'
import tap244 from './tap-241-250/tap-244'
import tap245 from './tap-241-250/tap-245'
import tap246 from './tap-241-250/tap-246'
import tap247 from './tap-241-250/tap-247'
import tap248 from './tap-241-250/tap-248'
import tap249 from './tap-241-250/tap-249'
import tap250 from './tap-241-250/tap-250'
import tap251 from './tap-251-260/tap-251'
import tap252 from './tap-251-260/tap-252'
import tap253 from './tap-251-260/tap-253'
import tap254 from './tap-251-260/tap-254'
import tap255 from './tap-251-260/tap-255'
import tap256 from './tap-251-260/tap-256'
import tap257 from './tap-251-260/tap-257'
import tap258 from './tap-251-260/tap-258'
import tap259 from './tap-251-260/tap-259'
import tap260 from './tap-251-260/tap-260'
import tap261 from './tap-261-270/tap-261'
import tap262 from './tap-261-270/tap-262'
import tap263 from './tap-261-270/tap-263'
import tap264 from './tap-261-270/tap-264'
import tap265 from './tap-261-270/tap-265'
import tap266 from './tap-261-270/tap-266'
import tap267 from './tap-261-270/tap-267'
import tap268 from './tap-261-270/tap-268'
import tap269 from './tap-261-270/tap-269'
import tap270 from './tap-261-270/tap-270'

export default createReadingBook(
  {
    slug: 'tinh-do-dai-kinh-giai-dien-nghia-quyen-9',
    title: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa – Quyển 9',
    excerpt: 'Pháp sư Tịnh Không giảng Tịnh Độ Đại Kinh Giải Diễn Nghĩa, tập 241–270, tại Úc Châu từ tháng 1 đến tháng 2/2011; Hạnh Chơn và Liên Hải chuyển ngữ.',
    description: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa – Quyển 9: tập 241–270 trong 600 tập pháp sư Tịnh Không giảng Đại Thừa Vô Lượng Thọ Kinh Giải của lão cư sĩ Hoàng Niệm Tổ, tại Úc Châu từ tháng 1 đến tháng 2/2011. Hạnh Chơn và Liên Hải chuyển ngữ; Bình Minh và Minh Tâm biên tập.',
    thumbnail: '/images/courses/tinh-do-dai-kinh-giai-dien-nghia.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['kinh-vo-luong-tho', 'tinh-do', 'phap-su-tinh-khong'],
    createdAt: '2026-12-29',
  },
  [
    {
      slug: 'tap-241-250',
      title: 'Tập 241 – 250',
      chapters: [tap241, tap242, tap243, tap244, tap245, tap246, tap247, tap248, tap249, tap250],
    },
    {
      slug: 'tap-251-260',
      title: 'Tập 251 – 260',
      chapters: [tap251, tap252, tap253, tap254, tap255, tap256, tap257, tap258, tap259, tap260],
    },
    {
      slug: 'tap-261-270',
      title: 'Tập 261 – 270',
      chapters: [tap261, tap262, tap263, tap264, tap265, tap266, tap267, tap268, tap269, tap270],
    },
  ],
)
