import type { Module } from '~/types/course'

import bai1LoiNgo from './bai-1-loi-ngo'
import bai2LoiNoiDau from './bai-2-loi-noi-dau'

const moduleData: Module = {
  id: 'module-nhung-diem-thiet-yeu-mo-dau',
  slug: 'mo-dau',
  title: 'Mở đầu',
  order: 1,
  lessons: [
    bai1LoiNgo,
    bai2LoiNoiDau,
  ],
}

export default moduleData
