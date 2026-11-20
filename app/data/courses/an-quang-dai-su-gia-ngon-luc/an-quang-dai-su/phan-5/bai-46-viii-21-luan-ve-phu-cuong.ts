import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section class="space-y-8">
    <header class="mb-2">
      <h2 class="!mt-0">21. Luận về phú cường</h2>
    </header>

    <div class="space-y-4 border-t border-brand-primary/20 pt-8 first-of-type:border-t-0 first-of-type:pt-0">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Trung Quốc nghèo hèn là vì chẳng tuân theo lễ nghĩa nên mới nghèo hèn đến thế đó. Thử hỏi nguyên nhân gây nên sự nghèo hèn, có nguyên nhân nào ngoài chuyện tham ăn của đút lót, nhận của hối lộ khiến ngoại nhân hưởng lợi hay không? Ông chưa thấy rõ gốc bệnh nên mới bảo là thuốc chẳng hiệu nghiệm, có đáng gọi là trí chăng? Nước ngoài cường thịnh, nhưng nước họ nhỏ, nếu họ chẳng đồng tâm hiệp lực há có thể tự lập được ư? Trung Quốc mỗi người mỗi ý. Dù có đồng tâm đi nữa, nhưng ngoại nhân đem lợi ra nhử liền bị của đút lót xoay chuyển, chẳng những chẳng đoái hoài gì đến đất nước và nhân dân, ngay cả thân mình cũng chẳng thèm đếm xỉa đến nữa. Chẳng phải là việc phụng hành lễ nghĩa đã bị đánh mất đó sao?</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Xưa Lâm Văn Trung Công đánh đuổi quân Di đủ chứng thực điều ấy. Từ đấy, bất cứ việc lớn việc nhỏ gì, không việc nào lại chẳng vì Trung Quốc chu toàn cho thành tựu chăng? Người Trung Quốc đa phần quên mất tám chữ (hiếu, đễ, trung, tín, lễ, nghĩa, liêm, sỉ) cho nên nước ngoài mới hùng mạnh như thế, Trung Quốc mới yếu hèn đến thế. Nếu như ai nấy đều giữ gìn lễ nghĩa thì các hàng hóa vô ích của ngoại quốc không cách nào tiêu thụ được, mỗi năm Trung Quốc sẽ tiết kiệm được cả mấy ngàn vạn vạn lạng vàng vậy. Người Trung Quốc mà bệ rạc thì phải nói thành thật là bệ rạc đến tột cùng...</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Ông tuy đọc sách hiểu đời nhưng chưa lãnh hội cái đạo đọc sách hiểu đời nên mới hỏi như vậy. Với tình thế hiện tại thì đề xướng nhân quả báo ứng, sanh tử luân hồi, và cải ác tu thiện, tín nguyện vãng sanh là cách vãn hồi kiếp vận, cứu quốc, cứu dân bậc nhất; đàm huyền thuyết diệu [so ra] vẫn kém hơn. Muốn cứu đời nhưng chính mình chẳng tận lực thực hành thì sẽ chẳng có hiệu quả thật sự. Từ chính mình lan ra cả nhà, từ một nhà lan đến cả ấp, từ mỗi ấp lan ra cả nước, một khi đã tạo thành nề nếp thì sẽ có hiệu quả chẳng lường được. Nếu không thì dù có mơ cũng vẫn khó thấy được!</p>
    </div>

    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Gần đây những người làm chuyện lớn phần nhiều là trẻ tuổi, đa phần là lập dị, vọng ngoại, coi Nghiêu, Thuấn, Châu, Khổng chẳng ra gì. Kẻ chưa đắc chí bèn cuồng vọng lung lạc người. Kẻ đã đắc chí liền thành phường hại nước mọt dân. Vì thế thiên tai nhân họa xảy ra liên tiếp, vận nước nguy ngập, dân không lẽ sống. Học Phật cốt là để đối trị tập khí, cải ác hướng thiện. Nếu vô sự bèn miệt mài học Phật, nhưng hữu sự bèn gạt phăng việc học Phật sang một bên thì chỉ mang cái tiếng xuông, trọn chẳng có mảy may lợi ích thật sự gì!</p>
    </div>

    <div class="my-10 flex items-center justify-center gap-4" aria-hidden="true"><span class="h-px w-20 bg-gradient-to-r from-transparent to-brand-primary"></span><span class="text-xl text-brand-primary">❀</span><span class="h-px w-20 bg-gradient-to-l from-transparent to-brand-primary"></span></div>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-an-quang-dai-su-gia-ngon-luc-bai-46-viii-21-luan-ve-phu-cuong',
  slug: 'bai-46-viii-21-luan-ve-phu-cuong',
  title: '21. Luận về phú cường',
  type: 'article',
  status: 'published',
  order: 23,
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

