import type { Lesson, QuizQuestion } from '~/types/course'

const lessonMaterialUrl = (file: string): string => {
  const base = 'https://raw.githubusercontent.com/skill-wanderer/chanhdao-material/main/an-quang-dai-su-gia-ngon-luc/7.giai-quyet-nhung-nghi-hoac-thuong-gap/12.luan-ve-4-coi-tinh-do'
  return `${base}/${encodeURIComponent(file)}`
}

const readingContent = `
<div class="prose-content">
  <section class="space-y-8">
    <header class="mb-2">
      <h2 class="!mt-0">12. Luận về bốn cõi Tịnh Độ</h2>
    </header>

    <div class="space-y-4 border-t border-brand-primary/20 pt-8 first-of-type:border-t-0 first-of-type:pt-0">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Hai cõi Phàm Thánh Đồng Cư và Phương Tiện Hữu Dư là ước theo phàm phu đới nghiệp vãng sanh và tiểu thánh Nhị Thừa đã đoạn Kiến Tư Hoặc mà lập, chứ chẳng thể ước theo Phật mà luận. Nếu ước theo Phật mà nói thì chẳng những toàn thể bốn cõi Tịnh Độ đều là Tịch Quang, mà ngay cả đời ác ngũ trược, tam đồ ác đạo, không sự gì Phật chẳng thấy là Tịch Quang. Vì thế nói: “Tỳ Lô Giá Na ở khắp mọi nơi. Chỗ đức Phật ở gọi là Thường Tịch Quang”.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">“Khắp mọi nơi là Thường Tịch Quang” thì chỉ bậc đã chứng ngộ viên mãn Pháp Thân Tỳ Lô Giá Na quang minh chiếu khắp mới thọ dụng được thôi, còn mọi người khác đều mới chỉ chứng được vài phần. Từ Thập Tín trở xuống cho đến phàm phu, về Lý thì có Thường Tịch Quang Tịnh Độ, nhưng về Sự thì chẳng có. Nếu muốn hiểu rõ hãy nghiên cứu phần luận về bốn cõi Tịnh Độ trong sách Di Đà Yếu Giải; sách Phạm Võng Huyền Nghĩa cũng giảng đầy nghĩa này (Tỳ Lô Giá Na, Hán dịch là Quang Minh Biến Chiếu, hoặc Biến Nhất Thiết Xứ, chính là cực quả rốt ráo của chư Phật, là hiệu chung của những vị đã chứng viên mãn pháp thân thanh tịnh. Viên Mãn Báo Thân Lô Xá Na cũng thế. Như Thích Ca, Di Đà, Dược Sư, A Súc Bệ v.v... chỉ là những danh hiệu riêng của các hóa thân Phật mà thôi. Chữ Lô Xá Na, Hán dịch là Tịnh Mãn, do hết sạch Hoặc nghiệp, viên mãn trọn vẹn phước huệ nên ước theo quả báo do Trí Đức và Đoạn Đức cảm thành mà gọi như vậy).</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Lại phải biết rằng Thật Báo, Tịch Quang vốn là một cõi. Ước theo quả cảm bởi xứng tánh thì gọi là Thật Báo, ước theo lý được chứng rốt ráo thì gọi là Tịch Quang. Sơ Trụ mới dự vào Thật Báo, chứng được một phần Tịch Quang. Diệu Giác mới là thượng thượng Thật Báo, rốt ráo Tịch Quang. Như vậy từ Sơ Trụ cho đến Đẳng Giác đều chỉ chứng được vài phần hai cõi này, đối với cực quả Diệu Giác thì hai cõi ấy đều là rốt ráo.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Nói đến Thật Báo là chỉ ước về phần chứng, nói đến Tịch Quang là chỉ ước về cứu cánh. Tịch Quang vô tướng, Thật Báo có đủ cả vi trần số chẳng thể nghĩ bàn Hoa Tạng thế giới hải vi diệu trang nghiêm. Ví như hư không vốn chẳng phải là các tướng, nhưng hết thảy các tướng đều do hư không mà phát hiện. Lại như gương báu rỗng sáng, trong suốt, trọn chẳng có một vật gì, nhưng hễ Hồ đến Hồ liền hiện bóng, Hán đến Hán liền hiện bóng. Thật Báo và Tịch Quang tuy một mà hai, tuy hai mà một. Vì muốn cho người dễ hiểu nên nói là hai cõi.</p>
    </div>

    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Trong bốn cõi Tịnh Độ: người đới nghiệp vãng sanh sống trong Đồng Cư, người đoạn Kiến Hoặc sống trong Phương Tiện, người phá vô minh sống trong Thật Báo, người hết sạch Vô Minh trụ trong cõi Tịch Quang.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Thêm nữa, Thật Báo là ước theo quả báo cảm thành mà nói, Tịch Quang là ước theo lý tánh được chứng mà nói; chúng vốn thuộc một cõi, nhưng giảng như vậy cho người ta dễ hiểu. Vì thế, người phần chứng thuộc vào Thật Báo, người mãn chứng thuộc về Tịch Quang. Chứ thật sự trong cả hai cõi đều có đủ cả phần chứng lẫn mãn chứng. Trong Văn Sao, tôi đã từng trình bày tường tận.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Cõi Đồng Cư tuy có đủ ba cõi kia nhưng người chưa đoạn Hoặc chỉ thọ dụng được cảnh Đồng Cư. Dù là cảnh của người đới nghiệp vãng sanh nhưng chẳng thể gọi cõi đó là cõi phàm phu vì họ đều đạt được ba thứ Bất Thoái.</p>
    </div>
  </section>
</div>
`

const questions: QuizQuestion[] = [
  {
    question: 'Theo luận giải trong văn bản, cõi Phương Tiện Hữu Dư được thiết lập dựa trên đối tượng tu chứng nào?',
    options: {
      a: 'Các vị Bồ Tát đã phá trừ được từng phần Vô Minh Hoặc.',
      b: 'Phàm phu đới nghiệp vãng sanh chưa đoạn được Hoặc nghiệp.',
      c: 'Chư Phật đã chứng ngộ rốt ráo viên mãn Pháp Thân.',
      d: 'Tiểu thánh Nhị Thừa đã đoạn trừ được Kiến Tư Hoặc.',
    },
    answer: 'd',
  },
  {
    question: 'Dựa vào đoạn trích, những khẳng định nào sau đây là ĐÚNG về danh hiệu và các thân của chư Phật?',
    options: {
      a: 'Lô Xá Na (Viên Mãn Báo Thân) ước theo quả báo do Trí Đức và Đoạn Đức cảm thành mà gọi tên.',
      b: 'Các danh hiệu như Thích Ca, Di Đà, Dược Sư chỉ là danh hiệu riêng của các Hóa Thân Phật.',
      c: 'Tỳ Lô Giá Na và Lô Xá Na là danh hiệu riêng của các Hóa Thân Phật trong đời ác ngũ trược.',
      d: 'Tỳ Lô Giá Na là hiệu chung của những vị đã chứng viên mãn Pháp Thân thanh tịnh.',
    },
    answer: ['a', 'b', 'd'],
  },
  {
    question: 'Hai cõi Thật Báo và Tịch Quang vốn thuộc cùng một cõi. Sự khác biệt khi gọi thành hai tên cõi chủ yếu dựa trên cơ sở nào?',
    options: {
      a: 'Thật Báo ước theo Hóa Thân Phật, còn Tịch Quang ước theo Nhị Thừa Tiểu Thánh.',
      b: 'Thật Báo dành cho người đới nghiệp vãng sanh, còn Tịch Quang dành cho người đoạn Kiến Hoặc.',
      c: 'Thật Báo là cõi có hình tướng giới hạn, còn Tịch Quang là cõi ác đạo của phàm phu.',
      d: 'Thật Báo ước theo quả báo cảm thành bởi xứng tánh, còn Tịch Quang ước theo lý tánh được chứng rốt ráo.',
    },
    answer: 'd',
  },
  {
    question: 'Nhận định nào sau đây ĐÚNG về khả năng thọ dụng Thường Tịch Quang Tịnh Độ của các căn cơ?',
    options: {
      a: 'Từ Thập Tín trở xuống đến phàm phu, về Lý thì có Thường Tịch Quang Tịnh Độ, nhưng về Sự thì chưa có.',
      b: 'Phàm phu đới nghiệp vãng sanh lập tức thọ dụng trọn vẹn cả Lý lẫn Sự của cõi Thường Tịch Quang.',
      c: 'Đối với đức Phật, chẳng những bốn cõi Tịnh Độ mà ngay cả đời ác ngũ trược, tam đồ ác đạo đều là Tịch Quang.',
      d: 'Chỉ có bậc chứng ngộ viên mãn Pháp Thân Tỳ Lô Giá Na mới thọ dụng được trọn vẹn rốt ráo Thường Tịch Quang.',
    },
    answer: ['a', 'c', 'd'],
  },
  {
    question: 'Tác giả mượn hình ảnh "hư không" và "gương báu rỗng sáng" để làm rõ mối quan hệ giữa hai cõi nào?',
    options: {
      a: 'Đồng Cư và Tịch Quang',
      b: 'Phương Tiện và Thật Báo',
      c: 'Thật Báo và Tịch Quang',
      d: 'Đồng Cư và Phương Tiện',
    },
    answer: 'c',
  },
  {
    question: 'Một vị Bồ Tát vừa mới đạt đến tầng vị Sơ Trụ thì mức độ chứng ngộ đối với hai cõi Thật Báo và Tịch Quang như thế nào?',
    options: {
      a: 'Mới dự vào cõi Thật Báo và chứng được một phần Tịch Quang.',
      b: 'Chỉ thọ dụng được cõi Phương Tiện Hữu Dư vì chưa sạch Vô Minh.',
      c: 'Chưa chứng được phần nào của cả hai cõi Thật Báo và Tịch Quang.',
      d: 'Đã đạt đến thượng thượng Thật Báo và rốt ráo Tịch Quang.',
    },
    answer: 'a',
  },
  {
    question: 'Những khẳng định nào sau đây ĐÚNG về cõi Phàm Thánh Đồng Cư và người vãng sanh về cõi này?',
    options: {
      a: 'Cõi Đồng Cư về bản chất vốn có đủ cảnh giới của ba cõi Tịnh Độ còn lại.',
      b: 'Cõi Đồng Cư là nơi người đới nghiệp vãng sanh cư trú và thọ dụng.',
      c: 'Người vãng sanh về Đồng Cư khi chưa đoạn Hoặc vẫn có nguy cơ bị thối chuyển rơi vào tam đồ ác đạo.',
      d: 'Dù chưa đoạn Hoặc nhưng người đới nghiệp vãng sanh không bị gọi là phàm phu vì họ đều đạt ba thứ Bất Thoái.',
    },
    answer: ['a', 'b', 'd'],
  },
  {
    question: 'Tầng vị tu chứng nào được xác định là đạt đến "thượng thượng Thật Báo, rốt ráo Tịch Quang"?',
    options: {
      a: 'Đẳng Giác',
      b: 'Thập Tín',
      c: 'Diệu Giác',
      d: 'Sơ Trụ',
    },
    answer: 'c',
  },
  {
    question: 'Trong phần chú thích của văn bản, danh hiệu "Tỳ Lô Giá Na" được dịch nghĩa sang chữ Hán là gì?',
    options: {
      a: 'Quang Minh Biến Chiếu hoặc Biến Nhất Thiết Xứ',
      b: 'Phương Tiện Hữu Dư',
      c: 'Đới Nghiệp Vãng Sanh',
      d: 'Tịnh Mãn do hết sạch Hoặc nghiệp',
    },
    answer: 'a',
  },
  {
    question: 'Hãy chọn các ghép nối CHÍNH XÁC giữa đối tượng tu chứng và cõi Tịnh Độ tương ứng theo phân loại trong văn bản:',
    options: {
      a: 'Người đoạn Kiến Hoặc → Cõi Phương Tiện Hữu Dư.',
      b: 'Người đới nghiệp vãng sanh → Cõi Phàm Thánh Đồng Cư.',
      c: 'Người phá từng phần Vô Minh → Cõi Thật Báo Trang Nghiêm.',
      d: 'Người dứt sạch Vô Minh → Cõi Thường Tịch Quang.',
    },
    answer: ['a', 'b', 'c', 'd'],
  },
]

const lesson: Lesson = {
  id: 'lesson-an-quang-dai-su-gia-ngon-luc-bai-37-viii-12-luan-ve-bon-coi-tinh-do',
  slug: 'bai-37-viii-12-luan-ve-bon-coi-tinh-do',
  title: '12. Luận về bốn cõi Tịnh Độ',
  type: 'article',
  status: 'published',
  order: 14,
  learningMethods: [
    {
      type: 'reading',
      label: 'Bản đọc',
      icon: 'mdi:book-open-page-variant',
      infographicUrl: lessonMaterialUrl('Sơ_đồ_bốn_cõi_Tịnh_độ.png'),
      readingContent,
    },
    {
      type: 'slide',
      label: 'Slide',
      icon: 'mdi:presentation',
      slideUrl: lessonMaterialUrl('Bốn_Cõi_Tịnh_Độ.pdf'),
    },
    {
      type: 'video',
      label: 'Video',
      icon: 'mdi:play-circle-outline',
      videoUrl: 'https://www.youtube.com/embed/PLRrklPx9aw',
    },
    {
      type: 'audio',
      label: 'Audio',
      icon: 'mdi:headphones',
      audioEmbedUrl: 'https://open.spotify.com/embed/episode/5Y63sPyXXFHRQoPV3G94va?si=CQe2urVPRHizA_ADojBrPg',
    },
  ],
  quiz: {
    title: 'Câu hỏi ôn tập - Luận về bốn cõi Tịnh Độ',
    passPercentage: 70,
    questions,
  },
}

export default lesson