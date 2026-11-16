import type { Lesson, QuizQuestion } from '~/types/course'

const lessonMaterialUrl = (file: string): string => {
  const base = 'https://raw.githubusercontent.com/skill-wanderer/chanhdao-material/main/an-quang-dai-su-gia-ngon-luc/7.giai-quyet-nhung-nghi-hoac-thuong-gap/15.luan-ve-canh-gioi'
  return `${base}/${encodeURIComponent(file)}`
}

const readingContent = `
<div class="prose-content">
  <section class="space-y-8">
    <header class="mb-2">
      <h2 class="!mt-0">15. Luận về cảnh giới</h2>
    </header>

    <div class="space-y-4 border-t border-brand-primary/20 pt-8 first-of-type:border-t-0 first-of-type:pt-0">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Người niệm Phật lâm chung được Phật tiếp dẫn; đấy là chúng sanh và Phật cảm ứng đạo giao, dù chẳng lìa khỏi tâm nghĩ tưởng nhưng chẳng thể nói là [cảnh giới ấy] chỉ do mỗi mình tâm tưởng hiện, tuyệt đối chẳng có chuyện Phật, Thánh nào đến nghênh tiếp cả! Tâm tạo địa ngục thì lâm chung tướng địa ngục hiện. Tâm tạo Phật quốc thì lâm chung tướng Phật quốc hiện.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Nói “tướng tùy tâm hiện” thì được, nhưng nói “chỉ có tâm không có cảnh” thì chẳng được. Nếu bậc đại giác Thế Tôn nói “chỉ có tâm không có cảnh” thì chẳng có lỗi gì, chứ nếu các hạ nói như vậy ắt sẽ rớt vào tri kiến đoạn diệt, ắt thành tà thuyết phá hoại pháp môn tu chứng của đức Như Lai; chẳng thể không dè dặt được. Nếu nói tỉ mỉ mỗi điều, ắt phí bút mực. Biết một ắt sẽ suy được cả ba, không còn sót nghĩa nào.</p>
    </div>

    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Phải biết rằng hiện tại không có pháp nhất định. Do cái thấy của mỗi người khác nhau nên hãy tạm gác những cảnh giới của Phật, Bồ Tát lại đó, chỉ dùng những cảnh phàm tiểu để giảng rõ. Ông Tử Tấn là con vua Châu Linh Vương, học đạo tiên bảy ngày, khi xuất hiện ở Hầu Sơn thì đã qua đời Tấn. Vì thế mới có thơ rằng:<br>
      Vương tử khứ cầu tiên,<br>
      Đan thành nhập cửu thiên,<br>
      Động trung phương thất nhật,<br>
      Thế thượng kỳ thiên niên.<br>
      (Vương tử học đạo tiên,<br>
      Thành đạo dạo cửu thiên,<br>
      Trong động chỉ bảy bữa,<br>
      Trần gian gần nghìn niên)<br>
      (Chữ “kỷ” phải đọc giọng bằng, có nghĩa là “gần”. Từ đời Châu Linh Vương đến nhà Tấn, thời gian dài gần một ngàn năm)</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Lại như ông Lã Thuần Dương gặp Chung Ly Quyền trong quán trọ ở Hàm Đan, ông Chung khuyên họ Lã học đạo Tiên, họ Lã muốn được phú quý rồi mới học. Chung trao cho Lã một cái gối bảo hãy ngủ một giấc. Họ Lã mộng thấy mình làm quan từ chức nhỏ đến chức lớn, rồi làm đến Tể Tướng. Năm mươi năm phú quý vinh hoa, thật ít có trong đời. Con cháu đầy nhà, thường sung sướng không tai ương gì. Sau vì một chuyện chẳng hợp ý bề trên bèn tự thoái quan. Lúc tỉnh giấc ra, chủ quán trọ còn đang nấu nồi cháo kê vàng!</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Trong mộng thấy ra vào làm tể tướng, bao nhiêu là chuyện lớn, thời gian lâu cả năm mươi năm, tỉnh giấc, nồi cháo kê vàng vẫn chưa nhừ. Đấy chẳng qua là cảnh do tiên nhân biến hiện, mà còn có thể trong một niệm biến hiện những sự nghiệp, cảnh giới của cả năm mươi năm; huống hồ là cảnh giới của Phật là vị trời trong trời, là thánh của các thánh, của các vị đại Bồ Tát đã chứng Pháp Thân? Vì thế, ngài Thiện Tài vào trong lầu gác của đức Di Lặc, vào trong một lỗ chân lông của đức Phổ Hiền, đều ở trong mười phương thế giới hành lục độ vạn hạnh trải Phật sát vi trần số kiếp. Xem đoạn văn ấy, ông còn có thể suy lường được chăng?</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Phải biết rằng ba đời không thật thể, còn là phận phàm phu thì chỉ thấy được cảnh giới của phàm phu, chẳng được vin vào cảnh giới phàm phu thấy được đó mà bảo cảnh giới của Phật, Bồ Tát cũng giống như thế, chẳng có gì khác! Nay tôi dùng ví dụ để giảng rõ: Như gương soi tỏ mấy mươi tầng núi sông, lầu gác, thật chẳng có gần xa, nhưng gần xa rành rành! Sắc pháp thế gian còn như thế, huống là bậc đã chứng tâm pháp duy tâm tự tánh ư? Bởi thế mới nói: “Ư nhất hào đoan, hiện bảo vương sát, tọa vi trần lý, chuyển đại pháp luân” (trên đầu sợi lông, hiện cõi bảo vương, ngồi trong vi trần chuyển đại pháp luân).</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Mười đời xưa nay, trước sau chẳng lìa đương niệm, vô biên cõi nước chẳng xa cách [một khoảng nhỏ bằng] đầu sợi lông! Phàm những gì thuộc về cảnh giới chẳng thể nghĩ bàn thì hãy nên ngửa tin lời Phật, đừng suy lường xằng. Nếu như khẩn thiết đến cùng cực, sẽ tự hiểu rõ hết, cũng chẳng cần phải hỏi ai khác cả. Nếu chẳng khẩn thiết, chí thành, dù ra sức lễ bái, trì tụng, nhưng cứ suốt ngày đem những cảnh giới mà phàm phu chẳng thể suy lường được để cuồng vọng suy lường thì có khác gì đi theo vết xe đổ của huyễn nhân pháp sư, dù có muốn chẳng vướng lấy tội báo báng Phật, báng Pháp, báng Tăng cũng chẳng thể được!</p>
    </div>

    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Biết lệnh nghiêm<sup class="ml-0.5 text-xs font-semibold text-brand-accent">54</sup> có rất nhiều điều linh cảm, tôi khôn ngăn bội phục. Như ước về lúc thọ pháp, nếu Đại Sĩ cùng thiên long bát bộ cùng hiện thì Mật Tông vẫn có cấm giới chẳng cho tuyên truyền diệu cảnh. Đấy phải chăng là vì lòng sùng phụng trong sạch, bền chắc mà ngài thuận lòng thị hiện chăng? Nếu hiểu như vậy, nhất định [người được thấy diệu cảnh đó] phải có sở chứng. Nếu [người ấy] không có sở chứng, nhất định thánh chẳng tùy tiện ứng hiện xuông!</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Còn như việc “thấy ứng thân” như luận Khởi Tín đã nói thì đó là tình cảnh người niệm Phật lúc lâm chung, vì chưa phá được vô minh nên ứng thân, báo thân, pháp thân [người ấy] được thấy đó đều chẳng phải là do thiện căn của người ấy mà được thấy. Bồ Tát ứng hiện ở Phạm Âm động tại Phổ Đà cũng là phương tiện quyền biến để tăng trưởng tín tâm cho chúng sanh, tuy người người được thấy nhưng chẳng thể lấy đó làm chứng cứ. Nếu cứ vin vào đó, ắt sẽ khiến hết thảy mọi người đều dựa dẫm vào đó mà đồn thổi. Người xưa được thấy Bồ Tát Văn Thù ở Ngũ Đài rất nhiều, nhưng đều là những vị có đại nhân duyên hoặc là công phu tu tập sâu dày, hễ ai gặp Ngài đều có điểm chứng ngộ giải nhập.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Năm Quang Tự thứ mười hai, Quang tôi triều bái Ngũ Đài, trước hết ngụ tại xưởng chế tạo lưu ly ở Bắc Kinh, tìm tác phẩm Thanh Lương Sơn Chí khắp nơi nhưng chỉ tìm được một bộ, thường xem hằng ngày. Do trời lạnh, đến tháng Ba mới đến được núi. Ở trên núi hơn bốn mươi ngày, thấy những người lên núi triều bái, đa số nói được thấy Bồ Tát Văn Thù, nhưng người thật sự hành trì rất ít. Thế mới biết là những người lên núi triều bái nói được thấy Bồ Tát đều chỉ nói dựa theo những tích chuyện của cổ nhân để khoe khoang đó thôi. Nếu ai thật sự được thấy ắt sẽ giấu kín. Vàng thau khác biệt! Nếu không, ngài Văn Thù chẳng tự trọng, khinh thị hiện thân, còn ra thế nào nữa?</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">“Lý tức Phật” hết thảy chúng sanh đều có, chứ chẳng phải chỉ riêng người nghịch trần hiệp giác. Nếu là hạng nghịch trần hiệp giác thì đã thuộc về “danh tự tức Phật”. Ông X. nọ [khoe] khi nhập định giống hệt như Tỳ Lô Giá Na, khi xuất định lại vẫn là phàm phu, nhưng chẳng biết hổ thẹn, còn lớn tiếng khinh người. Nếu thật sự giống hệt như Tỳ Lô Giá Na, quyết chẳng đến nỗi vẫn là phàm phu! Ông ta toan dùng Mật tông để lòe người, chẳng biết rằng Quang tôi dù chẳng biết Mật tông đi nữa, lẽ nào chẳng biết đúng sai, dễ hồ lung lạc được ư?</p>
    </div>

    <div class="my-10 flex items-center justify-center gap-4" aria-hidden="true"><span class="h-px w-20 bg-gradient-to-r from-transparent to-brand-primary"></span><span class="text-xl text-brand-primary">❀</span><span class="h-px w-20 bg-gradient-to-l from-transparent to-brand-primary"></span></div>
    <h3 class="!mt-10 !mb-3">Chú thích:</h3>
    <div class="space-y-2 rounded-xl bg-surface-card px-5 py-4 text-base leading-7 text-text-secondary">
      <p class="!mb-0 text-justify"><sup class="mr-0.5 text-xs font-semibold text-brand-accent">54</sup> . Lệnh nghiêm: tiếng gọi cha người khác một cách tôn kính.</p>
    </div>
  </section>
</div>
`

const questions: QuizQuestion[] = [
  {
    question: 'Theo đoạn trích, quan điểm nào về cảnh giới khi niệm Phật lâm chung bị coi là dễ rơi vào "tri kiến đoạn diệt"?',
    options: {
      a: 'Cho rằng việc Phật tiếp dẫn chỉ do mỗi mình tâm tưởng hiện chứ hoàn toàn không có Phật Thánh nghênh tiếp.',
      b: 'Cho rằng cảnh giới lâm chung phản ánh sự ứng hiện diệu cảnh do lòng sùng phụng bền chắc.',
      c: 'Cho rằng tướng địa ngục hay Phật quốc hiện ra là do tâm tạo nên ("tướng tùy tâm hiện").',
      d: 'Cho rằng chúng sanh và Phật có sự cảm ứng đạo giao khi đến thời điểm lâm chung.',
    },
    answer: 'a',
  },
  {
    question: 'Tích chuyện về Vương Tử Tấn học đạo tiên ở Hầu Sơn được tác giả dẫn chứng nhằm mục đích chính là gì?',
    options: {
      a: 'Minh họa việc biến hiện cảnh giới phàm tiên có thể làm thời gian 7 ngày trong động tương đương gần nghìn năm trần gian.',
      b: 'Chứng minh rằng việc tu tập theo đạo tiên dễ dàng và nhanh chóng đạt kết quả hơn tu Phật.',
      c: 'Khuyên bảo người tu hành không nên lãng phí thời gian vào việc học đạo tiên ở Hầu Sơn.',
      d: 'Khẳng định Vương Tử Tấn đã chứng đạt Pháp Thân tương đương với các vị đại Bồ Tát.',
    },
    answer: 'a',
  },
  {
    question: 'Chi tiết nào trong câu chuyện Lã Thuần Dương gặp Chung Ly Quyền tại Hàm Đan thể hiện sự biến hiện kỳ diệu về thời gian trong mộng?',
    options: {
      a: 'Ông bị phạt bãi quan cởi áo trở về làm phàm phu ngay trong lúc tỉnh giấc.',
      b: 'Nồi cháo kê vàng của chủ quán trọ vẫn chưa nhừ dù mộng trải qua 50 năm phú quý.',
      c: 'Chung Ly Quyền đã rời khỏi quán trọ từ trước khi Lã Thuần Dương kịp tỉnh giấc.',
      d: 'Lã Thuần Dương thực sự làm Tể tướng ngoài đời thực suốt 50 năm sau khi tỉnh giấc.',
    },
    answer: 'b',
  },
  {
    question: 'Ví dụ về chiếc gương soi tỏ mấy mươi tầng núi sông được tác giả sử dụng để giải thích nguyên lý nào?',
    options: {
      a: 'Phàm phu có thể dùng trí tuệ lý luận để soi chiếu trọn vẹn mọi cảnh giới của Bồ Tát.',
      b: 'Mắt phàm phu luôn bị đánh lừa bởi mọi hình ảnh phản chiếu trong thế gian hiện tại.',
      c: 'Sắc pháp hay tâm pháp đều có thể hiện rành rành xa gần nhưng thực chất chẳng có xa gần.',
      d: 'Thế giới vật chất sắc pháp hoàn toàn độc lập và không phản chiếu tâm pháp duy tâm tự tánh.',
    },
    answer: 'c',
  },
  {
    question: 'Thái độ đúng đắn mà tác giả khuyên người tu học nên có đối với các cảnh giới bất khả tư nghì của Phật và Bồ Tát là gì?',
    options: {
      a: 'Vin vào những gì mắt phàm thấy được để khẳng định cảnh giới của Phật cũng giống như vậy.',
      b: 'Tuyên truyền rộng rãi mọi diệu cảnh mình chứng kiến để tăng trưởng tín tâm cho chúng sanh.',
      c: 'Dùng các giáo lý Mật Tông để phân tích và suy đoán cho tỏ tường từng cảnh giới.',
      d: 'Ngửa tin lời Phật và khẩn thiết chí thành tu tập, không đem tâm phàm phu cuồng vọng suy lường.',
    },
    answer: 'd',
  },
  {
    question: 'Theo văn bản, Mật Tông có quy định cấm giới nào liên quan đến việc thị hiện diệu cảnh?',
    options: {
      a: 'Không được đi chiêm bái các ngọn núi linh thiêng như Ngũ Đài.',
      b: 'Không được tuyên truyền diệu cảnh ra bên ngoài.',
      c: 'Không được phép nhập định ở nơi đông người triều bái.',
      d: 'Không được truyền thụ quy trình niệm Phật lâm chung cho phàm phu.',
    },
    answer: 'b',
  },
  {
    question: 'Theo tác giả, đặc điểm của những bậc cổ nhân có đại nhân duyên thực sự được thấy Bồ Tát Văn Thù tại Ngũ Đài Sơn là gì?',
    options: {
      a: 'Họ đều lập tức ghi lại trải nghiệm vào bộ sách Thanh Lương Sơn Chí để truyền lại.',
      b: 'Họ lập tức chứng được thân Tỳ Lô Giá Na ngay khi xuất định.',
      c: 'Họ sẽ công khai kể lại cho tất cả những người lên núi triều bái cùng nghe.',
      d: 'Họ đều có điểm chứng ngộ giải nhập và nếu thật sự thấy thì sẽ giấu kín.',
    },
    answer: 'd',
  },
  {
    question: 'Khi đến triều bái Ngũ Đài Sơn vào năm Quang Tự thứ 12, tác giả đã nhận ra thực trạng gì ở đa số người đi triều bái?',
    options: {
      a: 'Đa số nói thấy Bồ Tát nhưng chỉ dựa theo tích cũ để khoe khoang chứ người thật sự hành trì rất ít.',
      b: 'Hầu hết người triều bái đều nghiêm túc tu tập và giấu kín diệu cảnh mình gặp.',
      c: 'Tất cả những người xưng thấy Bồ Tát đều đã phá được vô minh và chứng Báo Thân.',
      d: 'Mọi người lên núi triều bái đều đem theo một bộ Thanh Lương Sơn Chí để tra cứu.',
    },
    answer: 'a',
  },
  {
    question: 'Theo bài viết, điểm khác biệt giữa "Lý tức Phật" và "Danh tự tức Phật" là gì?',
    options: {
      a: '"Lý tức Phật" hết thảy chúng sanh đều có, còn "Danh tự tức Phật" thuộc về hạng người nghịch trần hiệp giác.',
      b: '"Lý tức Phật" biểu hiện qua việc thấy ứng thân, còn "Danh tự tức Phật" biểu hiện qua việc thấy báo thân.',
      c: '"Lý tức Phật" đạt được khi nhập định Mật tông, còn "Danh tự tức Phật" đạt được khi niệm Phật lâm chung.',
      d: '"Lý tức Phật" chỉ có ở bậc chứng Pháp Thân, còn "Danh tự tức Phật" có ở tất cả phàm phu.',
    },
    answer: 'a',
  },
  {
    question: 'Vì sao nhân vật "ông X" được đề cập ở cuối bài viết lại bị tác giả phê bình?',
    options: {
      a: 'Khoe khi nhập định giống hệt Tỳ Lô Giá Na nhưng khi xuất định vẫn là phàm phu khinh người, toan dùng Mật Tông để lòe người.',
      b: 'Phủ nhận hoàn toàn sự linh cảm và cấm giới tuyên truyền diệu cảnh của Mật Tông.',
      c: 'Cho rằng người niệm Phật lâm chung không thể cảm ứng được với ứng thân của Phật.',
      d: 'Khuyên người tu hành không nên lên núi Ngũ Đài triều bái Bồ Tát Văn Thù.',
    },
    answer: 'a',
  },
]

const lesson: Lesson = {
  id: 'lesson-an-quang-dai-su-gia-ngon-luc-bai-40-viii-15-luan-ve-canh-gioi',
  slug: 'bai-40-viii-15-luan-ve-canh-gioi',
  title: '15. Luận về cảnh giới',
  type: 'article',
  status: 'published',
  order: 17,
  learningMethods: [
    {
      type: 'reading',
      label: 'Bản đọc',
      icon: 'mdi:book-open-page-variant',
      infographicUrl: lessonMaterialUrl('Chánh_kiến_về_cảnh_giới.png'),
      readingContent,
    },
    {
      type: 'slide',
      label: 'Slide',
      icon: 'mdi:presentation',
      slideUrl: lessonMaterialUrl('Luận_Về_Cảnh_Giới.pdf'),
    },
    {
      type: 'video',
      label: 'Video',
      icon: 'mdi:play-circle-outline',
      videoUrl: 'https://www.youtube.com/embed/ELSGK6wrnBI',
    },
    {
      type: 'audio',
      label: 'Audio',
      icon: 'mdi:headphones',
      audioEmbedUrl: 'https://open.spotify.com/embed/episode/6lmnY6EL9XInC10rbgtMBY?si=PMvFBRLrTbWz4-9g2g3Y1Q',
    },
  ],
  quiz: {
    title: 'Câu hỏi ôn tập - Luận về cảnh giới',
    passPercentage: 70,
    questions,
  },
}

export default lesson