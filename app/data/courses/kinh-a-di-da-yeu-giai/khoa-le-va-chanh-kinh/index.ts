import type { Module } from '~/types/course'

import bai3KhoaLeTinhDo from './bai-3-khoa-le-tinh-do'
import bai4PhatNoiKinhADiDa from './bai-4-phat-noi-kinh-a-di-da'
import bai5NghiThucSauKinh from './bai-5-nghi-thuc-sau-kinh'

const moduleData: Module = {
  id: 'module-kinh-a-di-da-yeu-giai-khoa-le-va-chanh-kinh',
  slug: 'khoa-le-va-chanh-kinh',
  title: 'Khóa lễ Tịnh độ và Chánh kinh',
  order: 2,
  lessons: [
    bai3KhoaLeTinhDo,
    bai4PhatNoiKinhADiDa,
    bai5NghiThucSauKinh,
  ],
}

export default moduleData
