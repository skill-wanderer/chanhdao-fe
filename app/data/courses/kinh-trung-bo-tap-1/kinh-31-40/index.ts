import type { Module } from '~/types/course'

import kinh31TieuKinhRungSungBo from './kinh-31-tieu-kinh-rung-sung-bo'
import kinh32DaiKinhRungSungBo from './kinh-32-dai-kinh-rung-sung-bo'
import kinh33DaiKinhNguoiChanBo from './kinh-33-dai-kinh-nguoi-chan-bo'
import kinh34TieuKinhNguoiChanBo from './kinh-34-tieu-kinh-nguoi-chan-bo'
import kinh35TieuKinhSaccaka from './kinh-35-tieu-kinh-saccaka'
import kinh36DaiKinhSaccaka from './kinh-36-dai-kinh-saccaka'
import kinh37TieuKinhDoanTanAi from './kinh-37-tieu-kinh-doan-tan-ai'
import kinh38DaiKinhDoanTanAi from './kinh-38-dai-kinh-doan-tan-ai'
import kinh39DaiKinhXomNgua from './kinh-39-dai-kinh-xom-ngua'
import kinh40TieuKinhXomNgua from './kinh-40-tieu-kinh-xom-ngua'

const moduleData: Module = {
  id: 'module-kinh-trung-bo-tap-1-kinh-31-40',
  slug: 'kinh-31-40',
  title: 'Kinh 31 – 40',
  order: 5,
  lessons: [
    kinh31TieuKinhRungSungBo,
    kinh32DaiKinhRungSungBo,
    kinh33DaiKinhNguoiChanBo,
    kinh34TieuKinhNguoiChanBo,
    kinh35TieuKinhSaccaka,
    kinh36DaiKinhSaccaka,
    kinh37TieuKinhDoanTanAi,
    kinh38DaiKinhDoanTanAi,
    kinh39DaiKinhXomNgua,
    kinh40TieuKinhXomNgua,
  ],
}

export default moduleData
