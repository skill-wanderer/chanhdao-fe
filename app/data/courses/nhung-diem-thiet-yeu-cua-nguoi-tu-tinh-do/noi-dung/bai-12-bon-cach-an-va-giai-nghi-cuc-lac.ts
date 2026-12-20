import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <p>Khi được giai đoạn thứ ba đó là Định, mà nếu chúng ta định tới giai đoạn thứ ba, thứ tư và thứ năm rồi thì chúng ta được sáu điều lợi:</p>
    <ul>
      <li>Một là sự</li>
      <li>Hai là lý</li>
      <li>Ba là nhân</li>
      <li>Bốn là quả</li>
      <li>Năm là tự</li>
      <li>Sáu là tha</li>
    </ul>
    <p>Sự là gì? Sự là chúng ta quán xét.</p>
    <p>Nhưng mà tới giai <strong><em>đoạn thứ ba mới quán</em></strong> nha. Thứ nhất và thứ nhì khoan có quán, cái tâm mình nó lăng xăng ấy - tạp niệm là quán không có kết quả đâu. Giai đoạn thứ ba (là khỏi cần niệm Phật vẫn có tiếng niệm Phật) <strong><em>hoặc là</em></strong> chìm đắm trạng thái niệm Phật; <strong><em>hoặc ra</em></strong> khỏi trạng thái niệm Phật thì mới quán.</p>
    <p>Mà cái quán này chi vậy? để cái niềm tin mình vững chắc (101%), cái niềm tin vững chắc không thể nào suy xiển được, dầu có ai nói cái gì mình cũng có thể trả lời được hết, bị vì cái Tịnh Độ này bị người ta chất vấn nhiều lắm nha, như cái câu hướng Đông hướng Tây hồi nãy là bị người ta chất vấn đấy!</p>
    <p>Tôi nghe Phật tử đi Hoằng Pháp về kể tôi nghe, tôi nói dễ ợt, mấy ông/bà mà hiểu Duy Thức thì trả lời nó dễ thôi!.</p>
    <p>Có người hỏi tới bảy, tám, chín, mười câu lận,... vì tôi ở đây thì giờ không có. Cái câu thứ hai hỏi rằng “Thế giới Cực Lạc trong Kinh có nói rằng khi mà mình niệm Phật thì hoa trời tuôn xuống, thì lượm cái hoa trời cúng dường mười phương chư Phật, trở về ăn kịp giờ ngọ” nhớ không?</p>
    <p>Có đoạn này trong kinh A Di Đà không?</p>
    <p>Thì người ta nói: hễ có ăn thì phải có phóng uế, ai ăn mà không phóng uế được? mà thế giới Tịnh Độ có phóng uế thì làm sao kêu là thế giới Tịnh Độ được!</p>
    <p>Kẹt.</p>
    <p>Mấy ông/bà giáo Pháp không vững là kẹt.</p>
    <p>Đã có ăn thì phải có phóng uế, đã phóng uế thì phải có cầu tiêu, mà có cầu tiêu thì làm sao kêu là Tịnh Độ được!</p>
    <p>Như ở đây có cầu tiêu - thành ra là Uế Độ rồi. Cầu tiêu nó đâu có thơm?</p>
    <p>Còn Cực Lạc nó thơm suốt ngày. Mà giờ có phóng uế thì làm sao được!?</p>
    <p>Thì chúng ta trả lời làm sao? Ai biết câu này?</p>
    <p>Nhiều câu hỏi lắm, tới chín mười câu lận nhưng nếu mình hiểu Duy Thức cho rành thì trả lời đàng hoàng, rõ ràng thôi.</p>
    <p>Thì thôi, tôi nói sơ hen, giải thích không được vì không có thì giờ, nhưng mà tôi cái đề tài về nghiên cứu.</p>
    <p>Là chúng ta có bốn cách ăn:</p>
    <ul>
      <li>Một là đoàn thực.</li>
      <li>Hai là xúc thực.</li>
      <li>Ba là tư niệm thực.</li>
      <li>Bốn là thức thực.</li>
    </ul>
    <p>Thì cõi Tịnh Độ ăn bằng cái nào? đố mấy ông/bà biết! (Sư cười): Ở đây chắc không ai biết, bị vì nó hơi cao, tôi ở đây nói sơ thôi nha, rồi bữa khác có nhân duyên tôi giảng kỹ.</p>
    <ul>
      <li><strong><em>Đoàn thực</em></strong> là cái ăn của người chúng ta đây. “Đoàn hay là đoạn” tức là đứt từng khúc, đoàn là vo lại từng cục tức là mình đi ra phẩn từng cục tròn đấy, kêu là đoàn thực. Cái bao tử tiêu hóa thành ra phẩn đi ra kêu là đoàn thực hay đoạn thực.</li>
      <li><strong><em>Xúc thực</em></strong> là những người không ăn bằng bằng vật chất như mình nữa. Đó là là những vị cõi trời Sơ Thiền, Nhị Thiền, Tam Thiền của cõi trời Sắc giới và Dục giới. Người ta ăn bằng cái an lạc của thiền định.</li>
    </ul>
    <p>Khi nào mấy ông/bà niệm Phật tới giai đoạn thứ ba (khỏi cần niệm Phật vẫn có tiếng niệm Phật) thì có thể ngồi mười tiếng, hai chục tiếng,... không cần ăn uống gì hết, cái hỷ lạc nó tràn đầy cơ thể mình, thì cái hỷ lạc này nó đủ no, thành ra kêu là xúc thực.</p>
    <ul>
      <li><strong><em>Tư niệm thực</em></strong> là tới cõi trời Tứ Thiền của Sắc giới và Tứ Không. Không ăn bằng cảm xúc nữa mà ăn bằng tư tưởng, nghĩ tới điều này điều kia mà no, no do cái tưởng tượng của mình.</li>
    </ul>
    <p>Tôi giảng sơ thôi nha, khi nào có nhân duyên tôi giảng rành, cái đó phải hiểu về ngũ uẩn tức là năm thức đầu, thức thứ sáu, thức thứ bảy và thức thứ tám. Năm thức đầu là Bát Giới là xúc thực (là động vật đấy); Tư tưởng là Tề Thiên (là thức thứ sáu); Mạt-na (là thức thứ bảy); và thức thứ tám (là Alaya - thức thực).</p>
    <ul>
      <li><strong><em>Thức thực</em></strong> là ăn bằng những cái năng lực của Alaya - như tôi nói hồi nãy - khi những cái chủng tử vô đó nó biến thành năng lực. Thì chúng ta ăn bằng cái năng lực này. Đó là của cõi Cực Lạc.</li>
    </ul>
    <p>(Nói ăn thì chúng ta phải biết là ăn bằng thức thực - chứ không phải ăn bằng đoàn thực như vậy).</p>
    <p>Hiểu kịp không?</p>
    <p>Thôi cái đó để qua đi.</p>
    <p>Để muốn mà trả lời mấy cái này thì chúng ta phải nắm cho vững, còn không thì thôi đừng có tranh luận với người ta. Bởi cái thế giới Cực Lạc nó là thế giới vô niệm, thế giới phi không gian, thế giới không thuộc về tư tưởng,... mà lấy cái tư tưởng tìm hiểu cái phi tư tưởng thì không hiểu, không bao giờ hiểu; lấy cái tư tưởng tìm hiểu cái thế giới linh hồn là không bao giờ tìm hiểu được.</p>
    <p>Cái tư tưởng này có sống có chết; có sanh có diệt; có già có hoại;... còn cái linh hồn thì không sống không chết không già không hoại.</p>
    <p>Như tôi nói hồi nãy:</p>
    <ul>
      <li>Khi tôi đánh mười tiếng chuông thì <strong><em>tiếng chuông</em></strong> có ồn không? - Ồn!</li>
      <li>Giờ tôi đánh chỉ hai tiếng chuông thôi thì <strong><em>tiếng chuông</em></strong> có bớt ồn không? - Bớt!</li>
      <li>Giờ tôi đánh mười tiếng chuông thì <strong><em>cái nghe</em></strong> có ồn không? - Không ồn!</li>
      <li>Giờ tôi đánh chỉ hai tiếng chuông thôi thì <strong><em>cái nghe</em></strong> có bớt ồn không? ...</li>
    </ul>
    <p>Chúng ta nên nhớ tôi đánh <strong><em>mười tiếng chuông</em></strong> thì <strong><em>cái tiếng ồn</em></strong> chứ <strong>cái nghe không ồn</strong>, tôi đánh <strong><em>hai tiếng</em></strong> thì <strong><em>cái tiếng bớt ồn</em></strong> chứ <strong>cái nghe không có bớt</strong>, tôi <strong><em>không đánh thì không có tiếng chuông</em></strong> nào hết <strong>nhưng cái nghe vẫn có.</strong></p>
    <p>Nếu lấy cái xác thân của mấy ông/bà thì biết.</p>
    <p>Thí dụ mấy ông/bà bị bệnh trĩ đi. (trước tôi cũng bị cái đó). Bây giờ lấy mũi kim chích vô thể xác (cái chỗ bị trĩ) thì mấy ông/bà thấy đau - giờ <em>cái biết</em> có đau không?</p>
    <p>Cái đau là thể xác, chứ cái biết đau thì <em>cái biết</em> này không có đau.</p>
    <p>Tôi biết cái thể xác này đau thì <em>cái biết</em> này không có đau. Rồi khi chích vô thật mạnh thì cái đau nó nhiều nhưng <em>cái biết</em> không có nhiều, đến khi lấy cây kim ra cái đau nó hết [nhưng] <em>cái biết</em> không có hết - mà tôi biết rằng cái thể xác hết đau.</p>
    <p>Thì cái thể xác có đau ít, đau nhiều và hết đau. Còn <em>cái biết</em> - đau ít thì nó cũng vậy, đau nhiều nó cũng vậy, mà hết đau nó cũng vậy thôi.</p>
    <p>Phải thế không? Hiểu kịp cái đó không?</p>
    <p>Thì thế giới <strong><em>Tịnh Độ là thế giới của nhận thức, của cái biết.</em></strong> Còn <strong><em>thế giới của chúng ta là</em></strong> thế giới của Ta Bà, <strong><em>thế giới của tiếng chuông, thế giới của cái đau.</em></strong></p>
    <p><strong><em>Nếu chúng ta nhận cái đau làm ta thì chúng ta tiếp tục luân hồi sanh tử, còn nếu nhận cái biết làm ta thì chúng ta chấm dứt luân hồi.</em></strong></p>
    <p>Giờ lấy cái thế giới tư tưởng tức là thế giới luân hồi sanh tử để giải thích thế giới không sanh tử, thì giải thích được không?</p>
    <p>Không thể nào giải thích được.</p>
    <p>Cái đó thôi để khi khác, giờ tôi giảng lại sáu điều.</p>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-nhung-diem-thiet-yeu-bai-12-bon-cach-an-va-giai-nghi-cuc-lac',
  slug: 'bai-12-bon-cach-an-va-giai-nghi-cuc-lac',
  title: '10. Bốn cách ăn và giải nghi về cõi Cực Lạc',
  type: 'article',
  status: 'published',
  order: 10,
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
