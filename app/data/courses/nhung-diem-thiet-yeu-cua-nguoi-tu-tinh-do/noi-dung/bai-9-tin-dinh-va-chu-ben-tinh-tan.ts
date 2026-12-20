import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <p>Bây giờ, chúng ta tiếp tục qua phần thứ hai, để hồi nó hết giờ. Tôi tính giảng một tiếng bốn mươi phút thôi, còn hai chục phút để hỏi.</p>
    <p><strong><em>2. Phần thứ hai là Tín (tức là Định).</em></strong> Thì:</p>
    <ul>
      <li><strong><em>Giai đoạn đầu là niệm Phật đếm từ một đến mười.</em></strong></li>
      <li><strong><em>Giai đoạn hai là niệm Phật khỏi đếm.</em></strong></li>
    </ul>
    <p><strong><em>Thì hai giai đoạn này chưa phải là nhất niệm đâu</em></strong>, giống như con trâu mình xỏ cái vàm để kéo, thì cái “vàm” là niệm Phật đếm từ một đến mười, khi được bảy chục, một trăm lần mà nó không chạy tạp thì tạm yên.</p>
    <p>Qua giai đoạn thứ hai là niệm Phật khỏi đếm (bỏ cái vàm), con trâu nó đã không xuống ruộng nữa thì cầm cái vàm chi nữa? Nhưng mà coi chừng, nó hoang đàng quen rồi, nó đi trên bờ đê hai ba tiếng - nó nhảy xuống - thì phải chụp cái vàm kéo lại, phải vậy không?</p>
    <p>Thành ra, niệm Phật đếm từ một đến mười mà được một ngàn, hai ngàn - thấy nó không nhảy thì bỏ cái vàm (niệm Phật khỏi đếm), thì khi nó nhảy bậy cái nữa thì trở lại giai đoạn thứ nhất (kéo lại) mà không phải kéo nhiều đâu, kéo một hai lần cái nó thuần trở lại giai đoạn thứ hai. Cứ làm tới làm lui như vậy hoài cho tới chừng nào nó thuần thục thì thôi.</p>
    <p><strong><em>Thì hai giai đoạn này đổ mồ hôi, sôi con mắt, vì cứ tranh đấu hoài giữa tạp niệm và nhất niệm.</em></strong></p>
    <p>Tạp niệm là chạy hoang (niệm Phật mà cứ nghĩ cái khác - là tạp niệm), còn kéo trở lại, nghĩ tới câu niệm Phật ở đây - thì là nhất niệm. Rồi lại nó tạp niệm, rồi lại nhất niệm,... <strong><em>Thì mấy ông/bà khổ sở, nhưng mà bền tâm thì sẽ đến.</em></strong></p>
    <p><strong><em>Tới giai đoạn thứ ba</em></strong> là sướng nhất, mấy ông/bà muốn niệm Phật hoài, ăn cơm no, ở đâu cũng muốn niệm Phật hoài. <strong><em>Giai đoạn này không thể muốn được mà tự nhiên nó đến,</em></strong> như tôi giảng hồi nãy:</p>
    <ul>
      <li><strong><em>Mình niệm Phật bây giờ là niệm bằng tư tưởng.</em></strong> Mấy ông/bà tập trung vào câu niệm Phật “Nam Mô A Di Đà Phật”, nghĩ tới Phật thì <strong><em>chủng tử niệm Phật lọt vô cái linh hồn của mình</em></strong> (linh hồn thì mấy ông/bà không thấy giống như làn sóng nhưng mà vẫn có) nếu không có linh hồn là không có gì hết, không có làn sóng là không có tiếng nói gì hết!</li>
    </ul>
    <p>Thành ra, làn sóng mới là mắc kẹt, cái thể xác này không quan trọng mà chính cái linh hồn mới quan trọng. Linh hồn không bao giờ chết, tư tưởng mình sẽ gián đoạn, cái xác thân sẽ chết.</p>
    <p>Thành ra, khi mình niệm Phật “Nam Mô A Di Đà Phật” <strong><em>mà không nghĩ gì hết</em></strong> thì chủng tử niệm Phật sẽ lọt vô làn sóng linh hồn của mình, <strong><em>thì trong cái linh hồn của mình có nhiều chủng tử (chủng tử ác, chủng tử thiện, chủng tử vô ký).</em></strong></p>
    <p>Khi mình nghĩ trộm cắp, thấy tiền bạc là quý giá,... thì chủng tử ác nó lọt vô linh hồn mình.</p>
    <p>Mình muốn giết loài thú để ăn (sát sanh) thì chủng tử ác nó lọt vô linh hồn mình.</p>
    <p>Mình thấy người con gái đẹp muốn tà dâm, hoặc xì ke ma túy thì chủng tử ác lọt vào trong linh hồn mình.</p>
    <p>Rồi bây giờ nếu kiếp trước mình có niệm Phật - thì chủng tử ác, chủng tử thiện, chủng tử niệm Phật nó lộn xộn trong đó.</p>
    <p>Khi mình đi ủy lạo, mình thấy người ta bị tai nạn này kia, mình bố thí tiền bạc nhà cửa - thì chủng tử thiện lọt vào trong đó.</p>
    <p>Bây giờ mình niệm Phật mà không phát nguyện thì [chủng tử niệm Phật] thành chủng tử thiện, nếu phát nguyện thì thành chủng tử Phật.</p>
    <p><strong><em>Thành ra nó khác ở chỗ phát nguyện.</em></strong></p>
    <p><strong><em>Cho nên tôi nói phát nguyện là quan trọng nhất, không phát nguyện là chủng tử thiện còn nếu có phát nguyện là chủng tử niệm Phật,</em></strong> hiểu kịp không? Nhớ heng!</p>
    <p><strong><em>Thành ra, trong Alaya mình là một bãi chiến trường, trong đó có chủng tử ác, chủng tử thiện, chủng tử vô ký<sup>2</sup>, chủng tử niệm Phật.</em></strong> Đúng ra, tôi giảng chữ “vô ký” mà thì giờ không có thôi để khi khác.</p>
    <p><strong><em>Thì cái chủng tử nào nhiều thì cái đó thắng.</em></strong></p>
    <p>Mà từ xưa tới giờ mình chưa từng niệm Phật mà mình là người ác ôn, kiếp trước mình không biết tu, thì chủng tử ác cả tỷ tỷ trong đó. Bây giờ, mới tập niệm Phật và có 10 chủng tử niệm Phật vô đây thì chủng tử ác nó tiêu diệt, không còn cái nào hết, vì nó mạnh quá. Rồi ngày mai mình tiếp tục niệm một trăm câu mà nhất niệm có mười câu thôi! thì vô chủng tử ác nó diệt hết chín còn có một, <strong><em>thành ra phải bền!</em></strong> Rồi ngày mốt <strong><em>mình niệm Phật một ngàn câu nhất niệm, tôi nói nhất niệm nha còn tạp niệm là không vô câu nào hết,</em></strong> nếu niệm Phật mà nghĩ đến tiền bạc,... thì chủng tử ác tiền bạc lọt vô trong đó, chủng tử niệm Phật không có! hiểu không? Nghe và nhớ cho rõ nha.</p>
    <p>Rồi tiếp tục mười ngày mình niệm nữa một ngàn câu (nhất niệm) <strong><em>thì vô đây chủng tử ác nó diệt hết chín trăm câu, còn có một trăm, thì một trăm này nó hợp tác với mấy chủng tử trước, rồi mình niệm tiếp.</em></strong></p>
    <p><strong><em>Nên cái bền là quan trọng!</em></strong></p>
    <p>Thành ra, tu bất cứ Pháp môn nào của đạo Phật kể cả Tịnh Độ lấy cái bền là quan trọng.</p>
    <p>Mà chữ bền trong đạo Phật kêu là gì mấy ông/bà biết không?</p>
    <p><strong><em>Bền là cái gì?</em></strong></p>
    <ul>
      <li><strong><em>Tinh tấn!</em></strong></li>
    </ul>
    <p>Cho tràng pháo tay để nhớ.</p>
    <p>Cho nên Cổ đức thời xưa có câu nói:</p>
    <blockquote class="text-center">
      <p>
        <strong><em>“Trên đường đạo không gì bằng tinh tấn\nKhông gì bằng trí tuệ của đời ta\nSống phiêu linh trên kiếp sống Ta Bà\nChỉ có tinh tấn là vượt qua tất cả”</em></strong>
      </p>
    </blockquote>
    <p>Mà tinh tấn tôi gom lại có một chữ là “bền”, tiếp tục mãi mãi rồi sẽ đến, kiến tha lâu đầy tổ, nước chảy thì đá mòn, chư Phật tử dám bền không? <strong><em>bền là</em></strong> <strong><em>do ở mình thôi. Mà ở ngoài đời người ta kêu là “ý chí”, con người có ý chí.</em></strong></p>
    <blockquote class="text-center">
      <p>
        <strong><em>“Người không chí như thuyền không lái\nNhư ngựa không cương, trôi dạt long bong không ra thế nào cả”</em></strong>
      </p>
    </blockquote>
    <p>Giờ mình dám có ý chí không, bền thì có ý chí chứ có gì đâu! dám bền không? bữa nay con làm biếng quá để mai con làm thêm, mai làm biếng quá để mốt niệm thêm, để bữa nào con vô lò thiêu con niệm luôn…</p>
    <p>Thành ra, tôi đi tôi thấy Phật tử vậy đó! Sáng tôi đi bát tôi gặp cô đó cũng vậy.</p>
    <p>Cô nói: “Con nghe Sư về lâu quá rồi, mà con không có vô thăm sư, con nghe người bạn của con nói Sư thuyết Pháp hay quá! mà Sư về gần cả tháng nay thuyết gần bảy, tám thời mà con chẳng có vô được gì hết, bây giờ làm sao Sư?”</p>
    <p>Tôi nói: “Thì ráng tinh tấn chứ sao.”</p>
    <p>Cô nói: “Con công chuyện nhiều quá không tinh tấn được, thôi để lần lần con sắp xếp gia đình cho yên ổn rồi con mới vô tu được”.</p>
    <p>Tôi nói: “Ờ! ráng sắp xếp rồi vô lò thiêu tu luôn.”(Sư cười).</p>
    <p>Phật tử là vậy đó! cứ hẹn mai hoặc mốt mà mấy ông/bà có biết mình sống bao lâu? Nghe tôi thuyết Pháp đây - bước ra về, tới Tịnh Xá là ông mất rồi, có trường hợp đó không? Dĩ nhiên nó vậy!</p>
    <p><strong><em>Cho nên, tu đừng có hẹn, hễ giác ngộ ngày nào thì hạ thủ công phu ngày nấy.</em></strong></p>
    <p>Mình không được một tiếng như người ta thì mười lăm phút.</p>
    <p>Người ta chạy mà mình chạy không được thì mình đi, đi không được thì mình bò, bò không được thì mình lết, lết không được thì sao? thì nhúc nhích.</p>
    <p>Rồi cũng tới.</p>
    <p>Mấy ông/bà biết vụ con rùa và con thỏ không? nếu không được thì mình làm con rùa, mà cuối cùng con rùa nó tới trước con thỏ, là do cái chữ “bền”, giờ hiểu chưa? Cho tràng pháo tay để nhớ!</p>
    <p><em>Giờ đừng có bị, tại, vì, bởi nha! Cứ bị, tại, vì, bởi rồi vô lò thiêu thì uổng quá! uổng gì được nữa,... Nhớ nha!</em></p>
    <hr />
    <p><small><sup>2</sup> Vô ký là không thiện không ác.</small></p>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-nhung-diem-thiet-yeu-bai-9-tin-dinh-va-chu-ben-tinh-tan',
  slug: 'bai-9-tin-dinh-va-chu-ben-tinh-tan',
  title: '7. Tín (Định) và chữ “bền” (Tinh tấn)',
  type: 'article',
  status: 'published',
  order: 7,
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
