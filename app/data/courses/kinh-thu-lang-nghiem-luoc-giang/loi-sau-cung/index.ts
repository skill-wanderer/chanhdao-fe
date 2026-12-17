import type { Module } from '~/types/course'

import bai48LoiSauCung from './bai-48-loi-sau-cung'

const moduleData: Module = {
  id: 'module-kinh-thu-lang-nghiem-luoc-giang-loi-sau-cung',
  slug: 'loi-sau-cung',
  title: 'Lời sau cùng',
  order: 12,
  lessons: [
    bai48LoiSauCung,
  ],
}

export default moduleData
