import type { Course } from '~/types/course'
import { thichGiacKhangAuthor } from '~/data/authors'

import noiDung from './noi-dung'

const modules = [
  noiDung,
]

const course: Course = {
  id: 'course-khai-thi-va-phat-nguyen-vang-sanh',
  slug: 'khai-thi-va-phat-nguyen-vang-sanh',
  title: 'Khai Thị & Phát Nguyện Vãng Sanh',
  excerpt: 'Hướng dẫn khai thị lúc lâm chung, cách hộ niệm cho người thân, ấn chứng vãng sanh, kiêng ăn và nghi thức phát nguyện niệm Phật cầu vãng sanh Tây phương Cực Lạc.',
  description: `Khai Thị & Phát Nguyện Vãng Sanh

Giảng sư: Cố Hòa thượng Thích Giác Khang

Nội dung gồm hai phần:
- I. Khai Thị: Bốn điều đối với người sắp lâm chung, bảy điều đối với người thân trong gia đình, ấn chứng vãng sanh và lưu ý kiêng ăn.
- II. Phát Nguyện & Niệm Phật Cầu Vãng Sanh Tây Phương Cực Lạc: Bài kệ Quy mạng lễ, danh hiệu niệm Phật và chư Bồ Tát, kệ Nguyện và kệ Hồi Hướng.`,
  thumbnail: '/images/courses/khai-thi-va-phat-nguyen-vang-sanh.jpg',
  difficulty: 'beginner',
  lessonCount: modules.reduce((count, moduleData) => count + moduleData.lessons.length, 0),
  modules,
  tags: ['tinh-do', 'ho-niem', 'vang-sanh', 'thich-giac-khang'],
  instructor: 'Cố Hòa thượng Thích Giác Khang',
  author: thichGiacKhangAuthor,
  createdAt: '2026-12-20',
  updatedAt: '2026-12-20',
}

export default course
