import type { Course } from '~/types/course'

import moDau from './mo-dau'
import khoaLeVaChanhKinh from './khoa-le-va-chanh-kinh'
import yeuGiai from './yeu-giai'

const modules = [
  moDau,
  khoaLeVaChanhKinh,
  yeuGiai,
]

const course: Course = {
  id: 'course-kinh-a-di-da-yeu-giai',
  slug: 'kinh-a-di-da-yeu-giai',
  title: 'Kinh A Di Đà Yếu Giải',
  excerpt: 'Kinh A Di Đà cùng bản Yếu Giải của Ngẫu Ích Đại Sư (Hán dịch: Pháp sư Cưu Ma La Thập, Việt dịch: Sư cụ Thích Tuệ Nhuận), gồm tiểu sử dịch giả, khóa lễ Tịnh độ, chánh kinh và phần yếu giải.',
  description: `Kinh A-Di-Đà — Ngẫu Ích Đại Sư Yếu Giải

Hán dịch: Pháp sư Cưu Ma La Thập
Yếu giải: Ngẫu Ích Trí Húc Đại Sư
Việt dịch: Sư cụ Thích Tuệ Nhuận (Tỳ-kheo ni Tịnh Chân toát yếu)

Nội dung gồm ba phần:
- Mở đầu: Tiểu sử Sư cụ Thích Tuệ Nhuận và lời người dịch.
- Khóa lễ Tịnh độ và Chánh kinh: Nghi thức tụng niệm trước và sau kinh cùng trọn bản kinh Phật nói Kinh A Di Đà.
- Ngẫu Ích Đại Sư Yếu Giải: Ngũ trùng huyền nghĩa, giải thích chi tiết các phần Tựa, Chánh tông, Lưu thông và lời cuối sách.`,
  thumbnail: '/images/courses/kinh-a-di-da-yeu-giai.jpg',
  difficulty: 'beginner',
  lessonCount: modules.reduce((count, moduleData) => count + moduleData.lessons.length, 0),
  modules,
  tags: ['kinh-a-di-da', 'tinh-do', 'yeu-giai', 'ngau-ich-dai-su'],
  instructor: 'Ngẫu Ích Đại Sư · Việt dịch: Sư cụ Thích Tuệ Nhuận',
  createdAt: '2026-12-15',
  updatedAt: '2026-12-15',
}

export default course
