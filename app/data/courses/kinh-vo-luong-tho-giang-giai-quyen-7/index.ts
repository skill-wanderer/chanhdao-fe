import { createVolume } from '../kinh-vo-luong-tho-giang-giai'
import keKhaiKinh from './mo-dau/ke-khai-kinh'
import tap119 from './giang-giai/tap-119'
import tap120 from './giang-giai/tap-120'
import tap121 from './giang-giai/tap-121'
import tap122 from './giang-giai/tap-122'
import tap123 from './giang-giai/tap-123'
import tap124 from './giang-giai/tap-124'
import tap125 from './giang-giai/tap-125'
import tap126 from './giang-giai/tap-126'
import tap127 from './giang-giai/tap-127'
import tap128 from './giang-giai/tap-128'
import tap129 from './giang-giai/tap-129'
import tap130 from './giang-giai/tap-130'
import tap131 from './giang-giai/tap-131'
import tap132 from './giang-giai/tap-132'
import tap133 from './giang-giai/tap-133'
import tap134 from './giang-giai/tap-134'
import tap135 from './giang-giai/tap-135'
import tap136 from './giang-giai/tap-136'
import tap137 from './giang-giai/tap-137'
import tap138 from './giang-giai/tap-138'
import tap139 from './giang-giai/tap-139'
import tap140 from './giang-giai/tap-140'
import keHoiHuong from './ket-thuc/ke-hoi-huong'
import muoiCongDucNiemPhat from './ket-thuc/muoi-cong-duc-niem-phat'

export default createVolume(
  7,
  'Tập 119–140. Ba nguyện Mười Niệm Ắt Sanh, Văn Danh Phát Tâm và Lâm Chung Tiếp Dẫn trong phẩm Phát Đại Thệ Nguyện.',
  [
    {
      slug: 'mo-dau',
      title: 'Mở đầu',
      chapters: [
        keKhaiKinh,
      ],
    },
    {
      slug: 'giang-giai',
      title: 'Tập 119–140',
      chapters: [
        tap119,
        tap120,
        tap121,
        tap122,
        tap123,
        tap124,
        tap125,
        tap126,
        tap127,
        tap128,
        tap129,
        tap130,
        tap131,
        tap132,
        tap133,
        tap134,
        tap135,
        tap136,
        tap137,
        tap138,
        tap139,
        tap140,
      ],
    },
    {
      slug: 'ket-thuc',
      title: 'Hồi hướng và công đức',
      chapters: [
        keHoiHuong,
        muoiCongDucNiemPhat,
      ],
    },
  ],
)
