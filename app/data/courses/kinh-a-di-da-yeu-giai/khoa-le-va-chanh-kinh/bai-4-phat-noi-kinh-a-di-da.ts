import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <h2 id="a-tua">A/- Tựa</h2>
    <h3 id="i-thong-tua">I. Thông tựa</h3>
    <p>Đúng thật như thế, chính tôi được nghe: Một thời bấy giờ, tại nước Xá Vệ, Phật ngự ở tinh xá Cấp Cô Độc, trong vườn Kỳ Đà, cùng Tỳ-kheo Tăng 1250 đại A-la-hán chúng đều quen biết: trưởng lão Xá Lợi Phất, Ma-ha Mục Kiền Liên, Ma-ha Ca Diếp, Ma-ha Ca Chiên Diên, Ma-ha Câu Hy La, Ly Bà Đa, Châu Lợi Bàn Đà Già, Nan Đà, A Nan Đà, La Hầu La, Kiều Phạm Ba Đề, Tân Đầu Lư Phả La Đọa, Ca Lưu Đà Di, Ma-ha Kiếp Tân Na, Bạc Câu La, A Nâu Lâu Đà…</p>
    <p>Văn Thù Sư Lợi pháp vương tử, A Dật Đa Bồ-tát, Càn Đà Ha Đề Bồ-tát, Thường Tinh Tấn Bồ-tát, cùng với vô lượng đại chúng Bồ-tát. Cả vua Đế Thích và các vua khác cùng với quyến thuộc đông không xiết kể, cùng đến dự hội.</p>
    <h3 id="ii-biet-tua">II. Biệt tựa</h3>
    <p>Bấy giờ đức Phật bảo ngài trưởng lão Xá Lợi Phất rằng: Cách đây hơn 10 vạn ức cõi Phật, về phương Tây có thế giới An Lạc, Phật A Di Đà hiện đang thuyết pháp.</p>
    <hr />
    <h2 id="b-chanh-tong">B/- Chánh tông</h2>
    <h3 id="i-khai-tin-1-y-bao">I. Khải tín — 1- Y báo</h3>
    <p>Này Xá Lợi Phất! Cõi ấy vì sao gọi là An Lạc? Chúng sanh cõi ấy không có những khổ, chỉ hưởng toàn vui, bởi thế cho nên gọi là An Lạc.</p>
    <p>Cõi nước An Lạc bảy lớp lan can, bảy lớp lưới giăng, bảy lớp hàng cây, đều là bốn báu, bao vây giáp vòng (nơi nào cũng có).</p>
    <p>Cõi nước An Lạc, có ao thất bảo, trong ao thường đầy nước tám công đức, đáy ao rải thuần thứ cát vàng cốm. Bốn bên bờ ao, bực lên lối đi, làm bằng vàng bạc, lưu ly, pha lê. Trên ao, lầu gác cũng toàn bằng vàng bạc, lưu ly, pha lê, xà cừ, xích châu, mã não. Hoa sen trong ao to bằng bánh xe, màu xanh sáng xanh, màu vàng sáng vàng, màu đỏ sáng đỏ, màu trắng sáng trắng, nhiệm mầu thơm sạch.</p>
    <p>Xá Lợi Phất này! Cõi nước An Lạc thành tựu như vậy công đức trang nghiêm.</p>
    <p>Cõi nước An Lạc lưng trời hòa nhạc, mặt đất thuần vàng. Ngày đêm sáu buổi, hoa mạn đà la rắc xuống như mưa. Chúng sanh sáng sớm lấy giỏ đựng hoa thơm đẹp kỳ diệu, đi cúng phương xa, mười vạn ức Phật. Thoáng tới giờ ăn đã về cõi mình, ăn rồi kinh hành. Xá Lợi Phất này, cõi nước An Lạc thành tựu như vậy công đức trang nghiêm.</p>
    <p>Cõi nước An Lạc, nhiều các loài chim, màu đẹp quý hiếm, bạch hạc, khổng tước, xá lợi, cộng mệnh, ca lăng tần già, ngày đêm sáu buổi, tiếng hót hòa nhã, diễn ra các pháp: ngũ căn, ngũ lực, thất Bồ-đề phần, bát chánh đạo phần và nhiều pháp khác. Chúng sanh nghe rồi đều vui niệm Phật, niệm Pháp, niệm Tăng.</p>
    <p>Xá Lợi Phất này, ông chớ bảo rằng những loài chim ấy thật vì tội báo phải làm kiếp chim. Là vì lẽ sao? Đã là cõi Phật, cái tên ác đạo còn không hề có, huống chi lại có ác đạo thật ư? Những chim ấy là Phật A Di Đà muốn cho tiếng pháp chan hòa khắp nơi mà biến hóa ra. Cõi nước An Lạc, gió hiu hiu thổi, những hàng cây báu, những lưới ngọc giăng rung động phát ra vi diệu âm thanh, như là trăm ngàn nhạc khí hòa điệu, ai nghe tự nhiên nức lòng niệm Phật, niệm Pháp, niệm Tăng. Xá Lợi Phất này! Cõi nước An Lạc thành tựu như vậy công đức trang nghiêm.</p>
    <hr />
    <h3 id="2-chanh-bao">2- Chánh báo</h3>
    <p>Ý ông thế nào, vì sao Phật hiệu là A Di Đà? Xá Lợi Phất này, đức Phật quang minh, soi khắp mười phương, không đâu chướng ngại, vì thế nên hiệu là A Di Đà.</p>
    <p>Ngài cùng nhân dân, sống lâu vô cùng, đến bao nhiêu kiếp không thể kể xiết, vì thế nên hiệu là A Di Đà. Phật A Di Đà thành Phật đến nay mới có 10 kiếp. Đệ tử Thanh-văn toàn A-la-hán, nhiều lắm không thể đếm mà biết được, các vị Bồ-tát cũng đông như thế. Xá Lợi Phất này, cõi nước An Lạc thành tựu như vậy công đức trang nghiêm.</p>
    <h3 id="ii-khuyen-phat-nguyen">II. Khuyên phát nguyện</h3>
    <p>Cõi nước An Lạc, chúng sanh sang đấy, không còn thoái chuyển, trong đó có nhiều nhất sanh bổ xứ. Số sanh sang đấy đông lắm không thể đếm mà biết được, chỉ đành nói là rất nhiều vô số vô lượng vô biên.</p>
    <p>Chúng sanh nghe rồi thì nên phát nguyện, nguyện sanh sang đấy. Là vì làm sao? Vì đồng các bậc thượng thiện như thế cùng họp một nơi.</p>
    <h3 id="iii-lap-hanh">III. Lập hạnh</h3>
    <p>Này Xá Lợi Phất! Không ít thiện căn, phước đức nhân duyên, mà được sanh sang bên nước kia đâu. Chỉ có những người một lòng chuyên niệm Phật A Di Đà, 1 ngày, 2 ngày, 3 ngày, 4 ngày, 5 ngày, 6 ngày, 7 ngày. Niệm kỳ cho được nhất tâm không loạn. Người này lâm chung, Phật A Di Đà cùng với thánh chúng hiện ra trước mặt. Tâm không điên đảo, người ấy liền sanh sang cõi An Lạc Phật A Di Đà.</p>
    <h3 id="ket-khuyen">Kết khuyến</h3>
    <p>Này Xá Lợi Phất! Ta thấy lợi thế cho nên nói thế. Ai được nghe rồi thì nên phát nguyện sanh sang nước kia.</p>
    <hr />
    <h2 id="c-luu-thong">C/- Lưu thông</h2>
    <h3 id="i-pho-khuyen-1-khuyen-tin">I. Phổ khuyến — 1- Khuyến tín</h3>
    <p>Này Xá Lợi Phất! Ta nay khen ngợi Phật A Di Đà công đức lợi ích chẳng xiết nghĩ bàn thì phương Đông có Phật A Súc Bệ, Phật Tu Di Tướng, Phật Đại Tu Di, Phật Tu Di Quang và Phật Diệu Âm, hằng hà sa số Phật ở cõi mình, tướng lưỡi rộng dài, che khắp ba ngàn đại thiên thế giới, nói lời thành thật rằng: chúng sanh ngươi, nên tin kinh này là một bản kinh tán thán công đức chẳng xiết nghĩ bàn và được hết thảy chư Phật hộ niệm.</p>
    <p>Này Xá Lợi Phất! Phương Nam: Phật Nhật Nguyệt Đăng, Phật Danh Văn Quang, Phật Đại Diệm Kiên, Phật Tu Di Đăng, Phật Vô Lượng Tinh Tấn, hằng hà sa số Phật ở cõi mình, tướng lưỡi rộng dài, che khắp ba ngàn đại thiên thế giới, nói lời thành thật rằng: chúng sanh ngươi, nên tin kinh này là một bản kinh tán thán công đức chẳng xiết nghĩ bàn và được hết thảy chư Phật hộ niệm.</p>
    <p>Này Xá Lợi Phất! Phương Tây: Phật Vô Lượng Thọ, Phật Vô Lượng Tướng, Phật Vô Lượng Tràng, Phật Đại Quang, Phật Đại Minh, Phật Bảo Tướng, Phật Tịnh Quang, hằng hà sa số Phật ở cõi mình, tướng lưỡi rộng dài, che khắp ba ngàn đại thiên thế giới, nói lời thành thật rằng: chúng sanh ngươi, nên tin kinh này là một bản kinh tán thán công đức chẳng xiết nghĩ bàn và được hết thảy chư Phật hộ niệm.</p>
    <p>Này Xá Lợi Phất! Phương Bắc: Phật Diễm Kiên, Phật Tối Thắng Âm, Phật Nan Trở, Phật Nhật Sanh, Phật Võng Minh, hằng hà sa số Phật ở cõi mình, tướng lưỡi rộng dài, che khắp ba ngàn đại thiên thế giới, nói lời thành thật rằng: chúng sanh ngươi, nên tin kinh này là một bản kinh tán thán công đức chẳng xiết nghĩ bàn và được hết thảy chư Phật hộ niệm.</p>
    <p>Này Xá Lợi Phất! Phương Hạ: Phật Sư Tử, Phật Danh Văn, Phật Danh Quang, Phật Đạt Ma, Phật Pháp Tràng, Phật Trì Pháp, hằng hà sa số Phật ở cõi mình, tướng lưỡi rộng dài, che khắp ba ngàn đại thiên thế giới, nói lời thành thật rằng: chúng sanh ngươi, nên tin kinh này là một bản kinh tán thán công đức chẳng xiết nghĩ bàn và được hết thảy chư Phật hộ niệm.</p>
    <p>Này Xá Lợi Phất! Phương Thượng: Phật Phạm Âm, Phật Tú Vương, Phật Hương Thượng, Phật Hương Quang, Phật Đại Diệm Kiên, Phật Tạp Sắc Bảo Hoa Nghiêm Thân, Phật Ta La Thọ Vương, Phật Bảo Hoa Đức, Phật Kiến Nhất Thiết Nghĩa, Phật Như Tu Di Sơn, hằng hà sa số Phật ở cõi mình, tướng lưỡi rộng dài, che khắp ba ngàn đại thiên thế giới, nói lời thành thật rằng: chúng sanh ngươi, nên tin kinh này là một bản kinh tán thán công đức chẳng xiết nghĩ bàn và được hết thảy chư Phật hộ niệm.</p>
    <p>Này Xá Lợi Phất! Ý ông thế nào? Sao gọi kinh này là kinh “Nhất thiết chư Phật hộ niệm”? Xá Lợi Phất này! Thiện nam, thiện nữ nghe kinh thọ trì và nghe danh hiệu chư Phật sáu phương, sẽ được chư Phật hộ niệm, bất thoái Vô-thượng Bồ-đề. Vì thế Xá Lợi Phất các ông đều nên tin chịu lời ta và lời chư Phật đã nói.</p>
    <h3 id="2-khuyen-nguyen">2- Khuyến nguyện</h3>
    <p>Này Xá Lợi Phất, những ai phát nguyện vãng sanh về cõi Phật A Di Đà, thì đều bất thoái Vô-thượng Bồ-đề. Nơi Phật Tịnh-độ ai đã phát nguyện thì đã sanh rồi, ai nay phát nguyện thì nay đang sanh, còn mai mới nguyện thì mai sẽ sanh. Bởi thế cho nên, này Xá Lợi Phất! Thiện nam, thiện nữ! Hễ có ai tin nên mau phát nguyện sanh về An Lạc.</p>
    <h3 id="3-khuyen-hanh">3- Khuyến hạnh</h3>
    <p>Này Xá Lợi Phất! Ta nay ngợi khen chư Phật công đức chẳng xiết nghĩ bàn, thì chư Phật cũng khen ta công đức chẳng xiết nghĩ bàn. Các ngài nói rằng: “Phật Thích Ca Mâu Ni đã làm việc rất khó hiếm có, ở ngay giữa cõi Sa Bà kham khổ có năm ác trược: kiếp trược, kiến trược, phiền não trược, chúng sanh trược, mệnh trược, thế mà chứng được Vô-thượng Bồ-đề. Lại vì chúng sanh chỉ bày pháp ấy là pháp thế gian khó tin”.</p>
    <p>Này Xá Lợi Phất, nên biết ở trong ngũ trược ác thế ta đã chứng được Vô-thượng Bồ-đề, việc này rất khó. Vì thế gian nói pháp khó tin ấy, lại càng khó hơn.</p>
    <h3 id="ket-khuyen-2">Kết khuyến</h3>
    <p>Phật nói kinh rồi, ngài Xá Lợi Phất và các Tỳ-kheo, hết thảy thế gian, cõi trời, cõi người, cõi A tu la và các cõi khác, nghe lời Phật nói vui mừng, tin chịu, làm lễ rồi lui.</p>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-kinh-a-di-da-yeu-giai-bai-4-phat-noi-kinh-a-di-da',
  slug: 'bai-4-phat-noi-kinh-a-di-da',
  title: 'Phật nói Kinh A Di Đà',
  type: 'article',
  status: 'published',
  order: 4,
  createdAt: '2026-12-15',
  updatedAt: '2026-12-15',
  learningMethods: [
    {
      type: 'reading',
      label: 'Bản đọc',
      icon: 'mdi:book-open-page-variant',
      readingContent,
      tableOfContents: [
        { id: 'a-tua', label: 'A/- Tựa' },
        { id: 'i-thong-tua', label: 'I. Thông tựa', indent: 1 },
        { id: 'ii-biet-tua', label: 'II. Biệt tựa', indent: 1 },
        { id: 'b-chanh-tong', label: 'B/- Chánh tông' },
        { id: 'i-khai-tin-1-y-bao', label: 'I. Khải tín — 1- Y báo', indent: 1 },
        { id: '2-chanh-bao', label: '2- Chánh báo', indent: 1 },
        { id: 'ii-khuyen-phat-nguyen', label: 'II. Khuyên phát nguyện', indent: 1 },
        { id: 'iii-lap-hanh', label: 'III. Lập hạnh', indent: 1 },
        { id: 'ket-khuyen', label: 'Kết khuyến', indent: 1 },
        { id: 'c-luu-thong', label: 'C/- Lưu thông' },
        { id: 'i-pho-khuyen-1-khuyen-tin', label: 'I. Phổ khuyến — 1- Khuyến tín', indent: 1 },
        { id: '2-khuyen-nguyen', label: '2- Khuyến nguyện', indent: 1 },
        { id: '3-khuyen-hanh', label: '3- Khuyến hạnh', indent: 1 },
        { id: 'ket-khuyen-2', label: 'Kết khuyến', indent: 1 },
      ],
    },
  ],
}

export default lesson
