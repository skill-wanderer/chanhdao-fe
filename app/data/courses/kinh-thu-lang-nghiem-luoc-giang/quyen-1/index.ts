import type { Module } from '~/types/course'

import bai3DeMucKinhVaPhanTua from './bai-3-de-muc-kinh-va-phan-tua'
import bai4GanHoiCaiTam from './bai-4-gan-hoi-cai-tam'
import bai5ChiRoTinhThayPhan1 from './bai-5-chi-ro-tinh-thay-phan-1'

const moduleData: Module = {
  id: 'module-kinh-thu-lang-nghiem-luoc-giang-quyen-1',
  slug: 'quyen-1',
  title: 'Quyển Nhất',
  order: 2,
  lessons: [
    bai3DeMucKinhVaPhanTua,
    bai4GanHoiCaiTam,
    bai5ChiRoTinhThayPhan1,
  ],
}

export default moduleData
