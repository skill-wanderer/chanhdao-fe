import type { Module } from '~/types/course'

import kinh121TieuKhong from './kinh-121-tieu-khong'
import kinh122DaiKhong from './kinh-122-dai-khong'
import kinh123HyHuuViTangHuuPhap from './kinh-123-hy-huu-vi-tang-huu-phap'
import kinh124BacCauLa from './kinh-124-bac-cau-la'
import kinh125DieuNguDia from './kinh-125-dieu-ngu-dia'
import kinh126PhuDi from './kinh-126-phu-di'
import kinh127ANaLuat from './kinh-127-a-na-luat'
import kinh128TuyPhienNao from './kinh-128-tuy-phien-nao'
import kinh129HienNgu from './kinh-129-hien-ngu'
import kinh130ThienSu from './kinh-130-thien-su'

const moduleData: Module = {
  id: 'module-kinh-trung-bo-tap-3-kinh-121-130',
  slug: 'kinh-121-130',
  title: 'Kinh 121 – 130',
  order: 3,
  lessons: [
    kinh121TieuKhong,
    kinh122DaiKhong,
    kinh123HyHuuViTangHuuPhap,
    kinh124BacCauLa,
    kinh125DieuNguDia,
    kinh126PhuDi,
    kinh127ANaLuat,
    kinh128TuyPhienNao,
    kinh129HienNgu,
    kinh130ThienSu,
  ],
}

export default moduleData
