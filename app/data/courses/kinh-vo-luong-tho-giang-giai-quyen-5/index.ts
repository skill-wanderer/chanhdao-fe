import { createVolume } from '../kinh-vo-luong-tho-giang-giai'
import keKhaiKinh from './mo-dau/ke-khai-kinh'
import tap79 from './giang-giai/tap-79'
import tap80 from './giang-giai/tap-80'
import tap81 from './giang-giai/tap-81'
import tap82 from './giang-giai/tap-82'
import tap83 from './giang-giai/tap-83'
import tap84 from './giang-giai/tap-84'
import tap85 from './giang-giai/tap-85'
import tap86 from './giang-giai/tap-86'
import tap87 from './giang-giai/tap-87'
import tap88 from './giang-giai/tap-88'
import tap89 from './giang-giai/tap-89'
import tap90 from './giang-giai/tap-90'
import tap91 from './giang-giai/tap-91'
import tap92 from './giang-giai/tap-92'
import tap93 from './giang-giai/tap-93'
import tap94 from './giang-giai/tap-94'
import tap95 from './giang-giai/tap-95'
import tap96 from './giang-giai/tap-96'
import tap97 from './giang-giai/tap-97'
import tap98 from './giang-giai/tap-98'
import tap99 from './giang-giai/tap-99'
import tap100 from './giang-giai/tap-100'
import keHoiHuong from './ket-thuc/ke-hoi-huong'
import muoiCongDucNiemPhat from './ket-thuc/muoi-cong-duc-niem-phat'

export default createVolume(
  5,
  'Tập 79–100. Phần tiếp theo của phẩm Pháp Tạng Nhân Địa và phẩm Chí Tâm Tinh Tấn.',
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
      title: 'Tập 79–100',
      chapters: [
        tap79,
        tap80,
        tap81,
        tap82,
        tap83,
        tap84,
        tap85,
        tap86,
        tap87,
        tap88,
        tap89,
        tap90,
        tap91,
        tap92,
        tap93,
        tap94,
        tap95,
        tap96,
        tap97,
        tap98,
        tap99,
        tap100,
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
