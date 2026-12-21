import type { Module } from '~/types/course'

import kinh61GiaoGioiLaHauLaORungAmbala from './kinh-61-giao-gioi-la-hau-la-o-rung-ambala'
import kinh62DaiKinhGiaoGioiLaHauLa from './kinh-62-dai-kinh-giao-gioi-la-hau-la'
import kinh63TieuKinhMalunkya from './kinh-63-tieu-kinh-malunkya'
import kinh64DaiKinhMalunkya from './kinh-64-dai-kinh-malunkya'
import kinh65Bhaddali from './kinh-65-bhaddali'
import kinh66ViDuConChimCay from './kinh-66-vi-du-con-chim-cay'
import kinh67Catuma from './kinh-67-catuma'
import kinh68Nalakapana from './kinh-68-nalakapana'
import kinh69Gulisani from './kinh-69-gulisani'
import kinh70Kitagiri from './kinh-70-kitagiri'

const moduleData: Module = {
  id: 'module-kinh-trung-bo-tap-2-kinh-61-70',
  slug: 'kinh-61-70',
  title: 'Kinh 61 – 70',
  order: 2,
  lessons: [
    kinh61GiaoGioiLaHauLaORungAmbala,
    kinh62DaiKinhGiaoGioiLaHauLa,
    kinh63TieuKinhMalunkya,
    kinh64DaiKinhMalunkya,
    kinh65Bhaddali,
    kinh66ViDuConChimCay,
    kinh67Catuma,
    kinh68Nalakapana,
    kinh69Gulisani,
    kinh70Kitagiri,
  ],
}

export default moduleData
