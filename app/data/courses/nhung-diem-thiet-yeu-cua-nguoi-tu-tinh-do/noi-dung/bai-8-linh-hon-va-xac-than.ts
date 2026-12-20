import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <p>Thành ra, cái xác thân này có thể chết, nhưng cái linh hồn vẫn còn.</p>
    <p>Cái linh hồn là cái tâm, còn xác thân là cái tướng.</p>
    <p>Cái tướng thì nó sanh diệt còn cái tâm thì nó không có sanh diệt, phải vậy không?</p>
    <p>Giờ mấy ông/bà đưa cái hình, nói bạch sư cái hình này là lúc con còn 04 tuổi chụp lại. Tôi hỏi đứa bé 04 tuổi trong hình với mấy ông/bà ngồi đây (hiện 50 tuổi) là một người hay là khác?</p>
    <p>Đứa bé 04 tuổi mà chụp trong tấm hình với cô/bà đang ngồi đây bây giờ 50 tuổi là một người hay là hai?</p>
    <p>Nếu nói một là sai, mà hai thì trật!</p>
    <p>Nếu nói đứa bé 04 tuổi với mấy ông/bà giờ đây là một thì mình lấy cái áo của đứa bé 04 tuổi mặc được không? - nếu không sao mà nói là một được.</p>
    <p>Đứa bé 04 tuổi còn lỗ mũi còn thò lõ, còn bây giờ mấy ông/bà có chảy lỗ mũi vậy không?</p>
    <p>Phật tử: “Kính bạch sư, không một mà cũng không hai. Bởi vì thể là một nhưng tướng là hai. Tướng của đứa bé và tướng của bà lão là hai, nhưng thể vẫn là một, A Di Đà Phật.”</p>
    <p>Vậy thể là cái gì mới được chứ!</p>
    <p><strong>Phật tử trả lời:</strong> <em>“Tướng thì biết đi, biết đứng, biết ăn, biết nói, biết sinh hoạt bình thường”</em></p>
    <p>Sư: Tôi hỏi cái thể, chứ không hỏi cái tướng, ông ngồi đó cái thể là cái gì? Ông nói cái tướng là tôi biết rồi, nhưng mà còn cái thể là cái gì?</p>
    <p>Cái thể là cái linh hồn của mấy ông/bà đấy. Rồi làm sao biết linh hồn?</p>
    <p>Giờ tôi thí dụ mấy ông/bà thường xài thùng radio chứ gì! Tôi bắt đúng cái tần số, “đây là đài phát thanh tiếng nói Bạc Liêu. Tôi hỏi mấy ông/bà tiếng nói này ở đâu? Mấy ông/bà xài thường đó, giờ tôi hỏi thực tế, thì tiếng nói này ở đâu?</p>
    <p>Phật tử: “Ở đài phát thanh nó phát ra”</p>
    <p>Đồng ý không? nếu đài phát thanh phát ra tức là làn sóng điện chứ gì! Vậy nếu không có ống loa thì có tiếng nói hay không?</p>
    <p>Giờ có làn sóng điện thì có đài phát thanh Bạc Liêu, thì có tiếng nói hay không? Tôi nói có đấy! Mấy ông/bà coi chừng đấy.</p>
    <p>Nó có, nhưng mà tiếng nói dưới hình thức ẩn, phải vậy không? Còn nếu bây giờ cái đài phát thanh cúp đi, không còn cái làn sóng nữa, mà có một trăm cái ống loa thì có tiếng nói không? Không có, cái này đúng.</p>
    <p>Vậy tiếng nói là của ống loa hay là làn sóng, của làn sóng là chánh chứ! Phải vậy không?</p>
    <p>Giờ cúp cái làn sóng mà có một ngàn cái ông loa thì có tiếng nói hay không? như vậy tiếng nói chính là làn sóng và sở dĩ có đủ điều kiện (cái ông loa đàng hoàng) nó mới phát hiện ra tiếng nói.</p>
    <p>Thì cái xác thân của mấy ông/bà là cái thùng radio, cái óc của mấy ông/bà là cái ông loa, còn cái linh hồn là làn sóng điện.</p>
    <p>Sư cười: vỗ tay mà không vãng sanh Cực Lạc là mệt với tôi đó. Tôi về đó tôi kiếm đó, tôi giảng cho hết hơi rồi đó, về đó mà thiếu mặt nào là tôi trở lại Ta Bà này tôi kiếm đó, kiếm chi vậy? kiếm để nhận xuống sình. Làm biếng quá. <strong><em>Tôi giảng “nhất niệm”</em></strong> rõ quá rồi, thêm cái <strong><em>“A Di Đà ơi tiếp dẫn con”</em></strong> - <strong><em>thì có hai cái đó thôi</em></strong>, giảng vậy mà không chịu vãng sanh là lỗi ở mình, lỗi của mấy ông/bà thì tôi phải nhận xuống nước.</p>
    <p><strong><em>Nó dễ dàng vậy thôi, mấy ông/bà về trước thì đợi tôi, còn tôi về trước thì tôi ở đó tôi đợi, nhớ nha.</em></strong></p>
    <p>Tôi lặn lội tới đây là muốn cả Pháp hội này vãng sanh hết. Vì nó đơn giản quá đi, đơn giản nhưng mà phải hiểu rành đấy. Sợ bữa nay giảng không kịp đấy, nó còn nhiều cái giai đoạn, mới nói có lần đầu thôi, ít nhất nghe cũng phải bảy, tám lần thì mới hiểu được.</p>
    <p>Giờ chúng ta tiếp tục, vậy thì rõ rồi hen.</p>
    <p>Cái linh hồn là không bao giờ chết. Thì cái đứa bé bốn tuổi này với tôi nếu nói về thể xác như Phật tử nãy trả lời thì đúng, là hai người khác nhau. Đứa bé bốn tuổi với tôi thì làm sao mà giống nhau được, nó có một thước mốt, thước hai còn tôi giờ thước bảy, thước sáu,... làm sao mà giống nhau được. Cái áo của nó tôi không còn mặc được, bây giờ tôi phải đeo kính còn nó đâu có cần đeo kính, hoàn toàn khác nhau.</p>
    <p>Nhưng linh hồn của đứa bé với linh hồn của tôi là một linh hồn, phải vậy hông?</p>
    <p><strong><em>Thành ra, sau khi mình chết thì cái linh hồn vẫn còn, linh hồn không bao giờ chết, nó sẽ đi tìm cái xác thân mới,</em></strong> cái làn sóng sẽ đi tìm cái thùng radio mới để nó phát hiện. Hoặc là nam, hoặc là nữ, hoặc là trâu, bò, heo, chó,... tùy theo cái nghiệp lực tức là tùy theo cái lúc sống mình tạo cái phước như thế nào, phải vậy không?</p>
    <p>Bây giờ, thí dụ như tôi bây giờ - tôi ngã xuống tôi chết - cái linh hồn tôi đầu thai vào đứa bé gái, thì tôi hỏi mấy ông/bà tôi và đứa bé gái này là một hay là khác?</p>
    <p>Nếu nói một là sai, mà nói hai là trật! (sư cười)</p>
    <p>Tôi là nhà sư, người nam làm sao là đứa bé gái được, nhưng mà nếu không có linh hồn của tôi thì có đứa bé gái này không? Thành ra, phải nói là linh hồn của tôi và linh hồn của đứa bé gái này là một, còn cái thể xác của tôi và đứa bé gái là hai.</p>
    <p><strong><em>Thành ra, vấn đề đầu thai nó dễ dàng, có thể làm người, làm trời, làm heo, làm bò, làm trâu, làm chó,... là tùy theo cái linh hồn này, cái số chủng tử mình đã tạo thì đủ điều kiện nó phát hiện, và nó phát hiện đủ hình thức hết, không có ông Phật hay ông Địa Tạng, Diêm Vương nào xen vô đó hết - nếu có là ông Địa Tạng đó do mình tạo ra.</em></strong></p>
    <p>Thí dụ ông công an bắt nhốt người đó, khi không mà bị công an bắt, không có vụ đó! Do mình phạm tội lỗi, mình không phải là một công dân tốt thì ông công an mới bắt mình, còn mấy ông/bà là người đàng hoàng thì suốt đời không bao giờ vô công an.</p>
    <p>Cũng như Tịnh Xá Ngọc Lợi này mà gặp cái ông say rượu cách đây vài chục thước thôi, hỏi ông có biết Tịnh Xá Ngọc Lợi không? - Ông nói không biết à! Tôi tối ngày nhậu nhẹt, say sưa trời đất tôi có biết gì đâu, vậy thì Tịnh Xá Ngọc Lợi này đối với ông say sưa này không có, phải vậy không? Nhưng Tịnh Xá Ngọc Lợi này đối với một việt kiều ở Mỹ về đây, cô đó biết liền, vì cô đó là một Phật tử mà. Vậy thì Tịnh Xá Ngọc Lợi sẽ không có với những người gian tham trộm cướp, còn công an và tù chỉ có với những người gian tham trộm cướp mà không có với mấy ông/bà, phải vậy không?</p>
    <p>Thành ra, có là có đối với chúng sanh này - mà không có đối với chúng sanh khác, hiểu không? Tôi nói vậy có rõ không! Ai không chịu cứ đưa tay lên tôi giảng lại, quá rõ ràng, rõ ràng thì phải vãng sanh hen, rõ ràng mà nằm ở đây hoài là không được đó!</p>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-nhung-diem-thiet-yeu-bai-8-linh-hon-va-xac-than',
  slug: 'bai-8-linh-hon-va-xac-than',
  title: '6. Linh hồn và xác thân',
  type: 'article',
  status: 'published',
  order: 6,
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
