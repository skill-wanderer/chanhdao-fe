import type { Module } from '~/types/course'

import bai1 from './bai-1-muon-vang-sanh-co-may-dieu-kien'

const moduleData: Module = {
  id: 'module-muon-vang-sanh-co-may-dieu-kien-noi-dung',
  slug: 'noi-dung',
  title: 'Nội dung',
  order: 1,
  lessons: [
    bai1,
  ],
}

export default moduleData
