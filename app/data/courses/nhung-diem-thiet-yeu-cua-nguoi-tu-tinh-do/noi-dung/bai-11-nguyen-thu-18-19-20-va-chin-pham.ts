import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <p>Bây giờ, tôi nhắc thêm một cái nữa, không để tôi quên để cho mấy ông/bà thấy cái vấn đề vãng sanh nó rất hay.</p>
    <p><strong><em>Nếu chúng ta tu thuần Tịnh Độ</em></strong> tức là niệm Phật thôi, không tu thêm pháp môn nào khác mà được nhất niệm (tức giai đoạn thứ ba, giai đoạn một và hai chưa gọi là nhất niệm) và phát nguyện thì A Di Đà tiếp dẫn, nếu Ngài không tiếp dẫn thì Ngài thề không thành Chánh Đẳng Chánh Giác, <strong><em>đó là nguyện thứ 18.</em></strong></p>
    <p>Chúng ta coi 48 lời nguyện, mấy ông/bà chỉ học thuộc ba nguyện thôi. Còn bốn mươi lăm nguyện kia là mấy bậc Bồ Tát người ta tạo thế giới Tịnh Độ của người ta, còn cư sĩ mình chỉ có ba nguyện thôi.</p>
    <p><strong><em>Nguyện thứ 19</em></strong>: Nếu tu tất cả pháp môn khác, không tu Tịnh Độ (như là tu Thiền Tông, tu Minh Sát Tuệ, tu Tứ Niệm Xứ, tu Tiên, tu Lương Sĩ Hằng, tu Yoga,...) mà được nhất niệm và phát nguyện A Di Đà tiếp dẫn vẫn vãng sanh về Cực Lạc. Nó quan trọng vậy nên mấy ông/bà phải thuộc lòng.</p>
    <p><strong><em>Nguyện thứ 20</em></strong> (còn độc đáo nữa): Không tu thiền, không tu Tịnh Độ, không tu gì hết... chỉ đi làm phước thôi (cúng dường cho các Tăng Ni, cúng dường, ủy lạo, giúp đỡ mấy người khổ đau,...) mà được nhất niệm - tôi nói nhất niệm giai đoạn thứ ba đó nha, và phát nguyện - vẫn vãng sanh về Cực Lạc như thường.</p>
    <p>Nhớ không?</p>
    <ul>
      <li>Nguyện thứ 18 là thuần Tịnh Độ, là niệm Phật nhất niệm và phát nguyện.</li>
      <li>Nguyện thứ 19 là tu tất cả các Pháp môn khác, dầu tu Tiên, tu Lương Sĩ Hằng, dầu cái gì mà tập trung được nhất niệm và phát nguyện vẫn vãng sanh.</li>
      <li>Nguyện thứ 20 là đi làm phước, bố thí, chặt cây cho Tịnh Xá,... mà được nhất niệm và phát nguyện: vẫn vãng sanh.</li>
    </ul>
    <p>Thì Pháp môn Tịnh Độ rất là thù thắng!</p>
    <p>Đó là ba nguyện về coi lại, mà coi khó hiểu à, vì văn của nó là văn tiếng Tàu, mà dịch ra tiếng Việt nhiều người dịch không chạy. Thì tôi có học qua chữ Tàu nên cũng nhờ cái chỗ đó.</p>
    <p>Chư Phật tử nhớ là tu Tịnh Độ rất dễ, chỉ cần nhất niệm và phát nguyện.</p>
    <p>Nhưng mấy ông/bà phải nhớ nhất niệm là như thế nào?</p>
    <p>Niệm Phật đếm từ một tới mười, niệm Phật khỏi đếm: chưa nhất niệm Khỏi cần niệm Phật nữa vẫn có tiếng niệm Phật, chìm đắm trong trạng thái niệm Phật, rồi ra khỏi trạng thái chìm đắm.</p>
    <ul>
      <li>Niệm Phật đếm từ một đến mười, niệm Phật khỏi đếm là Hạ phẩm Hạ sanh (nếu có vãng sanh), còn không là sanh về cõi trời Dục giới.</li>
      <li>Còn niệm Phật khỏi đếm, khỏi cần niệm Phật vẫn có tiếng niệm Phật và chìm đắm trong trạng thái niệm Phật là Hạ phẩm Trung sanh.</li>
      <li>Chìm đắm trong trạng thái niệm Phật và ra khỏi trạng thái này là Hạ phẩm Thượng sanh.</li>
    </ul>
    <p>Nó rõ ràng như vậy!</p>
    <p>Thành ra, bây giờ mình biết mình vãng sanh về đâu không? Biết chắc chắn thôi, nếu mà mình niệm Phật như tôi giảng.</p>
    <p>Nhưng mà hai cái sau này không có thì giờ, tôi chỉ nói tới giai đoạn thứ ba thôi. Mấy ông/bà được tới cái thứ ba là tôi mừng rồi (tức là khỏi niệm Phật vẫn có tiếng niệm Phật).</p>
    <ul>
      <li>Giai đoạn thứ tư là chìm đắm trong trạng thái niệm Phật thì phải có học Duy Thức cho rành.</li>
    </ul>
    <p>Chúng ta thấy vấn đề vãng sanh nó như vậy:</p>
    <ul>
      <li>Nguyện thứ 18 là tu thuần Tịnh Độ.</li>
      <li>Nguyện thứ 19 là tu pháp môn khác.</li>
      <li>Nguyện thứ 20 là làm phước báo.</li>
    </ul>
    <p>Nhưng mà chúng ta khôn, làm luôn ba cái.</p>
    <p>Tôi dạy ở Trà Vinh là làm luôn ba cái, Phật tử tu niệm Phật đi rồi thỉnh thoảng muốn tu theo số tức, hơi thở, muốn tu gì thì tu... nhưng mà phải phát nguyện, còn đi làm công đức, phước báo, ủy lạo, bố thí,... được nhất niệm thì cũng phải phát nguyện.</p>
    <p>Thì mình khôn một chút, mình làm cả ba cái, mình có cái ngân hàng bảo hiểm, mình càng chắc chắn vì vấn đề vãng sanh là vấn đề quan trọng.</p>
    <p>Một người vãng sanh về cõi Phật một người thành Như Lai, một trăm người về đó thì một trăm người thành Như Lai, đó là đức Phật Thích Ca đã nói.</p>
    <p>Thành ra nó rất là quan trọng, nên tôi mới lặn lội đi khắp nơi. Có Phật thất mời là tôi đến liền - để giảng cho mấy ông/bà biết mà vãng sanh, cùng về với tôi.</p>
    <p>Tôi về tôi nhìn thiếu mặt là mệt với tôi á, tôi nói vậy chứ tôi khó à, tôi giảng hết hơi vậy mà không vãng sanh là lỗi của mấy ông/bà, mà có lỗi thì nhận xuống nước (Sư cười).</p>
    <p>Thôi thì giai đoạn thứ tư và thứ năm để khi khác, cái đó thì phải hiểu Duy Thức cho sâu, giai đoạn thứ ba là tôi mừng rồi đó.</p>
    <p>Giai đoạn thứ nhất và thứ nhì không bảo đảm đâu. Nhưng mà nhớ linh hồn hiện về cho bạn sen mình biết, nhờ Trai Tăng các sư cô, các thầy có giữ giới kỹ, tu đàng hoàng thì kết quả vô cùng. Phật tử có giữ giới càng đông thì kết quả càng mạnh. “Phước chúng như hải” thì cái linh hồn đó mặc dầu yếu nhưng nhờ cái tha lực vẫn nhất niệm và vẫn vãng sanh thôi.</p>
    <p>Còn đến giai đoạn thứ ba thì khỏi cần. Một mình mình có thể vãng sanh được.</p>
    <p>Bây giờ hiểu giai đoạn thứ nhất, thứ nhì và thứ ba chưa?</p>
    <p>Nếu mình đạt giai đoạn đó thì mình biết không? Nếu không biết thì tôi giảng nữa, còn biết rồi thì thôi, thì nếu không biết nữa thì chắc tôi đi về (sư cười) chứ biết giảng làm sao nữa bây giờ!? Giảng kỹ quá rồi.</p>
    <p>Giờ ai không hiểu, không biết giai đoạn thứ nhất, thứ nhì, thứ ba đưa tay lên? Còn nếu biết thì im lặng tôi giảng tiếp, mà tôi giảng tiếp thì tôi đi sâu nữa nha, giờ hiểu hết phải không?</p>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-nhung-diem-thiet-yeu-bai-11-nguyen-thu-18-19-20-va-chin-pham',
  slug: 'bai-11-nguyen-thu-18-19-20-va-chin-pham',
  title: '9. Ba nguyện thứ 18, 19, 20 và các phẩm vãng sanh',
  type: 'article',
  status: 'published',
  order: 9,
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
