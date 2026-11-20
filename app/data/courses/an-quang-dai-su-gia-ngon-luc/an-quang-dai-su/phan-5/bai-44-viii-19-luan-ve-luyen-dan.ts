import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section class="space-y-8">
    <header class="mb-2">
      <h2 class="!mt-0">19. Luận về luyện đan</h2>
    </header>

    <div class="space-y-4 border-t border-brand-primary/20 pt-8 first-of-type:border-t-0 first-of-type:pt-0">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Phật pháp chỉ dạy người dứt ác tu thiện, minh tâm kiến tánh, đoạn Hoặc chứng Chân liễu sanh thoát tử. Toàn bộ Đại Tạng kinh trọn chẳng có lấy một chữ dạy người vận khí luyện đan, cầu thành tiên bay lên trời, trường sanh bất lão chi cả.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Thời kỳ đầu Dân Quốc, gã dân ma Liễu Hoa Dương soạn Huệ Mạng kinh, tận dụng kinh Phật, lời Tổ để chứng minh cho pháp luyện đan, xoay chánh thành tà, dùng pháp báng pháp. Người chưa mở mắt thấy tà thuyết đó ngỡ là chân thật, đánh mất chánh kiến mãi mãi. Lời lẽ, sự tu hành của họ đều là phá hoại Phật pháp, nhưng vẫn hiu hiu tự đắc, cho mình may mắn gặp được chân thừa, được nghe chánh pháp, đúng là nhận giặc làm con, nấu cát thành cơm, một gã lòa dẫn lũ mù kéo nhau sa hầm lửa, chẳng đáng buồn ư!</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Phàm một pháp luyện đan chẳng phải là không lợi ích, nhưng chỉ có thể kéo dài tuổi thọ, cao nhất là thành tiên bay lên trời, pháp ấy còn chưa phải là chân truyền của Lão Tử, huống hồ là chánh đạo của Phật pháp ư?</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Khổng Tử nói: “Triêu văn đạo, tịch tử khả hỹ!” (sáng nghe đạo, tối chết cũng đành)”. Lão Tử nói: “Ngô hữu đại hoạn vi ngô hữu thân” (ta có mối lo lớn là ta có thân). Nếu lãnh hội được những lời ấy sẽ chẳng bị bọn luyện đan kia mê hoặc. Hãy đọc kỹ các sách An Sĩ Toàn Thư, Cư Sĩ Truyện, Bình Tâm Luận, Kê Cổ Lược.... thì gương sáng đặt trên đài, tốt xấu tự phân, lò nung thử vàng, thật giả rạch ròi.</p>
    </div>

    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Trộm nghĩ nguồn gốc của Thích và Đạo chẳng hai, nhưng nhánh nhóc, chi phái khác xa nhau một trời một vực. Phật giáo dạy người trước hết tu Tứ Niệm Xứ Quán: quán thân bất tịnh, quán thọ là khổ, quán tâm vô thường, quán pháp vô ngã. Đã biết thân, thọ, tâm, pháp đều thuộc huyễn vọng, khổ, không, vô thường, vô ngã, bất tịnh thì Chân Như diệu tánh sẽ tự hiển hiện.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Nếu ước theo nguyên sơ chánh truyền thì Đạo giáo cũng chẳng lấy việc vận khí luyện đan chỉ cầu trường sanh làm trọng; đời sau tu hành theo Đạo Giáo, không một ai là chẳng coi pháp ấy là chánh tông! Phật giáo không điều lớn lao nào chẳng bao gồm, không điều nhỏ nhặt nào chẳng đề cập đến, chẳng những phát huy đạo lý thân tâm tánh mạng đến hết sạch không còn sót, mà ngay cả những điều nhỏ nhặt như hiếu, đễ, trung, tín, lễ, nghĩa, liêm, sỉ... của Thế Đế, mảy may điều thiện nào cũng chẳng bỏ sót. Chỉ riêng đối với việc luyện đan vận khí không có lấy một chữ nhắc đến, nhưng [đệ tử Phật] phải kiêng dè sâu xa [đừng luyện đan], bởi một đằng dạy người biết thân tâm là huyễn vọng, một đằng lại dạy người chấp chặt thân tâm là chân thật.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Cái tâm vừa nói đó chỉ là tâm tùy duyên sanh diệt, chẳng phải là chân tâm sẵn có. Một pháp luyện đan chẳng phải là không có lợi ích, nhưng chỉ kéo dài được tuổi thọ, cao nhất là thành tiên bay lên trời, nếu bảo là pháp để liễu sanh thoát tử thì chỉ là lời nói mớ mà thôi!</p>
    </div>

    <div class="my-10 flex items-center justify-center gap-4" aria-hidden="true"><span class="h-px w-20 bg-gradient-to-r from-transparent to-brand-primary"></span><span class="text-xl text-brand-primary">❀</span><span class="h-px w-20 bg-gradient-to-l from-transparent to-brand-primary"></span></div>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-an-quang-dai-su-gia-ngon-luc-bai-44-viii-19-luan-ve-luyen-dan',
  slug: 'bai-44-viii-19-luan-ve-luyen-dan',
  title: '19. Luận về luyện đan',
  type: 'article',
  status: 'published',
  order: 21,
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

