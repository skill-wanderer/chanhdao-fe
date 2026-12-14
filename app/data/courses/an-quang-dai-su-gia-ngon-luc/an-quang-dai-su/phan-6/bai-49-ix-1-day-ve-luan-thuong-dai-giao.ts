import type { Lesson, QuizQuestion } from '~/types/course'

const lessonMaterialUrl = (file: string): string => {
  const base = 'https://raw.githubusercontent.com/skill-wanderer/chanhdao-material/main/an-quang-dai-su-gia-ngon-luc/8.khuyen-nhu-cac-thien-tin-tai-gia/1.day-ve-luan-thuong-dai-giao'
  return `${base}/${encodeURIComponent(file)}`
}

const readingContent = `
<div class="prose-content">
  <section class="space-y-8">
    <header class="mb-2">
      <h2 class="!mt-0">1. Dạy về luân thường đại giáo</h2>
    </header>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8 first-of-type:border-t-0 first-of-type:pt-0">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Phải tận tánh học Phật mới có thể tận hết luân thường học Khổng. Phải tận hết luân thường học Khổng mới có thể tận tánh học Phật. Thử coi những bậc đại trung, đại hiếu và những vị phát huy tâm pháp của thánh hiền trong Nho Giáo xưa nay không vị nào là chẳng nghiên cứu kinh Phật sâu xa, ngầm tu thầm chứng. Hợp hai đạo Phật và Nho lại thì cả hai cùng tốt đẹp, tách ra thì cả hai cùng bị tổn thương; bởi lẽ, người trong cõi đời không ai chẳng thuộc trong vòng luân thường, mà cũng không ai ra khỏi tâm tánh được. Để trọn vẹn luân thường tâm tánh ấy thì dùng “chẳng làm các điều ác, vâng làm các điều thiện” của nhà Phật để khắc kỷ, giữ lễ, ngăn lòng tà, giữ lòng thành, dùng “cha hiền, con hiếu, anh nhường, em kính” để hỗ trợ. Do vậy, cha con, anh em v.v... dắt dìu nhau cùng trọn vẹn luân thường, tâm tánh, trừ khử phiền hoặc huyễn vọng để khôi phục Phật tánh sẵn có. Chẳng những về thể là một, mà về dụng cũng chẳng có hai!</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Phải biết rằng Phật pháp là pháp chung của cả chín pháp giới, không một ai là chẳng nên tu mà cũng không ai là chẳng thể tu nổi. Những kẻ nói Phật giáo vứt bỏ nhân luân, làm hại thánh đạo đều là những kẻ mù chẳng thấy hình sắc cứ luận càn. Vì sao nói như thế? Đức Phật đối với cha dạy lòng từ, với con dạy lòng hiếu, với vua dạy lòng nhân, với bầy tôi dạy lòng trung, chồng xướng vợ theo, anh nhường, em kính.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Với những lời lẽ hay đẹp, những hành vi tốt đẹp, không điều nào kinh Phật lại chẳng thuật rõ túc nhân hậu quả, tiền nhân hậu quả. Những điều Phật dạy về lòng từ, lòng hiếu... giống với Nho Giáo, nhưng những điều đạo Phật dạy về nhân quả ba đời thì Nho giáo còn chưa bao giờ được nghe đến, huống hồ là “đoạn Hoặc chứng chân” và “viên mãn Bồ Đề, quy về pháp vô sở đắc”! Tiếc là những kẻ ấy chưa được biết đến, chứ nếu đọc kỹ, nghĩ chín, ắt sẽ khóc lóc, đau đớn, tiếng rền cả đại thiên thế giới, buồn thương vì tội lỗi báng Phật vậy!</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Muốn học Phật, Tổ, trước hết phải giữ pháp Thánh Hiền. Nếu như thiếu sót bổn phận, trái nghịch luân thường thì đã là kẻ tội nhân danh giáo, còn làm đệ tử Phật sao được? Phật giáo tuy vượt ngoài thế pháp, nhưng gặp vua nói Nhân, gặp bầy tôi nói Trung, gặp cha nói Từ, gặp con nói Hiếu, từ cạn mà lần đến sâu, hạ học thượng đạt (học từ những điều căn bản, thấp kém, nhưng đạt được những điều cao quý). Hãy đọc kỹ An Sĩ Toàn Thư, ắt sẽ biết được đại khái vậy!</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Muốn làm Phật tử chân thật, phải bắt đầu làm chân Nho trước đã. Nếu đối với những sự như chí tâm thành ý, khắc kỷ, giữ lễ, giữ lòng kính, trọng lòng thành, hiếu đễ, vui vẻ, cung kính... mà chẳng thể tu tập, đôn đốc thì nền tảng chẳng kiên cố, học Phật sao được? Chọn lấy tôi trung trong đám con hiếu; kẻ tánh hạnh trái nghịch Nho phong lẽ nào gánh vác được gia nghiệp của Như Lai, trên nối tiếp huệ mạng, dưới hóa độ chúng sanh cơ chứ? Phật pháp không sự gì to lớn chẳng bao hàm, không điều gì nhỏ nhặt chẳng nêu lên. Dù là pháp thế gian hay xuất thế gian, không một pháp nào lại chẳng thuộc phạm vi của Phật pháp. Những kẻ câu nệ, hủ bại trong thế gian thường cứ bảo “xuất gia là trái nghịch luân lý”, họ đều là hạng chưa suy xét thấu đáo đã vội hủy báng, sợ mắc nghẹn nên bỏ ăn, tự chôn vùi tánh mạng, thật là đáng thương!</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Nếu có mở rộng được tầm mắt thì mới biết Phật pháp lưu truyền rộng rãi khắp trong ngoài Trung Hoa, đạo pháp thạnh hành cả hai ngàn năm qua, được rất nhiều vua thánh, tôi hiền, hào kiệt, vĩ nhân hộ trì, truyền bá. Lẽ đương nhiên đạo ấy phải là chân đạo mà phàm tình chẳng thể suy lường được nổi! Dù có bị một hai gã nho sĩ câu nệ, hủ bại bài xích, hay những tên vua bạo ác hủy phá, rốt cuộc hai tay vẫn không che nổi mặt trời, ngửa mặt nhổ lên trời, chỉ càng tự phô bày cái thấy biết kém cỏi, ít ỏi của mình mà thôi, tự lầm lạc gây tạo tội lỗi, chứ rốt cuộc Phật pháp có bị tổn hại gì đâu? Lại có kẻ bề ngoài làm ra vẻ chê bai Phật pháp, chứ bề trong lại thực sự tu chứng. Từ đời Tống đến nay, những bậc danh nho không có ai là chẳng như vậy cả! Cho nên Quang tôi nói “thành ý chánh tâm do vậy hãy còn khiếm khuyết” thật đúng là lời bàn quyết định vậy!</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Đối với việc học Phật, vốn phải trọn vẹn nhân đạo mới hòng hướng đến được. Nếu chẳng thật sự thực hành hiếu, đễ, trung, tín, lễ, nghĩa, liêm, sỉ, dù có suốt ngày thờ Phật, Phật cũng chẳng gia hộ! Ấy là vì Phật giáo bao gồm hết thảy các pháp thế gian, xuất thế gian. Vì thế với cha nói Từ, với con nói Hiếu, khiến ai nấy đều tận hết bổn phận làm người, sau đấy mới tu pháp xuất thế. Ví như muốn dựng lầu cao vạn trượng, ắt trước hết phải đắp nền móng kiên cố, khai thông đường nước thì lầu cao vạn trượng mới có thể xây lên được, mới vĩnh cửu chẳng hư hoại. Nếu như nền móng chẳng vững, ắt chưa xây xong đã sụp.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Sách Luận Ngữ nói: “Tuyển trung thần ư hiếu tử chi môn” (chọn tôi trung từ nơi con hiếu); học Phật cũng giống như vậy. Xưa kia, ông Bạch Cư Dị hỏi Ô Sào Thiền Sư: “Thế nào là đại ý Phật pháp?” Sư dạy: “Đừng làm các điều ác, vâng làm các điều lành”. Muốn học Phật pháp, phải khắc kỷ, dè dặt, việc gì cũng đều phải phát xuất từ cái tâm chân thật mà làm. Người như vậy mới đáng gọi là chân Phật tử. Nếu tấm lòng gian ác, lại toan mượn Phật pháp để tránh tội nghiệp, có khác gì trước đã uống thuốc độc, sau lại uống thuốc bổ, muốn cho thân thể khỏe mạnh, nhẹ nhàng, kéo dài tuổi thọ, phỏng có được chăng?</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Đại trượng phu muốn văn chương thiên hạ, công nghiệp vang dội vũ trụ, nhưng chẳng thể đoạn Hoặc chứng chân, liễu sanh thoát tử thì chỉ là chấp vào cái bên ngoài, bỏ sót cái bên trong, chấp cái Có tuy nó chỉ là đằng ngọn, bỏ đi cái Không dù nó chính là đằng gốc. Người đời ai có thể vẹn toàn được mọi việc, chúng ta chỉ nên gắng sức giữ vẹn luân thường, tận lực tu Tịnh nghiệp là được, cần gì phải bận tâm đến điều gì khác nữa!</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Trộm nghĩ Nho lễ coi trọng cúng tế Xuân Thu, Thích giáo đặt nặng việc quanh năm truy tiến. Nghĩ đến cái ân nguồn nước, cội cây mà thực hành cẩn thận, chu đáo việc truy tiến thì thế gian, xuất thế gian nào có gián đoạn chi?</p>
    </div>
    <div class="my-10 flex items-center justify-center gap-4" aria-hidden="true"><span class="h-px w-20 bg-gradient-to-r from-transparent to-brand-primary"></span><span class="text-xl text-brand-primary">❀</span><span class="h-px w-20 bg-gradient-to-l from-transparent to-brand-primary"></span></div>
  </section>
</div>
`

const questions: QuizQuestion[] = [
  {
    question: "Theo quan điểm được trình bày trong tài liệu, mối quan hệ mật thiết giữa việc \"tận tánh học Phật\" và \"tận hết luân thường học Khổng\" được mô tả như thế nào?",
    options: {
      a: "Học Khổng chỉ dành cho người ở thế gian, còn học Phật dành riêng cho người đã xuất gia nên không liên quan nhau.",
      b: "Học Phật là con đường tối cao, đòi hỏi người tu tập phải hoàn toàn loại bỏ các quy chuẩn luân thường Nho giáo.",
      c: "Người tận tánh học Phật chỉ cần chú trọng tâm tánh, không cần thực hành các hành vi hiếu đễ ngoài đời.",
      d: "Phải tận hết luân thường học Khổng mới có thể tận tánh học Phật và ngược lại.",
    },
    answer: "d",
  },
  {
    question: "Theo văn bản, việc kết hợp giữa Phật giáo và Nho giáo mang lại những giá trị nào cho việc tu dưỡng bản thân và giữ trọn luân thường?",
    options: {
      a: "Khuyến khích rời bỏ mọi bổn phận gia đình để mau chóng đạt được danh vọng thế gian.",
      b: "Dùng các chuẩn mực \"cha hiền, con hiếu, anh nhường, em kính\" của Nho giáo để dắt dìu nhau trọn vẹn bổn phận.",
      c: "Hỗ trợ trừ khử phiền hoặc huyễn vọng để khôi phục Phật tánh sẵn có.",
      d: "Dùng tinh thần \"chẳng làm các điều ác, vâng làm các điều thiện\" của nhà Phật để khắc kỷ, giữ lễ và ngăn lòng tà.",
    },
    answer: ["b", "c", "d"],
  },
  {
    question: "Điểm vượt trội nào của đạo Phật so với Nho giáo được tác giả nhấn mạnh khi bàn về giáo lý và sự giải thoát?",
    options: {
      a: "Các phương pháp giúp con người nhanh chóng đạt được công nghiệp vang dội vũ trụ.",
      b: "Quy định chi tiết về các nghi lễ cúng tế Xuân Thu trong triều đình.",
      c: "Chỉ tập trung dạy về lòng trung của bầy tôi đối với vua.",
      d: "Giáo lý về nhân quả ba đời, \"đoạn Hoặc chứng chân\" và \"viên mãn Bồ Đề\".",
    },
    answer: "d",
  },
  {
    question: "Để bác bỏ nhận định sai lầm cho rằng \"Phật giáo vứt bỏ nhân luân, làm hại thánh đạo\", tác giả đã đưa ra những luận điểm nào?",
    options: {
      a: "Đức Phật dạy đối với cha nói Từ, với con nói Hiếu, với vua nói Nhân, với bầy tôi nói Trung.",
      b: "Kinh Phật thuật rõ túc nhân hậu quả và tiền nhân hậu quả cho các hành vi tốt đẹp.",
      c: "Người xuất gia phải hoàn toàn cắt đứt quan hệ với cha mẹ và không được phép nhớ đến cội nguồn.",
      d: "Phật pháp được rất nhiều vua thánh, tôi hiền, hào kiệt hộ trì và lưu truyền suốt hai ngàn năm.",
    },
    answer: ["a", "b", "d"],
  },
  {
    question: "Hình ảnh so sánh \"dựng lầu cao vạn trượng\" trong văn bản nhằm truyền tải ẩn dụ gì về tiến trình tu học?",
    options: {
      a: "Muốn tu pháp xuất thế gian thì trước hết phải đắp nền móng kiên cố bằng việc thực hành trọn vẹn nhân đạo.",
      b: "Người tu học chỉ cần tập trung xây dựng ngọn lầu xuất thế mà không cần bận tâm đến nền móng luân thường.",
      c: "Xây dựng chùa chiền quy mô lớn là điều kiện bắt buộc trước khi bắt đầu nghiên cứu kinh điển.",
      d: "Nho giáo là phần ngọn lầu cao, còn Phật giáo là phần nền móng bên dưới.",
    },
    answer: "a",
  },
  {
    question: "Tác giả phê phán người có tấm lòng gian ác nhưng lại muốn mượn Phật pháp để tránh tội nghiệp bằng hình ảnh ví von nào?",
    options: {
      a: "Như hai tay che mặt trời, ngửa mặt nhổ lên trời.",
      b: "Như trước đã uống thuốc độc, sau lại uống thuốc bổ mong thân thể khỏe mạnh.",
      c: "Như sợ mắc nghẹn mà bỏ ăn, tự chôn vùi tánh mạng.",
      d: "Như kẻ mù chẳng thấy hình sắc cứ luận càn.",
    },
    answer: "b",
  },
  {
    question: "Những phẩm chất đạo đức Nho phong nào sau đây được xác định là nền tảng không thể thiếu đối với một người muốn trở thành \"chân Phật tử\"?",
    options: {
      a: "Giữ lòng kính, trọng lòng thành và vui vẻ cung kính.",
      b: "Chí tâm thành ý, khắc kỷ và giữ lễ.",
      c: "Mưu cầu công nghiệp vang dội vũ trụ và văn chương thiên hạ bằng mọi giá.",
      d: "Hiếu, đễ, trung, tín, lễ, nghĩa, liêm, sỉ.",
    },
    answer: ["a", "b", "d"],
  },
  {
    question: "Trong câu chuyện được dẫn lại giữa ông Bạch Cư Dị và Ô Sào Thiền Sư, câu trả lời nào được coi là đúc kết đại ý của Phật pháp?",
    options: {
      a: "\"Đừng làm các điều ác, vâng làm các điều lành.\"",
      b: "\"Tuyển trung thần ư hiếu tử chi môn.\"",
      c: "\"Viên mãn Bồ Đề, quy về pháp vô sở đắc.\"",
      d: "\"Thành ý chánh tâm, giữ lòng kính trọng lòng thành.\"",
    },
    answer: "a",
  },
  {
    question: "Theo lời khuyên của tác giả ở phần cuối văn bản, người đại trượng phu nên tập trung sức lực vào việc gì là thiết thực nhất?",
    options: {
      a: "Gắng sức giữ vẹn luân thường và tận lực tu Tịnh nghiệp.",
      b: "Từ bỏ việc cúng tế tổ tiên để tập trung vào việc nghiên cứu kinh điển sâu xa.",
      c: "Thiết lập công nghiệp vang dội vũ trụ để lưu danh hậu thế.",
      d: "Dành trọn thời gian để tranh luận với các nho sĩ hủ bại bài xích Phật giáo.",
    },
    answer: "a",
  },
  {
    question: "Nho giáo và Thích giáo thể hiện sự gắn kết trong tinh thần nhớ ơn nguồn cội qua những hành vi thực hành nào được đề cập?",
    options: {
      a: "Cả hai giáo lý đều yêu cầu hủy bỏ nghi thức tưởng niệm người đã mất để tránh chấp trước.",
      b: "Thích giáo đặt nặng việc quanh năm thực hành truy tiến cầu siêu.",
      c: "Nho lễ coi trọng nghi thức cúng tế vào hai mùa Xuân Thu.",
      d: "Cả hai đều xuất phát từ việc nghĩ đến cái ân nguồn nước cội cây.",
    },
    answer: ["b", "c", "d"],
  },
]

const lesson: Lesson = {
  id: 'lesson-an-quang-dai-su-gia-ngon-luc-bai-49-ix-1-day-ve-luan-thuong-dai-giao',
  slug: 'bai-49-ix-1-day-ve-luan-thuong-dai-giao',
  title: '1. Dạy về luân thường đại giáo',
  type: 'article',
  status: 'published',
  order: 2,
  learningMethods: [
    {
      type: 'reading',
      label: 'Bản đọc',
      icon: 'mdi:book-open-page-variant',
      infographicUrl: lessonMaterialUrl('Dung_Hòa_Nho_-_Phật.png'),
      readingContent,
    },
    {
      type: 'slide',
      label: 'Slide',
      icon: 'mdi:presentation',
      slideUrl: lessonMaterialUrl('Luân_Thường_Đại_Giáo.pdf'),
    },
    {
      type: 'video',
      label: 'Video',
      icon: 'mdi:play-circle-outline',
      videoUrl: 'https://www.youtube.com/embed/fZLmmt5r728',
    },
    {
      type: 'audio',
      label: 'Audio',
      icon: 'mdi:headphones',
      audioEmbedUrl: 'https://open.spotify.com/embed/episode/5Hz7kCvne8wII1ace5ooKF?si=FNuj7V1CSjiRPbxqzOun0A',
    },
  ],
  quiz: {
    title: 'Câu hỏi ôn tập - Dạy về luân thường đại giáo',
    passPercentage: 70,
    questions,
  },
}

export default lesson
