import type { Course } from '~/types/course'

import moDau from './mo-dau'
import quyen1 from './quyen-1'
import quyen2 from './quyen-2'
import quyen3 from './quyen-3'
import quyen4 from './quyen-4'
import quyen5 from './quyen-5'
import quyen6 from './quyen-6'
import quyen7 from './quyen-7'
import quyen8 from './quyen-8'
import quyen9 from './quyen-9'
import quyen10 from './quyen-10'
import loiSauCung from './loi-sau-cung'

const modules = [
  moDau,
  quyen1,
  quyen2,
  quyen3,
  quyen4,
  quyen5,
  quyen6,
  quyen7,
  quyen8,
  quyen9,
  quyen10,
  loiSauCung,
]

const course: Course = {
  id: 'course-kinh-thu-lang-nghiem-luoc-giang',
  slug: 'kinh-thu-lang-nghiem-luoc-giang',
  title: 'Kinh Thủ Lăng Nghiêm Lược Giảng',
  excerpt: 'Kinh Đại Phật Đỉnh Thủ Lăng Nghiêm (Hán dịch: Sa môn Bát Lạt Mật Đế; biên dịch và lược giảng: Cư sĩ Tâm Minh Lê Đình Thám), trọn bộ 10 quyển từ Phần Tựa, Phần Chính Tông đến Phần Lưu Thông.',
  description: `Kinh Thủ Lăng Nghiêm Lược Giảng (Trọn Bộ)

Hán dịch: Sa môn Bát Lạt Mật Đế (người Thiên Trúc), Ngài Di Già Thích Ca dịch nghĩa, Bồ Tát giới đệ tử Phòng Dung bút thụ.
Biên dịch và lược giảng: Cư sĩ Tâm Minh Lê Đình Thám (chùa Quán Sứ, Hà Nội, mùa Xuân năm Tân Sửu 1961).

Nội dung gồm trọn bộ 10 quyển cùng Tiểu sử dịch giả, Lời nói đầu và Lời sau cùng:
- Phần Tựa: Đề mục kinh, Tựa chung và Tựa riêng (Duyên khởi của kinh).
- Phần Chính Tông: Chỉ ngay chỗ viên ngộ (Bảy chỗ gạn tâm, Mười lần hiển kiến, Tứ đại và Như Lai Tạng), Nương chỗ ngộ mà viên tu (25 vị Thánh trình bày Viên thông và Nhĩ căn Viên thông của Bồ Tát Quán Thế Âm), Khuôn phép tu hành và Thần chú Phật Đỉnh Thủ Lăng Nghiêm, Nghiệp quả lục đạo và Năm mươi ấm ma.
- Phần Lưu Thông: Công đức lưu thông kinh này và lời dặn dò sau cùng.`,
  thumbnail: '/images/courses/kinh-thu-lang-nghiem-luoc-giang.jpg',
  difficulty: 'advanced',
  lessonCount: modules.reduce((count, moduleData) => count + moduleData.lessons.length, 0),
  modules,
  tags: ['kinh-thu-lang-nghiem', 'dai-thua', 'luoc-giang', 'tam-minh-le-dinh-tham'],
  instructor: 'Tâm Minh Lê Đình Thám',
  createdAt: '2026-12-17',
  updatedAt: '2026-12-17',
}

export default course
