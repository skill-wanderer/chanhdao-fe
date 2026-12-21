import type { Module } from '~/types/course'

import kinh41Saleyyaka from './kinh-41-saleyyaka'
import kinh42Veranjaka from './kinh-42-veranjaka'
import kinh43DaiKinhPhuongQuang from './kinh-43-dai-kinh-phuong-quang'
import kinh44TieuKinhPhuongQuang from './kinh-44-tieu-kinh-phuong-quang'
import kinh45TieuKinhPhapHanh from './kinh-45-tieu-kinh-phap-hanh'
import kinh46DaiKinhPhapHanh from './kinh-46-dai-kinh-phap-hanh'
import kinh47TuSat from './kinh-47-tu-sat'
import kinh48Kosambiya from './kinh-48-kosambiya'
import kinh49PhamThienCauThinh from './kinh-49-pham-thien-cau-thinh'
import kinh50HangMa from './kinh-50-hang-ma'

const moduleData: Module = {
  id: 'module-kinh-trung-bo-tap-1-kinh-41-50',
  slug: 'kinh-41-50',
  title: 'Kinh 41 – 50',
  order: 6,
  lessons: [
    kinh41Saleyyaka,
    kinh42Veranjaka,
    kinh43DaiKinhPhuongQuang,
    kinh44TieuKinhPhuongQuang,
    kinh45TieuKinhPhapHanh,
    kinh46DaiKinhPhapHanh,
    kinh47TuSat,
    kinh48Kosambiya,
    kinh49PhamThienCauThinh,
    kinh50HangMa,
  ],
}

export default moduleData
