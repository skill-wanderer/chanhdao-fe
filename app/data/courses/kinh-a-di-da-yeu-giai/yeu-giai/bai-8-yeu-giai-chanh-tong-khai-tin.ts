import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <h2 id="1-y-bao">1- Y báo</h2>
    <p><em>Chúng sanh:</em> Từ Đẳng-giác Bồ-tát đến nhân dân, những ai đang ở cõi An Lạc. Kinh nói về cảnh giới của hạng kém nhất khiến ta tự hiểu ở phẩm thượng thượng sự sung sướng đến thế nào. Cũng để so sánh với cõi Sa Bà sanh già bệnh chết, ân ái biệt ly, oán thù gặp gỡ, năm ấm lẫy lừng, bao nhiêu thống khổ. Những cái mà cõi Sa Bà gọi là vui, Phật gọi là hoại khổ vì từng sát na vô thường, vui gì cũng thành không, chỉ để lại nuối tiếc đau nhớ.</p>
    <p><em>Nước tám công đức:</em> 1) Trong trẻo. 2) Mát mẻ. 3) Ngon ngọt. 4) Mềm nhẹ (có thể chảy ngược đi lên). 5) Nhuận trạch (khác với nước cõi Sa Bà làm thối nát tan rữa). 6) An hòa (không có sóng dữ). 7) Trừ đói khát. 8) Nuôi lớn thiện căn.</p>
    <p>Hoa sen bào thai một khi xòe nở, người vãng sanh lên ngay bờ ao, vào pháp hội thấy Phật nghe pháp.</p>
    <p><em>Hoa sen</em>. <em>Vi:</em> hoa có hình mà không chất, toàn là ánh sáng. <em>Diệu:</em> các hoa đi qua lẫn nhau không chướng ngại. <em>Hương:</em> thơm. <em>Khiết:</em> vì không chất nên bụi bám vào đâu. Thai sen có 4 đức thì thân sanh ra cũng thế. Cảnh giới trang nghiêm đều do chí và hạnh hùng vĩ của Phật A Di Đà cảm thành.</p>
    <p>Chúng sanh cũng do nhân thiện căn, duyên phước đức mà được hưởng.</p>
    <p>Người tín nguyện cứ một niệm Phật là một thành công trang nghiêm Tịnh-độ.</p>
    <p>Phật và nhân dân, y báo chánh báo, toàn là ánh sáng thì đâu có ngày đêm. Dân Sa Bà cuộc đời là một đêm dài vô hạn. Ánh sáng đều nhờ mặt trời mặt trăng nên mới có ngày đêm, thành có thời gian hôm qua hôm nay và ngày mai. Chim hót ngày đêm sáu buổi thì đủ biết cõi An Lạc, chim cũng như người không có si nghiệp, không có tánh ngủ.</p>
    <p>Trước đem năm căn năm trần, sau riêng đem nhĩ căn và thanh trần để thích nghĩa thọ dụng. Bởi vì cõi An Lạc thu hút tất cả căn cơ trong pháp giới, cả năm trần đều là động cơ tu tập viên thông. Phật nay đang nói kinh ở cõi Sa Bà, cõi này nhĩ căn riêng thông lợi nên Phật đặc biệt đem tiếng nói pháp của cả hai loài hữu tình và vô tình để miêu tả cái vui giải thoát hiện tại và ngộ đạo ngày mai. Thính chúng cõi Sa Bà có thể tin mình có khả năng giác tỉnh nếu được ở cảnh ngộ này, do đây sẵn sàng phát nguyện vãng sanh.</p>
    <p><em>Ngũ căn:</em> 5 gốc rễ: tín, tiến, niệm, định, tuệ.</p>
    <p>Phàm phu phát tâm Bồ-đề thường hời hợt nên dễ mất. Nay cần gần thiện tri thức nghe pháp học kinh để tâm Bồ-đề kiên cố. Như cái cây có gốc rễ mới có thể vững vàng dưới gió bão nắng sương.</p>
    <p><em>Ngũ lực:</em> 5 gốc rễ đã có năng lực phát ra cành lá hoa trái. Tâm Bồ-đề chẳng những không bị các chướng ngại làm cho lui sụt mà còn có năng lực dũng mãnh trên cầu Phật Pháp dưới độ chúng sanh, cùng nhau phá ác tu thiện v.v...</p>
    <p><em>Thất Bồ-đề phần:</em> 7 tâm trợ duyên giác ngộ. 1) Trạch pháp: trí tuệ khéo phân biệt chân ngụy. 2) Tinh tấn. 3) Hỷ. 4) Trừ: đoạn ác. 5) Xả. 6) Định. 7) Niệm.</p>
    <p>Tu hành cần định tuệ cân phân. Nếu tự thấy hôn trầm thì dùng 3 giác phần là trạch pháp, hỷ, tinh tấn để tự phấn chấn. Nếu tự thấy bồng bột xáo động thì dùng 3 giác phần trừ, xả và định để tự điều hòa. Tâm nhớ các pháp phải thời phải chỗ như vậy gọi là niệm.</p>
    <p><em>Bát chánh đạo:</em></p>
    <p>1) <em>Chánh kiến:</em> Thấy theo Tứ Diệu Đế.</p>
    <p>2) <em>Chánh tư duy:</em> Hằng quán sát: thân bất tịnh, thọ thị khổ, tâm vô thường, pháp vô ngã v.v...</p>
    <p>3) <em>Chánh ngữ:</em> Lời nói từ tâm trí tuệ và từ bi.</p>
    <p>4) <em>Chánh nghiệp:</em> Không sát sanh mà hộ sanh, không trộm cắp mà bố thí v.v...</p>
    <p>5) <em>Chánh mạng:</em> 1. Không nuôi thân mạng bằng nghề ruộng vườn. 2. Không nuôi thân mạng bằng nghề thiên văn địa lý bói toán. 3. Không nuôi thân mạng bằng nghề xoay sở kinh doanh buôn bán. 4. Không nuôi thân mạng bằng nghề bùa chú tà thuật. Lại có 5 loại tà mạng: 1/- Giả hiện tướng tu hành cầu người cúng dường. 2/- Tự khoe công đức. 3/- Xem tướng xem bói. 4/- Giọng nói hống hách ra oai. 5 Nói khích khiến người bỏ của ra cúng.</p>
    <p>6) <em>Chánh tinh tấn:</em> Tu đạo Niết-bàn.</p>
    <p>7) <em>Chánh niệm:</em> Nhớ niệm các pháp chánh đạo và trợ đạo.</p>
    <p>8) <em>Chánh định:</em> Dùng trí tuệ vô lậu ứng hợp vào thiền định.</p>
    <p><em>Còn nhiều pháp khác:</em> Tứ niệm xứ, tứ chánh cần, tứ nhiếp, lục độ v.v...</p>
    <hr />
    <p>Trong kinh mỗi đoạn nói xong Phật lại kết rằng: “<em>Chỉ lấy công đức mà tạo thành được trang nghiêm thế đấy</em>”. Đây là cố ý nói đi nói lại cho người tin sâu rằng: Tất cả đều do chí nguyện và hành vi của đức A Di Đà đã tạo thành, do chủng trí của ngài đã thực hiện. Và cũng do ba nghiệp thân miệng ý rất thanh tịnh của mỗi người tu đã cảm ứng mà biến hiện ra ở trong tâm thức của mình. Tâm Phật tâm chúng sanh cùng làm <em>ảnh</em> và <em>chất</em> cho nhau. Thí dụ như các ánh sáng của nhiều ngọn đèn cùng sáng khắp cả với nhau thì coi tựa như một ánh sáng. Hoàn toàn lý ấy đã thành ra sự, hoàn toàn sự vật ấy tức là lý thật. Hoàn toàn tánh ấy đã khởi ra hạnh tu. Hoàn toàn hạnh tu ấy đều ở trong tánh. Mong người học suy nghĩ sâu xa cho tỏ ngộ. Đừng bỏ cõi Tịnh-độ của Phật thật có mà chỉ bàn suông đến cái Tịnh-độ bóng ma, cái bóng duyên vọng tưởng ở trong tâm mình, đến nỗi cam chịu tiếng chê là <em>thử tức, điểu không</em>.</p>
    <p>Sư cụ Tuệ Nhuận giảng thêm: Chữ <em>ảnh</em> và chữ <em>chất</em>, Ngẫu Ích đại sư rút ở kinh Lăng Già quyển I. Phật thí dụ thức A-lại-da như cái gương rất lớn không bến bờ giới hạn. Vạn vật như bóng hiện trong gương. Chỗ có bóng ảnh chính là chất gương. Thân và Độ của Phật là ảnh thì tâm chúng sanh là chất gương. Thân và Độ của chúng sanh là ảnh thì tâm Phật là chất gương. Ý nói Phật ở trong tâm thức chúng sanh, chúng sanh ở trong tâm thức Phật. Tuy ở trong nhau mà không dính chặt lấy nhau chỉ như ảnh trong gương.</p>
    <p>Thử tức và điểu không là lời chế giễu những người nông nổi, ai nói sao bào hao làm vậy, không tìm hiểu sự thật. Nghe nói “Phật tức tâm” thì cứ lập đi lập lại Phật tức tâm, chớ không hiểu gì cả, khác nào con chuột kêu “tức, tức”. Lại nghe “vạn pháp đều không” thì cũng nói không mà chẳng hiểu gì, chỉ như chim vẹt kêu không, không.</p>
    <h2 id="2-chanh-bao">2- Chánh báo</h2>
    <p>Mục đích kinh này chỉ bày diệu hạnh trì danh cho nên Phật Thích Ca đặc biệt nêu ra câu hỏi rồi tự giải thích rõ ràng. Ý muốn đệ tử tin sâu vạn đức hồng danh không thể nghĩ bàn, để nhất tâm trì niệm không còn nghi ngờ gì nữa. Chỉ dùng 2 nghĩa Quang và Thọ để nói vô lượng nghĩa. Quang khắp mười phương (vũ) Thọ suốt ba đời (trụ) là toàn thể pháp giới. Từ nhất chân pháp giới này đã hiện ra thân và quốc độ Phật A Di Đà. Cho nên danh hiệu A Di Đà tức là tên của lý tánh bản giác. Bản giác của Phật và chúng sanh không hai. Khởi tâm cất tiếng niệm danh hiệu Phật là thủy giác. Người niệm Phật tập tỉnh thức. Bản giác, thủy giác không hai. Một niệm chúng sanh và Phật ứng hợp thì tâm niệm ấy là Phật. Niệm niệm ứng hợp thì niệm niệm là Phật.</p>
    <p>“<em>Này Xá Lợi Phất, quang minh vô lượng chiếu mười phương cõi không đâu chướng ngại nên hiệu là A Di Đà</em>”. Tâm yếu của hết thảy chư Phật là ở cả đây. Tâm linh con người yên lặng (tịch) mà thường soi sáng (chiếu) hiển nên ánh quang minh. Bởi Phật đã chứng triệt-để tâm tánh nên quang minh có thể hiển khắp. Phật nào cũng vô lượng quang. Pháp-thân, Báo-thân Phật nào cũng xứng tánh ở khắp mười phương. Nhưng quang minh của Ứng-thân thì tùy sự cần dùng. Có vị soi 1 do tuần, có vị soi 10, có vị soi 100. Chỉ có Phật A Di Đà soi vô lượng thế giới nên tên là Vô Lượng Quang. Vì từ lúc tu nhân, Pháp Tạng Tỳ-kheo phát 48 nguyện. Trong có một nguyện là quang minh thường soi khắp mười phương để tiếp dẫn tất cả chúng sanh có duyên về cảnh giới an lành của ngài.</p>
    <p><em>Không đâu chướng ngại:</em> Hào quang Phật vẫn soi khắp nhưng người niệm Phật nhiều, đã kết duyên sâu dầy với Phật thì mới thấy rõ. Còn kẻ vô duyên vẫn không thấy. Ai có duyên với Phật, về ở cõi Phật thì sống lâu vô lượng như Phật. Kẻ vô duyên, ở cõi Sa Bà, vẫn già bệnh chết.</p>
    <p>Chân tâm bản tánh Chiếu mà vẫn Tịch nên không có quá khứ hiện tại vị lai, gọi là Vô Lượng Thọ. Pháp-thân vô thủy vô chung. Báo-thân hữu thủy vô chung. Phật nào cũng vậy, chỉ có Ứng-thân thì mỗi vị tùy nguyện tùy cơ, thọ mạng dài ngắn không đồng. Pháp Tạng Tỳ-kheo đã nguyện thọ mạng của Phật và dân đều vô lượng. Nay ngài đã mãn nguyện nên được tên là Vô Lượng Thọ.</p>
    <p>Chúng sanh đồng thể Quang Thọ với Phật, nếu được sanh về cõi An Lạc thì sẽ tự thấy viên hòa dung hợp với khắp mười phương. Thấy Phật A Di Đà tức là được thấy hết thảy chư Phật. Đã có thể tự độ tức là có khả năng độ được hết thảy chúng sanh.</p>
    <p>Vì Vô Lượng Thọ nên tất cả cõi An Lạc ai ai cũng là nhất sanh bổ xứ. Vậy chúng ta nên nhớ, rời bỏ tâm Vô Lượng Quang Thọ, chúng ta chẳng tìm đâu cho có được cái danh hiệu Phật A Di Đà. Và rời bỏ danh hiệu Phật A Di Đà thì cũng thật khó cho chúng ta chứng được triệt-để cái tâm Vô Lượng Quang Thọ.</p>
    <p>Tôi cầu nguyện quý ngài nên để ý nghĩ kỹ về 2 nghĩa này. Tôi cầu nguyện quý ngài nên tìm hiểu sâu xa 2 nghĩa này.</p>
    <p>Chư Phật thành đạo, vị nào cũng có 2 phần Bản (căn bản cỗi gốc) và Tích (hình tích dấu vết). Chúng ta chẳng thể suy lường được phần Bản. Về phần Tích thì đức A Di Đà thành Phật ở thế giới An Lạc đã 10 kiếp. Ngài tu cho mình thành Phật, mà đồng thời cho tất cả chúng sanh thành Phật. Vậy ta đem tâm tín nguyện niệm Phật, thì niệm niệm thành cho mình, đồng thời cũng thành cho tất cả chúng sanh. Kinh gọi như thế là “nhất thành, nhất thiết thành”.</p>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-kinh-a-di-da-yeu-giai-bai-8-yeu-giai-chanh-tong-khai-tin',
  slug: 'bai-8-yeu-giai-chanh-tong-khai-tin',
  title: 'B. Phần Chánh tông – I. Khải tín',
  type: 'article',
  status: 'published',
  order: 8,
  createdAt: '2026-12-15',
  updatedAt: '2026-12-15',
  learningMethods: [
    {
      type: 'reading',
      label: 'Bản đọc',
      icon: 'mdi:book-open-page-variant',
      readingContent,
      tableOfContents: [
        { id: '1-y-bao', label: '1- Y báo' },
        { id: '2-chanh-bao', label: '2- Chánh báo' },
      ],
    },
  ],
}

export default lesson
