import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <h2 id="bat-nhat-thiet-nghiep-chuong-can-ban-dac-sanh-tinh-do-da-la-ni">Bạt nhất thiết nghiệp chướng căn bản đắc sanh Tịnh-độ đà la ni</h2>
    <p>Nam mô a di đa bà dạ, đa tha dà đa giạ, đá địa giạ tha, a di rị đô bà tỳ, a di rị đa, tất đam bà tỳ, a di rị đa tỳ ca lan đế, a di rị đa tỳ ca lan đa, già di nị, già già na, chỉ đa ca lệ, sa bà ha.</p>
    <p>
Hội Liên Trì trong sáng,<br />
Đức A Di Đà Như Lai,<br />
Cùng Quán Âm, Thế Chí hai ngài.<br />
Tiếp dẫn lên hoa đài<br />
Thề độ hết muôn loài<br />
Rũ sạch kiếp trần ai.
    </p>
    <p>Nam mô Liên Trì hội thượng Phật Bồ-tát ma-ha-tát <em>(3 lần)</em>.</p>
    <h2 id="kinh-tam-yeu-bat-nha-ba-la-mat-da">Kinh Tâm yếu Bát Nhã Ba La Mật Đa</h2>
    <p>Bồ-tát Quán Tự Tại thực hành sâu xa pháp Bát Nhã ba la mật đa. Ngài soi thấy 5 uẩn đều không, độ thoát hết thảy khổ ách.</p>
    <p>Này Xá Lợi Tử! Sắc chẳng khác không, không chẳng khác sắc. Sắc tức là không, không tức là sắc. Thọ, Tưởng, Hành, Thức cũng đều như thế.</p>
    <p>Này Xá Lợi Tử! Tướng Không của mọi pháp không sanh không diệt, không nhơ không sạch, không thêm không bớt.</p>
    <p>Cho nên trong Chân Không không có sắc, không có thọ tưởng hành thức. Không có mắt tai mũi lưỡi thân ý, không có sắc thanh hương vị xúc pháp, không có nhãn thức giới... cho đến không có ý thức giới. Không có vô minh cũng không có hết vô minh... cho đến không có già chết cũng không có hết già chết. Không có Khổ, Tập, Diệt, Đạo. Không có trí tuệ cũng không chứng đắc. Bởi vì vô sở đắc.</p>
    <p>Bồ-tát y Bát Nhã ba la mật đa nên tâm không quản ngại. Vì không quản ngại nên không sợ hãi, xa hẳn mộng tưởng điên đảo, đạt tới cứu cánh Niết-bàn.</p>
    <p>Ba đời chư Phật y Bát Nhã ba la mật đa, nên được đạo quả vô thượng chánh đẳng chánh giác.</p>
    <p>Cho nên biết Bát Nhã ba la mật đa là đại thần chú, là đại minh chú, là vô thượng chú, vô đẳng đẳng chú, trừ được hết thảy khổ, chân thật không hư.</p>
    <p>Vì vậy nói chú Bát Nhã ba la mật đa: “Yết đế, yết đế, ba la yết đế, ba la tăng yết đế, bồ đề sa bà ha” <em>(3 lần)</em>.</p>
    <h2 id="kinh-lang-nghiem-chuong-dai-the-chi-niem-phat">Kinh Lăng Nghiêm — Chương Đại Thế Chí niệm Phật</h2>
    <p>Ngài Đại Thế Chí, con đấng pháp vương, cùng 52 vị đại Bồ-tát đồng hạnh với ngài, đứng dậy dập đầu lễ dưới chân Phật, mà bạch Phật rằng: “Con nhớ đời xưa, cách đây nhiều kiếp, có Phật ra đời, hiệu ngài gọi là Phật Vô Lượng Quang. Mười hai Như Lai cùng nối ngôi nhau ra trong một kiếp, Như Lai cuối cùng hiệu ngài gọi là Siêu Nhật Nguyệt Quang. Ngài dạy con pháp “Niệm Phật Tam Muội”. Ví như 2 người: một người chuyên nhớ, một người chuyên quên. Hai người như thế, dù có gặp nhau cũng như chẳng gặp; dù có thấy nhau cũng như chẳng thấy. Vậy hai người phải cùng nhớ tới nhau rất là thâm thiết, cứ như thế mãi, cho hết kiếp này, lại sang kiếp khác, như bóng với hình chẳng hề rời nhau.</p>
    <p>“Mười phương Như Lai thương nhớ chúng sanh như mẹ nhớ con, nếu con trốn chạy, thì mẹ dẫu nhớ có làm gì được. Nếu con nhớ mẹ, như mẹ nhớ con, mẹ con đời đời chẳng rời xa nhau”. Nếu tâm chúng sanh nhớ Phật niệm Phật, đời này đời sau quyết định thấy Phật, cách Phật chẳng xa. Chẳng nhờ đến pháp phương tiện nào khác, mà cũng khai ngộ được tâm của mình. Như người ướp hương, thân có mùi hương. Pháp này gọi là “Hương Quang Trang Nghiêm”. Chỗ bản nhân con dùng tâm niệm Phật vào vô sanh nhẫn. Nay ở cõi này, tiếp người niệm Phật về nơi Tịnh-độ. Phật hỏi viên thông, con không chọn lựa, con chỉ thu nhiếp tất cả sáu căn, chuyên một tịnh niệm, nối nhau liền liền, được vào chánh định, ấy là đệ nhất”.</p>
    <h2 id="niem-phat">Niệm Phật</h2>
    <p>
<em>Phật A Di Đà thân kim sắc,</em><br />
<em>Tướng tốt quang minh tự trang nghiêm,</em><br />
<em>Năm Tu-di uyển chuyển bạch hào,</em><br />
<em>Bốn biển lớn trong ngần mắt biếc.</em><br />
<em>Trong hào quang hóa vô số Phật,</em><br />
<em>Vô số Bồ-tát cùng Thánh chúng.</em><br />
<em>Bốn mươi tám nguyện độ chúng sanh,</em><br />
<em>Chín phẩm sen vàng lên giải thoát.</em><br />
<em>Quy mạng lễ A Di Đà Phật</em><br />
<em>Ở phương Tây thế giới an lành,</em><br />
<em>Con nay xin phát nguyện vãng sanh,</em><br />
<em>Cúi xin đức Từ Bi tiếp độ.</em>
    </p>
    <p><em>— Nam mô Tây phương An Lạc thế giới đại từ đại bi, tiếp dẫn đạo sư A Di Đà Phật.</em></p>
    <p><em>— Nam mô A Di Đà Phật (108 biến).</em></p>
    <p><em>— Nam mô Quán Thế Âm Bồ-tát.</em></p>
    <p><em>(3 lần)</em></p>
    <p><em>— Nam mô Đại Thế Chí Bồ-tát.</em></p>
    <p><em>(3 lần)</em></p>
    <p><em>— Nam mô Địa Tạng Vương Bồ-tát.</em></p>
    <p><em>(3 lần)</em></p>
    <p><em>— Nam mô Thanh Tịnh Đại Hải Chúng Bồ-tát (3 lần).</em></p>
    <h2 id="phat-nguyen">Phát nguyện</h2>
    <p>Con nay khắp vì bốn ân ba cõi pháp giới chúng sanh, tất nguyện đoạn trừ ba chướng quy mạng phát nguyện <em>(1 lễ)</em>.</p>
    <p>Nguyện cùng người tu tịnh hạnh, thiện nghiệp trang nghiêm, phước trí hiện tiền. Nguyện A Di Đà Thế Tôn, Quán Âm, Thế Chí, từ bi tiếp thọ, vì con hiện thân, phóng tịnh quang minh, khiến cho chúng con, sáu căn tịch tĩnh, ba chướng tiêu trừ, vui tu tịnh hạnh, thân tâm nhuần thấm, niệm niệm không mất Tịnh-độ thiện căn. Thường được thấy cõi Phật A Di Đà vi diệu trang nghiêm, vui vẻ lòng con, khiến con tinh tấn. Nguyện ngày mệnh chung dự biết thời khắc, tận trừ chướng ngại, tuệ niệm tăng minh, thân không bệnh khổ, tâm không điên đảo. Hiện diện đối Phật A Di Đà cùng các Bồ-tát, hoan hỷ khoái lạc. Trong một sát na liền được vãng sanh An Lạc thế giới, hoa sen tươi nở, được Phật thọ ký. Từ đây tự tại hóa thân vi trần Phật sát, tùy thuận chúng sanh. Khiến cho Phật sát trần số chúng sanh phát tâm Bồ-đề, đều cùng thoát khổ, đồng sanh Tịnh-độ.</p>
    <p>Hạnh nguyện như thế, niệm niệm hiện tiền, suốt đời vị lai nối tiếp không dứt, thân miệng ý nghiệp thường làm Phật sự.</p>
    <p>Phát nguyện rồi, chí tâm quy mạng đảnh lễ A Di Đà Phật biến pháp giới Tam-bảo <em>(1 lạy)</em>.</p>
    <h2 id="phuc-nguyen">Phục nguyện</h2>
    <p>
<em>Nguyện đem công đức trì chú, sám hối tụng kinh, hồi hướng vãng sanh.</em><br />
<em>Nguyện cho chúng con....</em>
    </p>
    <p>
<em>Nhất tâm hằng tỏ ngộ,</em><br />
<em>Lục dục sớm tan không,</em><br />
<em>Cõi nhân gian, sanh tử xa lìa,</em><br />
<em>Nơi An Lạc hóa sanh tự tại.</em><br />
<em>Ao thất bảo thảnh thơi tắm mát,</em><br />
<em>Đài cửu liên nhẹ gót tiêu dao,</em><br />
<em>Quán Âm, Thế Chí kết đồng hàng,</em><br />
<em>Bồ-tát Thánh Tăng là bạn lữ.</em><br />
<em>Thần thức hằng vui nơi cõi tịnh,</em><br />
<em>Nghiệp duyên trần không vướng mảy may,</em><br />
<em>Trên đài sen chín phẩm nở hoa,</em><br />
<em>Chư Phật phóng hào quang thọ ký.</em>
    </p>
    <p><em>Nam mô A Di Đà Phật</em></p>
    <h2 id="tam-quy">Tam quy</h2>
    <p>— Tự quy y Phật, xin nguyện chúng sanh hiểu rõ đạo lớn, phát tâm Bồ-đề <em>(1 lễ)</em>.</p>
    <p>— Tự quy y Pháp, xin nguyện chúng sanh vào sâu kinh tạng, trí tuệ như biển <em>(1 lễ)</em>.</p>
    <p>— Tự quy y Tăng, xin nguyện chúng sanh thống lý đại chúng, hết thảy không ngại <em>(1 lễ)</em>.</p>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-kinh-a-di-da-yeu-giai-bai-5-nghi-thuc-sau-kinh',
  slug: 'bai-5-nghi-thuc-sau-kinh',
  title: 'Chú Vãng sanh, Tâm kinh và Nghi thức hồi hướng',
  type: 'article',
  status: 'published',
  order: 5,
  createdAt: '2026-12-15',
  updatedAt: '2026-12-15',
  learningMethods: [
    {
      type: 'reading',
      label: 'Bản đọc',
      icon: 'mdi:book-open-page-variant',
      readingContent,
      tableOfContents: [
        { id: 'bat-nhat-thiet-nghiep-chuong-can-ban-dac-sanh-tinh-do-da-la-ni', label: 'Bạt nhất thiết nghiệp chướng căn bản đắc sanh Tịnh-độ đà la ni' },
        { id: 'kinh-tam-yeu-bat-nha-ba-la-mat-da', label: 'Kinh Tâm yếu Bát Nhã Ba La Mật Đa' },
        { id: 'kinh-lang-nghiem-chuong-dai-the-chi-niem-phat', label: 'Kinh Lăng Nghiêm — Chương Đại Thế Chí niệm Phật' },
        { id: 'niem-phat', label: 'Niệm Phật' },
        { id: 'phat-nguyen', label: 'Phát nguyện' },
        { id: 'phuc-nguyen', label: 'Phục nguyện' },
        { id: 'tam-quy', label: 'Tam quy' },
      ],
    },
  ],
}

export default lesson
