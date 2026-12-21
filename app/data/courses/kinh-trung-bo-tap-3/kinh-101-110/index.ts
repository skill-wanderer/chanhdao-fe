import type { Module } from '~/types/course'

import kinh101Devadaha from './kinh-101-devadaha'
import kinh102NamVaBa from './kinh-102-nam-va-ba'
import kinh103NghiNhuTheNao from './kinh-103-nghi-nhu-the-nao'
import kinh104LangSama from './kinh-104-lang-sama'
import kinh105ThienTinh from './kinh-105-thien-tinh'
import kinh106BatDongLoiIch from './kinh-106-bat-dong-loi-ich'
import kinh107GanakaMoggallana from './kinh-107-ganaka-moggallana'
import kinh108GopakaMoggallana from './kinh-108-gopaka-moggallana'
import kinh109DaiKinhManNguyet from './kinh-109-dai-kinh-man-nguyet'
import kinh110TieuKinhManNguyet from './kinh-110-tieu-kinh-man-nguyet'

const moduleData: Module = {
  id: 'module-kinh-trung-bo-tap-3-kinh-101-110',
  slug: 'kinh-101-110',
  title: 'Kinh 101 – 110',
  order: 1,
  lessons: [
    kinh101Devadaha,
    kinh102NamVaBa,
    kinh103NghiNhuTheNao,
    kinh104LangSama,
    kinh105ThienTinh,
    kinh106BatDongLoiIch,
    kinh107GanakaMoggallana,
    kinh108GopakaMoggallana,
    kinh109DaiKinhManNguyet,
    kinh110TieuKinhManNguyet,
  ],
}

export default moduleData
