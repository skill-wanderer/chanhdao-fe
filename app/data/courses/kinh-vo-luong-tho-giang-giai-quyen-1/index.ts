import { createVolume } from '../kinh-vo-luong-tho-giang-giai'
import keKhaiKinh from './mo-dau/ke-khai-kinh'
import gioiThieuPhapSuTinhKhong from './mo-dau/gioi-thieu-phap-su-tinh-khong'
import loiGioiThieu from './mo-dau/loi-gioi-thieu'
import tap1 from './giang-giai/tap-1'
import tap2 from './giang-giai/tap-2'
import tap3 from './giang-giai/tap-3'
import tap4 from './giang-giai/tap-4'
import tap5 from './giang-giai/tap-5'
import tap6 from './giang-giai/tap-6'
import tap7 from './giang-giai/tap-7'
import tap8 from './giang-giai/tap-8'
import tap9 from './giang-giai/tap-9'
import tap10 from './giang-giai/tap-10'
import tap11 from './giang-giai/tap-11'
import tap12 from './giang-giai/tap-12'
import tap13 from './giang-giai/tap-13'
import tap14 from './giang-giai/tap-14'
import tap15 from './giang-giai/tap-15'
import tap16 from './giang-giai/tap-16'
import tap17 from './giang-giai/tap-17'
import tap18 from './giang-giai/tap-18'
import tap19 from './giang-giai/tap-19'
import tap20 from './giang-giai/tap-20'
import keHoiHuong from './ket-thuc/ke-hoi-huong'
import muoiCongDucLayPhat from './ket-thuc/muoi-cong-duc-lay-phat'

export default createVolume(
  1,
  'Tập 1–20. Duyên khởi, đề kinh, phẩm Pháp Hội Thánh Chúng và bốn đại nguyện đầu của Bồ Tát Phổ Hiền.',
  [
    {
      slug: 'mo-dau',
      title: 'Mở đầu',
      chapters: [
        keKhaiKinh,
        gioiThieuPhapSuTinhKhong,
        loiGioiThieu,
      ],
    },
    {
      slug: 'giang-giai',
      title: 'Tập 1–20',
      chapters: [
        tap1,
        tap2,
        tap3,
        tap4,
        tap5,
        tap6,
        tap7,
        tap8,
        tap9,
        tap10,
        tap11,
        tap12,
        tap13,
        tap14,
        tap15,
        tap16,
        tap17,
        tap18,
        tap19,
        tap20,
      ],
    },
    {
      slug: 'ket-thuc',
      title: 'Hồi hướng và công đức',
      chapters: [
        keHoiHuong,
        muoiCongDucLayPhat,
      ],
    },
  ],
)
