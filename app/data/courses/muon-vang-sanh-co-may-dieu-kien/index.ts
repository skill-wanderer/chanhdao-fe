import type { Course } from '~/types/course'
import { thichGiacKhangAuthor } from '~/data/authors'

import noiDung from './noi-dung'

const modules = [
  noiDung,
]

const course: Course = {
  id: 'course-muon-vang-sanh-co-may-dieu-kien',
  slug: 'muon-vang-sanh-co-may-dieu-kien',
  title: 'Muốn Vãng Sanh Về Xứ Cực Lạc Của Phật A Di Đà Có Mấy Điều Kiện?',
  excerpt: 'Phân tích sâu ba điều kiện Tín – Hạnh – Nguyện (tin sâu, hành chuyên, nguyện thiết) tương ưng với Định – Giới – Tuệ và chín phẩm vãng sanh.',
  description: `Muốn Vãng Sanh Về Xứ Cực Lạc Của Phật A Di Đà Có Mấy Điều Kiện?

Giảng sư: Cố Hòa thượng Thích Giác Khang

Nội dung trình bày chi tiết ba điều kiện để cảm ứng đạo giao với Phật A Di Đà:
- 1. Tín là tin sâu: Bốn cấp độ tin (Tin sự, Tin lý, Tin sự lý viên dung, Tin sự sự vô ngại pháp giới) và sáu điều lợi của tin sâu.
- 2. Hạnh là hành chuyên: Giữ năm giới và bốn điều lợi khi niệm Phật.
- 3. Nguyện phải nguyện thiết: So sánh cõi Uế độ và cõi Cực lạc để yểm ly – hân nguyện.`,
  thumbnail: '/images/courses/muon-vang-sanh-co-may-dieu-kien.jpg',
  difficulty: 'beginner',
  lessonCount: modules.reduce((count, moduleData) => count + moduleData.lessons.length, 0),
  modules,
  tags: ['tinh-do', 'tin-hanh-nguyen', 'vang-sanh', 'thich-giac-khang'],
  instructor: 'Cố Hòa thượng Thích Giác Khang',
  author: thichGiacKhangAuthor,
  createdAt: '2026-12-20',
  updatedAt: '2026-12-20',
}

export default course
