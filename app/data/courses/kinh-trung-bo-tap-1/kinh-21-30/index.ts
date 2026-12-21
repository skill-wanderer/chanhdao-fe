import type { Module } from '~/types/course'

import kinh21ViDuCaiCua from './kinh-21-vi-du-cai-cua'
import kinh22ViDuConRan from './kinh-22-vi-du-con-ran'
import kinh23GoMoi from './kinh-23-go-moi'
import kinh24TramXe from './kinh-24-tram-xe'
import kinh25BayMoi from './kinh-25-bay-moi'
import kinh26ThanhCau from './kinh-26-thanh-cau'
import kinh27TieuKinhDuDauChanVoi from './kinh-27-tieu-kinh-du-dau-chan-voi'
import kinh28DaiKinhDuDauChanVoi from './kinh-28-dai-kinh-du-dau-chan-voi'
import kinh29DaiKinhThiDuLoiCay from './kinh-29-dai-kinh-thi-du-loi-cay'
import kinh30TieuKinhDuLoiCay from './kinh-30-tieu-kinh-du-loi-cay'

const moduleData: Module = {
  id: 'module-kinh-trung-bo-tap-1-kinh-21-30',
  slug: 'kinh-21-30',
  title: 'Kinh 21 – 30',
  order: 4,
  lessons: [
    kinh21ViDuCaiCua,
    kinh22ViDuConRan,
    kinh23GoMoi,
    kinh24TramXe,
    kinh25BayMoi,
    kinh26ThanhCau,
    kinh27TieuKinhDuDauChanVoi,
    kinh28DaiKinhDuDauChanVoi,
    kinh29DaiKinhThiDuLoiCay,
    kinh30TieuKinhDuLoiCay,
  ],
}

export default moduleData
