import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section class="space-y-8">
    <header class="mb-2">
      <h2 class="!mt-0">9. Luận về Giới Luật</h2>
    </header>

    <div class="space-y-4 border-t border-brand-primary/20 pt-8 first-of-type:border-t-0 first-of-type:pt-0">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Pháp môn dù nhiều, nhưng tất cả gồm trọn chẳng sót trong ba môn Giới - Định - Huệ. Vì thế kinh Lăng Nghiêm nói: “Nhiếp tâm là Giới, do Giới sanh Định, do Định phát Huệ. Do vậy gọi là Tam Vô Lậu Học”. Nhưng trong ba môn này, chỉ có Giới là trọng yếu nhất. Bởi lẽ, trì giới chính là chẳng làm các điều ác, vâng làm các điều thiện. Hạnh ấy gần với Phật, tâm ấy chẳng đến nỗi trái nghịch với Phật.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Vì thế, trong kinh Phạm Võng, đức Như Lai vì chúng sanh nói lời bảo chứng rằng: “Ta là Phật đã thành, các ông là Phật chưa thành. Nếu tin được như vậy thì giới phẩm đã đầy đủ”. Ngài còn nói: “Chúng sanh nhận lãnh giới của Phật là nhập vào địa vị Phật; địa vị đã giống như Đại Giác rồi, thật sự là các con của Phật”. Vì vậy, một pháp Trì Giới chính là đạo trọng yếu đệ nhất để siêu phàm nhập thánh, liễu sanh thoát tử vậy.</p>
    </div>

    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Chữ Luật chẳng chỉ riêng những hành vi thô phù mà thôi; nếu chẳng chú trọng lòng kính, giữ gìn lòng thành thì vẫn là phạm luật. Nhân quả là cốt tủy của Luật. Ai chẳng biết nhân quả và khinh mạn nhân quả đều là phạm luật. Người niệm Phật khởi tâm động niệm thường phù hợp với Phật thì Luật, Giáo, Thiền, Tịnh đều cùng thực hành cả.</p>
    </div>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-an-quang-dai-su-gia-ngon-luc-bai-34-viii-9-luan-ve-gioi-luat',
  slug: 'bai-34-viii-9-luan-ve-gioi-luat',
  title: '9. Luận về Giới Luật',
  type: 'article',
  status: 'published',
  order: 11,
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