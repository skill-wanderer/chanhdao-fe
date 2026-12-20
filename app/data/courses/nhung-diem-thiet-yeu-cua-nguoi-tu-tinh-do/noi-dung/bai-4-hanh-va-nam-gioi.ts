import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <p>Thì tôi cũng xin thưa với chư Phật tử là Pháp môn Tịnh Độ cũng giống như các Pháp môn khác của Phật giáo - cũng lấy Giới, Định, Tuệ làm căn bản. Pháp môn Tịnh Độ cũng cần Giới Định Tuệ - nhưng mà kêu bằng danh từ hơi khác.</p>
    <p>Thành ra, chư Phật tử mà bị ai hỏi là tu Tịnh Độ lấy cái gì làm nền tảng, lấy cái gì làm căn bản thì chư Phật tử phải trả lời làm sao?</p>
    <ul>
      <li>Là Giới, Định và Tuệ.</li>
    </ul>
    <p>Nhưng mà bên Tịnh Độ không kêu là Giới, Định, Tuệ mà kêu là Hành, Tín và Nguyện, nhớ nha!</p>
    <p><strong><em>Ngoài Tín, Hạnh và Nguyện không có pháp môn Tịnh Độ.</em></strong></p>
    <p><strong><em>Tín, Hạnh và Nguyện chính là pháp môn Tịnh Độ.</em></strong></p>
    <p><strong><em>Thì Hành đây tức là Giới; Tín đây tức là Định; Còn Nguyện đây tức là Tuệ.</em></strong></p>
    <p>Trong các chùa hay Tịnh Xá thường đề bảng là: <em>“Duy Tuệ thị nghiệp”</em>. Còn Tịnh Độ là: <em>“Duy Nguyện vãng sanh”</em>.</p>
    <p><strong><em>Cái Nguyện quyết định cho vãng sanh</em></strong>, bên kia cái Tuệ quyết định cho mình sanh về cõi trời hay qua Thánh Quả.</p>
    <p>Thì chữ “Tuệ tức là Nguyện” vậy!</p>
    <p>Chư Phật tử nhớ nha, tôi giảng sơ rồi về mình chiêm nghiệm lại thì mới nhớ sâu. Do thì giờ ít quá chỉ có 2 tiếng thôi, tôi tính giảng 1h40 còn 20 phút để chư Phật tử hỏi về những điều sở nghi trong bài giảng của tôi, để tôi giảng rõ hơn.</p>
    <p>Tôi xin lặp lại: “Hành tức là Giới; Tín tức là Định; Còn Nguyện tức là Tuệ”. Thì pháp môn Tịnh Độ cũng có ba cái Giới Định Tuệ - mà chúng ta kêu là Hành, Tín, Nguyện hay Tín, Hạnh và Nguyện.</p>
    <p>Vậy Hành là gì?</p>
    <p>Hành tức là thực hành niệm bốn chữ hoặc là niệm sáu chữ. Bốn chữ thì “A Di Đà Phật” còn sáu chữ thì thêm chữ “Nam mô” nữa là: “Nam Mô A Di Đà Phật”.</p>
    <p>Mà muốn niệm cho được nhất niệm thì đầu tiên chúng ta phải giữ giới. Cái giới rất là căn bản, nếu không giữ giới thì không được nhất niệm. Mà giới là gì? - Là 5 giới.</p>
    <p>Chư Phật tử đây chắc thọ năm giới hết rồi phải hông? Thấy có mặc áo trắng mà có thêu chữ chắc là 5 giới hết rồi!</p>
    <p>Vậy thuộc 5 giới không?</p>
    <ul>
      <li>Giới thứ nhất là gì? - Không sát sanh.</li>
      <li>Giới thứ hai? - Không trộm cắp.</li>
      <li>Giới thứ ba? - Không tà dâm.</li>
      <li>Giới thứ tư? - Không nói dối.</li>
      <li>Giới thứ năm? - Không uống rượu.</li>
    </ul>
    <p>Cho tràng pháo tay để nhớ! Rồi về ráng giữ nhen.</p>
    <p>Nhưng mà theo đạo Phật nó có hai cái. Bên Tiểu Thừa thì chỉ giữ giới thôi chứ không có thực hành. “Chư ác mạc tác”. Còn bên Đại Thừa thì “Chư ác mạc tác” và “chúng thiện phụng hành”. Nghĩa là không làm điều ác mà phải làm điều lành. Tức là:</p>
    <ul>
      <li>Không sát sanh mà còn phải phóng sanh.</li>
      <li>Không trộm cắp mà còn phải bố thí.</li>
      <li>Không tà dâm mà còn phải tiết dục</li>
    </ul>
    <p>Mà tiết dục là sao? Tôi thấy bây giờ chính phủ cũng giống Phật Giáo tức là gia đình chỉ 1, 2 đứa con thôi, tôi thấy gia đình 7, 8 đứa có khi lên đến 16 đứa là phạm giới tà dâm.</p>
    <p>Cho nên dường như bây giờ chính phủ cũng giống như Đạo Phật, mấy cái bảng để ở ngoài đó <em>“Dù gái dù trai, chỉ hai là đủ”</em>. Còn đạo Phật thì đức Phật đã giảng cách đây hơn hai ngàn mấy trăm năm rồi là một gia đình chỉ 1 hoặc 2 đứa con thôi.</p>
    <p>Và thứ hai là cái sự giao cấu phải có nơi có chỗ, chỗ thờ Phật mà giao cấu, giao dâm là không được, rồi giao dâm phát lộ cho con cái nó thấy cũng là phạm giới tà dâm.</p>
    <p>Cho nên giới thứ ba là <strong>không tà dâm mà phải tiết dục. Tức là kiềm chế cái tình dục nó ít một chút, gia đình chỉ 1 hoặc 2 con là đủ. Nhớ nha.</strong></p>
    <ul>
      <li>Không sát sanh mà còn phải phóng sanh.</li>
      <li>Không trộm cắp mà còn phải bố thí.</li>
      <li>Không tà dâm mà còn phải tiết dục</li>
      <li>Thứ tư không nói dối mà phải nói lời chân thật, lời ái ngữ. Ái ngữ thì nó bao trùm hơn chữ chân thật, nói ái ngữ là nói dịu dàng, khéo léo và thiện xảo. Còn chân thật nhiều khi mích lòng người ta.</li>
      <li>Thứ năm không uống rượu mà phải quán xét để có trí tuệ.</li>
    </ul>
    <p>Nếu uống rượu thì có trí tuệ không?</p>
    <p>Uống rượu rồi thì đường lộ không đi mà xuống dưới ruộng đi. Nhất là tai nạn xe cộ là hết 99% là do uống rượu.</p>
    <p>Rồi quán xét các Pháp là vô thường, vô ngã và khổ đau. Các pháp là duyên sinh để đi đến cái trí tuệ và chấm dứt luân hồi sanh tử khổ.</p>
    <p>Thì hôm nay, vô thường, vô ngã và khổ đau tôi không giảng được vì không có thì giờ. Tôi chỉ giới thiệu thôi, giờ tôi xin tóm lại 5 giới là:</p>
    <ul>
      <li><em>Thứ nhất không sát sanh mà phải phóng sanh</em></li>
      <li><em>Thứ nhì không trộm cắp mà phải bố thí</em></li>
      <li><em>Thứ ba không tà dâm mà phải tiết dục</em></li>
      <li><em>Thứ tư không nói dối mà phải nói lời chân thật và ái ngữ hoặc là chân thật.</em></li>
      <li><em>Thứ năm không uống rượu mà phải quán xét để có trí tuệ.</em></li>
    </ul>
    <p>Cho tràng pháo tay để nhớ!</p>
    <p>Một chút tôi hỏi lại hén - và mỗi người phải thuộc đó, cái này là cái nằm lòng của mình đấy, nếu không có cái này là không vãng sanh đâu.</p>
    <p>Về giữ giới cho kỹ. Từ nay không sát sanh mà phải phóng sanh.</p>
    <p>Nhưng phóng sanh không phải là đem hết tiền bạc mình có mà phóng nha, phải tùy theo cái khả năng tài chính của mình.</p>
    <p>Mua ít mua nhiều gì cũng được, nhưng mà phải làm sao?</p>
    <p>Phóng sanh nhiều với phóng sanh ít cái nào có phước hơn?</p>
    <p>Bây giờ tôi mua cả mấy ngàn con chim để tôi phóng - mà tôi không có tiền tôi mua 2,3 con phóng thì cái nào có phước hơn?</p>
    <ul>
      <li>Bằng nhau cũng sai, mà nhiều - ít cũng trật.</li>
    </ul>
    <p>Làm sao cho đúng?</p>
    <p>Phật tử phải trả lời cho đúng nha, trả lời sai tôi bắt quỳ gối tại đây đó.</p>
    <p>Đạo Phật không phải ở vật chất, không phải ở số lượng mà ở cái tâm thành.</p>
    <p>Nếu tôi phóng sanh 1000 con chim mà cái tâm tôi không thành kính - nghĩa là không thật thương yêu chúng nó, phóng sanh như vậy là để cho mấy bà, mấy cô biết là tôi giàu có, tôi ngon lành để khoe cái danh của mình. Còn nếu tôi không tiền, tôi phóng sanh 2 con mà với lòng thành kính, với sự thương yêu nó thì cái này phước báo vô lượng.</p>
    <p>Thành ra không phải ở nhiều ở ít - mà ở cái tâm thành kính của mình, nhớ heng!</p>
    <p>Thành ra, các hành động của chúng bằng thân và bằng miệng chưa có kết luận được là phước hay là tội mà do cái tâm trong lúc làm.</p>
    <p>Đạo Phật không ở vật chất, không ở tiền bạc mà ở cái tâm thành kính, và hôm nay vấn đề vãng sanh cũng vậy!</p>
    <p>Nói bạch sư con nhất niệm là một ngày con niệm 1000 xâu chuỗi hay là hai ba trăm xâu chuỗi, 1000 câu niệm Phật,... vậy là con nhất niệm? thì cái đó không phải nhất niệm; Một ngày con niệm Phật năm, sáu, bảy thời thì cái đó cũng không phải nhất niệm.</p>
    <p>Nhất niệm là do ở cái tâm của mình chứ không phải ở niệm Phật nhiều, có người niệm Phật như là trả nợ quỷ thần thì nó lại khác, con nguyện là một ngày con niệm 10 xâu, nay bận công chuyện đi đám cưới, đi trai tăng, hay đi giỗ,... con niệm không kịp con niệm có 2 xâu còn thiếu 8 xâu ngày mai niệm tiếp, rồi ngày mai 10 xâu chồng thêm 8 xâu là thành 18 xâu thì con niệm cho thật lẹ: “Nam Mô A Di Đà Phật, Nam Mô Phật, Nam Mô A Phật,...” như vậy được không?</p>
    <p>Niệm kiểu này thì niệm một trăm ngàn, một triệu tiếng cũng không kết quả nữa.</p>
    <p>Thay vì niệm 10 ngàn câu niệm Phật với tôi niệm 10 câu thôi! mà 10 câu tôi nhất niệm hết 9 câu mà 10 ngàn câu tôi nhất niệm có 5 câu thôi thì cái nào hơn?</p>
    <p>Ờ, 10 câu hơn.</p>
    <p>Cái nhất niệm là cái quan trọng chứ không phải niệm nhiều hay niệm ít, chư Phật tử coi chừng cái đó.</p>
    <p>Thì thôi bây giờ chúng ta trở lại, chút nữa cuối cùng tôi sẽ giảng cái Tâm cho mấy ông bà thấy, để mình nắm cho vững và biết mình niệm như thế nào là đúng.</p>
    <p>Có người niệm Phật rất nhiều mà kết quả không bao nhiêu hoặc là kết quả ngược lại nữa.</p>
    <p>Còn có người tu niệm Phật ít mà kết quả rõ ràng là tại người ta nắm vững giáo Pháp, mà giáo pháp của Phật là giáo pháp của Tâm.</p>
    <p>Còn vật chất, hành động, lời nói,... không quan trọng - mà quan trọng ở cái tâm.</p>
    <p>Thành ra, đạo Phật có 3 cái nghiệp:</p>
    <ul>
      <li>Một là thân nghiệp.</li>
      <li>Hai là miệng nghiệp.</li>
      <li>Ba là ý nghiệp.</li>
    </ul>
    <p>Mà trong ba nghiệp này, tôi đố quý Phật tử cái nào quan trọng nhất?</p>
    <ul>
      <li>Ờ, ý nghiệp là quan trọng nhất - vì “ý” nó là tâm. (phải vậy không)?</li>
    </ul>
    <p>Bây giờ, tôi có cái ý muốn cứu con thú này nhưng mà tôi không có tiền mà tôi năn nỉ người ta thả, mà người ta không chịu thả thì cái tâm tôi vẫn tốt. Tôi làm không được việc nhưng tôi có cái tâm tốt.</p>
    <p>Còn bây giờ tôi muốn thả con thú này nhưng mà thấy Phật tử khen tôi quá thì tôi cố gắng xuất tiền ra cả triệu bạc tôi cũng mua để thả - làm vậy phước báu có nhiều không?</p>
    <ul>
      <li>Không! Làm với cái tâm danh lợi, dầu tốn cả triệu bạc cũng không ít lợi gì hết.</li>
    </ul>
    <p>Thành ra, từ nay tu là phải nắm cái tâm nha!</p>
    <p>Nếu mà tôi nói sai thì tôi chịu tội hết. Nhớ nha, niệm Phật này cũng là ở cái tâm.</p>
    <p>Cho nên, điều thứ nhất là chúng ta cố gắng giữ giới cho kỹ:</p>
    <ul>
      <li>Một là không sát sanh mà phải phóng sanh</li>
      <li>Hai là không trộm cắp mà phải bố thí</li>
      <li>Ba là không tà dâm mà phải tiết dục</li>
      <li>Bốn là không nói dối mà phải nói lời chơn thật và ái ngữ</li>
      <li>Năm là không uống rượu mà phải quán xét cuộc sống là vô thường, vô ngã và khổ đau để có trí tuệ.</li>
    </ul>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-nhung-diem-thiet-yeu-bai-4-hanh-va-nam-gioi',
  slug: 'bai-4-hanh-va-nam-gioi',
  title: '2. Hành tức là Giới: Nền tảng năm giới và ý nghiệp',
  type: 'article',
  status: 'published',
  order: 2,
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
