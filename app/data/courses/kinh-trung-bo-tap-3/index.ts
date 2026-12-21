import type { Course } from '~/types/course'

import kinh101110 from './kinh-101-110'
import kinh111120 from './kinh-111-120'
import kinh121130 from './kinh-121-130'
import kinh131140 from './kinh-131-140'
import kinh141152 from './kinh-141-152'

const modules = [
  kinh101110,
  kinh111120,
  kinh121130,
  kinh131140,
  kinh141152,
]

const course: Course = {
  id: 'course-kinh-trung-bo-tap-3',
  slug: 'kinh-trung-bo-tap-3',
  title: 'Kinh Trung Bộ – Tập 3',
  excerpt: '52 kinh cuối của Trung Bộ Kinh (Majjhima Nikāya, kinh 101–152), Việt dịch: Hòa thượng Thích Minh Châu.',
  description: `Kinh Trung Bộ – Tập 3 (Majjhima Nikāya)

Việt dịch: Hòa thượng Thích Minh Châu (dịch từ nguyên bản Pāli của Hội Pāli Text Society).

Tập 3 gồm 52 kinh cuối (từ Kinh 101 – Devadaha đến Kinh 152 – Căn Tu Tập), được chia thành 5 phần để tiện theo dõi và tra cứu.`,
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
