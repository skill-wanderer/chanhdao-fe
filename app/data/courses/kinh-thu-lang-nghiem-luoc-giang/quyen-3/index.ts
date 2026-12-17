import type { Module } from '~/types/course'

import bai11ThuSauNhap from './bai-11-thu-sau-nhap'
import bai12ThuMuoiHaiXu from './bai-12-thu-muoi-hai-xu'
import bai13ThuMuoiTamGioi from './bai-13-thu-muoi-tam-gioi'
import bai14ThuBayDai from './bai-14-thu-bay-dai'
import bai15GiacNgoVaPhatNguyen from './bai-15-giac-ngo-va-phat-nguyen'

const moduleData: Module = {
  id: 'module-kinh-thu-lang-nghiem-luoc-giang-quyen-3',
  slug: 'quyen-3',
  title: 'Quyển Ba',
  order: 4,
  lessons: [
    bai11ThuSauNhap,
    bai12ThuMuoiHaiXu,
    bai13ThuMuoiTamGioi,
    bai14ThuBayDai,
    bai15GiacNgoVaPhatNguyen,
  ],
}

export default moduleData
