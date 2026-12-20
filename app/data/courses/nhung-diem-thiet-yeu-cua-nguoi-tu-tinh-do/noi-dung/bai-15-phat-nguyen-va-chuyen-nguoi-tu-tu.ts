import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <p><strong><em>Còn cái chót nữa là cái Nguyện.</em></strong></p>
    <p><strong><em>Nguyện là gì?</em></strong> - Nguyện là cái mong cầu</p>
    <p><strong><em>Cái nguyện này quyết định cho sự vãng sanh.</em></strong></p>
    <p>Nguyện phải tha thiết như là con nhớ mẹ, như người té hầm phẩn muốn nhờ vớt lên, như người nghẹt thở muốn cầu lấy không khí.</p>
    <p>Vậy thì, trước khi kết luận bài hôm nay tôi xin kể một câu chuyện để rồi chúng ta chấm dứt buổi nói chuyện, tôi cũng thấm mệt rồi.</p>
    <p>Đó là câu chuyện của trong Kinh kể:</p>
    <p><strong><em>Có một người tử tù (là phải bị chặt đầu) và chỉ có ông vua mới có quyền tha thứ thôi.</em></strong></p>
    <p><em>Ông vua nói</em></p>
    <ul>
      <li><em>Bữa nay ông phải chết. Nhưng mà ta có một cách để tha ông, nếu ông làm được thì ta tha, còn làm không được thì ông phải chết: Giờ ông phải đội cái chén dầu đầy nhóc (100%) trên đầu và đi từ đầu chợ tới cuối chợ - mà nếu không nhỏ một giọt dầu nào hết thì ông được tha, còn nếu rớt một giọt nào thì đao phủ nó chặt đầu ông liền! Ông chịu không?</em></li>
    </ul>
    <p><em>Thì mình sắp chết phải chịu thôi, cái cách cuối cùng mà.</em></p>
    <p><em>Thì ông mới đội chén dầu đi từ đầu chợ tới cuối chợ, rồi tên đao phủ đi kế bên đưa cây đao ngay cổ, hễ dầu mà đổ xuống là chặt đầu liền, tại ông vua ra lệnh mà! Thì mấy ông/bà biết từ đầu chợ tới cuối chợ là đủ thứ hết.</em></p>
    <p><em>Mắt thì nhìn sắc đẹp, mà sắc đẹp thì động tâm, mà động tâm thì không nhớ chén dầu - thì đứt đầu.</em></p>
    <p><em>Lỗ tai thì nghe âm thanh tiếng hay, mà nghe âm thanh tiếng hay chạy theo nó thì quên chén dầu - thì đứt đầu.</em></p>
    <p><em>Lỗ mũi thì ngửi mùi thơm. Mùi thơm của son phấn, của đồ chiên xào, chảy nước dãi - quên cái chén dầu - thì đứt đầu.</em></p>
    <p><em>Cái miệng thì thấy đồ ăn ngon, chảy nước dãi, thấy người ta nói chuyện cũng muốn nói theo - thì đứt đầu.</em></p>
    <p><em>Còn xác thân mà đi lung tung, ngó tùm lum, không biết chân nào bước - thì cũng đứt đầu.</em></p>
    <p><em>Còn cái tư tưởng mà quên chén dầu, rồi nghĩ tùm lum - thì đứt đầu.</em></p>
    <p><em>Thành ra, sáu căn mắt, tai, mũi, lưỡi, thân và óc đều phải tập trung. Có mắt như đui, có tai như điếc, có mũi như nghẹt, có miệng như câm,... thì may ra mới khỏi chết.</em></p>
    <p><strong><em>Mà tôi hỏi mấy ông/bà biết cái chàng tử tù này là ai hay không? Chàng tử tù này là ai ông bà biết không?</em></strong></p>
    <p><strong><em>Là mấy ông/bà và tôi đấy, phải vậy không?</em></strong></p>
    <p><em>Tôi nói vậy chắc mấy ông/bà bực mình chứ gì? Mình có làm gì đâu mà là tử tù?</em></p>
    <p><strong><em>Vậy hỏi mấy ông/bà sanh ra là để làm gì?</em></strong></p>
    <p><em>Vừa lọt lòng ra cất tiếng khóc đầu tiên là để làm gì?</em></p>
    <p><strong><em>Để chết, Phải không?</em></strong></p>
    <p><em>Có ai sanh ra rồi khỏi chết không? Sanh ra - vừa lọt lòng mẹ rồi là mang cái bản án tử hình. Ai cũng vậy!</em></p>
    <p><em>Chết rồi để làm gì? - Để sanh cái thân khác</em></p>
    <p><em>Sanh thân khác để làm gì? - Để chết, để luân hồi!</em></p>
    <p>Còn cõi tiên đó là màu xanh, có nam có nữ đẹp đẽ vô cùng. Cõi Trời, cõi tiên - hai cõi đó sung sướng hạnh phúc vô cùng. Nhưng mà hạnh phúc đối với đau khổ, hễ có hưởng thì có hết!....Ai mà khoái cõi nãy là chết đó, ai ok một cái là rồi, sanh về cõi đó một thời gian là cũng luân hồi trở lại. Nhớ heng.</p>
    <p>Rồi bây giờ Phật hiện ra, đầu trọc như tôi, y màu vàng, không có nam nữ, hào quang màu vàng áo màu vàng. Mặc y chừa cánh tay giống như mấy sư xuất gia vậy đó, thì Ngài đưa cái bông sen trên tay Ngài ra - thì cái bông sen đó là thân của mấy ông/bà (kêu là thân hóa sanh).</p>
    <p>Noãn sanh là sanh trong trứng như chim, gà, vịt,...</p>
    <p>Thai sanh là người ta như trâu, bò, heo, chó,... Do mang thai mới đẻ ra.</p>
    <p>Còn thấp sanh là loăng quăng, trùng, dế,... ở chỗ ẩm thấp.</p>
    <p>Còn hóa sanh là cõi Cực Lạc đấy!</p>
    <p>Ngài hóa sen cái bông sen thì cái nhớ, cái nghĩ, cái tưởng của mình (linh hồn đấy) nhập vô trong đó, rồi ở đó đợi tôi (sư cười), nhớ nha.</p>
    <p>Vỗ tay mà tôi về tôi kiếm không gặp là mệt với tôi đó - nói trước nha!</p>
    <p>Thì tóm lại, khi mà niệm Phật như vậy chúng ta được sáu điều lợi:</p>
    <ul>
      <li>Một là sự.</li>
      <li>Hai là lý.</li>
      <li>Ba là nhân.</li>
      <li>Bốn là quả.</li>
      <li>Năm là tự.</li>
      <li>Sáu là tha.</li>
    </ul>
    <p>Tôi giảng rồi, khỏi tóm nữa.</p>
    <p>Còn cái cuối cùng là phát nguyện, luôn luôn chúng ta phải nguyện về Cực Lạc - giống như chàng tử tù đó vậy.</p>
    <p>Chúng ta mỗi người là một tử tù. Chúng ta phải chấp nhận là người tử tù thôi, giờ đây rồi ai cũng chết hết, không còn lại vậy đâu.</p>
    <p>Nhưng mà chết về đâu? Về cõi nào cũng khổ hết!</p>
    <ul>
      <li>Địa ngục, ngạ quỷ, súc sanh là quá khổ.</li>
      <li>Còn áo trắng (trời), áo xanh (tiên) thì quá sướng nhưng mà hết phước cũng luân hồi.</li>
    </ul>
    <p>Chỉ có áo vàng, hào quang vàng và chỉ hóa hiện bông sen thôi!</p>
    <p>Đừng có mang thân thấp sanh, thai sanh hay noãn sanh - đừng có theo.</p>
    <p>Thì cái nhớ, cái nghĩ, cái tưởng chính là linh hồn chúng ta - nó không chết đâu, nó hướng về phía mặt trời lặn, nếu Phật A Di Đà hiện ra đưa cái bông sen thì cứ nhập vô trong đó. Nhớ, nghĩ, tưởng nhập vô trong đó.</p>
    <p>Thế là xong. Ở đó đợi tôi, tôi cũng về đó, cùng tu Tịnh Độ và cùng vãng sanh Cực Lạc.</p>
    <p>Vậy trước khi dứt lời, tôi xin cầu chúc cho Pháp hội chúng ta cũng như toàn thể Pháp giới chúng sanh đều vãng sanh Cực Lạc và thành Phật đạo.</p>
    <p class="text-center font-semibold"><strong>Nam Mô A Di Đà Phật</strong></p>
    <blockquote class="text-center">
      <p>
        <em>Nguyện đem công đức này</em><br />
        <em>Hướng về khắp tất cả</em><br />
        <em>Đệ tử và chúng sanh</em><br />
        <em>Đều sanh về</em> Cực Lạc
      </p>
    </blockquote>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-nhung-diem-thiet-yeu-bai-15-phat-nguyen-va-chuyen-nguoi-tu-tu',
  slug: 'bai-15-phat-nguyen-va-chuyen-nguoi-tu-tu',
  title: '13. Phát nguyện và câu chuyện người tử tù',
  type: 'article',
  status: 'published',
  order: 13,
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
