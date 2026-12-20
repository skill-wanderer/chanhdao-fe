import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <p>Mà nhất niệm là như thế nào?</p>
    <p><strong><em>Nhớ nha: Niệm Phật đếm từ một đến mười, niệm Phật khỏi đếm chưa gọi là nhất niệm - thì khi chết phải nhờ ban hộ niệm, nhất là người nhắc niệm.</em></strong> Ban hộ niệm thì mười người, hai chục người, ba chục người... càng đông càng tốt, chia nhau mà niệm.</p>
    <p>Ở đây không biết có ban hộ niệm không? Mà người hộ niệm phải học qua cái cách để mà hộ niệm đấy, không khéo là người chết không vãng sanh mà đi ngược lại.</p>
    <p>Còn người nhắc niệm là quan trọng hơn. Người nhắc niệm là người ngồi kế bên người hấp hối. Người hấp hối thường thường hay mê (sẵn tôi giảng tôi chứ đúng ra là không có thì giờ), thì người nhắc niệm phải kêu người hấp hối phải kêu tỉnh dậy: “Mẹ ơi mẹ! mẹ có niệm Phật không? Nếu mẹ tỉnh táo thì mẹ cho con biết, mẹ mỉm cười cho con biết”.</p>
    <p>Nếu bà mỉm cười là về Thượng sanh đấy, cao nhất vì bà tỉnh táo vô cùng, vì người chết thường thường yếu lắm.</p>
    <p>Còn mà “Mẹ mỉm cười không được thì gật đầu cho con biết” thì là về Trung sanh.</p>
    <p>Còn mà “Mẹ gật đầu không được thì mẹ chớp mắt cho con biết là mẹ có niệm Phật” thì cái này là Hạ sanh, thì cái này quá yếu rồi, cái thần thức nó không đủ định lực lắm.</p>
    <p>Thành ra, mình coi cái trạng thái này mà mình biết mẹ mình vãng sanh cao hay thấp.</p>
    <p>Nhưng mà nhớ khi mà mình kêu người hấp hối thì phải nhẹ nhàng, khôn ngoan. Bà đang mê man phải kêu bà tỉnh dậy, lỡ bà chìm đắm trong trạng thái thiện ác do linh hồn đang trôi chảy mà mà mình kêu bà tỉnh dậy; bà bực thì nổi sân; mà bà sân là chết thành loài thú đấy. Nhưng hễ bà bực là mình biết liền, cái mặt bà nhăn lại, cái mặt cau có. - thì biết bà đang sân - thì mình kề lỗ tai năn nỉ: “Mẹ ơi mẹ! con muốn mẹ về Cực Lạc, con không muốn mẹ xuống các cõi ác, mẹ sẽ đau khổ. Mẹ nhớ Sư có giảng đấy, thì con mới nói cho mẹ, mẹ nghe được mẹ vui cho con”. Bà mỉm cười trở lại thì biết bà vui rồi. Rồi hễ bà mê thì nhắc nữa, nhắc mà bà mỉm cười bà đi thì vãng sanh về Thượng Sanh, bà gật đầu và đi vãng sanh về Trung Sanh, mà bà chớp mắt bà đi vãng sanh về Hạ Sanh.</p>
    <p>Thành ra mà mình hỏi “Mẹ có niệm Phật không mẹ” bà mỉm cười rồi bà chết, bảo đảm đấy, triệu chứng đó là khỏe, hoặc là bà gật đầu hoặc là bà chớp mắt (chớp mắt là thấp nhất). Nhưng mà phải khéo, nếu không khéo để bà sân là lỗi ở người nhắc niệm, người nhắc niệm phải dịu dàng, khôn khéo, phải theo dõi từng cử chỉ, từng nét mặt của mẹ mình, coi thử bà mỉm cười, gật đầu hay chớp mắt để biết bà vãng sanh cao hay thấp, nhớ nha.</p>
    <p><strong><em>Đó là điều quan trọng thứ nhất.</em></strong></p>
    <p><strong><em>Điều thứ hai nữa là muốn coi người chết vãng sanh hay không đó - mà vãng sanh về cao hay thấp đó - thì thêm cái là để tám tiếng. Bởi vì theo trong Duy Thức học</em></strong> khi mình chết thì mắt, tai, mũi, lưỡi, thân nó chết hết nhưng mà <strong><em>dây thần kinh</em></strong> thị giác, thính giác, khứu giác, thần kinh xúc giác, thần kinh vị giác <strong><em>tám tiếng mới đứt.</em></strong></p>
    <p>Biết thần kinh thị giác không? cái tròng đen mình đó là phù trần căn, hễ chết là nó chết liền, rồi từ cái tròng đen này nó có dây thần kinh thị giác để đưa lên óc thì cái đó tám tiếng mới đứt; Cái lỗ tai mà cái màng nhĩ thì chết là nó chết liền, còn cái dây thần kinh thính giác nó từ màng nhĩ đưa lên óc thì tám tiếng nó mới đứt, chỗ nào cũng có hết; Cái lỗ mũi mình có cái gai trong mũi thì khi chết nó chết liền, còn từ cái gai mũi có dây thần kinh khứu giác đưa lên óc thì tám tiếng mới đứt; Còn cái thân mình cũng vậy, cái da của mình khi chết là chết liền, còn dây thần kinh xúc giác (kêu là dây gân) đưa lên óc thì tám tiếng mới đứt. Thành ra trong tám tiếng này đụng tới cái thể xác là nó đau, mà hễ đau thì nổi sân, mà hễ sân thì làm súc sanh, nhớ nha! <strong><em>Thành ra phải để tám tiếng.</em></strong></p>
    <p>Nhưng mà mấy đạo tỳ (những người đi chôn) người ta không chịu đâu.</p>
    <p>(Tám tiếng nếu người chết này sanh xuống địa ngục, ngạ quỷ, súc sanh (bốn đường ác) chừng năm phút, mười phút, hoặc mười lăm phút là cứng ngắc như khúc củi. Liệm là phải xoa nước nóng, lấy rượu thoa cho nó mềm,... chứ cứng ngắc làm sao mà vô hòm được. Thành ra thường đạo tỳ nó không chịu).</p>
    <p>Thành ra trong Kinh nói phải để tám tiếng.</p>
    <p>Năn nỉ nó, mà nếu nó không chịu thì mướn đạo tỳ khác - năn nỉ tức là cho tiền thêm đó, nó cực khổ thì phải cho tiền thêm - còn không mướn ban đạo tỳ khác vì cái vấn đề vãng sanh nó quan trọng.</p>
    <p>Còn nếu mà mấy ông/bà thật sự vãng sanh mà về cõi trời thì để một hai tiếng vẫn còn mềm.</p>
    <p>Còn về cõi Phật mấy ông/bà để tám tiếng, mười tiếng, hai chục tiếng nó vẫn mềm ùi.</p>
    <p>Đó là cái triệu chứng độc đáo nhất.</p>
    <p>Thì cái thể xác này không phải là cái xác của mẹ mình nữa mà có cái hào quang của A Di Đà chiếu vào đó - có cả hai (là linh hồn của mẹ và hào quang của A Di Đà). Tức là Ngài tiếp dẫn đấy, thì bây giờ để tám tiếng, mười tiếng, hai chục tiếng vẫn mềm ùi thôi, thì triệu chứng này là vãng sanh.</p>
    <p>Để ý nha, ai mà có đi hộ niệm để ý thì biết mẹ mình (hoặc người thân) có vãng sanh hay không.</p>
    <p>Thứ nhất là cười, gật đầu hay là chớp mắt. Mỉm cười là Thượng Sanh, gật đầu là Trung Sanh và chớp mắt là Hạ Sanh.</p>
    <p>Thứ hai là để trên tám tiếng mà vẫn mềm ùi là bảo đảm vãng sanh - đó là có Phật lực hào quang của A Di Đà chiếu vào cái thể xác của mẹ mình. Thì bây giờ không còn phải là thể xác của mẹ mình nữa, mà phân nửa là mẹ mình, phân nửa là Phật lực tiếp dẫn của A Di Đà, thì có A Di Đà tiếp dẫn rồi. Nhớ heng!</p>
    <p><strong><em>Nhưng mà không biết sanh cao hay sanh thấp thì xem cái thứ ba nữa là biết (nhưng nếu không khéo thì đừng làm) -</em></strong> hai cái này là bảo đảm rồi. Bảo đảm tức là có cái điềm lành vãng sanh.</p>
    <p>Nhưng mà vãng sanh <strong><em>về Hạ Sanh, Trung Sanh hay Thượng Sanh hoặc là Trung Phẩm</em></strong> (có người vãng sanh về trung phẩm đấy tức là Thánh Nhân) <strong><em>thì phải rờ trong cơ thể (châu thân).</em></strong></p>
    <p>(Nhưng mà nhớ tôi dặn: là người nào thô bạo quá đừng có rờ, rờ người ta nổi sân, bị vì trong tám tiếng người ta còn cảm giác, nếu mình rờ khéo thì người ta không đau; còn mình chợp giựt, mình thô tháo rờ chỗ này chỗ kia làm người chết đau quá thì nổi sân làm súc sanh - thì thôi đừng có đụng. Hai trạng thái đầu là được rồi. Tôi nhắc rồi, ai làm sai ráng chịu nha - còn cái này biết chắc vãng sanh phẩm nào - thì trong Duy Thức nói.</p>
    <p>Nhưng tôi nhắc lại: không khéo thì đừng có làm. Hai triệu chứng đầu là cái điềm lành vãng sanh rồi nhưng không biết chắc chắn về Hạ Phẩm hay trung sanh, hay Trung Phẩm mà là Hạ Sanh, Trung Sanh hay Thượng Sanh, chưa biết, còn cái này là chắc chắn.</p>
    <blockquote class="text-center">
      <p>
        <em>“Đảnh Thánh nhãn sanh thiên<br />
        Nhân tâm ngạ quỷ phúc<br />
        Bàn sanh phúc hạ hành<br />
        Địa ngục khước từ xuất”</em>
      </p>
    </blockquote>
    <ul>
      <li>Là nếu toàn thân lạnh hết trơn mà trên đỉnh đầu còn nóng là về Trung Phẩm tức là về bậc Thánh (Nhập Lưu, Nhất Vãng Lai, Bất Lai và vô sanh Alahán) tức là là Phương Tiện Hữu Dư Tịnh Độ.</li>
      <li>Còn nếu toàn thân lạnh hết mà cái trán còn nóng thì vãng sanh về Hạ phẩm Thượng sanh (nếu không thì sanh về cõi trời Vô Sắc Giới) - nếu có phát nguyện thì sanh về Hạ phẩm Thượng sanh (cao nhất)..</li>
      <li>Nếu cái đầu và cái trán lạnh, cái mặt từ cái mũi trở xuống còn nóng thì vãng sanh về Hạ phẩm Trung sanh.</li>
      <li>Nếu cái ngực còn nóng là Hạ phẩm Hạ sanh.</li>
      <li>Nếu toàn thân lạnh hết mà cái bụng còn nóng là Ngạ quỷ.</li>
      <li>Còn hai cái bắp đùi còn nóng thì là Súc sanh.</li>
      <li>Còn cái bàn chân dưới cùng còn nóng thì là Địa ngục.</li>
    </ul>
    <p>Vậy là hết, cái này chắc chắn bảo đảm biết ở đâu.</p>
    <p>Nhưng mà nên nhớ đừng rờ - nếu không khéo, tôi nói rồi ai làm thì ráng chịu nha! Nếu mà thô bạo quá thì thôi, còn người nào khéo léo thì cứ rờ thử. Còn không [thì] hai trạng thái trên là được rồi.</p>
    <p>Tóm lại, để xem có vãng sanh hay không có ba trường hợp:</p>
    <p>1. Người nhắc niệm phải khéo léo cho người chết trước khi tắt thở. Bởi vì <strong><em>cái quyết định vãng sanh hay không là do cái tư tưởng cuối cùng, mà trong kinh thường kêu là “cận tử nghiệp”</em></strong>.</p>
    <p>Nghĩa là lúc tắt thở mà tư tưởng ác khởi lên - lập tức bốn đường ác đạo. Vừa tắt thở mà cái Alaya linh hồn nó nhớ tới chuyện thiện - thì sanh về cõi trời. Vừa tắt thở mà nhớ tới niệm Phật, mà có phát nguyện - thì sanh về cõi Phật lập tức ngay đó.</p>
    <p><strong><em>Thành ra, vãng sanh hay không là do cái sát-na cuối cùng - cho nên người nhắc niệm phải quan trọng chỗ đó.</em></strong></p>
    <p>Nhiều khi ban hộ niệm đến hộ niệm mà người chết mê man thì không ích lợi gì! Người chết chìm đắm trong thiện ác; còn ban hộ niệm cứ la um sùm, cứ niệm Phật - thì người chết có nghe gì đâu - thì người nhắc niệm phải kêu cho tỉnh. Kêu tỉnh - nổi sân - thì phải năn nỉ. Người nhắc niệm rất là quan trọng, tức là người phải khôn khéo trong gia đình.</p>
    <p><strong><em>Còn vấn đề nữa mà nãy giờ tôi quên nói, đó là vấn đề “Mê tín dị đoan”.</em></strong> Phật tử bị mấy cái đó rồi, tôi rất tiếc, tôi có giảng - chứ mà nhiều khi không kịp. Người nhắc niệm phải lanh lợi mới được, thường thường người ta hay bỏ vàng ở trong miệng, cái này là cái chết!</p>
    <p>Có một Phật tử niệm Phật tới giai đoạn thứ ba mà không vãng sanh: chết rất tỉnh táo, mà vừa tắt thở rồi không biết ở đâu một bà ở lối xóm (không biết có dặn nhau sao, lúc còn sống như thế nào) lại móc dưới cái gối chữ vạn bằng vàng thiệt nhỏ xíu, cạy cái miệng bỏ vô. Người ta chết tỉnh táo, tươi tỉnh đàng hoàng, chưa đầy năm phút là cạy miệng bỏ vô. Chừng năm mười phút là trào đờm ra cái thây thúi liền, có mùi hôi và tay chân cứng ngắc như khúc củi, tôi rất tiếc.</p>
    <p>Tôi thì chỉ đến khai thị xong tôi về, đâu có sức khỏe mà ngồi đó hộ niệm. Thì có Phật tử là cái ban hộ niệm đi theo tôi. Cái ông Thiện Khánh giữ tám giới trong ban hộ niệm, ông ngồi ông nhắm mắt niệm Phật mới chết chứ! ông nghe quậy quọ ông mở mắt ra ông hỏi “bà làm cái gì vậy!?” thì bà kia nhét vàng vô trong miệng rồi, đâu có lấy ra được, chút nữa nghẹt cần cổ, người chết nổi sân, trào đờm ra rồi cái thây bắt đầu hôi thúi.</p>
    <p>Nhưng nếu mà người chết có nghe tôi giảng thì cũng không đến nỗi, còn không nghe thì kẹt. Mà tôi không nhớ là người chết có đi Tịnh Xá nghe Pháp hay không, nhưng là một Phật tử thuần thành, tu Tịnh Độ đã lâu rồi.</p>
    <p>Thì ở đây tôi nhắc cho chư Phật tử nhớ, nhất là lúc người hấp hối đừng có để bất cứ cái gì bên trong cơ thể người chết.</p>
    <p>Có người lấy nải chuối dằn lên bụng, cái đó ngu lắm; có người sắp chết lại chích thuốc hồi sinh, cái đó ngu nữa.</p>
    <p>Nếu mà bác sĩ chạy rồi đừng có để chết ở trong nhà thương, nên nhớ, vì nhà thương khó vãng sanh lắm!</p>
    <p>Tại sao vậy? - Trong đó toàn là cô hồn không hà! Nhà thương là cái nơi cô hồn.</p>
    <p>Mình muốn vãng sanh - nó kéo mình lại. Sức mình yếu làm sao chống cự lại một đám cô hồn.</p>
    <p>Thành ra, phải đem về nhà nhất là chỗ có thờ Phật.</p>
    <p>Mà dầu cho cơ thể người chết có mùi hôi thúi gì thì nhớ là trong tám tiếng không bao giờ được đụng tới, dầu có đi tiêu, đi tiểu gì cũng đừng bao giờ thay!</p>
    <p>Còn lúc hấp hối - muốn thay - phải hỏi người hấp hối: “Mẹ ơi mẹ! con thay đồ cho mẹ nha”. Nếu bà gật đầu thì cứ thay, còn bà lắc đầu thì không nên đụng tới, đụng là bà sân liền, tại lúc gần chết nó nhức nhối dữ lắm, nhớ heng.</p>
    <p><strong><em>Và thêm một cái nữa (tôi nhắc</em></strong> không hết, đáng lẽ tôi có đem tờ giấy phát cho mấy ông/bà để mốt photo thêm, tờ giấy khai thị trong lúc chết), tôi gom hết tất cả Tịnh Độ, tôi ngồi tôi coi, rồi tôi tóm lại cho nó ngắn, thì tôi giảng trong đó đấy! nhưng mà chắc mấy ông/bà qua nghe rồi không có nhớ đâu.</p>
    <p><strong><em>Đó là khi người hấp hối chết nó nhức nhối vô cùng,</em></strong> mà biết rằng bác sĩ chạy thì phải chết thôi, thì đừng có ăn uống gì nữa, đừng có uống thuốc tây, thuốc nam hay thuốc bắc gì nữa, đừng có vô nước biển nữa, dứt hết. <strong><em>Chỉ uống nước gạo lứt thôi.</em></strong></p>
    <p>Nước gạo lứt đại tài nha! Chính tôi thực hành, nó tẩy hết tất cả chất độc trong cơ thể ra, thì cái nhức nhối không còn nữa, mà không còn nhức nhối thì mình nhớ tới Phật dễ, còn nhức muốn chết mà biểu tôi nhớ tới Phật - làm sao nhớ được - tôi nhớ cái nhức thôi - trừ người có định lực mạnh (niệm Phật đến giai đoạn thứ ba thì được). Nhức thì nhức người ta vẫn nhớ Phật thôi; Còn giai đoạn thứ nhất và thứ nhì (niệm Phật đếm từ một đến mười và niệm Phật khỏi đếm) là không nhớ tới Phật được đâu, nhức quá thì lấy cái nhức làm ta! nhớ heng!</p>
    <p>Thì muốn giúp cho người đó thì mấy ông/bà tuyệt đối không cho ăn uống gì hết, chỉ niệm Phật và cho uống nước gạo lứt thôi, nước gạo lứt nó sẽ tẩy chất độc ra.</p>
    <p>Mà muốn biết rằng nước gạo lứt có tẩy hay không, thì mấy ông/bà phải coi nước tiểu (cái này là của Ohsawa chứ không phải của tôi).</p>
    <p>Nếu nước tiểu vàng sậm đỏ au thì người này nhức do nóng - thì gạo lứt đừng rang, - nó sẽ mát lại.</p>
    <p>Còn nếu nước tiểu trắng nhách thì người này nhức do lạnh thì gạo lứt phải rang, nếu còn trắng nữa thì rang đậm hơn.</p>
    <p>Chừng nào nước tiểu vàng như nước trà lợt thì hết nhức.</p>
    <p>Khỏi cần hỏi người hấp hối, coi nước tiểu là biết mẹ mình hết nhức rồi. Hết nhức rồi thì bà niệm Phật dễ dàng thôi.</p>
    <p>Cái đó là cái hay - kinh nghiệm của tôi. Đem cái Ohsawa áp dụng vô trong này và tôi thấy kết quả rất nhiều, tôi có ghi trong cái tờ khai thị.</p>
    <p>Thì đó là lời tôi dặn lại cho chư Phật tử!</p>
    <p>Thì nãy tôi có giảng là: Sự, lý, nhân, quả, tự và tha. Tự tôi chưa giảng.</p>
    <p>Tự tức là tự mình phải nhất niệm và có phát nguyện thì tha lực A Di Đà sẽ tiếp dẫn bất cứ người nào nhất niệm.</p>
    <p>Đó là sáu điều lợi.</p>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-nhung-diem-thiet-yeu-bai-14-ho-niem-an-chung-va-cham-soc-luc-lam-chung',
  slug: 'bai-14-ho-niem-an-chung-va-cham-soc-luc-lam-chung',
  title: '12. Hộ niệm, ấn chứng và chăm sóc lúc lâm chung',
  type: 'article',
  status: 'published',
  order: 12,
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
