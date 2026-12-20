import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <div class="rounded-xl border border-brand-primary/20 bg-brand-primary/5 p-5 mb-6">
      <p class="mb-1 font-semibold">7 Câu Hỏi Về Pháp Môn Tịnh Độ</p>
      <p class="mb-0">Tác giả: Cố Hòa thượng Thích Giác Khang</p>
    </div>

    <h2 id="cau-hoi-1">1. Đi tu Phật thất, tu pháp môn niệm Phật hay niệm Phật A-Di-Đà mục đích để làm gì?</h2>
    <p>Tu Phật thất, tu pháp môn niệm Phật hay niệm Phật A-Di-Đà mục đích để cầu vãng sanh về xứ Cực lạc của Đức Phật A-Di-Đà.</p>

    <h2 id="cau-hoi-2">2. Xứ Cực lạc của Đức Phật A-Di-Đà ở đâu?</h2>
    <p>Xứ Cực lạc của Đức Phật A-Di-Đà ở hướng Tây, hướng mặt trời lặn, cách đây mười muôn ức cõi. Theo ‘sự’, xác định hướng Tây là nhằm giúp cho hành giả có một niềm tin để tu thiền và tịnh được nhất niệm. Vì có được nhất niệm và phát nguyện thì mới cảm ứng đạo giao với Phật A-Di-Đà và sẽ được vãng sanh.</p>

    <h2 id="cau-hoi-3">3. Lấy gì để vãng sanh về xứ Cực lạc của Đức Phật A-Di-Đà?</h2>
    <p>Lấy thần thức để vãng sanh về xứ Cực lạc của Đức Phật A-Di-Đà. Thần thức còn gọi là linh hồn.</p>
    <p>Khi chúng ta còn sống thì thần thức thể hiện qua 6 căn: mắt, tai, mũi, lưỡi, thân, óc. Khi chết thì xác thân trở về tứ đại, chỉ còn lại thần thức nó bàng bạc khắp mọi nơi trong không gian. Thần thức tỏa ra xa hay gần tùy theo định lực mạnh hay yếu.</p>

    <h2 id="cau-hoi-4">4. Muốn vãng sanh về xứ Cực lạc của Đức Phật A-Di-Đà có mấy điều kiện?</h2>
    <p>Muốn vãng sanh về xứ Cực lạc của Đức Phật A-Di-Đà cần phải có 3 điều kiện: <strong>Tín - Hạnh - Nguyện</strong>.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p><strong>* Tín:</strong> là lòng tin, tin phải sâu. Tin có 6:</p>
      <ul>
        <li><strong>1/ Tin tự:</strong> tin chính mình niệm Phật đạt nhất niệm thì chắc chắn được vãng sanh về xứ Cực lạc của Đức Phật A-Di-Đà.</li>
        <li><strong>2/ Tin tha:</strong> tin chắc chắn rằng Đức Phật A-Di-Đà sẽ tiếp dẫn những chúng sanh nào niệm Phật được nhất niệm và có phát nguyện về xứ Cực lạc.</li>
        <li><strong>3 + 4/ Tin nhân và Tin quả:</strong> hiện nay ta đã gieo nhân niệm Phật đạt nhất niệm thì sẽ được hưởng cái quả vãng sanh về xứ Cực lạc của Đức Phật A-Di-Đà.</li>
        <li><strong>5/ Tin sự:</strong> tin có thế giới Cực lạc thật sự ở phương Tây, cách đây mười muôn ức cõi, có Đức Phật A-Di-Đà và chư Thánh chúng. Đức Phật A-Di-Đà và chư Thánh chúng là Chánh báo, còn thế giới Cực lạc là Y báo.</li>
        <li><strong>6/ Tin lý:</strong> tức là Chánh báo và Y báo cũng phát hiện từ Chân tâm Phật tánh mà ra.</li>
      </ul>
    </div>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p><strong>* Hạnh:</strong> là hành chuyên. Hành có 4 điều kiện: <em>rành rõ, tương ưng, chí thành, nhiếp tâm</em>.</p>
      <ol>
        <li><strong>Rành rõ:</strong> rành là từng chữ, từng câu rành rẽ không lộn lạo; rõ là mình tự nhận lấy tiếng niệm Phật rõ ràng không trại, không mờ.</li>
        <li><strong>Tương ưng:</strong> là tiếng hiệp với tâm, tâm duyên theo tiếng, tâm và tiếng hiệp khắn khít nhau.</li>
        <li><strong>Chí thành:</strong> một lòng tha thiết luôn tưởng nhớ đến Phật, như con thơ mắc nạn mà kêu cầu từ mẫu cứu vớt.</li>
        <li><strong>Nhiếp tâm:</strong> là để tâm vào tiếng niệm Phật, không để tạp niệm xen vào, nếu xao lãng thời liền thâu lại, chăm chú nhận rõ tiếng niệm Phật của mình.</li>
      </ol>
    </div>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p><strong>* Nguyện:</strong> là phải mong mỏi về Cực lạc, chí thành tha thiết như viễn khách nhớ cố hương, lúc nào cũng nhớ Phật, tưởng Phật như con thơ nhớ từ mẫu.</p>
    </div>

    <h2 id="cau-hoi-5">5. Tín – Hạnh – Nguyện cái nào có trước, cái nào có sau?</h2>
    <p><strong>* Nói về sự:</strong> Tín - Hạnh - Nguyện là cái vòng quẩn quanh, nó cũng giống như cái kiềng ba chân không thể thiếu một. Nhưng tùy theo nhân duyên, hoàn cảnh và trình độ của mỗi người đến với pháp môn Tịnh độ: tín trước hoặc hạnh trước hay nguyện trước.</p>
    <p>Thường thì người sơ cơ đến với pháp môn Tịnh độ bằng tín trước. Tức tin rằng thế giới Cực lạc thật sự ở phương Tây, cách đây mười muôn ức cõi, có Đức Phật A-Di-Đà và chư Thánh chúng. Rồi sau đó mới nhàm chán cõi Ta-bà mong mỏi về Cực lạc. Mà muốn về Cực lạc phải hành câu niệm Phật cho được nhất niệm.</p>
    <p><strong>* Nói về lý:</strong> thì Tín - Hạnh - Nguyện có cùng một lúc, không thể nói cái có trước, cái có sau. Vì trong tín có hạnh và nguyện, trong hạnh có tín và nguyện, trong nguyện có tín và hạnh. Tức là ba phương diện của một thực thể.</p>

    <h2 id="cau-hoi-6">6. Tín – Hạnh – Nguyện cái nào quan trọng?</h2>
    <p>Nguyện quyết định cho sự vãng sanh.</p>
    <p><strong>* Tín:</strong> nói về phẩm, có bốn:</p>
    <ol>
      <li><strong>Tin sự:</strong> của người, trời. Vãng sanh về cõi Phàm Thánh đồng cư Tịnh độ thuộc Hạ phẩm.</li>
      <li><strong>Tin lý:</strong> của 4 bậc Thánh. Vãng sanh về cõi Phương tiện hữu dư Tịnh độ thuộc Trung phẩm.</li>
      <li><strong>Tin sự - lý vô ngại pháp giới:</strong> của chư Bồ-tát. Vãng sanh về cõi Thật báo trang nghiêm Tịnh độ thuộc Thượng phẩm.</li>
      <li><strong>Tin sự - sự vô ngại pháp giới:</strong> của Như Lai. Vãng sanh về cõi Thường tịch quang Tịnh độ thuộc Thượng phẩm.</li>
    </ol>
    <p><strong>* Hạnh:</strong> nói về sanh, có ba: nếu hành được: 8/24 là Hạ sanh, 16/24 là Trung sanh – 24/24 là Thượng phẩm.</p>
    <ul>
      <li><strong>Người - trời:</strong> niệm Phật được nhất niệm:
        <ul>
          <li>8/24 là Hạ phẩm - Hạ sanh.</li>
          <li>16/24 là Hạ phẩm - Trung sanh.</li>
          <li>24/24 là Hạ phẩm - Thượng sanh.</li>
        </ul>
      </li>
      <li><strong>Bốn bậc Thánh:</strong> vừa niệm Phật vừa nhận lại Phật tánh. Vô niệm.
        <ul>
          <li>8/24 là Trung phẩm - Hạ sanh.</li>
          <li>16/24 là Trung phẩm - Trung sanh.</li>
          <li>24/24 là Trung phẩm - Thượng sanh.</li>
        </ul>
      </li>
      <li><strong>Bồ-tát:</strong> vừa niệm Phật vừa tùy thuận giáo hóa chúng sanh. Vô niệm - niệm, niệm - vô niệm:
        <ul>
          <li>8/24 là Thượng phẩm - Hạ sanh.</li>
          <li>16/24 là Thượng phẩm - Trung sanh.</li>
          <li>24/24 là Thượng phẩm - Thượng sanh.</li>
        </ul>
      </li>
    </ul>
    <p><strong>* Nguyện:</strong> có nguyện thì mới được vãng sanh và phải nguyện chí thành tha thiết.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p><strong>Tóm lại:</strong> Tín - Hạnh - Nguyện nếu nói về sự thì nguyện quan trọng hơn hết. Vì nó quyết định cho sự vãng sanh. Còn nói về lý thì Tín - Hạnh - Nguyện đều quan trọng như nhau.</p>
    </div>

    <h2 id="cau-hoi-7">7. Tu Tịnh độ có chắc chắn vãng sanh không?</h2>
    <p>* Đối với những vị tu đắc Tứ thiền, Tứ không và ba quả Thánh đầu thì câu hỏi này là thừa. Vì định lực của những vị này rất mạnh, nếu muốn vãng sanh sẽ được vãng sanh. Những vị tu đắc Tứ thiền, Tứ không định lực của họ rất mạnh, sau khi chết lập tức sanh về cõi trời ngay. Và trường hợp của những người tạo tội ngũ nghịch, vì quá ác mất hết cái biết nên khi chết bị đọa địa ngục ngay, nên không mang thân trung ấm.</p>
    <p>* Đối với 4 đường ác đạo, cõi người, cõi trời dục giới thì câu hỏi này không trả lời được, vì hiện tượng giới rất là phức tạp, thuộc về nhân quả ba đời mà chỉ có Như Lai mới hiểu rõ thôi. Cho nên câu hỏi này phải nên sửa lại là “chúng ta tu Tịnh độ có đầy đủ tín - hạnh - nguyện chưa? Và nhất là nguyện lực có chí thành khẩn thiết không?”.</p>
    <p>Nếu mà chấp nhận câu hỏi này thì trả lời rằng: chúng ta tu Tịnh độ có đầy đủ tín - hạnh - nguyện và nguyện lực có chí thành tha thiết thì chắc chắn sẽ được vãng sanh 100%. Nhưng nếu lỡ lâm chung do cận tử nghiệp nào đó làm trở ngại cho sự vãng sanh phải đọa vào ác đạo, đó là trường hợp ngoài ý muốn. Và do thường ngày chúng ta có huân tập sẵn những chủng tử niệm Phật vào trong A-lại-da thức, thì khi đó chúng ta nhớ lại, liền niệm Phật với một lòng chí thành tha thiết nhớ tưởng Phật, nguyện về Cực lạc. Do nhờ định lực niệm Phật của mình cảm ứng với từ lực của Đức Phật A-Di-Đà thì lập tức cảnh “ác đạo” sẽ được chuyển hóa thành cảnh “Cực lạc” và chúng ta sẽ được vãng sanh. Vì “Tất cả cảnh giới đều do tâm tạo”, chỉ cần chuyển đổi cái tâm thì cảnh giới sẽ được chuyển đổi.</p>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-7-cau-hoi-ve-phap-mon-tinh-do-bai-1',
  slug: 'bai-1-7-cau-hoi-ve-phap-mon-tinh-do',
  title: '7 Câu Hỏi Về Pháp Môn Tịnh Độ',
  type: 'article',
  status: 'published',
  order: 1,
  createdAt: '2026-12-20',
  updatedAt: '2026-12-20',
  learningMethods: [
    {
      type: 'reading',
      label: 'Bản đọc',
      icon: 'mdi:book-open-page-variant',
      readingContent,
      tableOfContents: [
        { id: 'cau-hoi-1', label: '1. Mục đích tu niệm Phật' },
        { id: 'cau-hoi-2', label: '2. Xứ Cực lạc ở đâu?' },
        { id: 'cau-hoi-3', label: '3. Lấy gì để vãng sanh?' },
        { id: 'cau-hoi-4', label: '4. Điều kiện vãng sanh' },
        { id: 'cau-hoi-5', label: '5. Tín – Hạnh – Nguyện cái nào trước?' },
        { id: 'cau-hoi-6', label: '6. Tín – Hạnh – Nguyện cái nào quan trọng?' },
        { id: 'cau-hoi-7', label: '7. Có chắc chắn vãng sanh không?' },
      ],
    },
  ],
}

export default lesson
