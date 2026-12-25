import { createReadingBook } from '../reading-book'
import tap50 from './lia-noi-tho-ac/tap-50'
import tap51 from './lia-noi-tho-ac/tap-51'
import tap52 from './lia-noi-tho-ac/tap-52'
import tap53 from './lia-noi-tho-ac/tap-53'
import tap54 from './lia-noi-theu-det/tap-54'
import tap55 from './lia-noi-theu-det/tap-55'
import tap56 from './lia-tham-duc/tap-56'
import tap57 from './lia-tham-duc/tap-57'
import tap58 from './lia-tham-duc/tap-58'
import tap59 from './lia-tham-duc/tap-59'
import tap60 from './lia-tham-duc/tap-60'
import tap61 from './lia-tham-duc/tap-61'
import tap62 from './lia-tham-duc/tap-62'
import tap63 from './lia-san-gian/tap-63'
import tap64 from './lia-san-gian/tap-64'
import tap65 from './lia-san-gian/tap-65'
import tap66 from './lia-san-gian/tap-66'
import tap67 from './lia-san-gian/tap-67'
import tap68 from './lia-san-gian/tap-68'
import tap69 from './lia-san-gian/tap-69'
import tap70 from './lia-san-gian/tap-70'
import tap71 from './lia-ta-kien/tap-71'
import tap72 from './lia-ta-kien/tap-72'
import tap73 from './lia-ta-kien/tap-73'
import tap74 from './lia-ta-kien/tap-74'
import tap75 from './lia-ta-kien/tap-75'
import tap76 from './lia-ta-kien/tap-76'
import tap77 from './lia-ta-kien/tap-77'
import tap78 from './hanh-bo-thi/tap-78'
import tap79 from './hanh-bo-thi/tap-79'
import tap80 from './hanh-bo-thi/tap-80'
import tap81 from './hanh-bo-thi/tap-81'
import tap82 from './hanh-bo-thi/tap-82'
import tap83 from './hanh-bo-thi/tap-83'
import tap84 from './hanh-bo-thi/tap-84'
import tap85 from './hanh-bo-thi/tap-85'
import tap86 from './luc-do/tap-86'
import tap87 from './luc-do/tap-87'
import tap88 from './luc-do/tap-88'
import tap89 from './luc-do/tap-89'
import tap90 from './luc-do/tap-90'
import tap91 from './tu-vo-luong-tam/tap-91'
import tap92 from './tu-vo-luong-tam/tap-92'
import tap93 from './tu-vo-luong-tam/tap-93'
import tap94 from './tu-vo-luong-tam/tap-94'
import tap95 from './tu-nhiep/tap-95'
import tap96 from './tu-nhiep/tap-96'
import tap97 from './tu-nhiep/tap-97'
import tap98 from './tu-nhiep/tap-98'
import tap99 from './tu-nhiep/tap-99'

export default createReadingBook(
  {
    slug: 'thap-thien-nghiep-dao-kinh-giang-ky-quyen-2',
    title: 'Thập Thiện Nghiệp Đạo Kinh Giảng Ký – Quyển 2',
    excerpt: 'Tập 50–99: lìa nói thô ác, thêu dệt, tham dục, sân giận, tà kiến; hành bố thí; sáu độ, bốn tâm vô lượng và bốn pháp nhiếp trang nghiêm.',
    description: 'Pháp sư Tịnh Không giảng Kinh Thập Thiện Nghiệp Đạo tại Tịnh tông Học hội Singapore, quyển 2 trong bộ 3 quyển, Pháp Âm Tuyên Lưu Việt dịch, Minh Trí chủ biên và hiệu đính.',
    thumbnail: '/images/courses/thap-thien-nghiep-dao-kinh-giang-ky-quyen-2.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['thap-thien', 'tinh-do', 'phap-su-tinh-khong'],
    createdAt: '2026-12-25',
  },
  [
    {
      slug: 'lia-noi-tho-ac',
      title: 'Lìa nói thô ác thì được thành tựu tám loại tịnh nghiệp',
      chapters: [tap50, tap51, tap52, tap53],
    },
    {
      slug: 'lia-noi-theu-det',
      title: 'Lìa nói thêu dệt thì được thành tựu ba thứ quyết định',
      chapters: [tap54, tap55],
    },
    {
      slug: 'lia-tham-duc',
      title: 'Lìa tham dục thì được thành tựu năm loại tự tại',
      chapters: [tap56, tap57, tap58, tap59, tap60, tap61, tap62],
    },
    {
      slug: 'lia-san-gian',
      title: 'Lìa sân giận thì được tám loại tâm pháp hỷ duyệt',
      chapters: [tap63, tap64, tap65, tap66, tap67, tap68, tap69, tap70],
    },
    {
      slug: 'lia-ta-kien',
      title: 'Lìa tà kiến thì được thành tựu mười pháp công đức',
      chapters: [tap71, tap72, tap73, tap74, tap75, tap76, tap77],
    },
    {
      slug: 'hanh-bo-thi',
      title: 'Lìa mười ác mà hành bố thí',
      chapters: [tap78, tap79, tap80, tap81, tap82, tap83, tap84, tap85],
    },
    {
      slug: 'luc-do',
      title: 'Lục độ trang nghiêm',
      chapters: [tap86, tap87, tap88, tap89, tap90],
    },
    {
      slug: 'tu-vo-luong-tam',
      title: 'Tứ vô lượng tâm trang nghiêm',
      chapters: [tap91, tap92, tap93, tap94],
    },
    {
      slug: 'tu-nhiep',
      title: 'Tứ nhiếp trang nghiêm',
      chapters: [tap95, tap96, tap97, tap98, tap99],
    },
  ],
)
