import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section class="space-y-8">
    <header class="mb-2">
      <h2 class="!mt-0">18. Luận về cầu cơ</h2>
    </header>

    <div class="space-y-4 border-t border-brand-primary/20 pt-8 first-of-type:border-t-0 first-of-type:pt-0">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Những lời giáng cơ trong đàn cầu cơ đa phần là do những linh hồn dựa dẫm vào tri thức của người xoay cơ mà nói ra. Nếu nói về đạo lý thế gian còn đúng được nhiều, chứ nói đến Phật pháp thì do chính mình chẳng biết, bèn bịa ra các lời nhảm nhí.</p>
    </div>

    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Cầu cơ đa phần là các linh hồn giả mạo Phật, tiên, thần, thánh. Những hồn kém cỏi chẳng có sức thần thông, những hồn khá hơn sẽ biết được tâm người nên dựa dẫm vào sự thông minh và tri thức của người [phò cơ] để nói này nói nọ.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Ông Kỷ Văn Đạt nói: “Cầu cơ đa phần là linh hồn giả danh giáng cơ. Tôi cùng người anh tên là Thản Nhiên cùng phò cơ. Tôi biết làm thơ, nhưng chữ viết không ra gì. Tôi phò cơ thì thi từ mẫn tiệp, nhưng chữ viết nguệch ngoạc, xiên xẹo. Thản Nhiên phò cơ thì thi từ tầm thường, chữ viết sắc sảo. Với những hồn giả mạo cổ nhân, nếu chú tâm hỏi vào những điểm bí nhiệm, quan yếu, bèn nại cớ năm tháng cách xa, chẳng còn nhớ gì nữa, nên biết hồn ấy chẳng phải thật”.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Như vậy, cái linh ứng của những hồn ấy chỉ là chúng có thể dựa vào những điều đã biết trong tâm của người hiện tại để mượn dùng. Với những điều tuy có trong thức điền, nhưng trong cái thấy biết hiện tại của đương nhân không có, hoặc người ấy chẳng biết đến nghĩa đó thì hồn chẳng thể dạy gì về điều ấy được. Sánh với tha tâm thông của bậc nghiệp tận tình không khác nhau một trời, một vực, nhưng xét về khí phần thì có vẻ tương tự mà thôi. Tôi lại chỉ sợ quý vị bị mê hoặc bởi những lời giáng cơ, nên chẳng thể không dẫn chứng để phân trần vậy.</p>
    </div>

    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Gần đây, các đàn cơ ở Thượng Hải rất thịnh hành. Những lời khai thị sửa lỗi, hướng thiện, tiểu luân hồi, tiểu nhân quả [của các đàn cơ ấy] đều rất có ích đối với thế đạo nhân tâm, nhưng những lời giảng về cõi trời, về Phật pháp toàn là những lời lẽ quàng xiên. Chúng ta là đệ tử Phật chẳng thể bài xích pháp ấy vì sẽ mắc lỗi ngăn trở người khác hướng thiện, nhưng cũng chẳng thể phụ họa, tán dương pháp ấy bởi những lời giáng cơ về Phật pháp toàn là ức đoán, chỉ e gây thành cái họa hoại loạn Phật pháp, lầm lạc chúng sanh.</p>
    </div>

    <div class="my-10 flex items-center justify-center gap-4" aria-hidden="true"><span class="h-px w-20 bg-gradient-to-r from-transparent to-brand-primary"></span><span class="text-xl text-brand-primary">❀</span><span class="h-px w-20 bg-gradient-to-l from-transparent to-brand-primary"></span></div>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-an-quang-dai-su-gia-ngon-luc-bai-43-viii-18-luan-ve-cau-co',
  slug: 'bai-43-viii-18-luan-ve-cau-co',
  title: '18. Luận về cầu cơ',
  type: 'article',
  status: 'published',
  order: 20,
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

