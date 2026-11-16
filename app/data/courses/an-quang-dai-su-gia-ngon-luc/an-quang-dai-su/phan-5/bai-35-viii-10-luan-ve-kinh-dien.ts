import type { Lesson, QuizQuestion } from '~/types/course'

const lessonMaterialUrl = (file: string): string => {
  const base = 'https://raw.githubusercontent.com/skill-wanderer/chanhdao-material/main/an-quang-dai-su-gia-ngon-luc/7.giai-quyet-nhung-nghi-hoac-thuong-gap/10.luan-ve-kinh-dien'
  return `${base}/${encodeURIComponent(file)}`
}

const readingContent = `
<div class="prose-content">
  <section class="space-y-8">
    <header class="mb-2">
      <h2 class="!mt-0">10. Luận về kinh điển</h2>
    </header>

    <div class="space-y-4 border-t border-brand-primary/20 pt-8 first-of-type:border-t-0 first-of-type:pt-0">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Nếu ai thiên tư thông minh, mẫn tiệp thì nghiên cứu tánh tướng các tông chẳng trở ngại gì, nhưng phải lấy pháp môn Tịnh Độ làm chỗ nương tựa, quay về, mới khỏi đến nỗi có nhân không quả, khỏi lâm vào cảnh biến diệu pháp liễu sanh thoát tử thành lời lẽ bàn suông cửa miệng, không cách gì được lợi ích thật sự! Phải nên chú trọng lòng kính, gìn giữ lòng thành, xem kinh tượng như đức Phật sống, chẳng dám khinh nhờn chút nào, mới hòng do lòng thành của chính mình lớn nhỏ thế nào mà sẽ đạt được các lợi ích sâu hay cạn.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Những người căn cơ chậm lụt, chỉ nên chuyên nghiên cứu pháp môn Tịnh Độ, nếu thật sự tin đến nơi, giữ thật vững, sẽ quyết định liễu sanh thoát tử ngay trong đời này, siêu phàm nhập thánh, so với những kẻ thông hiểu kinh luận sâu xa nhưng chẳng thực hành pháp môn Tịnh Độ kia, sự lợi hại khác xa hệt như trời với đất vậy!</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Đối với những kẻ vừa nói trên, chẳng cần biết tư cách như thế nào, trước hết cứ cho dùng liều thuốc một vị này thì bất luận là tà chấp, kiến giải lầm lạc, ngã mạn, phóng túng đến đâu, đề cao thánh cảnh nhưng tự mình đành ở địa vị kém cỏi... đều do thuốc A Già Đà một vị trị chung vạn bệnh này, không một ai là chẳng dứt khoát lành bệnh cả!</p>
    </div>

    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Phật pháp uyên thâm, kẻ đại thông minh dù tận hết tâm lực bình sanh vẫn còn có chỗ chưa thể nghiên cứu tường tận được. Nhưng Phật pháp tùy cơ lập giáo; nếu muốn hưởng lợi ích thật sự thì hãy nghiên cứu, tu trì pháp môn đặc biệt, siêu việt, lạ lùng là Tịnh Độ; đây thật sự là con đường trọng yếu tốn ít tâm lực vậy.</p>
    </div>

    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Việc giảo đính kinh điển chẳng phải là chuyện dễ dàng, chỉ sợ thầy chẳng rảnh rỗi đến thế. Nếu ủy nhiệm người khác làm, kẻ đó phải là người kiến thức lỗi lạc, thập phần tỉ mỉ, xét suy kỹ càng đôi ba lượt, tra cứu kỹ lưỡng mới có thể đính chánh những chỗ chép lầm, trừ sạch những điểm dở tệ khiến thiên chân được tỏ bày triệt để. Nếu không, sao chẳng cứ theo đúng dạng vẽ hồ lô<sup class="ml-0.5 text-xs font-semibold text-brand-accent">50</sup> may ra chẳng đánh mất sự chân xác sẵn có!</p>
    </div>

    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Một bộ kinh Hoa Nghiêm là vua của Tam Tạng, phẩm cuối cùng quy kết, đặt nặng nguyện vương. Nên tôn trọng kinh Hoa Nghiêm, nhưng chớ xem thường các kinh khác vì các kinh Đại Thừa đều lấy Thật Tướng làm bản thể.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Hoa Nghiêm vĩ đại vì là đại pháp xứng tánh cực đàm vượt ngoài các giới, chẳng thâu nhiếp các pháp Nhị Thừa. Điểm huyền diệu của kinh Pháp Hoa là “hội tam quy nhất” (gộp ba thừa về một thừa), “khai Quyền hiển Thật, khai Tích hiển Bổn”. Tông Thiên Thai cho rằng: “Pháp Hoa thuần viên độc diệu<sup class="ml-0.5 text-xs font-semibold text-brand-accent">51</sup>, Hoa Nghiêm vẫn còn nói kèm Quyền pháp” (chữ Quyền pháp chỉ các địa vị Thập Trụ, Thập Hạnh, Thập Hồi Hướng, Thập Địa, Đẳng Giác).</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Nhưng trong hội Pháp Hoa, Phật khen ngợi Pháp Hoa là vua của các kinh, trong hội Hoa Nghiêm Phật cũng khen như thế. Lẽ nào kẻ hoằng kinh đời sau cứ nhất định phải căn cứ vào năm bộ lớn<sup class="ml-0.5 text-xs font-semibold text-brand-accent">52</sup> để phân định kinh này cao, kinh kia thấp, chẳng chấp nhận kinh nào cũng có những điểm riêng đáng khen ngợi hay sao? Kẻ tu Thiền ca tụng Thiền, người tu Tịnh Độ tán dương Tịnh Độ; nếu không sẽ chẳng thể khiến người khác sanh chánh tín, khiến người khác kính ngưỡng.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Chỉ nên khéo hiểu ý nghĩa mỗi kinh, đừng vướng vào từ ngữ mà lạc mất ý nghĩa. Mạnh Tử xưng tụng Khổng Tử là bậc thánh chưa từng có trong loài người. Khổng Tử thấy vua Nghiêu trong canh, thấy vua Thuấn nơi tường, thấy Châu Công trong mộng. Lòng mong mỏi, hâm mộ ba vị thánh của Ngài sao mà chí thành đến mức cùng cực như thế ấy!</p>
    </div>

    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Tổ Thiện Đạo dạy người nhất tâm trì danh, đừng tu tạp nghiệp là vì sợ kẻ trung căn, hạ căn do tạp nghiệp tâm sẽ khó quy nhất, cho nên Ngài dạy chuyên tu. Tổ Vĩnh Minh dạy người “muôn điều thiện cùng tu” và “hồi hướng Tịnh Độ” là vì sợ hành nhân thượng căn thiên chấp, đến nỗi phước huệ chẳng thể xứng tánh viên mãn, cho nên ngài dạy “viên tu” (tu trọn khắp).</p>
    </div>

    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Kinh rách nát chẳng thể tu bổ được nữa nếu đốt đi cũng không có lỗi gì. Nhưng nếu thấy còn có thể tu bổ được thì đừng nên đốt đi. Nếu chẳng biết lẽ biến thông, cứ một mực chẳng dám thiêu, thì kinh ấy rốt cuộc chẳng thể xem được, cũng chẳng thể cất giữ như kinh còn tốt, lại trở thành khinh nhờn. Cái lỗi khinh nhờn ấy gây hại cho người lắm, há chẳng nên biết đến lẽ quyền biến hay sao?</p>
    </div>

    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Trong các thứ thuốc đối chứng trị bệnh cho người hiện tại, nhân quả là vị thuốc bậc nhất, pháp Tịnh Độ là pháp nên tu bậc nhất. Bất luận căn tánh nào, chẳng thể không trước tiên tìm tòi học hỏi pháp nhân quả, pháp Tịnh Độ.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Còn về giáo tướng, phải chọn lựa người mà giảng giải, bởi những người học ai nấy đều có những điều phải học riêng, Phật học chỉ là học kèm theo mà thôi. Nếu là kẻ căn cơ nông cạn, ắt sẽ chuyên chú vào Giáo tướng, quăng Tịnh Độ ra sau ót, đến nỗi rốt cuộc thành hữu nhân vô quả, cho nên chớ giảng dạy chẳng xứng với căn cơ.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Nay trong số những người tôn sùng Tướng tông cũng có tệ nạn ấy. Người đề xướng [học Tướng tông] chẳng thật sự vì liễu sanh thoát tử, mà chỉ nhằm thông hiểu pháp tướng để có thể giảng nói mà thôi. Nếu như những kẻ đó hiểu “dùng tự lực để liễu sanh tử’ là chuyện khó, ắt sẽ chẳng chuyên chú vào việc đó (tức là chỉ lo học cho hiểu Tướng tông) rồi bỏ qua pháp Tịnh Độ không thèm hỏi tới, hoặc còn chê bai là pháp nông cạn nữa. Những kẻ ấy đều thuộc loại ham cao chuộng trội, nhưng chẳng biết thế nào là cao trội cả. Nếu thật sự biết, dù có bị giết cũng chẳng chịu bỏ qua pháp môn Tịnh Độ, cứ cực lực tu hành. Học đạo thật là khó lắm vậy!</p>
    </div>

    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Chúng sanh căn khí bất nhất; Như Lai từ bi vô lượng. Nếu ai thật sự chân thật, chí thành, cung kính niệm Phật thì đến lúc lâm chung, tự sẽ có những chuyện chẳng mong mỏi mà tự nhiên đạt được. Những lời lẽ của ngài Tử Bách, ngài Hám Sơn rất là thân thiết, nhưng hai vị đều là bậc tri thức trong Tông môn, nếu [đem những lời đó] nói với những người thật sự có lòng tin chân thành, nguyện thiết tha thì sẽ có ích. Nhưng nếu nói với người chỉ có chút thiện căn, chưa thể chuyên tu thì họ sẽ nghĩ chuyện sanh Tây vượt quá khả năng của họ; từ đó họ sẽ đánh trống lùi. Thuyết pháp chẳng phù hợp căn cơ sẽ thành lời nói suông, đúng là như vậy đó.</p>
    </div>

    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Pháp môn Niệm Phật lấy ba pháp Tín - Nguyện - Hạnh làm tông, lấy Bồ Đề tâm làm căn bản, lấy “tâm này làm Phật, tâm này là Phật” làm thật nghĩa “nhân thấu biển quả, quả tột nguồn nhân”, lấy “nhiếp trọn sáu căn, tịnh niệm tiếp nối” làm công phu tối thiết yếu để hạ thủ. Lấy đó mà hành, và nếu tứ hoằng thệ nguyện lại chẳng lìa tâm, thì tâm sẽ hợp với Phật, tâm hợp với đạo, ngay trong đời này dự vào dòng thánh, lâm chung lên ngay thượng phẩm, chẳng uổng cái đời này vậy!</p>
    </div>

    <div class="my-10 flex items-center justify-center gap-4" aria-hidden="true"><span class="h-px w-20 bg-gradient-to-r from-transparent to-brand-primary"></span><span class="text-xl text-brand-primary">❀</span><span class="h-px w-20 bg-gradient-to-l from-transparent to-brand-primary"></span></div>
    <h3 class="!mt-10 !mb-3">Chú thích:</h3>
    <div class="space-y-2 rounded-xl bg-surface-card px-5 py-4 text-base leading-7 text-text-secondary">
      <p class="!mb-0 text-justify"><sup class="mr-0.5 text-xs font-semibold text-brand-accent">50</sup> . Ý nói: kinh điển lưu truyền như thế nào thì cứ chép đúng y như thế, đừng tự tiện sửa đổi theo ý riêng</p>
      <p class="!mb-0 text-justify"><sup class="mr-0.5 text-xs font-semibold text-brand-accent">51</sup> . Gọi là “thuần viên” vì chỉ giảng về pháp viên đốn, gọi là “độc diệu” vì chỉ mình kinh Pháp Hoa phô bày diệu nghĩa “hội tam quy nhất”.</p>
      <p class="!mb-0 text-justify"><sup class="mr-0.5 text-xs font-semibold text-brand-accent">52</sup> . Năm bộ lớn là cách phán giáo chia kinh điển đức Phật đã nói ra làm năm thời kỳ: Hoa Nghiêm, A Hàm, Bát Nhã, Phương Đẳng và Pháp Hoa - Niết Bàn.</p>
    </div>
  </section>
</div>
`

const questions: QuizQuestion[] = [
  {
    question: 'Theo văn bản, một người có thiên tư thông minh, mẫn tiệp khi nghiên cứu tánh tướng các tông vẫn cần phải lấy pháp môn Tịnh Độ làm chỗ nương tựa vì lý do chính nào?',
    options: {
      a: 'Để tránh rơi vào cảnh biến diệu pháp liễu sanh thoát tử thành lời lẽ bàn suông cửa miệng và có nhân mà không có quả.',
      b: 'Vì pháp môn Tịnh Độ là pháp môn duy nhất giảng về Thật Tướng làm bản thể của tất cả kinh điển Đại Thừa.',
      c: 'Để có thể dùng tự lực liễu sanh thoát tử ngay lập tức mà không cần chú trọng đến lòng thành kính.',
      d: 'Để nhanh chóng nắm vững toàn bộ Giáo tướng và trở thành bậc tri thức có tiếng trong Tông môn.',
    },
    answer: 'a',
  },
  {
    question: 'Khi tiến hành giảo đính (hiệu đính) kinh điển, nếu không tìm được người có kiến thức lỗi lạc, tỉ mỉ và tra cứu kỹ lưỡng thì thái độ đúng đắn được đề xuất là gì?',
    options: {
      a: 'Ủy nhiệm công việc cho các vị đồ đệ trẻ tuổi để họ rèn luyện kỹ năng tra cứu.',
      b: 'Cứ theo đúng dạng vẽ hồ lô (giữ nguyên hình thức gốc) để tránh làm mất sự chân xác sẵn có.',
      c: 'Đốt bỏ những bản chép lầm để tránh làm người học đời sau hiểu sai ý nghĩa.',
      d: 'Tự ý sửa chữa theo suy luận cá nhân để làm cho câu văn mạch lạc và dễ đọc hơn.',
    },
    answer: 'b',
  },
  {
    question: 'Nhận thức nào sau đây thể hiện đúng tinh thần đối với các kinh điển Đại Thừa được đề cập trong tài liệu?',
    options: {
      a: 'Chỉ có kinh Hoa Nghiêm là đáng tôn trọng, các kinh khác có thể xem thường.',
      b: 'Cần căn cứ tuyệt đối vào việc phán giáo năm bộ lớn để phân định kinh nào cao, kinh nào thấp.',
      c: 'Cần khéo hiểu ý nghĩa của mỗi kinh, không vướng vào từ ngữ mà lạc mất ý nghĩa, và không xem thường kinh nào vì đều lấy Thật Tướng làm bản thể.',
      d: 'Người tu Tịnh Độ tuyệt đối không được tán dương Tịnh Độ để tránh việc tranh cãi phân định cao thấp.',
    },
    answer: 'c',
  },
  {
    question: 'Điểm khác biệt cốt lõi về đối tượng hướng tới giữa lời dạy "chuyên tu trì danh" của Tổ Thiện Đạo và "muôn điều thiện cùng tu" của Tổ Vĩnh Minh là gì?',
    options: {
      a: 'Tổ Thiện Đạo hướng tới người bác học thông hiểu kinh luận; còn Tổ Vĩnh Minh hướng tới người có căn cơ chậm lụt.',
      b: 'Tổ Thiện Đạo khuyên chú trọng tự lực; còn Tổ Vĩnh Minh khuyên tuyệt đối bỏ qua việc hồi hướng Tịnh Độ.',
      c: 'Tổ Thiện Đạo dành riêng cho người tu Thiền tông; còn Tổ Vĩnh Minh dành cho người chuyên nghiên cứu Tướng tông.',
      d: 'Tổ Thiện Đạo sợ kẻ trung, hạ căn tâm bị phân tán bởi tạp nghiệp; còn Tổ Vĩnh Minh sợ hành nhân thượng căn thiên chấp khiến phước huệ không viên mãn.',
    },
    answer: 'd',
  },
  {
    question: 'Theo tài liệu, việc đốt một bộ kinh điển bị rách nát chỉ được coi là không có lỗi trong trường hợp nào?',
    options: {
      a: 'Khi phát hiện bộ kinh đó có những chữ bị chép sai do lỗi in ấn.',
      b: 'Khi người tu muốn thay thế bằng một bản in mới đẹp đẽ và rõ ràng hơn.',
      c: 'Khi bộ kinh đó hoàn toàn không còn khả năng tu bổ hay sửa chữa được nữa.',
      d: 'Bất kỳ lúc nào người sở hữu cảm thấy không còn nhu cầu sử dụng bộ kinh đó.',
    },
    answer: 'c',
  },
  {
    question: 'Theo phân tích trong văn bản, nguy cơ lớn nhất đối với những người chuyên chú vào Giáo tướng / Tướng tông mà bỏ qua Tịnh Độ là gì?',
    options: {
      a: 'Bị mất đi khả năng thông hiểu pháp tướng để giảng nói cho người khác.',
      b: 'Lâm vào cảnh "hữu nhân vô quả", chỉ dừng lại ở lời lẽ bàn suông mà không đạt được lợi ích thật sự liễu sanh thoát tử.',
      c: 'Bắt buộc phải chuyển sang tu Thiền tông để bù đắp sự thiếu hụt.',
      d: 'Sẽ ngay lập tức đắc được thánh cảnh dù chưa chuyên tu.',
    },
    answer: 'b',
  },
  {
    question: 'Nguyên nhân chính nào khiến những lời lẽ thân thiết của ngài Tử Bách và Hám Sơn nếu đem nói với người chỉ có chút thiện căn (chưa thể chuyên tu) lại có thể mang lại tác dụng ngược?',
    options: {
      a: 'Khiến họ lập tức bỏ rơi việc niệm Phật để chuyển sang học Thiền Tông.',
      b: 'Khiến họ cảm thấy việc sanh Tây Phương vượt quá khả năng của mình nên nản chí đánh trống lùi.',
      c: 'Làm cho họ dễ sanh tâm kiêu ngạo vì tưởng mình đã đạt đến thánh cảnh vượt ngoài Tam giới.',
      d: 'Bị họ coi thường vì cho rằng những lời dạy đó quá nông cạn và thiếu tính lý luận.',
    },
    answer: 'b',
  },
  {
    question: 'Theo đoạn kết của văn bản, pháp môn Niệm Phật lấy điều gì làm căn bản?',
    options: {
      a: 'Lấy ba pháp Tín - Nguyện - Hạnh làm căn bản.',
      b: 'Lấy Bồ Đề tâm làm căn bản.',
      c: 'Lấy việc học rộng nghe nhiều làm căn bản.',
      d: 'Lấy "nhiếp trọn sáu căn" làm căn bản.',
    },
    answer: 'b',
  },
  {
    question: 'Trong văn bản, hình ảnh "thuốc A Già Đà một vị trị chung vạn bệnh" được dùng để ẩn dụ cho điều gì?',
    options: {
      a: 'Phương pháp giảo đính kinh điển một cách tỉ mỉ để loại bỏ các bản chép lầm.',
      b: 'Pháp môn Tịnh Độ giúp cứu chữa mọi căn cơ, tà chấp và ngã mạn của người tu hành.',
      c: 'Kinh Hoa Nghiêm vì đây là bộ kinh quy tụ toàn bộ Tam Tạng kinh điển.',
      d: 'Sự kết hợp giữa việc tu Thiền và học Tướng tông để thông hiểu giáo lý.',
    },
    answer: 'b',
  },
  {
    question: 'Theo tài liệu, thái độ đúng đắn nhất khi tiếp cận kinh tượng để đạt được lợi ích sâu sắc là gì?',
    options: {
      a: 'Phải là người có thiên tư thông minh tuyệt đỉnh thì mới đạt được lợi ích.',
      b: 'Có thể tùy ý đốt bỏ kinh rách nát dù vẫn còn tu bổ được.',
      c: 'Chú trọng lòng kính, gìn giữ lòng thành và xem kinh tượng như đức Phật sống.',
      d: 'Chỉ cần đọc lướt qua để nắm bắt từ ngữ mà không cần hiểu ý nghĩa.',
    },
    answer: 'c',
  },
]

const lesson: Lesson = {
  id: 'lesson-an-quang-dai-su-gia-ngon-luc-bai-35-viii-10-luan-ve-kinh-dien',
  slug: 'bai-35-viii-10-luan-ve-kinh-dien',
  title: '10. Luận về kinh điển',
  type: 'article',
  status: 'published',
  order: 12,
  learningMethods: [
    {
      type: 'reading',
      label: 'Bản đọc',
      icon: 'mdi:book-open-page-variant',
      infographicUrl: lessonMaterialUrl('Yếu_chỉ_tu_Tịnh_Độ.png'),
      readingContent,
    },
    {
      type: 'slide',
      label: 'Slide',
      icon: 'mdi:presentation',
      slideUrl: lessonMaterialUrl('Trí_Tuệ_Tịnh_Độ.pdf'),
    },
    {
      type: 'video',
      label: 'Video',
      icon: 'mdi:play-circle-outline',
      videoUrl: 'https://www.youtube.com/embed/qiJkAGj0JDk',
    },
    {
      type: 'audio',
      label: 'Audio',
      icon: 'mdi:headphones',
      audioEmbedUrl: 'https://open.spotify.com/embed/episode/4236v0os1x71mJPtrDaaGT?si=0dBoM_SHSkaInpQa7LP6Yw',
    },
  ],
  quiz: {
    title: 'Câu hỏi ôn tập - Luận về kinh điển',
    passPercentage: 70,
    questions,
  },
}

export default lesson