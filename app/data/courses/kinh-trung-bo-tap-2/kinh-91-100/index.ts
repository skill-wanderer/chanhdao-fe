import type { Module } from '~/types/course'

import kinh91Brahmayu from './kinh-91-brahmayu'
import kinh92Sela from './kinh-92-sela'
import kinh93Assalayana from './kinh-93-assalayana'
import kinh94Ghotamukha from './kinh-94-ghotamukha'
import kinh95Canki from './kinh-95-canki'
import kinh96Esukari from './kinh-96-esukari'
import kinh97Dhananjani from './kinh-97-dhananjani'
import kinh98Vasettha from './kinh-98-vasettha'
import kinh99Subha from './kinh-99-subha'
import kinh100Sangarava from './kinh-100-sangarava'

const moduleData: Module = {
  id: 'module-kinh-trung-bo-tap-2-kinh-91-100',
  slug: 'kinh-91-100',
  title: 'Kinh 91 – 100',
  order: 5,
  lessons: [
    kinh91Brahmayu,
    kinh92Sela,
    kinh93Assalayana,
    kinh94Ghotamukha,
    kinh95Canki,
    kinh96Esukari,
    kinh97Dhananjani,
    kinh98Vasettha,
    kinh99Subha,
    kinh100Sangarava,
  ],
}

export default moduleData
