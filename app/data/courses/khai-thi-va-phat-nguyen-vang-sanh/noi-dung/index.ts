import type { Module } from '~/types/course'

import bai1 from './bai-1-khai-thi'
import bai2 from './bai-2-phat-nguyen-va-niem-phat-cau-vang-sanh'

const moduleData: Module = {
  id: 'module-khai-thi-va-phat-nguyen-vang-sanh-noi-dung',
  slug: 'noi-dung',
  title: 'Nội dung',
  order: 1,
  lessons: [
    bai1,
    bai2,
  ],
}

export default moduleData
