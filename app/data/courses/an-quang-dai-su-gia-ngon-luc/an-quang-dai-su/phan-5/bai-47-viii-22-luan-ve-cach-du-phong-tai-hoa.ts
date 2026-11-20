import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section class="space-y-8">
    <header class="mb-2">
      <h2 class="!mt-0">22. Luận về cách dự phòng tai họa</h2>
    </header>

    <div class="space-y-4 border-t border-brand-primary/20 pt-8 first-of-type:border-t-0 first-of-type:pt-0">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Với tình thế hiện tại, chỉ nên tận tâm, còn chuyện họa phước cát hung trong tương lai chẳng thể dự đoán được. Nếu có thể chí thành niệm Phật, niệm Quán Thế Âm Bồ Tát ắt sẽ có sự chuyển biến âm thầm, chẳng đến nỗi vướng phải mối nguy hiểm lớn. Nếu chẳng dốc sức vào đây, dù vận dụng hết cơ mưu cũng vẫn khó đạt hiệu quả tốt đẹp bởi thế cục biến huyễn, khó thể dự liệu nổi! Những kẻ vinh hoa, phú quý hiển hách kia trong chốc lát còn bị tiêu tan sạch cả, huống hồ gì bọn ta? Khổng Tử nói: “Kẻ chẳng biết mạng thì chẳng thể coi là quân tử được” ; nhưng phải cực lực tu trì thì mới đáng gọi là Mạng được. Nếu biếng nhác trây lười, tánh tình buông xuôi, dù đạt được hay mất đi cái gì thì cũng chẳng thể gọi là Mạng được!</p>
    </div>

    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Tình thế hiện nay là tình thế hoạn nạn. Dù bảo là niệm Phật diệt được túc nghiệp, nhưng phải sanh lòng hổ thẹn lớn lao, chuyển đổi cái tâm tổn người lợi mình, hành hạnh Bồ Tát lợi khắp chúng sanh thì dù túc nghiệp hiện ra, cũng sẽ đều nhờ Phật hiệu quang minh trong Bồ Đề tâm để tiêu diệt hết sạch. Nếu trong đời trước hoặc trong xưa kia đã từng tạo nghiệp lớn, nay dù không làm ác, nhưng chỉ niệm Phật qua quýt, ơ hờ thì công chẳng thắng nổi tội, rất có thể mắc phải ác báo.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Chẳng phải là niệm Phật vô ích, nhưng vì chưa phát Bồ Đề tâm, mà ác nghiệp lại rộng lớn nên công niệm Phật chẳng áp đảo được ác nghiệp. Nếu có thể phát đại Bồ Đề tâm thì như vầng mặt trời rạng rỡ giữa hư không, sương móc tiêu lập tức. Người đời phần nhiều nửa đời tạo ác, sau mới sám hối đôi chút, do bởi chưa thể hoàn toàn không gặp phải ác báo, bèn nói Phật pháp chẳng thiêng, tu trì vô ích! Cư sĩ chẳng coi Quang tôi là người ngoài, cố nhiên Quang chẳng thể không cùng cư sĩ trình bày sơ lược nguyên do ngõ hầu cư sĩ thoát khỏi đường mê, vượt lên bến giác vậy!</p>
    </div>

    <p class="!mb-0 text-center font-serif text-xl font-semibold leading-9 text-text-primary">Hết phần 5</p>

    <div class="my-10 flex items-center justify-center gap-4" aria-hidden="true"><span class="h-px w-20 bg-gradient-to-r from-transparent to-brand-primary"></span><span class="text-xl text-brand-primary">❀</span><span class="h-px w-20 bg-gradient-to-l from-transparent to-brand-primary"></span></div>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-an-quang-dai-su-gia-ngon-luc-bai-47-viii-22-luan-ve-cach-du-phong-tai-hoa',
  slug: 'bai-47-viii-22-luan-ve-cach-du-phong-tai-hoa',
  title: '22. Luận về cách dự phòng tai họa',
  type: 'article',
  status: 'published',
  order: 24,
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

