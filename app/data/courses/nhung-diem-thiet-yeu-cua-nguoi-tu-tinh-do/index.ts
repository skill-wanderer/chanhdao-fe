import type { Course } from '~/types/course'
import { thichGiacKhangAuthor } from '~/data/authors'

import moDau from './mo-dau'
import noiDung from './noi-dung'

const modules = [
  moDau,
  noiDung,
]

const course: Course = {
  id: 'course-nhung-diem-thiet-yeu-cua-nguoi-tu-tinh-do',
  slug: 'nhung-diem-thiet-yeu-cua-nguoi-tu-tinh-do',
  title: 'Những Điểm Thiết Yếu Của Người Tu Tịnh Độ',
  excerpt: 'Toàn văn bài giảng Pháp môn Tịnh Độ của Cố Hòa thượng Thích Giác Khang tại Tịnh Xá Ngọc Lợi – Bạc Liêu (10 – 12/11/2007), do Nhóm Pháp Âm Sư Khang biên tập.',
  description: `Những Điểm Thiết Yếu Của Người Tu Tịnh Độ

Chủ giảng: Cố Hòa thượng Thích Giác Khang
Địa điểm: Tịnh Xá Ngọc Lợi - Bạc Liêu
Thời gian: 10 - 12/11/2007
Biên tập: Nhóm Pháp Âm Sư Khang (2024)

Nội dung gồm hai phần:
- Mở đầu: Lời Ngỏ và Lời Nói Đầu của Nhóm Pháp Âm Sư Khang.
- Nội dung bài giảng: Toàn văn 13 chương giảng giải chi tiết về Tín – Hạnh – Nguyện, năm giới, bốn điều lợi khi niệm Phật, ba giai đoạn định tâm, thế giới Uế Độ – Tịnh Độ, linh hồn – xác thân, ba nguyện thứ 18, 19, 20, bốn cách ăn, nhân quả – nghiệp, hộ niệm và ấn chứng vãng sanh, cùng câu chuyện người tử tù.`,
  thumbnail: '/images/courses/nhung-diem-thiet-yeu-cua-nguoi-tu-tinh-do.jpg',
  difficulty: 'beginner',
  lessonCount: modules.reduce((count, moduleData) => count + moduleData.lessons.length, 0),
  modules,
  tags: ['tinh-do', 'niem-phat', 'thich-giac-khang', 'phap-am-su-khang'],
  instructor: 'Cố Hòa thượng Thích Giác Khang',
  author: thichGiacKhangAuthor,
  createdAt: '2026-12-20',
  updatedAt: '2026-12-20',
}

export default course
