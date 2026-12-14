import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section class="space-y-8">
    <header class="mb-2">
      <h2 class="!mt-0">5. Thư gởi cư sĩ Vương Tâm Thiền</h2>
    </header>
    <div class="space-y-4">
      <p class="!mb-0 text-justify indent-8 leading-8">Mẹ ông đã có thể niệm Phật thì hãy bảo các nàng dâu giúp mẹ niệm Phật. Lại nên khuyên bà ăn chay trường để trợ thành đạo nghiệp cho mẹ mới là hiếu. Nếu cứ nghĩ niệm Phật chỉ sợ tổn hao tâm lực, ăn chay sợ chẳng đúng phép vệ sinh mới là hiếu thì lòng hiếu ấy khác gì con La Sát cái yêu người đâu.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Hiếu như vậy phá hoại đạo nghiệp của mẹ, chẳng làm cho mẹ được liễu sanh thoát tử, trái lại còn khiến mẹ ở mãi trong sanh tử. Hiếu như vậy là đã xô người xuống giếng, còn quăng thêm đá nữa, khiến cho mẹ chẳng được siêu sanh, luân lạc bao kiếp. Dù là hiếu nhưng chẳng biết hiếu đúng cách lại hóa thành ngỗ nghịch.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Ông lo việc công, về hình dáng bất tất phải làm ra vẻ tu trì, nhưng trong lòng chẳng thể thường nghĩ nhớ hay sao? Nếu ông nhớ mẹ, ai cấm trong tâm ông thường nhớ đến mẹ? Ông tự thốt lên những lời trở ngại ấy nhưng toàn là luận về mặt hình tích, nào phải là luận trên phương diện tâm địa? Hiện tại thời cuộc nguy ngập như thế, nếu trong tâm vẫn chẳng chịu thầm niệm Phật thì chuyện tương lai chẳng biết phải giải quyết như thế nào!</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Ông đọc Văn Sao, Gia Ngôn Lục, nhưng những điều nói trong các sách ấy vẫn chưa đủ để xóa tan được lòng nghi nên tôi lại phải dùng một tờ giấy với vài trăm chữ để an ủi, vỗ về, đều là do ông thường ngày chẳng chịu suy xét, nghiền ngẫm mà ra cả. Ông hãy nên đem lòng hiếu đúng đắn để dạy các cô con dâu, thường mật niệm tự hành thì lợi ích rất lớn. Mong ông hãy hạ cố xét kỹ thì thật là may lắm vậy!</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Liên Trì đại sư nói: “Cha mẹ lìa được trần cấu, đạo làm con mới được thành tựu”. Vì thế, sau khi cha mẹ đã mất, phận làm con đều phải nên chí thành niệm Phật ngõ hầu cha mẹ chưa được vãng sanh sẽ được vãng sanh, vãng sanh rồi sẽ liền cao thêm phẩm vị. Điều ấy phù hợp với ba thứ phước Tịnh nghiệp dạy trong Quán Kinh, thành tựu đạo hiếu thế gian và xuất thế gian vậy []</p>
    </div>
    <p class="!mb-0 text-center font-serif text-xl font-semibold leading-9 text-text-primary">Ấn Quang Gia Ngôn Lục hết</p>
    <p class="!mb-0 text-center text-sm italic text-text-secondary">(dịch xong ngày 27 tháng 03 năm 2004)</p>
    <p class="!mb-0 text-center font-serif text-xl font-semibold leading-9 text-text-primary">Hết</p>
    <div class="my-10 flex items-center justify-center gap-4" aria-hidden="true"><span class="h-px w-20 bg-gradient-to-r from-transparent to-brand-primary"></span><span class="text-xl text-brand-primary">❀</span><span class="h-px w-20 bg-gradient-to-l from-transparent to-brand-primary"></span></div>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-an-quang-dai-su-gia-ngon-luc-bai-58-tang-bo-5-thu-goi-cu-si-vuong-tam-thien',
  slug: 'bai-58-tang-bo-5-thu-goi-cu-si-vuong-tam-thien',
  title: '5. Thư gởi cư sĩ Vương Tâm Thiền',
  type: 'article',
  status: 'published',
  order: 5,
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
