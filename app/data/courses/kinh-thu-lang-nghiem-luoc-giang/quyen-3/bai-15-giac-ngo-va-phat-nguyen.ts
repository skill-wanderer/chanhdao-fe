import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <h2 id="doan-vii-giac-ngo-va-phat-nguyen">Đoạn VII — Giác ngộ và phát nguyện</h2>
    <p>Khi bấy giờ, ông A Nan và cả đại chúng nhờ Phật nhiệm mầu chỉ bày, thân tâm vắng lặng, không điều ngăn ngại. Cả trong đại chúng đó, mỗi người tự biết tâm tính cùng khắp mười phương, trông mười phương hư không như xem cái vật, cái lá nắm trong bàn tay; tất cả những vật có ra trong thế gian, đều tức là tâm tính Bồ đề nhiệm mầu sáng suốt. Tâm tính viên mãn cùng khắp, trùm chứa mười phương, trở lại xem cái thân cha mẹ sinh ra cũng như trong mười phương hư không kia, thổi một vi trần, dầu còn, dầu mất, chẳng khác biển lớn yên lặng, nổi lên một bọt nước, dầu sinh hay diệt, cũng không dính dáng gì. Rõ vậy tự biết nhận được tâm tính bản lai thường trụ không diệt, lễ Phật chắp tay, được cái chưa từng có, ở trước đức Như Lai, nói bài kệ tán thán Phật:</p>
    <blockquote>
      <p>“Đức Thế Tôn bất động<br />
Tổng trì tính diệu trạm,<br />
Nói pháp Thủ Lăng Nghiêm,<br />
Thật hy hữu trong đời,<br />
Khiến chúng tôi tiêu diệt<br />
Vọng tưởng trong ức kiếp,<br />
Không trải qua tăng kỳ<br />
Mà chứng được pháp thân.<br />
Nguyện nay đã chứng quả<br />
Thành được vị Bảo Vương<br />
Lại hóa độ như thế<br />
Cho cả hằng sa chúng.<br />
Đem thâm tâm phụng sự<br />
Cõi nước như vi trần,<br />
Làm được như vậy mới<br />
Gọi là báo ơn Phật.<br />
Cúi xin đức Thế Tôn<br />
Chứng minh cho chúng tôi,<br />
Thệ nguyện quyết vào trước<br />
Trong ngũ trược ác thế;<br />
Nếu còn một chúng sinh<br />
Chưa thành được Phật đạo,<br />
Quyết không ở nơi đó<br />
Chịu chứng quả Niết Bàn.<br />
Kính thưa đức Đại hùng,<br />
Đại lực, Đại từ bi,<br />
Trông mong lại xét trừ<br />
Những điều lầm nhỏ nhiệm,<br />
Cho chúng tôi sớm lên<br />
Đến bậc Vô thượng giác,<br />
Nơi thập phương thế giới<br />
Ngồi đạo trường thuyết pháp.<br />
Tính hư không bất diệt<br />
Dầu có thể tiêu mất,<br />
Tâm nguyện chắc chắn này,<br />
Quyết không hề lay động”.</p>
    </blockquote>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Ông A Nan và đại chúng, nhân lời Phật dạy, thu được 4 khoa, 7 đại vào tính Như Lai tạng rồi, thì trực nhận tâm tính, không còn điều gì mắc míu nữa. Cả trong đại chúng giác ngộ pháp giới tính của tự tâm, cùng khắp mười phương, duyên khởi ra tất cả sự vật, nhận biết được tất cả sự vật, từ vô lượng vô biên thế giới cho đến một vi trần, đều là pháp giới tính, không có sai khác. Nhận được pháp giới tính của tự tâm rộng lớn cùng khắp hư không như vậy, thì phá tan được cái mê lầm từ nghìn xưa, chỉ nhận cái thân thể là mình, rồi theo cái thân thể ấy, mà cảm giác, mà phân biệt, mà buồn vui, mà sống chết. Nay đã giác ngộ được tâm tính rộng lớn cùng khắp, trở lại xem cái thân thể, thì nó chỉ là một vật nhỏ bé trong vô lượng sự vật, do tâm tính duyên khởi, dầu còn, dầu mất, cũng không dính dáng gì đến tâm tính ấy cả. Tâm tính ấy như bể nước mênh mông, thân thể con người như một bọt nước, nhận được bể lớn là mình, thì sự tồn tại hay không tồn tại của bọt nước không thành vấn đề gì cả. Vui mừng nhận được tâm tính bản lai, thường còn không diệt, nghĩ đến các chúng sinh cũng đều do tâm tính như thế, mà sinh lòng thương xót, phát nguyện hóa độ cho tất cả chúng sinh đều giác ngộ tâm tính; cả đại chúng đều lễ Phật, chắp tay nói bài kệ tán thán công đức của Phật:</em></p>
      <p><em>Câu đầu của bài kệ: “Đức Thế Tôn bất động, tổng trì tính diệu trạm” tán dương pháp thân, báo thân và ứng thân của Phật.</em></p>
      <p><em>Pháp thân của Phật là pháp giới tính, thường yên lặng nên gọi là trạm, thường có tác dụng nhiệm mầu rộng lớn nên gọi là diệu. Phật chứng nhập được pháp giới tính, nhận pháp giới tính làm thân của mình, nên tính diệu trạm của pháp giới tính, cũng tức là tính diệu trạm của pháp thân Phật.</em></p>
      <p><em>Tổng trì là nắm được toàn bộ diệu dụng của pháp giới tính, vận dụng pháp giới tính hóa độ vô lượng vô biên chúng sinh, đầy đủ hằng sa công đức; tổng trì tính diệu trạm là báo thân Phật.</em></p>
      <p><em>Đức Thế Tôn bất động cốt để chỉ rõ ứng thân của Phật trong nghiệp người, đầy đủ mọi tư cách để thế gian tôn trọng như ông cha hiền từ, như ông thầy cao cả; ứng thân của Phật tuy có thân người, nhưng không bị nghiệp người ràng buộc, tự tại chuyển biến các vật, mà không bị các vật chuyển biến, nên gọi là bất động.</em></p>
      <p><em>Câu “Nói pháp Thủ Lăng Nghiêm, thật hy hữu trong đời” nhằm tán dương pháp của Phật. Pháp Thủ Lăng Nghiêm của Phật dạy, thật là hy hữu, vì pháp ấy, chính nơi tâm thông thường của chúng sinh, mà chỉ ra tính bất sinh bất diệt, chẳng những hàng ngoại đạo, mà cho đến các bậc Nhị thừa, cũng không thể chỉ bày những đạo lý cao xa như vậy.</em></p>
      <p><em>Hai câu “Khiến chúng tôi tiêu diệt vọng tưởng trong ức kiếp, không trải qua tăng kỳ mà chứng được pháp thân” cốt để trình bày chỗ giác ngộ. Vô thỉ, vô thỉ, chúng sinh giữ mãi cái nhận thức mê lầm, nhận thân thể vật chất là mình, nhận ý thức phân biệt làm tâm tính, do đó phải chịu luân hồi sinh tử. Tăng kỳ là tam a tăng kỳ kiếp, nghĩa là ba lần vô số kiếp. Kiếp là cái thời gian thành, trụ, hoại, không, của một thế giới; từ cái không đọng lại, rồi phát sinh ra cây cỏ, người vật là thành; ở yên như thế, không thay đổi gì nhiều lắm là trụ; biến hoại dần dần là hoại và tan rã không còn hình tướng nữa là không.</em></p>
      <p><em>Một kiếp là một thời gian dài hơn 1.300 triệu năm; nếu tu hành từng bước thì phải trải qua tam a tăng kỳ mới chứng được pháp thân; nay đại chúng nhờ nghe pháp Thủ Lăng Nghiêm mà liền chứng được pháp thân, không cần phải trải qua tam a tăng kỳ kiếp; điều này chứng tỏ tác dụng to lớn của pháp Thủ Lăng Nghiêm. Tu theo pháp này trong giây lát, bằng tu theo pháp khác trong cả một kiếp. Thế mới biết vấn đề tu chứng là vấn đề nhận thức, chứ không phải là vấn đề thời gian; đổi cái nhận thức sai lầm thành cái nhận thức đúng đắn, thì liền giác ngộ được pháp giới tính, không cần tìm đâu xa nữa.</em></p>
      <p><em>Hai câu “Nguyện nay đã chứng quả thành được vị Bảo vương, lại hóa độ như thế cho cả hằng sa chúng” là lời phát nguyện của đại chúng đã giác ngộ. Theo kinh Hoa Nghiêm, người mới phát tâm trực nhận pháp giới tính thì đã bình đẳng với Phật, không có sai khác. Bảo vương tức là phật, đại chúng trực nhận tâm tính tức là chứng được quả Phật. Do đại chúng trực nhận tâm tính, nhận biết tất cả chúng sinh đều là tâm tính, nên rất tha thiết với chúng sinh, nguyện noi theo gương Phật, hóa độ như thế cho vô lượng vô biên chúng sinh.</em></p>
      <p><em>Hai câu “Đem thâm tâm phụng sự cõi nước như vi trần; làm được như vậy mới gọi là báo ơn Phật”, nghĩa là Phật đã chứng nhập được pháp giới tính, nhưng không ngần ngại vào thế gian hóa độ quần sinh, nhờ đó mà đại chúng mới được giác ngộ. Nay đại chúng đã giác ngộ được pháp giới tính, muốn báo ơn Phật thì chỉ có một cách là phát tâm sâu rộng, đảm nhận việc hóa độ quần sinh trong vô lượng vô biên thế giới. Phật là pháp giới tính, chúng sinh cũng là pháp giới tính; chỉ có phát tâm phụng sự vô lượng chúng sinh thì mới báo được ơn Phật.</em></p>
      <p><em>Hai câu “Cúi xin đức Thế Tôn chứng minh cho chúng tôi, thệ nguyện quyết vào trước trong ngũ trược ác thế”, nhằm cầu xin Phật chứng minh cho thệ nguyện rộng lớn, quyết luôn luôn vào thế gian mà hóa độ quần sinh. Người tu hành thường mong được giải thoát ra khỏi ngũ trược ác thế, nhưng đại chúng lại nguyện vào ngũ trược ác thế, đó là một điều rất hy hữu. Đại chúng phát nguyện được như vậy, vì đã chứng được tâm tính, vì đã xem toàn thể chúng sinh như là những bộ phận của pháp thân, xem cái đau khổ của chúng sinh như là cái đau khổ của bản thân mình, đồng thời, cũng giác ngộ được rằng chúng sinh và Phật đều bình đẳng trong pháp giới tính, tin tưởng chúng sinh nhất định có khả năng thành Phật.</em></p>
      <p><em>Hai câu “Nếu còn một chúng sinh chưa thành được Phật đạo, quyết không ở nơi đó chịu chứng quả Niết Bàn” nói lên thệ nguyện cao xa của đại chúng. Khi thâm nhập được pháp giới tính thì Niết Bàn và sinh tử đều bình đẳng, mê và ngộ cũng bình đẳng, Phật với chúng sinh cũng bình đẳng. Nếu thấy còn có chúng sinh, tức là còn phân biệt giữa Phật và chúng sinh, thì chưa viên mãn được Phật đạo, chưa chứng được Niết Bàn; ngược lại, nếu thấy chúng sinh đều bình đẳng với Phật, thấy cõi thế gian tức là Niết Bàn, thì không còn lý do gì xa rời chúng sinh, xa rời thế gian nữa.</em></p>
      <p><em>Hai câu “Kính thức đức Đại hùng Đại lực Đại từ bi, trông mong lại xét trừ những điều lầm nhỏ nhiệm”, là đại chúng, tuy trực nhận được tâm tính, nhưng tự xét còn một số pháp chấp nhỏ nhiệm, chưa diệt trừ hết, nên nhờ Phật, là đức Đại hùng không sợ luân hồi sinh tử, là đức Đại lực có sức cứu độ vô lượng chúng sinh, là đức Đại từ bi yêu dấu chúng sinh như đứa con một, nhận xét để diệt trừ cho kỳ hết các điều lầm đó.</em></p>
      <p><em>Hai câu “Cho chúng tôi sớm lên đến bậc Vô thượng giác, nơi thập phương thế giới ngồi đạo trường thuyết pháp” là đại chúng mong Phật xét trừ pháp chấp nhỏ nhiệm, không phải vì lợi ích riêng, mà là vì để sớm được thành Phật là bậc Vô thượng giác, ngồi đạo trường thuyết pháp, mà hóa độ chúng sinh được nhiều kết quả hơn.</em></p>
      <p><em>Hai câu “Tính hư không bất diệt dầu có thể tiêu mất, tâm nguyện chắc chắn này quyết không hề lay động” bày tỏ thệ nguyện rộng lớn ra ngoài thời gian, không gian mà thường trụ. Hư không bất diệt quyết không thể tiêu mất, nhưng dầu nó tiêu mất đi nữa, thì thệ nguyện độ sinh của ông A Nan và đại chúng vẫn chắc chắn, không hề lay động.</em></p>
      <p><em>Người học đạo chưa phát được thệ nguyện rộng lớn, chỉ vì chưa nhận được pháp giới tính của tự tâm đấy thôi. Trong pháp giới tính, còn đâu ranh giới giữa người và mình, còn đâu ranh giới giữa mê và ngộ. Sâu sắc cảm ơn Phật đã hóa độ mình trực nhận tâm tính, nghĩ đến chúng sinh cũng đồng một tâm tính như mình, lại phải chìm đắm trong bể khổ, thì nhất định không thể không phát nguyện to lớn, bền chắc, kiên quyết hóa độ cho tất cả chúng sinh đều được giải thoát. Trước kia, Phật đã tha thiết với mình biết chừng nào, thì mình cũng phải thiết tha với chúng sinh như vậy, lẽ đâu trong pháp giới tính lại còn để cho có kẻ ngộ người mê mà không cứu độ.</em></p>
    </div>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-kinh-thu-lang-nghiem-luoc-giang-bai-15-giac-ngo-va-phat-nguyen',
  slug: 'bai-15-giac-ngo-va-phat-nguyen',
  title: 'Mục VI · Đoạn VII: Giác ngộ và phát nguyện',
  type: 'article',
  status: 'published',
  order: 5,
  createdAt: '2026-12-17',
  updatedAt: '2026-12-17',
  learningMethods: [
    {
      type: 'reading',
      label: 'Bản đọc',
      icon: 'mdi:book-open-page-variant',
      readingContent,
      tableOfContents: [
        { id: 'doan-vii-giac-ngo-va-phat-nguyen', label: 'Đoạn VII — Giác ngộ và phát nguyện' },
      ],
    },
  ],
}

export default lesson
