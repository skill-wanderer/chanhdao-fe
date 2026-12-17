import type { Module } from '~/types/course'

import bai1TieuSu from './bai-1-tieu-su'
import bai2LoiNoiDau from './bai-2-loi-noi-dau'

const moduleData: Module = {
  id: 'module-kinh-thu-lang-nghiem-luoc-giang-mo-dau',
  slug: 'mo-dau',
  title: 'Mở đầu',
  order: 1,
  lessons: [
    bai1TieuSu,
    bai2LoiNoiDau,
  ],
}

export default moduleData
