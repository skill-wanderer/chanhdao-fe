import type { Course } from '~/types/course'

import gioiThieu from './gioi-thieu'
import kinh110 from './kinh-1-10'
import kinh1120 from './kinh-11-20'
import kinh2130 from './kinh-21-30'
import kinh3140 from './kinh-31-40'
import kinh4150 from './kinh-41-50'

const modules = [
  gioiThieu,
  kinh110,
  kinh1120,
  kinh2130,
  kinh3140,
  kinh4150,
]

const course: Course = {
  id: 'course-kinh-trung-bo-tap-1',
  slug: 'kinh-trung-bo-tap-1',
  title: 'Kinh Trung Bộ – Tập 1',
  excerpt: 'Lời nói đầu, lời giới thiệu của dịch giả và 50 kinh đầu của Trung Bộ Kinh (Majjhima Nikāya, kinh 1–50), Việt dịch: Hòa thượng Thích Minh Châu.',
  description: `Kinh Trung Bộ – Tập 1 (Majjhima Nikāya)

Việt dịch: Hòa thượng Thích Minh Châu (dịch từ nguyên bản Pāli của Hội Pāli Text Society).

Tập 1 gồm Lời Nói Đầu (1973), Lời Giới Thiệu (1986) và 50 kinh đầu tiên (từ Kinh 1 – Pháp Môn Căn Bản đến Kinh 50 – Hàng Ma), được chia thành 6 phần để tiện theo dõi và tra cứu.`,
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
