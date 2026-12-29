import { createReadingBook } from '../reading-book'
import tap211 from './tap-211-220/tap-211'
import tap212 from './tap-211-220/tap-212'
import tap213 from './tap-211-220/tap-213'
import tap214 from './tap-211-220/tap-214'
import tap215 from './tap-211-220/tap-215'
import tap216 from './tap-211-220/tap-216'
import tap217 from './tap-211-220/tap-217'
import tap218 from './tap-211-220/tap-218'
import tap219 from './tap-211-220/tap-219'
import tap220 from './tap-211-220/tap-220'
import tap221 from './tap-221-230/tap-221'
import tap222 from './tap-221-230/tap-222'
import tap223 from './tap-221-230/tap-223'
import tap224 from './tap-221-230/tap-224'
import tap225 from './tap-221-230/tap-225'
import tap226 from './tap-221-230/tap-226'
import tap227 from './tap-221-230/tap-227'
import tap228 from './tap-221-230/tap-228'
import tap229 from './tap-221-230/tap-229'
import tap230 from './tap-221-230/tap-230'
import tap231 from './tap-231-240/tap-231'
import tap232 from './tap-231-240/tap-232'
import tap233 from './tap-231-240/tap-233'
import tap234 from './tap-231-240/tap-234'
import tap235 from './tap-231-240/tap-235'
import tap236 from './tap-231-240/tap-236'
import tap237 from './tap-231-240/tap-237'
import tap238 from './tap-231-240/tap-238'
import tap239 from './tap-231-240/tap-239'
import tap240 from './tap-231-240/tap-240'

export default createReadingBook(
  {
    slug: 'tinh-do-dai-kinh-giai-dien-nghia-quyen-8',
    title: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa – Quyển 8',
    excerpt: 'Pháp sư Tịnh Không giảng Tịnh Độ Đại Kinh Giải Diễn Nghĩa, tập 211–240, tại Hồng Kông, Malaysia và Úc Châu từ tháng 12/2010 đến tháng 1/2011; Hạnh Chơn và Liên Hải chuyển ngữ.',
    description: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa – Quyển 8: tập 211–240 trong 600 tập pháp sư Tịnh Không giảng Đại Thừa Vô Lượng Thọ Kinh Giải của lão cư sĩ Hoàng Niệm Tổ, tại Hồng Kông, Malaysia và Úc Châu từ tháng 12/2010 đến tháng 1/2011. Hạnh Chơn và Liên Hải chuyển ngữ; Minh Tâm và Bình Minh biên tập.',
    thumbnail: '/images/courses/tinh-do-dai-kinh-giai-dien-nghia.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['kinh-vo-luong-tho', 'tinh-do', 'phap-su-tinh-khong'],
    createdAt: '2026-12-29',
  },
  [
    {
      slug: 'tap-211-220',
      title: 'Tập 211 – 220',
      chapters: [tap211, tap212, tap213, tap214, tap215, tap216, tap217, tap218, tap219, tap220],
    },
    {
      slug: 'tap-221-230',
      title: 'Tập 221 – 230',
      chapters: [tap221, tap222, tap223, tap224, tap225, tap226, tap227, tap228, tap229, tap230],
    },
    {
      slug: 'tap-231-240',
      title: 'Tập 231 – 240',
      chapters: [tap231, tap232, tap233, tap234, tap235, tap236, tap237, tap238, tap239, tap240],
    },
  ],
)
