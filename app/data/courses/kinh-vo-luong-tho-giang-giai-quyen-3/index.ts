import { createVolume } from '../kinh-vo-luong-tho-giang-giai'
import keKhaiKinh from './mo-dau/ke-khai-kinh'
import tap42b from './giang-giai/tap-42b'
import tap43 from './giang-giai/tap-43'
import tap44 from './giang-giai/tap-44'
import tap45 from './giang-giai/tap-45'
import tap46 from './giang-giai/tap-46'
import tap47 from './giang-giai/tap-47'
import tap48 from './giang-giai/tap-48'
import tap49 from './giang-giai/tap-49'
import tap50 from './giang-giai/tap-50'
import tap51 from './giang-giai/tap-51'
import tap52 from './giang-giai/tap-52'
import tap53 from './giang-giai/tap-53'
import tap54 from './giang-giai/tap-54'
import tap55 from './giang-giai/tap-55'
import tap56 from './giang-giai/tap-56'
import tap57 from './giang-giai/tap-57'
import tap58 from './giang-giai/tap-58'
import tap59a from './giang-giai/tap-59a'
import keHoiHuong from './ket-thuc/ke-hoi-huong'
import muoiCongDucNiemPhat from './ket-thuc/muoi-cong-duc-niem-phat'

export default createVolume(
  3,
  'Tập 42B–59A. Phẩm Đức Tuân Phổ Hiền và phẩm Đại Giáo Duyên Khởi.',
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
      title: 'Tập 42B–59A',
      chapters: [
        tap42b,
        tap43,
        tap44,
        tap45,
        tap46,
        tap47,
        tap48,
        tap49,
        tap50,
        tap51,
        tap52,
        tap53,
        tap54,
        tap55,
        tap56,
        tap57,
        tap58,
        tap59a,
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
