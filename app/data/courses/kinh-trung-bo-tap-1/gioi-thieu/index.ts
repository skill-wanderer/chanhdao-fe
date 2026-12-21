import type { Module } from '~/types/course'

import loiNoiDau from './loi-noi-dau'
import loiGioiThieu from './loi-gioi-thieu'

const moduleData: Module = {
  id: 'module-kinh-trung-bo-tap-1-gioi-thieu',
  slug: 'gioi-thieu',
  title: 'Giới thiệu Trung Bộ Kinh',
  order: 1,
  lessons: [
    loiNoiDau,
    loiGioiThieu,
  ],
}

export default moduleData
