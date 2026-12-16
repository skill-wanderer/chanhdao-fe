import type { Lesson, QuizQuestion } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <span class="badge badge-free">Bản Đồ Tu Phật - Tập 6.1</span>

  <div class="format-notice">
    <span class="format-notice-icon">📌</span>
    <div>
      <strong>Lưu ý:</strong>
      <p>Mật Tông (Chơn ngôn tông) thờ đức Đại Nhật Như Lai làm giáo chủ bí mật. Bài học trình bày trọn vẹn phần Mật Tông trong Tập VI – Bản Đồ Tu Phật của Hòa thượng Thích Thiện Hoa.</p>
    </div>
  </div>

  <h2>TẬP VI: MẬT TÔNG VÀ THIÊN THAI TÔNG</h2>
  <h3>MẬT TÔNG — CON ĐƯỜNG TU THỨ NĂM TRONG MƯỜI TÔNG</h3>

  <hr>

  <h2 id="duyen-khoi">I. Duyên Khởi Lập Tông</h2>
  <p>Tôn này thờ đức Đại Nhật Như Lai (Tỳ Lô Giá Na) làm giáo chủ bí mật. Ngài Kim Cang Bồ tát đích thân chịu chức vị quán đảnh, kế thừa pháp mầu nhiệm của đức Đại Nhật Như Lai, vì thế cho nên Tông này gọi Mật tông hay Chơn ngôn tông (lời dạy chân thật mầu nhiệm, bí mật).</p>

  <p>Ngài Kim Cang Bồ tát truyền cho ngài Long Thọ; ngài Long Thọ truyền lại cho ngài Long Trí; ngài Long Trí truyền lại cho ngài Thiện Vô Úy Tam tạng và ngài Kim Cang Trí Tam tạng.</p>

  <p>Vào đầu đời Đường, hai ngài Vô Úy và Kim Cang sang Trung Hoa, rộng truyền bí pháp của Mật tông.</p>

  <p>Ngài Vô Úy truyền cho ngài Nhất Hạnh Thiền sư. Ngài Nhất Hạnh Thiền sư sớ thích kinh Đại Nhật, làm cho giáo nghĩa của Mật tông được rõ rệt ở Trung Hoa.</p>

  <p>Còn ngài Kim Cang Trí thì truyền giáo pháp cho ngài Bất Không Tam tạng. Ngài sau này truyền cho ngài Huệ Quả Hòa thượng. Ngài Huệ Quả truyền cho ngài Không Hải là một Đại sư người Nhật. Ngài Không Hải về sau trở thành vị Tổ Mật tông ở Nhật.</p>

  <p>Mật tông có nhiều phái: a) Mật tông ở Trung Hoa; b) Mật tông ở Nhật, thường gọi là Đông mật; c) Mật tông ở Tây Tạng tức là Lạt-ma giáo, hay là Tạng mật.</p>

  <p><strong>Kinh điển của Mật tông:</strong> Tông này nương vào hai bộ kinh lớn làm cội gốc là bộ: Kinh Đại Nhật và kinh Kim Cang Đảnh. Nếu kể thêm ba bộ kinh: Tô Tất Địa, Du Ký và Yếu lược niệm tụng, thì thành ra năm bộ kinh về Mật tông.</p>

  <h3>Đức Đại Nhật Như Lai (hay Tỳ Lô Giá Na) là thế nào?</h3>
  <p>Như chúng ta đã thấy ở đoạn đầu, Tông này thờ đức Đại Nhật Như Lai (hay Tỳ Lô Giá Na) làm giáo chủ bí mật, và ngài Kim Cang Bồ tát (tức ngài Kim Cang Tát Đỏa) bằng phương pháp quán đảnh, đã nhận lãnh pháp mầu nhiệm của đức Đại Nhật Như Lai để truyền thừa Tông này.</p>

  <p>Nhưng Đại Nhật Như Lai, hay Tỳ Lô Giá Na là thế nào? Như chúng ta thường nghe nói Phật có ba thân là: Pháp thân, Báo thân và Ứng thân.</p>
  <ol>
    <li><strong>Pháp thân, hay Tự tánh thân:</strong> là pháp giới chơn tịnh của đức Như Lai, làm sở y bình đẳng cho Báo thân và Ứng thân; Pháp thân cũng tức là thể tánh thanh tịnh có đầy đủ công đức, thật tánh bình đẳng của hết thảy các pháp.</li>
    <li><strong>Báo thân, hay Thọ dụng thân:</strong> là thân các Như Lai do thành tựu công đức tu hành trải qua ba đại kiếp mà được.</li>
    <li><strong>Ứng thân, hay Biến hóa thân:</strong> là thân chư Phật do trí thành sở tác mà biến hóa ra thành vô lượng thân, ứng theo căn cơ của chúng sanh mà hóa độ.</li>
  </ol>
  <p>Như đức Phật Thích Ca là Ứng thân của Phật trong cõi Ta-bà này. Vậy Đại Nhật Như Lai hay Tỳ Lô Giá Na, không phải là đức Phật Thích Ca như một số người lầm tưởng, mà chính là <strong>Pháp thân Phật</strong>.</p>

  <p>Theo các tôn phái khác thì Pháp thân không có hình tướng, không thuyết pháp, chỉ Báo thân và Ứng thân, như đức Phật Thích Ca mới có hình tướng và nói Pháp.</p>

  <p>Theo Mật tông thì có chia ra làm hai loại giáo pháp: Hiển giáo và Mật giáo.</p>
  <ul>
    <li>Những lời dạy bảo của Ứng thân Phật, như đức Phật Thích Ca, thì tùy theo căn cơ của mỗi chúng sanh mà chỉ dạy, tức là những pháp môn quyền thiệt hay là <strong>Hiển giáo</strong>.</li>
    <li>Còn <strong>Mật giáo</strong> là những pháp môn mầu nhiệm, bí mật mà chỉ những vị Đại Bồ tát, nhờ trí tuệ sáng suốt, mới cảm thông, thọ lãnh được của Pháp thân Phật, như ngài Bồ tát Kim Cang Tát Đỏa, nhờ quán đảnh mà thừa tiếp pháp mầu nhiệm của đức Đại Nhật Như Lai hay Tỳ Lô Giá Na.</li>
  </ul>

  <p>Tóm lại, Mật tông thuộc về Mật giáo. Vị giáo chủ bí mật là Đại Nhật Như Lai hay Pháp thân Phật. Còn vị Sơ tổ của Tông này chính là ngài Bồ tát Kim Cang Tát Đỏa, là vị Bồ tát đã chép lại kinh Đại Nhật và kinh Kim Cang Đảnh.</p>

  <hr>

  <h2 id="ton-chi">II. Tôn Chỉ Và Giáo Lý Căn Bản</h2>

  <h3>1. Lục đại</h3>
  <p>Mật tông chủ trương Lục đại là chơn thật thể của vũ trụ. Lục đại là: địa đại, thủy đại, hỏa đại, phong đại, không đại và thức đại. Lục đại là bản nguyên của các tánh năng sinh (sinh ra), năng lưu (lưu xuất ra). Trong lục đại thì năm đại trước thuộc về vật, đại cuối cùng (thức đại) thuộc về tâm. Sáu đại này mỗi mỗi đều dung thông, không ngăn ngại, thâu nhiếp lẫn nhau, làm nhân làm duyên cho nhau mà sinh ra các pháp.</p>

  <p>Lục đại bao gồm ba phương diện:</p>
  <ul>
    <li><strong>Thể đại:</strong> tức là bản thể chung cùng của vũ trụ;</li>
    <li><strong>Tướng đại:</strong> tức là hình tướng của sự vật và chúng sanh;</li>
    <li><strong>Dụng đại:</strong> tức là ngôn ngữ, động tác, công dụng của mỗi mỗi sự vật.</li>
  </ul>
  <p>Vũ trụ vạn hữu không có gì ra ngoài thể đại, tướng đại và dụng đại.</p>

  <p>Thể, tướng, dụng là chúng ta dùng trí lực chia chẻ ra như thế để dễ quán sát; chứ thực ra, ba phương diện ấy không thể rời nhau, không thể tồn tại riêng rẽ được. Ngoài thể đại, thì tướng đại và dụng đại không thể có được; ngoài tướng đại thì thể đại và dụng đại cũng không thể có được. Vì vậy, xét một phương diện thì rõ được cả ba.</p>

  <p>Như chúng ta đã thấy ở đoạn trên: Sáu đại dung thông, thâu nhiếp lẫn nhau, và ba phương diện: thể, tướng, dụng cũng không thể rời nhau, nên vũ trụ vạn hữu, mặc dù muôn hình vạn trạng, rộng lớn vô biên, vẫn có cái lý dung thông vô ngại, châu biến khắp tất cả. Cái đó gọi là lý tánh hay chơn như. Lý tánh hay chơn như là nòng cốt của sự tướng, nhưng nếu không có sự tướng, thì chơn như hay lý tánh cũng không thể biểu dương được. Lý tánh và sự tướng là hai khía cạnh tịnh và động của nhất như. Nói tóm lại, có lý tức có sự, có sự tức có lý.</p>

  <p>Lý tánh của vũ trụ vạn hữu cũng tức là Phật tánh. Như vậy, Phật tánh đều sẵn có trong mọi chúng sanh, trong mọi hình thức.</p>
  <p>Muốn chứng ngộ Phật tánh, muốn thể nhập chơn như, trước tiên phải quán sát sự tướng. Sự tướng có thể gồm trong bốn loại sau đây, tức là bốn Mạn-đà-la.</p>

  <h3>2. Bốn Mạn-đà-la</h3>
  <p>Mạn-đà-la (Mạn trà la) nghĩa là tròn trịa đầy đủ, rộng lớn không lường. Bốn pháp Mạn-đà-la, hay gọi tứ Mạn tướng đại, là bốn tướng rộng lớn, đầy đủ của bản thể do sáu đại mà biến hiện ra. Bốn pháp Mạn-đà-la là:</p>
  <ol>
    <li><strong>Đại Mạn-đà-la:</strong> Nghĩa rộng là thân của các loài hữu tình trong mười pháp giới, là sắc tướng của muôn pháp trong vũ trụ, y theo lục đại mà hiện. Nghĩa hẹp là chỉ cái sắc tướng trang nghiêm của Phật, Bồ tát được thể hiện trong các pho tượng chạm trổ, tô vẽ v.v…</li>
    <li><strong>Tam muội gia Mạn-đà-la:</strong> Nghĩa rộng là hết thảy các cơ khí trong vũ trụ, những vật dụng thường ngày của chúng sanh, hay rộng hơn nữa là cái đặc tánh riêng biệt của mỗi pháp, núi, sông, cây cỏ v.v… Nghĩa hẹp là chỉ những vật mà Phật và Bồ tát thường cầm như hoa sen, ngọc bửu châu, cành dương liễu v.v… để tiêu biểu cho lời thệ nguyện hay cái đặc tánh thù thắng riêng của quý Ngài trong việc cứu độ chúng sanh.</li>
    <li><strong>Pháp Mạn-đà-la:</strong> Nghĩa rộng là hết thảy âm thanh, lời nói, hình ảnh, tên gọi, ký hiệu trong vũ trụ. Nghĩa hẹp là chỉ cho những chủng tử hay chơn ngôn của các đức Phật hay Bồ tát. Chủng tử ở đây tức là chữ Cái, tiêu biểu cho bản thể của Phật và Bồ tát, như chủng tử của đức Đại Nhật Như Lai là chữ Ā (đọc là A), chủng tử của ngài Kim Cang Tát Đỏa là chữ Hūṃ (đọc là Hùm). Còn chơn ngôn tức là Mật chú, và danh hiệu của Phật, Bồ tát cùng tất cả văn nghĩa trong các kinh điển.</li>
    <li><strong>Yết ma Mạn-đà-la:</strong> Yết ma nghĩa là cử động làm các sự nghiệp. Vậy nghĩa rộng của Yết ma Mạn-đà-la là chỉ cho hết thảy động tác của chúng sanh và muôn vật. Nghĩa hẹp là chỉ cho hết thảy oai nghi động tác của chư Phật và Bồ tát để làm các sự nghiệp độ sanh.</li>
  </ol>
  <p>Bốn Mạn-đà-la này đồng thời tồn tại, đã có một Mạn-đà-la, tức phải có ba Mạn-đà-la kia. Bốn mạn này Phật, Bồ tát và chúng sanh đều có. Bốn mạn của Phật không lìa bốn mạn của chúng sanh; bốn mạn của chúng sanh không lìa bốn mạn của Phật. Vì thế kinh thường gọi là bốn mạn không lìa nhau.</p>

  <hr>

  <h2 id="phuong-phap">III. Phương Pháp Tu Hành</h2>
  <p>Cũng như các tôn phái khác trong Phật giáo, sự tu hành của Mật tông gồm có hai phương diện: Sự và Lý, hay nói theo danh từ của Mật tông là <strong>Giáo tướng</strong> và <strong>Sự tướng</strong>.</p>
  <ul>
    <li><strong>“Sự tướng”</strong> là tất cả những thực hành như tụng chú, kết ấn, cúng dường, lập đàn v.v… Tất cả những thực hành ấy phải theo đúng khuôn phép nhất định, chứ không thể dùng ý riêng mà làm càn được.</li>
    <li><strong>“Giáo tướng”</strong> là tất cả những nghĩa lý sâu xa mầu nhiệm mà chư Phật và Bồ tát đã rút ra trong sự tướng để chỉ dạy chúng ta.</li>
  </ul>
  <p>Người tu hành phải học tập và thực hành cả hai phương diện ấy, không được thiên bỏ bên nào. Không học Giáo tướng thời không lãnh hội được ý nghĩa của sự tướng để làm cho đúng. Không học Sự tướng thì hết thảy đều là nói suông. Giáo tướng thì có thể nương theo kinh điển mà học hỏi; còn Sự tướng thì phải có các bậc A-xà-lê, tức các vị truyền đạo của Mật tông, truyền cho mới biết được.</p>

  <h3>Phương pháp Tam mật</h3>
  <p>Ngoài sự tu hành thường ngày, phương pháp tu hành trọng yếu của Mật tông là Tam mật.</p>
  <p>Tam mật là phương pháp tu hành mầu nhiệm dựa lên thân, ngữ, ý. Tam mật gồm có: <strong>Thân mật, Ngữ mật (khẩu mật) và Ý mật</strong>.</p>
  <p>Như trên đã nói, chúng sanh và đức Như Lai đều do sáu đại làm thể, bốn pháp Mạn-đà-la làm tướng, không sai khác. Vậy Như Lai và chúng sanh đều có thể tướng mật. Như đức Đại Nhật Như Lai có Tam pháp giới là thân mật, hết thảy tiếng tăm là ngữ mật, cái thức lớn bao khắp tất cả là ý mật. Còn chúng sanh, thì tay bắt ấn là thân mật, miệng niệm chơn ngôn là ngữ mật, tâm chuyên vào tam-ma-địa (thiền định) là ý mật.</p>
  <p>Nhưng Phật và chúng sanh khác nhau ở tịnh và nhiễm, ngộ và mê, giải thoát và ràng buộc. Vậy chúng sanh muốn được như Phật, phải tu hành phép Tam mật. Nhờ tay bắt ấn mà tịnh được thân nghiệp, miệng niệm chơn ngôn mà tịnh được khẩu nghiệp, trí quán tưởng đức Đại Nhật Như Lai mà dẹp được vọng tưởng, ý nghiệp được thanh tịnh. Sự tu hành Tam mật có thể chia làm hai giai đoạn lớn:</p>
  <ol>
    <li><strong>Giai đoạn đầu gọi là Tam mật gia trì:</strong> Trong giai đoạn này, sau khi hành giả đã làm chủ được thân, ngữ, ý rồi thì tâm thủy (tâm vắng lặng như nước đứng yên) của mình được ánh sáng mầu nhiệm của Đại Nhật Như Lai chói rọi vào, tức là “Gia”, một bên thì “Trì”, hai bên thừa tiếp nhau nên gọi là Tam mật gia trì.</li>
    <li><strong>Giai đoạn thứ hai gọi là Tam mật du-gà:</strong> Khi giai đoạn Tam mật gia trì đã thuần thục, thì ánh sáng của đức Đại Nhật Như Lai và ánh sáng trong tâm thủy của hành giả ăn hiệp nhau (du-gà) không sai không khác, thì gọi là “Tam mật du-gà”. Đến đây tức là công phu tu hành hữu tướng Tam mật đã thành tựu.</li>
  </ol>

  <hr>

  <h2 id="qua-vi">IV. Quả Vị Tu Chứng</h2>
  <p>Hành giả sau khi đã thành tựu Tam mật hữu tướng, thông suốt được ý nghĩa mầu nhiệm của bốn Mạn-đà-la, thì nhất cử, nhất động đều khuôn rập đúng theo oai nghi của Phật, làm lợi lạc cho chúng sanh một cách tự nhiên, có làm tất cả mọi việc lợi ích mà như không làm. Đó tức là <strong>vô tướng Tam mật</strong>.</p>
  <p>Đến độ vô tướng Tam mật thì mọi hành vi cử động đều toàn là ấn cả, hết thảy lời nói đều là chú và chơn ngôn, hết thảy ý nghĩ đều là diệu quán cả. Do đó mà trong kinh có câu nói sau đây để hình dung hạng người đã chứng được vô tướng Tam mật:</p>
  <blockquote>
    <p>“Mở miệng ra tiếng, chơn ngôn diệt tội; giơ tay động chân, đều thành Phật ấn; theo việc khởi niệm, diệu quán tự thành”.</p>
  </blockquote>
  <p>Đó cũng tức là ý nghĩa của bốn chữ <strong>“tức thân thành Phật”</strong>; nghĩa là hiện đời thành Phật.</p>

  <hr>

  <h2 id="ket-luan">V. Kết Luận</h2>
  <p>Sự lợi ích tu về Mật tông, đến khi kết quả cùng tột cũng đồng một mục đích như các pháp môn khác; nghĩa là <strong>ba nghiệp thanh tịnh</strong>. Thân ngồi trì chú, tay bắt ấn, nên thân không làm các điều ác, vì thế mà thân nghiệp được thanh tịnh (thân mật). Miệng đọc thần chú, nên miệng không nói những điều tội lỗi, vì thế mà khẩu nghiệp được thanh tịnh (ngữ mật). Tâm tưởng chú hoặc quán tưởng những chữ thần chú, nên tâm không nghĩ tưởng các điều tội lỗi, vì thế nên ý nghiệp được thanh tịnh (ý mật). Kinh chép: <em>“Tam nghiệp hằng thanh tịnh, đồng Phật vãng Tây phương”</em>. Nghĩa là: Nếu ai ba nghiệp thường thanh tịnh thì được về Tây phương đồng ở với Phật.</p>

  <p>Trì chú có rất nhiều lợi ích:</p>
  <ul>
    <li>Trì <strong>chú Vãng sanh</strong> sẽ được nhổ sạch hết gốc rễ của nghiệp chướng và được sanh về Tịnh độ (Bạt nhất thế nghiệp chướng căn bản, đắc sanh Tịnh độ đà-la-ni);</li>
    <li>Trì <strong>chú Lăng nghiêm</strong> sẽ được tiêu trừ các oan gia nghiệp chướng và tình ái dục nặng nề từ nhiều kiếp về trước, như ông A-nan và bà Ma-đăng-già (xin quý vị xem quyển Đại cương Lăng nghiêm);</li>
    <li>Trì <strong>chú Phổ âm</strong> sẽ tiêu trừ được phục thi cốt khí, các yêu tinh quỷ quái trong gia trạch;</li>
    <li>Trì <strong>Ngũ bộ chú hay Đại bi Thập chú</strong> sẽ được phước huệ tăng long, tùy tâm hành giả cầu như thế nào, sẽ được mãn nguyện như thế ấy.</li>
  </ul>

  <p>Thưa quý độc giả! Quý vị gắng đọc kỹ loạt bài “Bản đồ tu Phật”, quý vị sẽ thấy một vườn hoa đạo, có không biết bao nhiêu kỳ hoa dị thảo, mà Mật tông này là một trong nhiều thứ hoa màu tốt đẹp. Rồi quý vị hãy tùy ý mình lựa đi, ưa thích loại nào sẽ chọn hái loại ấy.</p>
  <p>Muốn cho hành giả biết được một vài thần chú để hạ thủ công phu, nên sau bài Mật tông, chúng tôi in phụ thêm “Nghi thức trì Ngũ bộ chú”.</p>
</div>
`

const questions: QuizQuestion[] = [
  {
    question: "Trong hệ thống truyền thừa của Mật tông, ngài Long Thọ đã truyền lại giáo pháp cho vị nào sau đây?",
    options: {
      a: "Ngài Kim Cang Trí",
      b: "Ngài Thiện Vô Úy",
      c: "Ngài Long Trí",
      d: "Ngài Nhất Hạnh",
    },
    answer: "c",
    explanation: {
      a: "Sai.",
      b: "Sai.",
      c: "Đúng. Văn bản chép rõ: 'Ngài Kim Cang Bồ tát truyền lại cho ngài Long Thọ; ngài Long Thọ truyền lại cho ngài Long Trí...'",
      d: "Sai.",
    },
  },
  {
    question: "Mật tông lấy hai bộ kinh nào làm cội gốc cho giáo lý của mình?",
    options: {
      a: "Kinh Lăng Nghiêm và kinh A Di Đà",
      b: "Kinh Đại Nhật và kinh Kim Cang Đảnh",
      c: "Kinh Hoa Nghiêm và kinh Pháp Hoa",
      d: "Kinh Tô Tất Địa và kinh Du Ký",
    },
    answer: "b",
    explanation: {
      a: "Sai.",
      b: "Đúng. 'Tông này nương vào hai bộ kinh lớn làm cội gốc là bộ: Kinh Đại Nhật và kinh Kim Cang Đảnh.'",
      c: "Sai.",
      d: "Sai. Đây là các kinh phụ thêm.",
    },
  },
  {
    question: "Theo quan điểm của Mật tông, đức Đại Nhật Như Lai (Tỳ Lô Giá Na) chính là thân nào trong Tam thân Phật?",
    options: {
      a: "Ứng thân",
      b: "Pháp thân",
      c: "Tự tánh thân",
      d: "Báo thân",
    },
    answer: "b",
    explanation: {
      a: "Sai. Ứng thân là Phật Thích Ca.",
      b: "Đúng. 'Đại Nhật Như Lai hay Tỳ Lô Giá Na... chính là Pháp thân Phật.' (Pháp thân cũng gọi là Tự tánh thân, nhưng đáp án Pháp thân là thuật ngữ chính xác trong cặp khái niệm đối lập Ứng thân - Pháp thân).",
      c: "Sai. (Từ đồng nghĩa nhưng Pháp thân là từ chuẩn được nhấn mạnh trong bài).",
      d: "Sai.",
    },
  },
  {
    question: "Trong giáo lý 'Lục đại', yếu tố nào sau đây được xếp vào phương diện 'Tâm'?",
    options: {
      a: "Thức đại",
      b: "Phong đại",
      c: "Địa đại",
      d: "Không đại",
    },
    answer: "a",
    explanation: {
      a: "Đúng. 'Trong lục đại thì năm đại trước thuộc về vật, đại cuối cùng (thức đại) thuộc về tâm.'",
      b: "Sai.",
      c: "Sai.",
      d: "Sai.",
    },
  },
  {
    question: "Loại Mạn-đà-la nào dùng để chỉ các chủng tử (như chữ Ā hoặc Hūṃ) và chơn ngôn của chư Phật?",
    options: {
      a: "Yết ma Mạn-đà-la",
      b: "Tam muội gia Mạn-đà-la",
      c: "Đại Mạn-đà-la",
      d: "Pháp Mạn-đà-la",
    },
    answer: "d",
    explanation: {
      a: "Sai.",
      b: "Sai.",
      c: "Sai.",
      d: "Đúng. 'Pháp Mạn-đà-la... Nghĩa hẹp là chỉ cho những chủng tử hay chơn ngôn của các đức Phật hay Bồ tát.'",
    },
  },
  {
    question: "Phương pháp tu hành 'Tam mật' của chúng sanh để tương ứng với Phật bao gồm những gì?",
    options: {
      a: "Lạy Phật, nghe pháp, tọa thiền",
      b: "Bố thí, trì giới, nhẫn nhục",
      c: "Ăn chay, tụng kinh, niệm Phật",
      d: "Tay bắt ấn, miệng niệm chơn ngôn, tâm chuyên tam-ma-địa",
    },
    answer: "d",
    explanation: {
      a: "Sai.",
      b: "Sai.",
      c: "Sai.",
      d: "Đúng. 'Còn chúng sanh, thì tay bắt ấn là thân mật, miệng niệm chơn ngôn là ngữ mật, tâm chuyên vào tam-ma-địa (thiền định) là ý mật.'",
    },
  },
  {
    question: "Giai đoạn nào trong tu hành Tam mật mà ánh sáng của đức Đại Nhật Như Lai và tâm của hành giả ăn khớp, hòa nhập làm một?",
    options: {
      a: "Giáo tướng Mật tông",
      b: "Tam mật gia trì",
      c: "Tam mật du-gà",
      d: "Vô tướng Tam mật",
    },
    answer: "c",
    explanation: {
      a: "Sai.",
      b: "Sai. Đây là giai đoạn đầu thọ nhận.",
      c: "Đúng. 'Giai đoạn thứ hai gọi là Tam mật du-gà... ánh sáng của đức Đại Nhật Như Lai và ánh sáng trong tâm thủy của hành giả ăn hiệp nhau (du-gà) không sai không khác.'",
      d: "Sai.",
    },
  },
  {
    question: "Cụm từ 'Tức thân thành Phật' trong Mật tông có ý nghĩa chủ đạo là gì?",
    options: {
      a: "Chỉ có tâm thành Phật chứ thân vẫn là phàm phu",
      b: "Sau khi chết sẽ được vãng sanh và thành Phật",
      c: "Phải trải qua vô số kiếp tu hành mới thành Phật",
      d: "Thành Phật ngay trong kiếp sống hiện tại",
    },
    answer: "d",
    explanation: {
      a: "Sai.",
      b: "Sai.",
      c: "Sai.",
      d: "Đúng. 'Đó cũng tức là ý nghĩa của bốn chữ tức thân thành Phật; nghĩa là hiện đời thành Phật.'",
    },
  },
  {
    question: "Theo tài liệu, việc trì tụng chú Lăng Nghiêm mang lại lợi ích đặc biệt nào?",
    options: {
      a: "Tiêu trừ oan gia nghiệp chướng và tình ái dục nặng nề",
      b: "Nhổ sạch gốc rễ nghiệp chướng để sanh về Tịnh độ",
      c: "Tiêu trừ yêu tinh quỷ quái trong gia trạch",
      d: "Cầu gì được nấy, phước huệ tăng long",
    },
    answer: "a",
    explanation: {
      a: "Đúng. '...trì chú Lăng nghiêm sẽ được tiêu trừ các oan gia nghiệp chướng và tình ái dục nặng nề từ nhiều kiếp về trước...'",
      b: "Sai. Đây là lợi ích của chú Vãng sanh.",
      c: "Sai. Đây là lợi ích của chú Phổ âm.",
      d: "Sai. Đây là lợi ích của Ngũ bộ chú/Đại bi.",
    },
  },
  {
    question: "Sự khác biệt căn bản giữa 'Sự tướng' và 'Giáo tướng' trong tu hành Mật tông là gì?",
    options: {
      a: "Sự tướng có thể tự học, Giáo tướng phải nhờ thầy dạy",
      b: "Sự tướng là mật giáo, Giáo tướng là hiển giáo",
      c: "Sự tướng là thực hành, Giáo tướng là lý thuyết mầu nhiệm",
      d: "Sự tướng dành cho hàng Bồ tát, Giáo tướng dành cho chúng sanh",
    },
    answer: "c",
    explanation: {
      a: "Sai. Sự tướng phải có A-xà-lê dạy mới biết.",
      b: "Sai.",
      c: "Đúng. Sự tướng là thực hành (tụng chú, kết ấn), Giáo tướng là nghĩa lý sâu xa rút ra từ sự tướng.",
      d: "Sai.",
    },
  },
]

const lesson: Lesson = {
  id: 'lesson-bdtp-tap-6-mat-tong-va-thien-thai-tong-mat-tong',
  slug: 'mat-tong',
  title: 'Mật Tông',
  type: 'article',
  status: 'published',
  order: 1,
  createdAt: '2026-09-12',
  updatedAt: '2026-12-16',
  learningMethods: [
    {
      type: 'reading',
      label: 'Bản đọc',
      icon: 'mdi:book-open-page-variant',
      infographicUrl: 'https://cdn.jsdelivr.net/gh/skill-wanderer/chanhdao-material@main/phat-hoc-pho-thong-4/tap-6.1-mat-tong/Con_%C4%91%C6%B0%E1%BB%9Dng_T%E1%BB%A9c_Th%C3%A2n_Th%C3%A0nh_Ph%E1%BA%ADt.png',
      readingContent,
      tableOfContents: [
        { id: 'duyen-khoi', label: 'I. Duyên Khởi Lập Tông' },
        { id: 'ton-chi', label: 'II. Tôn Chỉ Và Giáo Lý' },
        { id: 'phuong-phap', label: 'III. Phương Pháp Tu Hành' },
        { id: 'qua-vi', label: 'IV. Quả Vị Tu Chứng' },
        { id: 'ket-luan', label: 'V. Kết Luận' },
      ],
    },
    {
      type: 'slide',
      label: 'Slide',
      icon: 'mdi:presentation',
      slideUrl: 'https://cdn.jsdelivr.net/gh/skill-wanderer/chanhdao-material@main/phat-hoc-pho-thong-4/tap-6.1-mat-tong/Golden_Cosmos_Awakening.pdf',
    },
    {
      type: 'video',
      label: 'Video',
      icon: 'mdi:play-circle-outline',
      videoUrl: 'https://www.youtube.com/embed/WmiGoaIndJo',
    },
    {
      type: 'audio',
      label: 'Audio',
      icon: 'mdi:headphones',
      audioEmbedUrl: 'https://open.spotify.com/embed/episode/5Zu8BnlXPSd8Uj36mN8wMH',
    },
  ],
  quiz: {
    title: 'Câu hỏi ôn tập - Mật Tông',
    passPercentage: 70,
    questions,
  },
}

export default lesson