import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section class="space-y-8">
    <header class="mb-2">
      <h2 class="!mt-0">13. Luận về xá-lợi</h2>
    </header>

    <div class="space-y-4 border-t border-brand-primary/20 pt-8 first-of-type:border-t-0 first-of-type:pt-0">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Xá-lợi là tiếng Phạn, Hán dịch là “thân cốt” (xương nơi thân), hoặc dịch là “linh cốt” (xương thiêng), do sức Giới - Định - Huệ của người tu hành tạo thành, chứ chẳng phải do luyện Tinh - Khí - Thần mà được. Đấy chính là biểu tượng tâm hợp với đạo, tâm hợp với Phật vậy, chẳng phải chỉ chết đi đem thiêu mới có, mà [ngay khi còn sống] xương, thịt, tóc nơi thân đều có thể biến thành xá-lợi cả.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Xưa có vị cao tăng nhân tắm gội mà được xá-lợi. Ngài Tuyết Nham Khâm thiền sư cạo đầu, tóc biến thành xá-lợi. Lại có người chí tâm niệm Phật, trong miệng có xá-lợi. Lại có người khắc in sách Long Thư Tịnh Độ, tìm được xá-lợi trong bản khắc. Lại có người thêu hình Phật, thêu kinh, nơi mũi kim đâm xuống liền được xá-lợi. Lại có người chết đi, đem thiêu, xá-lợi vô số, môn nhân ai nấy đều được; có một người đi xa chưa về kịp, đến lúc trở về cúng quải trước tượng, cảm khái đau buồn, liền nhặt được xá-lợi trước tượng. Ngày thiêu hóa Trường Khánh Nhàn thiền sư, trời nổi trận gió lớn, khói tỏa xa ba, bốn mươi dặm. Khói bay đến đâu, chỗ đó đều có xá-lợi, nhặt gom lại được hơn bốn thạch. Nên biết rằng xá-lợi do đạo lực cảm thành, kẻ luyện đan chẳng biết nguyên do cứ ức đoán lầm lạc là do Tinh - Khí - Thần cảm thành.</p>
    </div>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-an-quang-dai-su-gia-ngon-luc-bai-38-viii-13-luan-ve-xa-loi',
  slug: 'bai-38-viii-13-luan-ve-xa-loi',
  title: '13. Luận về xá-lợi',
  type: 'article',
  status: 'published',
  order: 15,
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