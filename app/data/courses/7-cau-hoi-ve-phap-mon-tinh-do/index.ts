import type { Course } from '~/types/course'
import { thichGiacKhangAuthor } from '~/data/authors'

import noiDung from './noi-dung'

const modules = [
  noiDung,
]

const course: Course = {
  id: 'course-7-cau-hoi-ve-phap-mon-tinh-do',
  slug: '7-cau-hoi-ve-phap-mon-tinh-do',
  title: '7 Câu Hỏi Về Pháp Môn Tịnh Độ',
  excerpt: 'Bảy câu hỏi – đáp căn bản của Cố Hòa thượng Thích Giác Khang về mục đích tu niệm Phật, xứ Cực Lạc, thần thức vãng sanh và ba điều kiện Tín – Hạnh – Nguyện.',
  description: `7 Câu Hỏi Về Pháp Môn Tịnh Độ

Giảng sư: Cố Hòa thượng Thích Giác Khang

Nội dung gồm bảy câu hỏi – đáp cốt lõi dành cho người tu Tịnh độ:
- Mục đích của việc tu Phật thất, niệm Phật A-Di-Đà.
- Xứ Cực Lạc ở đâu và lấy gì để vãng sanh.
- Ba điều kiện Tín – Hạnh – Nguyện, thứ tự trước sau và yếu tố quyết định vãng sanh.
- Tu Tịnh độ có chắc chắn vãng sanh không.`,
  thumbnail: '/images/courses/7-cau-hoi-ve-phap-mon-tinh-do.jpg',
  difficulty: 'beginner',
  lessonCount: modules.reduce((count, moduleData) => count + moduleData.lessons.length, 0),
  modules,
  tags: ['tinh-do', 'niem-phat', 'thich-giac-khang'],
  instructor: 'Cố Hòa thượng Thích Giác Khang',
  author: thichGiacKhangAuthor,
  createdAt: '2026-12-20',
  updatedAt: '2026-12-20',
}

export default course
