import { createVolume } from '../kinh-vo-luong-tho-giang-giai'
import keKhaiKinh from './mo-dau/ke-khai-kinh'
import tap21 from './giang-giai/tap-21'
import tap22 from './giang-giai/tap-22'
import tap23 from './giang-giai/tap-23'
import tap24 from './giang-giai/tap-24'
import tap25 from './giang-giai/tap-25'
import tap26 from './giang-giai/tap-26'
import tap27 from './giang-giai/tap-27'
import tap28 from './giang-giai/tap-28'
import tap29 from './giang-giai/tap-29'
import tap30 from './giang-giai/tap-30'
import tap31 from './giang-giai/tap-31'
import tap32 from './giang-giai/tap-32'
import tap33 from './giang-giai/tap-33'
import tap34 from './giang-giai/tap-34'
import tap35 from './giang-giai/tap-35'
import tap36 from './giang-giai/tap-36'
import tap37 from './giang-giai/tap-37'
import tap38 from './giang-giai/tap-38'
import tap39 from './giang-giai/tap-39'
import tap40 from './giang-giai/tap-40'
import tap41 from './giang-giai/tap-41'
import tap42a from './giang-giai/tap-42a'
import keHoiHuong from './ket-thuc/ke-hoi-huong'
import muoiCongDucNiemPhat from './ket-thuc/muoi-cong-duc-niem-phat'

export default createVolume(
  2,
  'Tập 21–42A. Ý nghĩa ngày lễ Phật Đản và sáu đại nguyện còn lại của Bồ Tát Phổ Hiền, từ Tùy hỷ công đức đến Phổ giai hồi hướng.',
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
      title: 'Tập 21–42A',
      chapters: [
        tap21,
        tap22,
        tap23,
        tap24,
        tap25,
        tap26,
        tap27,
        tap28,
        tap29,
        tap30,
        tap31,
        tap32,
        tap33,
        tap34,
        tap35,
        tap36,
        tap37,
        tap38,
        tap39,
        tap40,
        tap41,
        tap42a,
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
