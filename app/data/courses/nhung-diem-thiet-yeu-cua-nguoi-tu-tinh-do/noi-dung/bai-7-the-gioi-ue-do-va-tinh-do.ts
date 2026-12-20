import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <p>Chúng ta có hai cái thế giới:</p>
    <p><strong><em>Một: thế giới Uế Độ</em></strong></p>
    <ul>
      <li>Có thời gian (quá khứ, hiện tại và vị lai).</li>
      <li>Có không gian (là mười phương Đông, Nam, Tây, Bắc, Đông Nam, Tây Nam, Đông Bắc, Tây Bắc, Phương Thượng, Phương Hạ).</li>
    </ul>
    <p><strong><em>[Hai là] thế giới Tịnh Độ (Cực Lạc)</em></strong></p>
    <ul>
      <li>Chưa có không gian</li>
      <li>Chỉ có thời gian tuyệt đối thôi (mà trong Duy Thức hay trong Thiền Tông thường kêu là “cái nhìn hiện tiền”, chứ không phải là “hiện tại”).</li>
    </ul>
    <p>Trong Kinh Kim Cang có câu chuyện đó đấy! Bà Lão hỏi ông Đức Sơn, khi mà ông Đức Sơn lên núi tính phá ông Long Đàm. Khi ông Đức Sơn leo lên lưng chừng núi thì đói bụng quá, thì ông mới hỏi bà lão là có cái gì ăn không? Bà lão mới hỏi ông quải<sup>1</sup> cái gì đó? Nói: tôi quải kinh Kim Cang sớ sao (sớ sao nghĩa là chú giải đó). Tôi nghe ông Long Đàm nói: “Tu nhất kiếp, ngộ nhất thời” mà Phật thì phải tu ba A-tăng-kỳ kiếp, thì ông này là nói dối, phá Phật Pháp, nay tôi lên phá cái ổ của nó.</p>
    <p>Thì bà lão nói: “Cụm dữ ha!”</p>
    <p>Thì bà lão nói: “vậy giờ thì Đại Đức muốn ăn cái gì?”, có cái gì ăn bà cứ đem ra hết, tôi đói bụng quá đi. Bà lão nói ở đây có đủ hết nào là mì chay, hủ tíu chay, bánh bao chay,... cái gì cũng có hết. Nhưng mà Ngài trả lời cho tôi một câu, nếu Ngài trả lời được tôi cúng dường Ngài, không lấy tiền, còn nếu Ngài trả lời không được mời Ngài ra khỏi quán, không cúng cái gì hết.</p>
    <p>Bây giờ Ngài nói Ngài sớ sao kinh Kim Cang, lên để quậy Tổ Long Đàm, giờ tôi hỏi Ngài trong kinh Kim Cang có một câu: “quá khứ tâm bất khả đắc, hiện tại tâm bất khả đắc, vị lai tâm bất khả đắc” vậy thì Đại Đức điểm cái tâm nào?</p>
    <p>Thì ông Đức Sơn chới với, không ngờ bà lão còn rành kinh Kim Cang hơn mình, cái đó là câu trong kinh Kim Cang - mà ông chú giải Kinh Kim Cang đó. Ông nói ông tụng kinh Kim Cang mấy ngàn biến rồi, giờ ông giải thích kinh Kim Cang đem lên mà đối chứng với Long Đàm, kinh này của Phật nói. Mà trong kinh nói “quá khứ tâm không có, hiện tại tâm không có mà vị lai tâm cũng không có” vậy thì Đại Đức điểm cái tâm nào?</p>
    <p>Thì ông Đức Sơn ngồi suy nghĩ, thì bã lão nói: <em>“Một phút nghĩ suy - mây bay ngàn dặm, Đại Đức hiểu thì trả lời liền, còn không hiểu thì đi ra khỏi quán, chứ Đại Đức suy nghĩ là sai!”</em></p>
    <p>Thì ông đứng vậy đi ra khỏi quán, ôm cái bụng đói meo.</p>
    <p><strong><em>Thì cái đó muốn nói rằng thế giới của Phật là thế giới chưa có không gian, thế giới chuyển biến sát-na.</em></strong></p>
    <p><strong><em>Còn thế giới của chúng ta là do Tư Tưởng nên chuyển biến chu kỳ.</em></strong></p>
    <p>Mà chu kỳ thì có hiện tại mà vừa nói hiện tại thì nó thành quá khứ rồi; mà nói vị lai thì nó chưa đến.</p>
    <blockquote class="text-center">
      <p>
        “Cái tâm đã biết vừa qua<br />
        Vốn thành quá khứ chạy xa lạc loài.<br />
        Cái tâm vừa biết đương nay<br />
        Thì tâm hiện tại nào ai thấy nào<br />
        Cái tâm chưa biết về sau<br />
        Vị lai chẳng có ước ao chi mà”
      </p>
    </blockquote>
    <p>Thành ra, nếu chúng ta muốn đắc Thánh quả thì chúng ta phải sống với cái “hiện tiền”, sống thế giới sát-na chứ không phải là thế giới chu kỳ.</p>
    <p>Hiểu kịp hông?</p>
    <p>Tôi cho thí dụ sơ thôi, chớ giải thích thì nó lâu đấy.</p>
    <p>Thí dụ cái tâm của chúng ta như là cái nước biển. Nước biển thì chưa có không gian, chưa có thời gian. Bây giờ mình nhìn cho kỹ thì thấy nước biển đang trôi chảy thì kêu là dòng nước biển (dòng nước biển thì bắt đầu có thời gian nhưng chưa có không gian). rồi khi gió bát phong, tham sân si nổi dậy thì có sóng biển (sóng biển là thế giới Uế Độ, có không gian, có thời gian), sóng biển có giới hạn, sóng con chó, con trâu, người ta, tịnh xá,... thì cái đó là sóng biển.</p>
    <p>Mà sóng biển nương vào dòng nước biển để mà phát hiện, hiểu kịp hông? Thì dòng nước biển chưa có không gian, chỉ có thời gian thôi.</p>
    <p>Hay là tôi nói như vậy thì mấy ông bà thấy thực tế.</p>
    <p>Giờ tôi niệm Phật là “Nam Mô A Di Đà Phật”, tôi hỏi mấy ông bà có tiếng niệm Phật hông?</p>
    <p>Phật tử: “Dạ có”</p>
    <p>Giờ tôi không niệm nữa có tiếng niệm Phật hông?</p>
    <p>Phật tử: “Dạ có”</p>
    <p>Ai nói “có” giơ tay lên nè! (sư cười) Tôi không niệm thì làm sao có tiếng? Bây giờ tôi niệm “Nam Mô A Di Đà Phật” thì có tiếng tôi nè, bây giờ tôi không niệm, thì tiếng ở đâu?</p>
    <p>Tôi hỏi lại, bây giờ tôi niệm “Nam Mô A Di Đà Phật” mấy ông/bà có nghe tiếng niệm Phật của tôi hay không?</p>
    <p>Phật tử: “có nghe!”</p>
    <p>Giờ tôi ngưng không niệm nữa thì có nghe không?</p>
    <p>Phật tử: “Nghe không có tiếng niệm Phật”</p>
    <p>Rồi giờ tôi hỏi lại nữa nha! tôi niệm “Nam Mô A Di Đà Phật” có tiếng niệm Phật của tôi không?</p>
    <p>Phật tử: “Dạ có”</p>
    <p>Giờ tôi ngưng không niệm thì có tiếng không?</p>
    <p>Phật tử: “....”</p>
    <p>Coi chừng đó! hai câu hỏi nó khác nhau.</p>
    <p>Một câu tôi hỏi tiếng niệm Phật. Thì tôi hỏi có tiếng không?</p>
    <p>Thì “bạch sư, có tiếng niệm Phật của sư!”.</p>
    <p>Bây giờ tôi không niệm nữa thì “bạch sư, không có!”.</p>
    <p>Tôi hỏi cái tiếng mà - thì có niệm thì có tiếng, còn không niệm thì không có tiếng - chứ tại sao lại nói là có tiếng? có tiếng gì đâu? tôi có niệm đâu mà có, phải vậy không?</p>
    <p>Còn câu số hai là tôi hỏi cái tâm của mấy ông/bà.</p>
    <p>Tôi niệm Phật mấy ông/bà có nghe không? - chứ tôi không hỏi cái tiếng nữa,. Mấy ông mấy bà có nghe cái tiếng niệm Phật của tôi hông? - thì “bạch sư, con nghe, nghe sư niệm Nam Mô A Di Đà Phật”.</p>
    <p>Còn bây giờ tôi ngưng không niệm, hỏi mấy ông/bà có nghe không? Hễ nói “Không nghe!” là điên đảo! - “Con vẫn nghe!”.</p>
    <p>Nghe cái gì? - “Nghe sư hổng có niệm nữa!” phải thế không?</p>
    <p>Hai câu hỏi khác nhau hoàn toàn! một câu hỏi về cõi Uế Độ, một câu hỏi về cõi Tịnh Độ.</p>
    <p>Cái tâm của mình lúc nào cũng có, còn cái hiện tượng giới lúc có lúc không, trong kinh Thủ Lăng Nghiêm cũng nói chỗ này.</p>
    <p>Đức Phật đánh chuông, hỏi A-nan nghe có tiếng chuông không?</p>
    <p>A-nan nói “Có”, Ngài nói “Giỏi”.</p>
    <p>Ngài không đánh hỏi ANan có tiếng chuông không?</p>
    <p>A-nan nói: “Không” - Ngài nói “đúng, ông thông minh”.</p>
    <p>Rồi Ngài đánh chuông lại, hỏi A-nan ông có nghe tiếng chuông không?</p>
    <p>A-nan bạch Thế tôn: Con “nghe”</p>
    <p>Rồi Ngài không đánh, hỏi A-nan có nghe tiếng chuông không?</p>
    <p>A-nan “Bạch Thế Tôn, con không nghe!”</p>
    <p>Ngài nói “Ông điên đảo! - Thì mấy ông/bà cũng lọt vô giống A-nan.</p>
    <p>Nếu tôi không niệm là không nghe thì điên đảo.</p>
    <p>Còn tôi niệm có tiếng hay không? - “Bạch sư có tiếng”.</p>
    <p>Tôi không niệm hỏi có tiếng hay không? - “Bạch sư không”</p>
    <p>Thì tiếng hễ có niệm thì có, không niệm thì không.</p>
    <p>Còn bây giờ hỏi con có nghe tiếng đó không? Thì “bạch sư, sư niệm con nghe, sư không niệm con cũng nghe.”</p>
    <p>Hiểu không?</p>
    <hr />
    <p><small><sup>1</sup> Quải tức là xách hay mang vác theo.</small></p>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-nhung-diem-thiet-yeu-bai-7-the-gioi-ue-do-va-tinh-do',
  slug: 'bai-7-the-gioi-ue-do-va-tinh-do',
  title: '5. Thế giới Uế Độ và Tịnh Độ',
  type: 'article',
  status: 'published',
  order: 5,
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
