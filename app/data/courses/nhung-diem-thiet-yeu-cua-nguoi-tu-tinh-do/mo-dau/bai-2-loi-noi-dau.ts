import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <p><em>Tất cả những văn bản mà Quý Vị cầm trên tay đọc này được nhóm Pháp Âm Sư Khang gõ lại như những gì Sư Giác Khang giảng trong bài giảng.</em></p>
    <p><em>Tuy nhiên trong quá trình gõ lại bài giảng audio hay video của Sư Thích Giác Khang vốn dĩ là văn nói, đậm nét ngôn ngữ địa phương của Miền Nam Việt Nam sang văn viết, chúng tôi không tránh được những sơ sót trong việc định dạng lại văn bản nhất là về dấu chấm câu, ngắt đoạn, ngắt mạch và ngắt ý và thậm chí cách dùng từ ngữ mang tính chất vùng miền của Sư. Do đó các văn bản được ghi chép lại này chắc chắn không hoàn thiện và có thể phần nào làm cho Quý Độc Giả hiểu không rõ ý Sư giảng.</em></p>
    <p><em>Chúng tôi đề nghị Quý Độc Giả đừng quá tin tưởng tuyệt đối vào văn bản này.</em></p>
    <p><em>Nếu Quý Vị đọc mà thấy không rõ hoặc có gì thắc mắc, chúng tôi đề nghị Quý Vị lên kênh youtube PHAP AM SU KHANG nghe lại hoặc lên apple Store hoặc Google CH Play lấy phần mềm nghe Pháp Phap Am Su Khang nghe lại để được rõ ràng hơn.</em></p>
    <p><em>Xin Quý Độc Giả hãy hoan hỷ cho chúng tôi. Chúng tôi cố gắng làm hết sức để tạo phương tiện trên mọi phương diện trong việc đưa Chánh Pháp của Sư Giác Khang đến cho mọi người.</em></p>
    <p><em>Sau cùng, đệ tử chúng con xin chân thành kính tri ân đến Tam Bảo, đến giác linh Hòa thượng ân sư, quý nhà hảo tâm và tất cả nhân duyên đã cho chúng con được hoàn thành tập sách Pháp môn Tịnh Độ này để dâng lên lòng thành kính báo ân Tam Bảo trong muôn một.</em></p>
    <p><em>Nếu việc làm này có chút công đức nào, xin nguyện hồi hướng cho tất cả Pháp Giới Chúng Sanh luôn tin sâu Tịnh Độ, đồng Vãng Sanh Cực Lạc Quốc và thành Phật Đạo. <strong>Nam Mô A Di Đà Phật</strong></em></p>
    <p class="text-right font-semibold"><em>Kính bút<br />Đệ tử nhóm Pháp Âm Sư Khang<br />Tp. HCM - Mùa An Cư Kiết Hạ 2024</em></p>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-nhung-diem-thiet-yeu-bai-2-loi-noi-dau',
  slug: 'bai-2-loi-noi-dau',
  title: 'Lời Nói Đầu',
  type: 'article',
  status: 'published',
  order: 2,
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
