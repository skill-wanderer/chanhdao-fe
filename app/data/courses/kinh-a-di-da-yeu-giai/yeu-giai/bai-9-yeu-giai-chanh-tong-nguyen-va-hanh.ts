import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <h2 id="ii-khuyen-phat-nguyen">II. Khuyên phát nguyện</h2>
    <p>Văn kinh nêu chỉ cho thấy Nhân và Duyên vô thượng. Đặc biệt khuyên cầu vãng sanh Tịnh-độ vì mang ác nghiệp mà về cõi thánh, rẽ ngang ra khỏi tam giới, ở cõi Đồng Cư mà đủ cả 4 Tịnh-độ, được nghe pháp luân của cả 4 giáo môn, được thấy cả 3 thân Phật, chứng đủ 3 ngôi bất thoái, được nhất sanh bổ xứ. Phật chỉ điểm cho bao nhiêu công đức tuyệt vời như thế, thỉnh người có chí lưu tâm nghiên cứu kỹ càng.</p>
    <p><em>Bất thoái:</em></p>
    <p>1- <em>Vị bất thoái:</em> Địa vị tứ thánh (chẳng đọa lục phàm).</p>
    <p>2- <em>Hạnh bất thoái:</em> Hạnh Bồ-tát thường hóa độ chúng sanh chẳng đọa nhị thừa.</p>
    <p>3- <em>Niệm bất thoái:</em> Tâm tâm niệm niệm như dòng nước chảy vào bể Nhất Thiết Trí.</p>
    <p>Người phạm tội ngũ nghịch, mười ác, nếu tín nguyện mỗi ngày chí tâm niệm 10 tiếng Nam mô A Di Đà Phật, cho đến lúc chết tâm không điên đảo thì được vãng sanh hạ hạ phẩm ở cõi Đồng Cư, cũng được đủ ba ngôi bất thoái. Nếu chẳng chứng được tâm tánh đến cực điểm, chẳng có đại công trì danh, chẳng có nguyện lớn của Phật A Di Đà, thì làm gì có sự lạ như thế.</p>
    <p>Lại nữa một đời giáo hóa của đức Thích Ca, chỉ có kinh Hoa Nghiêm nói đến pháp môn viên đốn tu một thân thành Phật. Than ôi! Cái thuyết phàm phu lên ngôi bổ xứ là một khởi xướng khó suy lường, lại có ở ngay trong bổn kinh A Di Đà này. Nếu mổ tim vẩy máu ra mà khiến thiên hạ tin được, việc này tôi nghĩ cũng nên làm. Phẩm cuối kinh Hoa Nghiêm đức Phổ Hiền nói 10 hạnh nguyện, chỉ đường cho cả hải hội Hoa Tạng về cõi An Dưỡng. Thế thì cũng kinh Hoa Nghiêm nói, cái mầm nhân để tạo ra quả Nhất Sanh Viên Mãn ấy, chính là tín nguyện vãng sanh cõi Phật A Di Đà.</p>
    <p>Cõi Sa Bà chúng ta, được nghe được thấy các thánh nhân thật đã quá hiếm huống chi thân cận. Thời Phật tại thế, thánh nhân tuy nhiều nhưng làm gì có khắp trong nước. Ngày nay y theo kinh A Di Đà, chỉ cần tu một nghiệp niệm Phật liền được về cõi Tịnh-độ Đồng Cư, được các thánh nhân làm thầy làm bạn, cùng diệt vô minh, cùng lên Diệu-giác. Bởi vì niệm Phật cũng gọi là tịnh nghiệp, là nghiệp vô lậu bất tư nghì, là nghiệp có nhiều thiện căn làm nhân, có nhiều phước đức làm duyên, cho nên mới đồng nghiệp với các thánh nhân mà được cảm ứng đồng về chung ở.</p>
    <p>Vậy ta nên biết cái nhân duyên đại sự của loài người chúng ta là cái cửa ải đi sang cõi Đồng Cư này, một cửa ải rất khó lòng ra thoát. Chúng ta phải hiểu rõ sức mạnh lời nguyện của Phật A Di Đà, công đức của danh hiệu Phật và tâm tánh con người chẳng thể nghĩ bàn. Khi ấy chúng ta mới chịu phát đại thệ nguyện. Thâm tín và phát nguyện tức là tâm Vô-thượng Bồ-đề. Tín và Nguyện là kim chỉ nam đưa chúng ta về Tịnh-độ. Nếu Tín Nguyện kiên cố thì lâm chung chỉ 10 niệm hoặc 1 niệm cũng quyết định vãng sanh. Còn như không có Tín Nguyện, chỉ niệm Phật để đè nén vọng tưởng, thì dù niệm khít khịt như tường vách, gió thổi không lọt chăng nữa cũng không kết quả. Kinh Đại Bản A Di Đà cũng lấy việc phát Bồ-đề nguyện làm thiết yếu.</p>
    <h2 id="iii-lap-hanh">III. Lập hạnh</h2>
    <p>Chỉ cái Nhân vô thượng để một lần nữa khuyên người cầu Quả vô thượng.</p>
    <p>Tâm Bồ-đề là thiện căn (gốc lành), là cái nhân thân thiết. Còn bố thí, trì giới, thiền định v.v... đều là phước đức, tức là duyên trợ giúp tâm đạo nẩy nở.</p>
    <p>Thanh-văn Duyên-giác, thiện căn Bồ-đề ít lắm. Nhân thiên tu phước nghiệp hữu lậu (còn phiền não: tham, sân, si, mạn, nghi, tà kiến), phước đức cũng ít lắm, chẳng thể vãng sanh Tịnh-độ.</p>
    <p>Chỉ có Tín Nguyện, trì danh, mỗi niệm thiện căn rất nhiều, phước đức rất nhiều.</p>
    <p>Niệm Phật tâm còn tán loạn, phước đức thiện căn đã nhiều vô lượng, huống chi nhất tâm bất loạn.</p>
    <p>Tâm người niệm Phật cảm động đến tâm Phật, tâm Phật ứng hợp với tâm người, giống như bàn in.</p>
    <p>Như thế thì Phật A Di Đà và các thánh chúng, tuy tâm các ngài chẳng ở đâu lại mà chính các ngài có lại thật, cúi xuống tiếp dẫn mình. Người tu tịnh nghiệp, tâm mình cũng chẳng đi đâu mà chính mình có đi thật, mang thể chất gởi trong hoa sen báu.</p>
    <p>Phật Thích Ca nói: <em>“Thiện nam tử, thiện nữ nhơn niệm Phật”</em>. Vậy hạng người nào được gọi là thiện nam, thiện nữ? Bất luận tại gia, xuất gia, sang, hèn, già, trẻ, thiên, nhân, a tu la, súc sanh, ngạ quỷ, địa ngục, noãn sanh, thai sanh, thấp sanh, hóa sanh, bất luận ai đã được nghe danh hiệu Phật A Di Đà, tức là cái “quả thiện căn” trồng từ nhiều kiếp, nay đã thành, đã chín, thì những người ấy dù có phạm tội ngũ nghịch, thập ác, cũng đều được gọi là “<em>thiện</em>”.</p>
    <p>A Di Đà Phật, vạn đức hồng danh, niệm danh hiệu ấy để vời công đức ấy đến với mình. Đây là một phép tu rất giản dị, rất thẳng mau.</p>
    <p>Chẳng có Tín Nguyện thời tuy có được nghe, cũng như chẳng được nghe, chỉ gieo duyên thiện căn về nhiều kiếp sau. Chẳng gọi được là <em>Văn tuệ</em>.</p>
    <p>Luôn luôn niệm danh hiệu Phật A Di Đà chính là <em>Tư tuệ</em>.</p>
    <p>Có 2 lối chấp trì:</p>
    <p>1. <em>Sự trì</em> tin có Phật A Di Đà ở Tây phương thật sự, nhưng chưa hiểu được thế nào là “Tâm mình tạo tác ra Phật, tâm mình chính là Phật” (thị tâm tác Phật, thị tâm thị Phật), chỉ quyết chí cầu sanh Tịnh-độ, lúc nào cũng như con thơ nhớ mẹ không quên.</p>
    <p>2. <em>Lý trì</em> tin Phật A Di Đà cõi Tây phương đã sẵn có ở tâm mình, lấy danh hiệu Phật ấy, làm cảnh giới trụ tâm, khiến cho an định mà tuệ vẫn sáng chiếu (tuy lý trì mà chẳng bỏ sự trì).</p>
    <p>Chấp trì danh hiệu Phật A Di Đà từ 1 ngày cho đến 7 ngày. Nghĩa là phải cho kỳ được “<em>nhất tâm bất loạn</em>”.</p>
    <p>Lợi căn niệm 1 ngày được bất loạn ; độn căn phải 7 ngày ; trung căn không nhất định, hoặc 2 ngày, hoặc 3, 4, 5, 6 ngày mới được bất loạn. Đây là một phương pháp định kỳ tu. Hạ căn có khi bao nhiêu lần 7 ngày vẫn chưa được.</p>
    <p>Lại có nghĩa nữa, lợi căn giữ luôn được 7 ngày tâm chẳng loạn ; độn căn chỉ giữ được 1 ngày. Còn trung căn thì không nhất định, có người giữ được 6 ngày, có người giữ được hoặc 5, hoặc 4, hoặc 3, hoặc 2 ngày mà thôi.</p>
    <p>Nhất tâm cũng có 2: Sự nhất tâm và Lý nhất tâm.</p>
    <p>1. Bất luận sự trì hay lý trì, hễ phục trừ được mọi phiền não: tham, sân, si, mạn, nghi, tà kiến, diệt kiến-hoặc và tư-hoặc, cả 2 đều là sự nhất tâm.</p>
    <p>2. Bất luận sự trì hay lý trì, hễ thấy được Phật của tâm tánh mình, thì cả 2 đều được lý nhất tâm.</p>
    <p>Sự nhất tâm thì chẳng bị kiến-hoặc tư-hoặc làm rối loạn. Lý nhất tâm thì chẳng bị những tà thuyết nhị biên làm rối loạn. Đó là Tu tuệ.</p>
    <p>Tâm mình chẳng bị kiến và tư làm rối loạn, cho nên vãng sanh về cõi Đồng Cư, hoặc cõi Phương Tiện.</p>
    <p>Tâm mình chẳng bị tà thuyết nhị biên làm rối loạn, vãng sanh về cõi Thật Báo Trang Nghiêm, hoặc cõi Thường Tịch Quang.</p>
    <p>Ngài Đại Thế Chí, trong kinh Lăng Nghiêm, nói về pháp trì danh này bảo rằng: “Chẳng cần đến pháp phương tiện nào khác mà cũng khai ngộ được tâm của mình” nghĩa là không cần tu thêm các pháp quán hoặc thoại đầu v.v... cứ một bề nhất tâm trì danh là đủ. Nên biết đối với người có mắt thì cố nhiên người ta tự thấy ánh sáng mặt trời đâu có cần phải thắp đèn thêm. Đối với người mù thì ánh sáng mặt trời còn chẳng thấy, đốt đèn thêm ích gì?</p>
    <p><em>Hỏi: Kinh dạy 10 niệm được vãng sanh, vậy cần gì phải niệm những 7 ngày?</em></p>
    <p><em>Đáp:</em> Bình thời không có công phu tập cho được nhất tâm bất loạn, lâm chung chắc gì niệm Phật nổi được 10 tiếng. Ngũ nghịch thập ác lâm chung 10 niệm vãng sanh là những người đã có thiện căn phước đức từ nhiều đời, lâm chung gặp thiện tri thức chỉ dạy, liền đủ Tín Nguyện. Vạn người khó có một người may mắn như thế.</p>
    <p>Quán Kinh nói: Một niệm danh hiệu Phật diệt trừ 80 ức kiếp sanh tử trọng tội. Cũng như mặt trời đã mọc thì tối tăm cả bao nhiêu kiếp cũng tan.</p>
    <p><em>Hỏi: Người niệm Phật mà tâm tán loạn, cũng trừ được tội chăng?</em></p>
    <p><em>Thưa:</em> Công đức của danh hiệu Phật bất khả tư nghì, sao chẳng trừ được tội. Chỉ có điều không chắc có được vãng sanh. Vì thiện căn tán loạn man mác như thế, khó lòng địch lại được bao nhiêu tội ác tích lũy từ vô thủy. Phải biết rằng những tội ác ấy, giá mà có thể-tướng, thì cả hư không cũng không chứa được hết. Tuy rằng một đêm một ngày niệm được 10 vạn tiếng A Di Đà, mỗi tiếng diệt được 80 ức kiếp sanh tử trọng tội, niệm đủ 100 năm cũng chẳng tiêu hết tội nghiệp. Vì những tội đã diệt ít lắm chỉ bằng một tí đất ở đầu móng tay thôi. Những tội chưa diệt hãy còn nhiều bằng cả quả đất. Chỉ có người nào niệm Phật nhất tâm bất loạn, mới có sức mạnh như một kiện tướng phá vòng vây. Cả ba quân đoàn cũng chẳng ngăn lại được. Nhưng dù sao, thì mỗi một tiếng niệm Phật đã là một hột giống thành Phật rồi, ngọc kim cương chẳng bao giờ hoại.</p>
    <p>Tôi xin cúi đầu cầu nguyện các vị xuất gia, tại gia, người trí, người ngu, đối với pháp môn niệm Phật, viên đốn, giản dị, mau lẹ này chớ coi là khó mà sanh thoái lui ; chớ coi là dễ mà sanh lười chẳng cố gắng ; chớ coi là nông cạn mà khinh miệt ; chớ coi là quá sâu mà chẳng dám thọ trì.</p>
    <p>Danh hiệu Phật A Di Đà trì niệm đây, là danh hiệu chân thật, chẳng khá nghĩ, chẳng khá bàn.</p>
    <p>Cái tâm tánh mình đang trì niệm đây, cũng chân thật lắm, chẳng khá nghĩ, chẳng khá bàn.</p>
    <p>Trì niệm một tiếng là một tiếng chẳng khá nghĩ, chẳng khá bàn (người đọc đến câu này, nên biết giờ phút này là giờ phút đóa hoa Ưu đàm bát la xuất hiện), mình trì niệm được 10 tiếng hay 100, 1000, 10.000 tiếng hay vô lượng, vô số tiếng, thì tiếng nào tiếng nào cũng đều là chân thật, chẳng khá nghĩ, chẳng khá bàn vậy.</p>
    <hr />
    <p><em>“Xá Lợi Phất ơi, ta thấy lợi thế, cho nên nói thế”</em>. Đây là nói cái lợi tới giờ phút sắp chết mà tâm mình chẳng điên đảo. Tự lực tu hành ở Sa Bà, lúc sắp chết là lúc đến “cửa ải tử sanh”, rất khó đủ lực giải thoát. Chẳng nói những kẻ tu hành ngoan cố, trí tuệ ngông cuồng, buồn tủi không kết quả. Ngay những thiền gia đốn ngộ lâm chung, “tập khí” bằng sợi tơ còn sót cũng thừa sức mạnh lôi đi trụy lạc. Vĩnh Minh thiền sư bảo rằng: “Ấm cảnh nếu thấy hiện ra, chỉ chớp mắt là theo nó”. Nghe lời này, thật rùng mình lạnh buốt trái tim! Người tu được quả đạo thứ nhất tiểu thừa rồi mà đầu thai vẫn mê muội. Bồ-tát cách thân ngũ ấm vẫn hôn mê.</p>
    <p>Chỉ có tín, nguyện, trì danh, nhờ sức Phật giúp thêm mới thoát khỏi cái giờ phút hiểm nguy ấy. Nguyện lực từ bi của Phật A Di Đà mạnh lắm, Phật cùng thánh chúng hiện ra trước mặt an ủi dẫn đường, khiến tâm ta không điên đảo mà tự tại vãng sanh.</p>
    <p>Phật Thích Ca biết rõ chúng sanh, giờ phút lâm chung, có cái khổ điên đảo rối loạn nên ân cần khuyên đi, khuyên lại, phải phát nguyện. Vì nguyện có sức mạnh khiến niệm Phật. Có niệm Phật mới bảo đảm thoát được cái đau khổ nhất đời này. (Lời nói thiết tha, nên khắc xương ghi dạ).</p>
    <p>Tâm Tín Nguyện chẳng phát khởi thời tâm sanh thiện, vui cầu cõi tịnh, với tâm phá ác, chán bỏ cõi uế, đều chẳng sanh được, huống chi tâm liễu ngộ vào tới lý Phật.</p>
    <p>Vậy chỉ có “sự trì danh” cầu được thấy Phật khác rồi mới tỏ ngộ được “lý trì danh” là thấy Phật mình. Thấy Phật A Di Đà và Thánh chúng hiện ra, tức là Phật của tâm tánh mình đã hiện ra. Vãng sanh về quả đất kia được thấy Phật, được nghe pháp, nhờ đấy thành tựu trí tuệ.</p>
    <p>Pháp môn niệm Phật này thâm diệu lắm, phá hết thảy lý luận suông, diệt hết thảy ý kiến tà. Chỉ có những bậc đại sư, như các ngài Mã Minh, Long Thọ, Trí Giả, Vĩnh Minh v.v... mới triệt-để gánh vác được. Còn những người giàu trí tuệ thế gian, tài thông minh biện bác, dùng hết sức suy nghĩ, càng suy nghĩ càng xa, chẳng bao giờ tới. Những người này lại không bằng mấy ông, mấy bà thật thà chất phác chịu khó niệm Phật, cảm thông được trí tuệ Phật, thầm hợp được đạo mầu.</p>
    <p>Một câu: <em>“Ta thấy lợi thế, cho nên nói thế”</em>, rõ ràng là mắt Phật thấy, tiếng Phật nói, để ấn định cái sự thật ấy, sao còn trái lời Phật, chống lại Phật, mà chẳng thuận theo?</p>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-kinh-a-di-da-yeu-giai-bai-9-yeu-giai-chanh-tong-nguyen-va-hanh',
  slug: 'bai-9-yeu-giai-chanh-tong-nguyen-va-hanh',
  title: 'B. Phần Chánh tông – II. Khuyên phát nguyện và III. Lập hạnh',
  type: 'article',
  status: 'published',
  order: 9,
  createdAt: '2026-12-15',
  updatedAt: '2026-12-15',
  learningMethods: [
    {
      type: 'reading',
      label: 'Bản đọc',
      icon: 'mdi:book-open-page-variant',
      readingContent,
      tableOfContents: [
        { id: 'ii-khuyen-phat-nguyen', label: 'II. Khuyên phát nguyện' },
        { id: 'iii-lap-hanh', label: 'III. Lập hạnh' },
      ],
    },
  ],
}

export default lesson
