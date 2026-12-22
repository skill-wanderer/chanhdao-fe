import { createVolume } from '../kinh-vo-luong-tho-giang-giai'
import keKhaiKinh from './mo-dau/ke-khai-kinh'
import tap141 from './giang-giai/tap-141'
import tap142 from './giang-giai/tap-142'
import tap143 from './giang-giai/tap-143'
import tap144 from './giang-giai/tap-144'
import tap145 from './giang-giai/tap-145'
import tap146 from './giang-giai/tap-146'
import tap147 from './giang-giai/tap-147'
import tap148 from './giang-giai/tap-148'
import tap149 from './giang-giai/tap-149'
import tap150 from './giang-giai/tap-150'
import tap151 from './giang-giai/tap-151'
import tap152 from './giang-giai/tap-152'
import tap153 from './giang-giai/tap-153'
import tap154 from './giang-giai/tap-154'
import tap155 from './giang-giai/tap-155'
import tap156 from './giang-giai/tap-156'
import tap157 from './giang-giai/tap-157'
import tap158 from './giang-giai/tap-158'
import tap159 from './giang-giai/tap-159'
import tap160 from './giang-giai/tap-160'
import keHoiHuong from './ket-thuc/ke-hoi-huong'
import muoiCongDucNiemPhat from './ket-thuc/muoi-cong-duc-niem-phat'

export default createVolume(
  8,
  'Tập 141–160. Phẩm Phát Đại Thệ Nguyện, gồm các lời nguyện về sám hối, hoa sen hóa sanh và giáo hóa tùy duyên.',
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
      title: 'Tập 141–160',
      chapters: [
        tap141,
        tap142,
        tap143,
        tap144,
        tap145,
        tap146,
        tap147,
        tap148,
        tap149,
        tap150,
        tap151,
        tap152,
        tap153,
        tap154,
        tap155,
        tap156,
        tap157,
        tap158,
        tap159,
        tap160,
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
