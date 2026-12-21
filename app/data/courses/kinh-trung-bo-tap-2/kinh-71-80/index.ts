import type { Module } from '~/types/course'

import kinh71DayVacchagottaVeTamMinh from './kinh-71-day-vacchagotta-ve-tam-minh'
import kinh72DayVacchagottaVeLua from './kinh-72-day-vacchagotta-ve-lua'
import kinh73DaiKinhVacchagotta from './kinh-73-dai-kinh-vacchagotta'
import kinh74TruongTrao from './kinh-74-truong-trao'
import kinh75Magandiya from './kinh-75-magandiya'
import kinh76Sandaka from './kinh-76-sandaka'
import kinh77DaiKinhSakuludayi from './kinh-77-dai-kinh-sakuludayi'
import kinh78Samanamandika from './kinh-78-samanamandika'
import kinh79TieuKinhSakuludayiThienSanhUuDaDi from './kinh-79-tieu-kinh-sakuludayi-thien-sanh-uu-da-di'
import kinh80Vekhanassa from './kinh-80-vekhanassa'

const moduleData: Module = {
  id: 'module-kinh-trung-bo-tap-2-kinh-71-80',
  slug: 'kinh-71-80',
  title: 'Kinh 71 – 80',
  order: 3,
  lessons: [
    kinh71DayVacchagottaVeTamMinh,
    kinh72DayVacchagottaVeLua,
    kinh73DaiKinhVacchagotta,
    kinh74TruongTrao,
    kinh75Magandiya,
    kinh76Sandaka,
    kinh77DaiKinhSakuludayi,
    kinh78Samanamandika,
    kinh79TieuKinhSakuludayiThienSanhUuDaDi,
    kinh80Vekhanassa,
  ],
}

export default moduleData
