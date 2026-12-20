import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <div class="rounded-xl border border-brand-primary/20 bg-brand-primary/5 p-5 mb-6">
      <p class="mb-1 font-semibold">Những Điểm Thiết Yếu Của Người Tu Tịnh Độ</p>
      <p class="mb-1">Chủ giảng: HT Thích Giác Khang</p>
      <p class="mb-1">Địa điểm: Tịnh Xá Ngọc Lợi - Bạc Liêu</p>
      <p class="mb-1">Thời gian: 10 - 12/11/2007</p>
      <p class="mb-0">Biên tập: Nhóm Pháp Âm Sư Khang</p>
    </div>

    <p class="text-center font-semibold">Nam Mô A Di Đà Phật</p>
    <p class="text-center font-semibold">Nam Mô Khai Pháp Tạng Bồ Tát</p>

    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p><em>Sách được gõ lại theo audio bài giảng Pháp Môn Tịnh Độ của cố Hòa Thượng ân sư. Được thực hiện bởi các thành viên của nhóm <strong>Pháp Âm Sư Khang</strong>. Sách biếu tặng không bán hay kinh doanh.</em></p>
      <p><em>Xin lắng lòng gửi sự Tôn Kính và Biết ơn đến tất cả mọi nhân duyên đã cho chúng con được hoàn thành viên mãn Phật Sự.</em></p>
      <p class="text-right"><em>Nhóm <strong>Pháp Âm Sư Khang</strong> cẩn bút<br />Việt Nam, Ngày 07 tháng 06 năm 2024</em></p>
    </div>

    <p class="text-center font-semibold">RỘNG KẾT PHÁP DUYÊN</p>
    <p class="text-center"><em><strong>Thành kính chuyển tặng</strong></em></p>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-nhung-diem-thiet-yeu-bai-1-loi-ngo',
  slug: 'bai-1-loi-ngo',
  title: 'Lời Ngỏ',
  type: 'article',
  status: 'published',
  order: 1,
  createdAt: '2026-12-20',
  updatedAt: '2026-12-20',
  learningMethods: [
    {
      type: 'reading',
      label: 'Bản đọc',
      icon: 'mdi:book-open-page-variant',
      readingContent,
    },
  ],
}

export default lesson
