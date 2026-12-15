import type { Module } from '~/types/course'

import bai1TieuSu from './bai-1-tieu-su'
import bai2LoiNguoiDich from './bai-2-loi-nguoi-dich'

const moduleData: Module = {
  id: 'module-kinh-a-di-da-yeu-giai-mo-dau',
  slug: 'mo-dau',
  title: 'Mở đầu',
  order: 1,
  lessons: [
    bai1TieuSu,
    bai2LoiNguoiDich,
  ],
}

export default moduleData
