import type { Course } from '~/types/course'

import kinh5160 from './kinh-51-60'
import kinh6170 from './kinh-61-70'
import kinh7180 from './kinh-71-80'
import kinh8190 from './kinh-81-90'
import kinh91100 from './kinh-91-100'

const modules = [
  kinh5160,
  kinh6170,
  kinh7180,
  kinh8190,
  kinh91100,
]

const course: Course = {
  id: 'course-kinh-trung-bo-tap-2',
  slug: 'kinh-trung-bo-tap-2',
  title: 'Kinh Trung Bộ – Tập 2',
  excerpt: '50 kinh tiếp theo của Trung Bộ Kinh (Majjhima Nikāya, kinh 51–100), Việt dịch: Hòa thượng Thích Minh Châu.',
  description: `Kinh Trung Bộ – Tập 2 (Majjhima Nikāya)

Việt dịch: Hòa thượng Thích Minh Châu (dịch từ nguyên bản Pāli của Hội Pāli Text Society).

Tập 2 gồm 50 kinh tiếp theo (từ Kinh 51 – Kandaraka đến Kinh 100 – Sangārava), được chia thành 5 phần để tiện theo dõi và tra cứu.`,
  thumbnail: '/images/courses/kinh-trung-bo.jpg',
  difficulty: 'intermediate',
  lessonCount: modules.reduce((count, moduleData) => count + moduleData.lessons.length, 0),
  modules,
  tags: ['kinh-trung-bo', 'majjhima-nikaya', 'kinh-tang-pali', 'thich-minh-chau'],
  instructor: 'Hòa thượng Thích Minh Châu',
  createdAt: '2026-12-21',
  updatedAt: '2026-12-21',
}

export default course
