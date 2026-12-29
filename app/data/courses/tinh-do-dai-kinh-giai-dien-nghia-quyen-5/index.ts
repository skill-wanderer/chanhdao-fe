import { createReadingBook } from '../reading-book'
import tap121 from './tap-121-130/tap-121'
import tap122 from './tap-121-130/tap-122'
import tap123 from './tap-121-130/tap-123'
import tap124 from './tap-121-130/tap-124'
import tap125 from './tap-121-130/tap-125'
import tap126 from './tap-121-130/tap-126'
import tap127 from './tap-121-130/tap-127'
import tap128 from './tap-121-130/tap-128'
import tap129 from './tap-121-130/tap-129'
import tap130 from './tap-121-130/tap-130'
import tap131 from './tap-131-140/tap-131'
import tap132 from './tap-131-140/tap-132'
import tap133 from './tap-131-140/tap-133'
import tap134 from './tap-131-140/tap-134'
import tap135 from './tap-131-140/tap-135'
import tap136 from './tap-131-140/tap-136'
import tap137 from './tap-131-140/tap-137'
import tap138 from './tap-131-140/tap-138'
import tap139 from './tap-131-140/tap-139'
import tap140 from './tap-131-140/tap-140'
import tap141 from './tap-141-150/tap-141'
import tap142 from './tap-141-150/tap-142'
import tap143 from './tap-141-150/tap-143'
import tap144 from './tap-141-150/tap-144'
import tap145 from './tap-141-150/tap-145'
import tap146 from './tap-141-150/tap-146'
import tap147 from './tap-141-150/tap-147'
import tap148 from './tap-141-150/tap-148'
import tap149 from './tap-141-150/tap-149'
import tap150 from './tap-141-150/tap-150'

export default createReadingBook(
  {
    slug: 'tinh-do-dai-kinh-giai-dien-nghia-quyen-5',
    title: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa – Quyển 5',
    excerpt: 'Pháp sư Tịnh Không giảng Tịnh Độ Đại Kinh Giải Diễn Nghĩa, tập 121–150, tại Hồng Kông từ tháng 8 đến tháng 9/2010; Như Hòa và Hạnh Chơn chuyển ngữ.',
    description: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa – Quyển 5: tập 121–150 trong 600 tập pháp sư Tịnh Không giảng Đại Thừa Vô Lượng Thọ Kinh Giải của lão cư sĩ Hoàng Niệm Tổ, tại Hồng Kông từ tháng 8 đến tháng 9/2010. Như Hòa và Hạnh Chơn chuyển ngữ; Bình Minh và Minh Tâm biên tập.',
    thumbnail: '/images/courses/tinh-do-dai-kinh-giai-dien-nghia.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['kinh-vo-luong-tho', 'tinh-do', 'phap-su-tinh-khong'],
    createdAt: '2026-12-29',
  },
  [
    {
      slug: 'tap-121-130',
      title: 'Tập 121 – 130',
      chapters: [tap121, tap122, tap123, tap124, tap125, tap126, tap127, tap128, tap129, tap130],
    },
    {
      slug: 'tap-131-140',
      title: 'Tập 131 – 140',
      chapters: [tap131, tap132, tap133, tap134, tap135, tap136, tap137, tap138, tap139, tap140],
    },
    {
      slug: 'tap-141-150',
      title: 'Tập 141 – 150',
      chapters: [tap141, tap142, tap143, tap144, tap145, tap146, tap147, tap148, tap149, tap150],
    },
  ],
)
