import type { Module } from '~/types/course'

import kinh81Ghatikara from './kinh-81-ghatikara'
import kinh82Ratthapala from './kinh-82-ratthapala'
import kinh83Makhadeva from './kinh-83-makhadeva'
import kinh84Madhura from './kinh-84-madhura'
import kinh85VuongTuBoDe from './kinh-85-vuong-tu-bo-de'
import kinh86Angulimala from './kinh-86-angulimala'
import kinh87AiSanh from './kinh-87-ai-sanh'
import kinh88Bahitika from './kinh-88-bahitika'
import kinh89PhapTrangNghiem from './kinh-89-phap-trang-nghiem'
import kinh90Kannakatthala from './kinh-90-kannakatthala'

const moduleData: Module = {
  id: 'module-kinh-trung-bo-tap-2-kinh-81-90',
  slug: 'kinh-81-90',
  title: 'Kinh 81 – 90',
  order: 4,
  lessons: [
    kinh81Ghatikara,
    kinh82Ratthapala,
    kinh83Makhadeva,
    kinh84Madhura,
    kinh85VuongTuBoDe,
    kinh86Angulimala,
    kinh87AiSanh,
    kinh88Bahitika,
    kinh89PhapTrangNghiem,
    kinh90Kannakatthala,
  ],
}

export default moduleData
