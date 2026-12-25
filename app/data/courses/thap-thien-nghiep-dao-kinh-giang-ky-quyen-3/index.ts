import { createReadingBook } from '../reading-book'
import tap100 from './niem-xu/tap-100'
import tap101 from './niem-xu/tap-101'
import tap102 from './niem-xu/tap-102'
import tap103 from './niem-xu/tap-103'
import tap104 from './niem-xu/tap-104'
import tap105 from './chanh-can/tap-105'
import tap106 from './chanh-can/tap-106'
import tap107 from './than-tuc/tap-107'
import tap108 from './than-tuc/tap-108'
import tap109 from './than-tuc/tap-109'
import tap110 from './ngu-can/tap-110'
import tap111 from './ngu-can/tap-111'
import tap112 from './ngu-can/tap-112'
import tap113 from './ngu-can/tap-113'
import tap114 from './ngu-can/tap-114'
import tap115 from './noi-dien-nghien-hoc/tap-115'
import tap116 from './noi-dien-nghien-hoc/tap-116'
import tap117 from './noi-dien-nghien-hoc/tap-117'
import tap118 from './noi-dien-nghien-hoc/tap-118'
import tap119 from './noi-dien-nghien-hoc/tap-119'
import tap120 from './ngu-luc/tap-120'
import tap121 from './ngu-luc/tap-121'
import tap122 from './ngu-luc/tap-122'
import tap123 from './giac-chi/tap-123'
import tap124 from './giac-chi/tap-124'
import tap125 from './giac-chi/tap-125'
import tap126 from './giac-chi/tap-126'
import tap127 from './giac-chi/tap-127'
import tap128 from './giac-chi/tap-128'
import tap129 from './giac-chi/tap-129'
import tap130 from './chanh-dao/tap-130'
import tap131 from './chanh-dao/tap-131'
import tap132 from './chanh-dao/tap-132'
import tap133 from './chanh-dao/tap-133'
import tap134 from './chanh-dao/tap-134'
import tap135 from './chanh-dao/tap-135'
import tap136 from './chanh-dao/tap-136'
import tap137 from './chanh-dao/tap-137'
import tap138 from './chi-quan/tap-138'
import tap139 from './chi-quan/tap-139'
import tap140 from './chi-quan/tap-140'
import tap141 from './chi-quan/tap-141'
import tap142 from './chi-quan/tap-142'
import tap143 from './phuong-tien/tap-143'
import tap144 from './thap-luc/tap-144'
import tap145 from './thap-luc/tap-145'
import tap146 from './thap-luc/tap-146'
import tap147 from './thap-luc/tap-147'
import tap148 from './thap-luc/tap-148'
import tap149 from './thap-luc/tap-149'
import tinhYeuPhapThapNiem from './phu-luc/tinh-yeu-phap-thap-niem'
import loiThua from './phu-luc/loi-thua'
import tinhYeuThucHanhPhapThi from './phu-luc/tinh-yeu-thuc-hanh-phap-thi'

export default createReadingBook(
  {
    slug: 'thap-thien-nghiep-dao-kinh-giang-ky-quyen-3',
    title: 'Thập Thiện Nghiệp Đạo Kinh Giảng Ký – Quyển 3',
    excerpt: 'Tập 100–149: ba mươi bảy phẩm trợ đạo, chỉ quán, phương tiện và công đức Phật quả; phụ đính Nội điển nghiên học yếu lĩnh.',
    description: 'Pháp sư Tịnh Không giảng Kinh Thập Thiện Nghiệp Đạo tại Tịnh tông Học hội Singapore, quyển 3 trong bộ 3 quyển, Pháp Âm Tuyên Lưu Việt dịch, Minh Trí chủ biên và hiệu đính.',
    thumbnail: '/images/courses/thap-thien-nghiep-dao-kinh-giang-ky-quyen-3.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['thap-thien', 'tinh-do', 'phap-su-tinh-khong'],
    createdAt: '2026-12-25',
  },
  [
    {
      slug: 'niem-xu',
      title: 'Niệm xứ trang nghiêm',
      chapters: [tap100, tap101, tap102, tap103, tap104],
    },
    {
      slug: 'chanh-can',
      title: 'Chánh cần trang nghiêm',
      chapters: [tap105, tap106],
    },
    {
      slug: 'than-tuc',
      title: 'Thần túc trang nghiêm',
      chapters: [tap107, tap108, tap109],
    },
    {
      slug: 'ngu-can',
      title: 'Ngũ căn trang nghiêm',
      chapters: [tap110, tap111, tap112, tap113, tap114],
    },
    {
      slug: 'noi-dien-nghien-hoc',
      title: 'Phụ đính: Nội điển nghiên học yếu lĩnh',
      chapters: [tap115, tap116, tap117, tap118, tap119],
    },
    {
      slug: 'ngu-luc',
      title: 'Ngũ lực trang nghiêm',
      chapters: [tap120, tap121, tap122],
    },
    {
      slug: 'giac-chi',
      title: 'Giác chi trang nghiêm',
      chapters: [tap123, tap124, tap125, tap126, tap127, tap128, tap129],
    },
    {
      slug: 'chanh-dao',
      title: 'Chánh đạo trang nghiêm',
      chapters: [tap130, tap131, tap132, tap133, tap134, tap135, tap136, tap137],
    },
    {
      slug: 'chi-quan',
      title: 'Chỉ trang nghiêm, quán trang nghiêm',
      chapters: [tap138, tap139, tap140, tap141, tap142],
    },
    {
      slug: 'phuong-tien',
      title: 'Phương tiện trang nghiêm',
      chapters: [tap143],
    },
    {
      slug: 'thap-luc',
      title: 'Thập lực, tứ vô úy, mười tám pháp bất cộng',
      chapters: [tap144, tap145, tap146, tap147, tap148, tap149],
    },
    {
      slug: 'phu-luc',
      title: 'Phụ lục',
      chapters: [tinhYeuPhapThapNiem, loiThua, tinhYeuThucHanhPhapThi],
    },
  ],
)
