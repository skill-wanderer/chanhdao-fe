import { createVolume } from '../kinh-vo-luong-tho-giang-giai'
import keKhaiKinh from './mo-dau/ke-khai-kinh'
import tap101 from './giang-giai/tap-101'
import tap102 from './giang-giai/tap-102'
import tap103 from './giang-giai/tap-103'
import tap104 from './giang-giai/tap-104'
import tap105 from './giang-giai/tap-105'
import tap106 from './giang-giai/tap-106'
import tap107 from './giang-giai/tap-107'
import tap108 from './giang-giai/tap-108'
import tap109 from './giang-giai/tap-109'
import tap110 from './giang-giai/tap-110'
import tap111 from './giang-giai/tap-111'
import tap112 from './giang-giai/tap-112'
import tap113 from './giang-giai/tap-113'
import tap114 from './giang-giai/tap-114'
import tap115 from './giang-giai/tap-115'
import tap116 from './giang-giai/tap-116'
import tap117 from './giang-giai/tap-117'
import tap118 from './giang-giai/tap-118'
import keHoiHuong from './ket-thuc/ke-hoi-huong'
import muoiCongDucNiemPhat from './ket-thuc/muoi-cong-duc-niem-phat'

export default createVolume(
  6,
  'Tập 101–118. Phẩm Phát Đại Thệ Nguyện, từ nguyện thứ nhất đến nguyện thứ mười bảy.',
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
      title: 'Tập 101–118',
      chapters: [
        tap101,
        tap102,
        tap103,
        tap104,
        tap105,
        tap106,
        tap107,
        tap108,
        tap109,
        tap110,
        tap111,
        tap112,
        tap113,
        tap114,
        tap115,
        tap116,
        tap117,
        tap118,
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
