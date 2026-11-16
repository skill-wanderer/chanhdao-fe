import type { Lesson, QuizQuestion } from '~/types/course'

const lessonMaterialUrl = (file: string): string => {
  const base = 'https://raw.githubusercontent.com/skill-wanderer/chanhdao-material/main/an-quang-dai-su-gia-ngon-luc/7.giai-quyet-nhung-nghi-hoac-thuong-gap/11.luan-ve-trung-am'
  return `${base}/${encodeURIComponent(file)}`
}

const readingContent = `
<div class="prose-content">
  <section class="space-y-8">
    <header class="mb-2">
      <h2 class="!mt-0">11. Luận về Trung Ấm</h2>
    </header>

    <div class="space-y-4 border-t border-brand-primary/20 pt-8 first-of-type:border-t-0 first-of-type:pt-0">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Trung Ấm tức là thần thức, chẳng phải là thần thức biến thành Trung Ấm, thế tục gọi là “linh hồn”. Những thuyết “Trung Ấm cứ bảy ngày lại một lần sống chết, bốn mươi chín ngày ắt sẽ đầu thai”... chẳng nên chấp nê. Trung Ấm có sống chết là do vô minh trong tâm biến hiện tướng sanh diệt, đừng ngây ngô tưởng Trung Ấm [thật sự] có sống chết như người trong thế gian. Trung Ấm thọ sanh, nhanh thì như trong khoảng khảy ngón tay liền vào tam đồ, lục đạo; chậm thì đến bốn mươi chín ngày hoặc lâu hơn bốn mươi chín ngày v.v...</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Người mới chết mà có thể khiến người quen biết trông thấy vào ban ngày hay ban đêm, tiếp xúc với hoặc trò chuyện với người đó thì chẳng riêng gì Trung Ấm mới làm được như vậy, ngay cả những người đã thọ sanh trong đường thiện hay ác vẫn có thể vì người quen thuộc, thân thích khi trước mà hiện hình một phen. Đây tuy là do ý niệm của người đó biến hiện, nhưng chủ yếu là do những thần thánh trong thế gian hỗ trợ nhằm bóng gió chỉ bày: con người chết đi, thần minh (thần thức) chẳng diệt và quả báo thiện ác chẳng phải là hư huyễn vậy!</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Nếu không, người dương gian chẳng biết đến việc cõi âm, mù quáng cho rằng người chết đi thân xác đã mục nát thì thần thức cũng phải phiêu tán, rồi bao người phụ họa theo khiến cho người trong khắp thế gian cùng bị hãm trong hầm sâu tà kiến “chẳng có nhân quả, chẳng có đời sau, hậu thế”, sẽ thấy người lành cũng chẳng tự nỗ lực tu đức, kẻ ác càng muốn cùng hung cực ác tạo nghiệp. Dù có lời Phật dạy mà vẫn không có cách nào để chứng minh thì ai chịu tin nhận đây?</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Những chuyện hiện hình hiện bóng ấy đủ chứng tỏ lời Phật chẳng dối, quả báo phân minh, chẳng những người lành càng hướng tới điều lành, ngay cả kẻ ác cũng bị những tình lý ấy khuất phục, chẳng đến nỗi mười phần quyết liệt. Thiên địa, quỷ thần muốn cho con người hiểu rõ việc ấy nên mới có những chuyện người đã chết hiện thân trong cõi đời, người dương gian xử án cõi âm v.v... Đấy đều là vì muốn hỗ trợ Phật pháp, giúp sức phô diễn trị đạo. Lý này rất vi tế, nhưng quan hệ rất lớn. Những chuyện như vậy xưa nay chép trong sách vở rất nhiều, nhưng chưa hề nói rõ nguồn gốc của sự biến hiện đó cũng như những lợi ích liên quan.</p>
    </div>

    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Trung Ấm tuy lìa thân xác, nhưng vẫn có tình kiến về thân xác giống như khi chưa chết. Đã có tình kiến về thân xác, đương nhiên [nảy sanh ý niệm] phải có cơm áo để sử dụng. Do phàm phu nghiệp chướng quá nặng, chẳng biết Ngũ Uẩn vốn là không, nên [người trong trạng thái Trung Ấm] chẳng khác gì với người sống. Nếu là bậc đủ đại trí huệ sẽ nhằm ngay lúc trút bỏ xác thân không còn phải nương tựa nữa, liền biết Ngũ Uẩn là không nên các khổ tiêu diệt, nhất chân hiển hiện, vạn đức phô bày trọn vẹn.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Tuy cảnh giới [người sống và kẻ chết] bất tất phải nhất định giống hệt nhau, nhưng nào trở ngại gì đến việc tùy tình kiến mỗi người mà có các thứ cần dùng. Ví như khi đốt quần áo giấy, người còn sống chỉ giữ ý tưởng gởi áo cho người chết, còn quần áo lớn, nhỏ, ngắn, dài làm sao vừa vặn thích hợp cho được. Nhưng do tình kiến của người sống lẫn tình kiến của người chết, quần áo sẽ vừa vặn cả. Điều này giúp ta thấy được nghĩa lý lớn lao “hết thảy các pháp tùy tâm chuyển biến”...</p>
    </div>
  </section>
</div>
`

const questions: QuizQuestion[] = [
  {
    question: 'Theo văn bản, bản chất thực sự của việc Trung Ấm cứ bảy ngày lại có một lần "sống chết" là gì?',
    options: {
      a: 'Do vô minh trong tâm biến hiện ra tướng sanh diệt chứ không phải sống chết thực sự.',
      b: 'Do quy định nghiêm ngặt của luật tự nhiên tại cõi âm dành cho mọi linh hồn.',
      c: 'Do sự phán xét và xử phạt định kỳ của các vị quỷ thần cai quản cõi âm.',
      d: 'Do sự phân hủy cơ thể vật lý ở cõi trần tác động trực tiếp lên thần thức.',
    },
    answer: 'a',
  },
  {
    question: 'Thời gian thọ sanh vào các cõi của Trung Ấm diễn ra như thế nào?',
    options: {
      a: 'Luôn luôn diễn ra tức thì ngay tại thời điểm trút hơi thở cuối cùng.',
      b: 'Nhanh thì trong khoảng khảy ngón tay, chậm thì bốn mươi chín ngày hoặc lâu hơn.',
      c: 'Được cố định theo từng chu kỳ bảy ngày cho đến khi hết nghiệp nợ.',
      d: 'Bắt buộc phải trải qua đúng bốn mươi chín ngày mới có thể đầu thai.',
    },
    answer: 'b',
  },
  {
    question: 'Hiện tượng người chết hiện hình trò chuyện với người sống chủ yếu do nguyên nhân nào tạo thành?',
    options: {
      a: 'Hoàn toàn do linh hồn người chết tự mình vận dụng năng lực để trở về.',
      b: 'Do sự hoài niệm và tưởng tượng quá mức của người còn sống biến hiện ra.',
      c: 'Do người chết chưa thọ sanh nên bị mắc kẹt hoàn toàn ở cõi dương gian.',
      d: 'Do ý niệm người chết kết hợp với sự hỗ trợ của thần thánh nhằm chỉ bày về nhân quả.',
    },
    answer: 'd',
  },
  {
    question: 'Vì sao Trung Ấm của phàm phu vẫn có nhu cầu cơm áo và sinh hoạt giống như khi còn sống?',
    options: {
      a: 'Vì luật cõi âm bắt buộc thần thức phải tiếp tục duy trì thói quen sinh hoạt cũ.',
      b: 'Vì Trung Ấm vẫn giữ tình kiến về thân xác và chưa nhận ra Ngũ Uẩn vốn là không.',
      c: 'Vì cõi Trung Ấm có điều kiện thời tiết và môi trường giống hệt cõi phàm trần.',
      d: 'Vì thể xác vật lý của họ ở cõi trần vẫn đang cần tiếp nhận năng lượng dưỡng chất.',
    },
    answer: 'b',
  },
  {
    question: 'Việc đốt quần áo giấy có kích thước không chuẩn xác nhưng người chết vẫn mặc vừa vặn thể hiện nghĩa lý nào?',
    options: {
      a: 'Thế giới tâm linh có khả năng tự động sửa chữa các vật thể vật lý.',
      b: 'Hết thảy các pháp đều tùy thuộc vào tâm thức mà chuyển biến.',
      c: 'Thần thức người chết có thể co giãn kích thước cơ thể tùy thích.',
      d: 'Quần áo giấy khi cháy sẽ tự khôi phục lại kích thước thật ban đầu.',
    },
    answer: 'b',
  },
]

const lesson: Lesson = {
  id: 'lesson-an-quang-dai-su-gia-ngon-luc-bai-36-viii-11-luan-ve-trung-am',
  slug: 'bai-36-viii-11-luan-ve-trung-am',
  title: '11. Luận về Trung Ấm',
  type: 'article',
  status: 'published',
  order: 13,
  learningMethods: [
    {
      type: 'reading',
      label: 'Bản đọc',
      icon: 'mdi:book-open-page-variant',
      infographicUrl: lessonMaterialUrl('Hiểu_Đúng_Về_Trung_Ấm.png'),
      readingContent,
    },
    {
      type: 'slide',
      label: 'Slide',
      icon: 'mdi:presentation',
      slideUrl: lessonMaterialUrl('Luận_Về_Trung_Ấm.pdf'),
    },
    {
      type: 'video',
      label: 'Video',
      icon: 'mdi:play-circle-outline',
      videoUrl: 'https://www.youtube.com/embed/Tkyqi0JBp0E',
    },
    {
      type: 'audio',
      label: 'Audio',
      icon: 'mdi:headphones',
      audioEmbedUrl: 'https://open.spotify.com/embed/episode/1P923k3hV4sn2KFkakjRYV?si=74sznu55T2OkuhFm5CORcQ',
    },
  ],
  quiz: {
    title: 'Câu hỏi ôn tập - Luận về Trung Ấm',
    passPercentage: 70,
    questions,
  },
}

export default lesson