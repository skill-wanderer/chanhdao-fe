import { createVolume } from '../kinh-vo-luong-tho-giang-giai'
import keKhaiKinh from './mo-dau/ke-khai-kinh'
import tap59b from './giang-giai/tap-59b'
import tap60 from './giang-giai/tap-60'
import tap61 from './giang-giai/tap-61'
import tap62 from './giang-giai/tap-62'
import tap63 from './giang-giai/tap-63'
import tap64 from './giang-giai/tap-64'
import tap65 from './giang-giai/tap-65'
import tap66 from './giang-giai/tap-66'
import tap67 from './giang-giai/tap-67'
import tap68 from './giang-giai/tap-68'
import tap69 from './giang-giai/tap-69'
import tap70 from './giang-giai/tap-70'
import tap71 from './giang-giai/tap-71'
import tap72 from './giang-giai/tap-72'
import tap73 from './giang-giai/tap-73'
import tap74 from './giang-giai/tap-74'
import tap75 from './giang-giai/tap-75'
import tap76 from './giang-giai/tap-76'
import tap77 from './giang-giai/tap-77'
import tap78 from './giang-giai/tap-78'
import keHoiHuong from './ket-thuc/ke-hoi-huong'
import muoiCongDucNiemPhat from './ket-thuc/muoi-cong-duc-niem-phat'

export default createVolume(
  4,
  'Tập 59B–78. Phẩm Pháp Tạng Nhân Địa và lời phát nguyện của Tỳ kheo Pháp Tạng.',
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
      title: 'Tập 59B–78',
      chapters: [
        tap59b,
        tap60,
        tap61,
        tap62,
        tap63,
        tap64,
        tap65,
        tap66,
        tap67,
        tap68,
        tap69,
        tap70,
        tap71,
        tap72,
        tap73,
        tap74,
        tap75,
        tap76,
        tap77,
        tap78,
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
