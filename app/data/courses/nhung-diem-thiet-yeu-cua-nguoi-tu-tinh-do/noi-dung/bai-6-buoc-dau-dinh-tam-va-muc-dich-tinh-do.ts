import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <p><strong><em>Cái thứ hai là nói về tâm, thân đã giữ giới thì niệm Phật được kết quả. Phần thứ hai là Định (Tín)</em></strong> - tức là chúng ta phải niệm Phật qua năm giai đoạn:</p>
    <ul>
      <li><strong><em>Giai đoạn đầu là niệm Phật đếm từ một đến mười:</em></strong> “Nam Mô A Di Đà Phật một, Nam Mô A Di Đà Phật hai, Nam mô A Di Đà Phật ba... cho tới mười”.</li>
    </ul>
    <p>Mới tới “Nam mô A Di Đà Phật” ba - thì nó nghĩ ngày mai phải đi chợ mua bột về làm bánh xèo - thì tạp niệm rồi đó nghe heng.</p>
    <p>Như tôi nói lúc nãy - mình không thù oán mà nhẹ nhàng kéo trở lại.</p>
    <p>Không đếm bốn - mà Nam Mô A Di Đà Phật một lại, rồi hai, rồi ba, rồi bốn, rồi năm,... mới tới năm là ngày mai mình phải đi đám giỗ tại Tịnh Xá Ngọc Lợi thì tạp niệm nữa rồi đấy - thì không đếm sáu mà trở lại một lại. Rồi mới “Nam Mô A Di Đà Phật” một, hai, ba, bốn, năm, sáu, bảy,... thì nó nghĩ ngày mai mình phải đi trai tăng ở nhà cô bạn mình - tạp niệm nữa rồi! Thì không đếm tám mà trở lại một. Cực đó, giai đoạn đầu cực à!</p>
    <p>Tôi chỉ rồi có người về niệm có một đêm, hai đêm. Vô: “Bạch sư con không tu nữa đâu, hồi đó giờ con ăn rồi con ngủ khò nó khỏe, sư bày đặt niệm đếm từ một đến mười, mới niệm có năm phút, mười phút nó nghĩ tùm lum”.</p>
    <p><strong><em>Tôi nói: bền! Cái gì bền quân là thắng trận,</em></strong> không phải một mình cô đâu, mà với tôi trước kia tôi cũng vậy. Nhưng mà kiếp trước có tu thì cô làm một, hai bữa là cô nhất niệm được, còn kiếp trước mà thiếu tu (vụng tu) thì có thể bảy, tám bữa hoặc một vài tháng, còn nếu vụng tu nữa kiếp trước không tu và từ xưa nhỏ lớn không tu thì khoảng hai, ba năm; còn nếu cô mới tiến hóa từ loài thú thì chín, mười năm cũng chưa nhất niệm nữa. Bây giờ nếu cô không tu nữa thì mẫu giáo vẫn hoàn mẫu giáo. Chết rồi kiếp sau lên cô vẫn mẫu giáo nữa thôi, cô muốn cái nào? Giờ cô về cô bền đi, cô làm một tháng không được thì một năm, một năm không được thì mười năm,... Có khi về làm có một tháng vô mừng nói được rồi sư, giờ con niệm nó ít chạy lắm, con niệm nhiều khi năm bảy trăm và cả ngàn câu nó phóng một lần...- là thì chúng ta qua giai đoạn thứ hai.</p>
    <p><strong><em>Giai đoạn thứ hai là niệm Phật khỏi đếm.</em></strong></p>
    <p>“Nam Mô A Di Đà Phật, Nam Mô A Di Đà Phật,...” nếu nó phóng trở lại - thì giai đoạn thứ nhất.</p>
    <p>Thì trong Kinh giảng rất hay. Mấy vị Tổ giảng là giống như mình chăn trâu vậy. Tư tưởng của mình là con trâu hoang, từ đó giờ mình không có chăn nó, để nó chạy tùm lum. Thành ra, giờ mình bắt đầu chăn nó thì nó vừa đi trên bờ đê thì nó đi xuống ruộng người ta, thì mình cầm cái vàm để kéo lại - cái “vàm” là đếm từ một đến mười đấy.</p>
    <p>(Mấy ông mấy bà biết con trâu mà phải không? nó có cái lỗ mũi, mình xỏ sợi dây vô lỗ mũi nó kêu là cái vàm) - thì bây giờ nó phóng mình cầm cái vàm mình kéo lại.</p>
    <p>Hễ nó đi xuống nữa thì mình cầm cái vàm kéo lại, rồi xuống nữa thì kéo lại, rồi nó lại xuống nữa mình kéo lại,...</p>
    <p>Thì kéo riết thì nó làm sao?</p>
    <p>Nó thuần!</p>
    <p>Đâu có ai lỳ hoài. Làm riết rồi nó thuần thôi. Hồi xưa, mà mình chưa tu thì phải kéo cả ngàn lần, còn nếu kiếp trước mình có tu (cái linh hồn mình có rồi chủng tử rồi) thì bây giờ huân tập vô cái chủng tử thì chừng năm chục lần là nó thuần rồi.</p>
    <p>Hễ người nào lại than với tôi, thì tôi hỏi là tôi biết cái căn cơ người này kiếp trước có tu hay không? Dễ vậy thôi, có người làm hai, ba ngày thì được, có người làm cả năm chưa được - thì người này kiếp trước vụng tu.</p>
    <p>Mấy ông bà phải biết niệm Phật rồi mà chết thì không có mất đâu - chút nữa tôi nói vấn đề đó.</p>
    <p>Chết là chết xác thân thôi còn cái linh hồn vẫn còn.</p>
    <p>Mà tôi đố mấy ông bà, mấy ông bà ngồi đây nhưng cái linh hồn nó ở đâu?</p>
    <p>Cái này là cái chết nữa, chứ không phải dễ! Thành ra mấy người tu Tịnh Độ mà gặp tôi là chết!</p>
    <p>Mà hễ qua tôi rồi là là rõ ràng hết trơn.</p>
    <p><strong><em>Giờ tôi hỏi mấy ông/ bà tu Tịnh Độ là để làm gì?</em></strong></p>
    <p>Nói con tu Tịnh Độ để cầu mua may, bán đắt,...</p>
    <p>Tôi nói chết rồi!- Cái đó là biến ông Phật thành ông Thần.</p>
    <p>Con cầu được tai qua nạn khỏi! - Tôi nói: biến ông Phật thành ông Thần.</p>
    <p>Chúng ta phải trả lời làm sao?</p>
    <p>Chút nữa trả lời nha, tôi hỏi mỗi người đó heng.</p>
    <p>Ở đây tu Tịnh Độ tôi sẽ hỏi:</p>
    <ul>
      <li>Thứ nhất tu Pháp môn Tịnh Độ để làm cái gì?</li>
      <li>Thứ hai lấy cái gì để vãng sanh về cõi Phật?</li>
      <li>Thứ ba là cách thức vãng sanh như thế nào?</li>
    </ul>
    <p>Thôi để tôi giảng luôn, chứ để hồi nữa tôi quên đó!</p>
    <p>Đúng ra, ở đây là có người đại diện lên trả lời cho tôi đó.</p>
    <p><strong><em>Vậy câu thứ nhất là mục đích của tu Pháp Môn là để làm cái gì? Ai biết?</em></strong></p>
    <p>Tôi làm hết thì được rồi đó, nhưng mà tôi muốn chư Phật tử người nào giỏi nhất ở trong này, lanh nhất thử trả lời coi. Chứ đông như vậy mà để mình tôi sao, cho nó sôi động một chút cái Pháp hội chứ lặng trang như vậy thì ngồi như chết rồi.</p>
    <p><strong>Phật tử trả lời:</strong> <em>“Bạch sư, con tu pháp môn Tịnh Độ để cầu vãng sanh Tây Phương Cực Lạc Quốc, thoát luân hồi sinh tử khổ”</em>.</p>
    <p>Cho tràng pháo tay. Ít ra cũng phải vậy chớ, mình phải trả lời chớ.</p>
    <p>Vậy ai hỏi thì mình trả lời: “Bạch sư, tu Pháp môn Tịnh Độ để vãng sanh về xứ Cực Lạc của Phật A Di Đà”, phải vậy không?</p>
    <p><strong><em>Nhớ là vãng sanh về Tịnh Độ của Đức Phật A Di Đà nha, vì có nhiều Tịnh Độ á, nhưng mà đức Phật Thích Ca giới thiệu là mình có duyên với Phật A Di Đà.</em></strong></p>
    <ul>
      <li>Như vậy Phật A Di Đà ở đâu? Ai biết?</li>
    </ul>
    <p><strong>Phật tử trả lời:</strong> <em>“Bạch Sư, Phật A Di Đà ở thế giới Tây Phương Cực Lạc”</em>.</p>
    <ul>
      <li>Tây Phương Cực Lạc là ở đâu? hướng nào?</li>
    </ul>
    <p><strong>Phật tử trả lời:</strong> <em>“Bạch sư là ở hướng Tây”</em></p>
    <p>Hướng Tây là hướng mặt trời mọc, phải không? (Sư cười) Chúng ta phải coi chừng đó.</p>
    <p>Tôi hỏi vãng sanh về Cực Lạc thì thế giới Cực Lạc của Phật A Di Đà ở đâu? Nói bạch sư nó ở hướng Tây, tại Phật nói Tây Phương mà. Tôi hỏi vậy phải hướng mặt trời mọc không? Dạ thưa phải! Trớt quớt. Coi chừng đó, nhiều khi mình không có để ý.</p>
    <p>Hướng Tây là hướng mặt trời lặn, chứ không phải mặt trời mọc.</p>
    <p>Nhưng mà có nhiều người chất vấn về cái này đó, Phật tử nhiều khi bị kẹt. Đúng ra tôi phải giảng bữa nay, mà giảng nữa thì nó mất thì giờ, nhưng cũng phải giảng thôi!</p>
    <p>Có người hỏi như thế này, không biết ở đây có biết hay không!?</p>
    <p>Giả dụ như nước Mỹ và nước Việt Nam, nước Mỹ thì ở cái đầu bên kia thế giới còn Việt Nam ở cuối đầu bên đây thế giới (hai bên ngược nhau); hễ bên Mỹ mười hai giờ trưa thì Việt Nam mười hai giờ khuya. Nó ngược vậy. Thành ra, bên Việt Nam mà hướng Đông thì bên Mỹ là hướng Tây, còn mình mà hướng Tây mặt trời lặn - thì bên Mỹ là hướng Đông - mặt trời mọc. Bây giờ, hai người cùng chết một lượt (người ở Mỹ và người ở Việt Nam) cùng chết một lượt, cùng giờ như nhau - thì người nào vãng sanh, mà hai người đều nhất niệm hết và đều phát nguyện hết.</p>
    <p>Rồi bây giờ tôi phát nguyện về hướng Tây - thì nó nằm ở hướng Đông bên Mỹ - như vậy thì người nào vãng sanh?</p>
    <p>Chúng ta phải nắm cái này cho vững, không khéo chúng ta chới với, mà hễ có cái “nghi” rồi là không vãng sanh.</p>
    <p>Pháp môn Tịnh Độ là như vậy, phải có cái niềm tin vững chắc (101%) tức là vượt quá chỉ tiêu, mà hễ có một niệm nghi ngờ là không vãng sanh.</p>
    <p>Mà câu hỏi này nhiều người tu Tịnh Độ sợ.</p>
    <p>Tôi thì tôi không ngán, chỉ cần đem Duy Thức ra là trả trình bày sáng tỏ hết.</p>
    <ul>
      <li>Ai trả lời câu này được không?</li>
    </ul>
    <p>Phật tử trả lời....: quay về hướng mặt trời lặn là hướng Tây.</p>
    <p>Sư hỏi: nhưng hai người quay mặt về hai hướng khác nhau - bây giờ hai người ngồi đây, một xây mặt về hướng Tây, người xây mặt về hướng Đông - thì có vãng sanh hết không?</p>
    <p>(Phật tử xôn xao)</p>
    <p>Chúng ta phải nắm cái gốc. Nắm cái gốc thì mới rõ.</p>
    <p>Như tôi nói hồi nãy muốn vãng sanh Tịnh Độ đó (về Tây Phương cực Lạc) có 2 điều kiện thôi:</p>
    <ul>
      <li>Một là nhất niệm</li>
      <li>Hai là phát nguyện</li>
    </ul>
    <p>Nhất niệm là tự lực, còn phát nguyện là tha lực.</p>
    <p>Tự lực mình phải nhất niệm thì tha lực của Phật A Di Đà mới tiếp dẫn.</p>
    <p>Sở dĩ hướng Đông và hướng Tây là cái cách tạm đặt ra, chứ xứ Cực Lạc chúng ta nên nhớ là không có phương hướng - cõi Uế Độ thì có phương hướng. Còn cõi Tịnh Độ là không có không gian - không gian bị hóa giải vào thời gian. Cái này hơi khó hiểu - mấy ông/ bà phải học Duy Thức - khi tôi giảng nhiều lần mới hiểu nổi.</p>
    <p>Đây tôi chỉ nói sơ thôi;</p>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-nhung-diem-thiet-yeu-bai-6-buoc-dau-dinh-tam-va-muc-dich-tinh-do',
  slug: 'bai-6-buoc-dau-dinh-tam-va-muc-dich-tinh-do',
  title: '4. Bước đầu định tâm và mục đích tu Tịnh Độ',
  type: 'article',
  status: 'published',
  order: 4,
  createdAt: '2026-12-20',
  updatedAt: '2026-12-20',
  learningMethods: [
    {
      type: 'reading',
      label: 'Bản đọc',
      icon: 'mdi:book-open-page-variant',
      readingContent,
    },
  ],
}

export default lesson
