import { createReadingBook } from '../reading-book'
import tap151 from './tap-151-160/tap-151'
import tap152 from './tap-151-160/tap-152'
import tap153 from './tap-151-160/tap-153'
import tap154 from './tap-151-160/tap-154'
import tap155 from './tap-151-160/tap-155'
import tap156 from './tap-151-160/tap-156'
import tap157 from './tap-151-160/tap-157'
import tap158 from './tap-151-160/tap-158'
import tap159 from './tap-151-160/tap-159'
import tap160 from './tap-151-160/tap-160'
import tap161 from './tap-161-170/tap-161'
import tap162 from './tap-161-170/tap-162'
import tap163 from './tap-161-170/tap-163'
import tap164 from './tap-161-170/tap-164'
import tap165 from './tap-161-170/tap-165'
import tap166 from './tap-161-170/tap-166'
import tap167 from './tap-161-170/tap-167'
import tap168 from './tap-161-170/tap-168'
import tap169 from './tap-161-170/tap-169'
import tap170 from './tap-161-170/tap-170'
import tap171 from './tap-171-180/tap-171'
import tap172 from './tap-171-180/tap-172'
import tap173 from './tap-171-180/tap-173'
import tap174 from './tap-171-180/tap-174'
import tap175 from './tap-171-180/tap-175'
import tap176 from './tap-171-180/tap-176'
import tap177 from './tap-171-180/tap-177'
import tap178 from './tap-171-180/tap-178'
import tap179 from './tap-171-180/tap-179'
import tap180 from './tap-171-180/tap-180'

export default createReadingBook(
  {
    slug: 'tinh-do-dai-kinh-giai-dien-nghia-quyen-6',
    title: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa – Quyển 6',
    excerpt: 'Pháp sư Tịnh Không giảng Tịnh Độ Đại Kinh Giải Diễn Nghĩa, tập 151–180, tại Hồng Kông từ tháng 9 đến tháng 10/2010; Liên Hải và Hạnh Chơn chuyển ngữ.',
    description: 'Tịnh Độ Đại Kinh Giải Diễn Nghĩa – Quyển 6: tập 151–180 trong 600 tập pháp sư Tịnh Không giảng Đại Thừa Vô Lượng Thọ Kinh Giải của lão cư sĩ Hoàng Niệm Tổ, tại Hồng Kông từ tháng 9 đến tháng 10/2010. Liên Hải và Hạnh Chơn chuyển ngữ; Minh Tâm và Bình Minh biên tập.',
    thumbnail: '/images/courses/tinh-do-dai-kinh-giai-dien-nghia.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['kinh-vo-luong-tho', 'tinh-do', 'phap-su-tinh-khong'],
    createdAt: '2026-12-29',
  },
  [
    {
      slug: 'tap-151-160',
      title: 'Tập 151 – 160',
      chapters: [tap151, tap152, tap153, tap154, tap155, tap156, tap157, tap158, tap159, tap160],
    },
    {
      slug: 'tap-161-170',
      title: 'Tập 161 – 170',
      chapters: [tap161, tap162, tap163, tap164, tap165, tap166, tap167, tap168, tap169, tap170],
    },
    {
      slug: 'tap-171-180',
      title: 'Tập 171 – 180',
      chapters: [tap171, tap172, tap173, tap174, tap175, tap176, tap177, tap178, tap179, tap180],
    },
  ],
)
