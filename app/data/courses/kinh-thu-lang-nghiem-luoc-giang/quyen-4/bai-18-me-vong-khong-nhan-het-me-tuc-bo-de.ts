import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <h2 id="muc-ix-chi-me-vong-khong-co-nhan-het-me-tuc-la-bo-de">Mục IX: Chỉ mê vọng không có nhân, hết mê tức là Bồ Đề</h2>
    <h3 id="doan-i-nghi-giac-tinh-vi-nhan-gi-ma-co-vong">Đoạn I — Nghi giác tính vì nhân gì mà có vọng</h3>
    <p>Ông Phú Lâu Na bạch: “Chân tâm viên giác diệu minh của tôi và của Như Lai, đều viên mãn không hai, mà tôi, trước kia mắc vọng tưởng vô thỉ, ở lâu trong luân hồi, nay được thánh thừa, còn chưa rốt ráo; Thế Tôn, thì khắp tất cả các vọng đều diệt trọn, chỉ có diệu dụng tính chân thường. Xin hỏi đức Như Lai, hết thảy chúng sinh, vì nhân gì mà có vọng, tự che tính diệu minh, mà chịu chìm đắm như vậy?”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Ông Phú Lâu Na nghe lời Phật dạy, nhận biết tâm tính của Phật và của chúng sinh đều bình đẳng như nhau, không hai không khác; chỉ vì chỗ tận dụng tâm có khác, mà chúng sinh thì bị chìm đắm trong bể luân hồi, các bậc Nhị thừa, tuy được giải thoát khỏi vòng sống chết, nhưng chỗ giác ngộ chưa được rốt ráo, còn tam thế chư Phật, thì thật chứng tâm tính, diệu dụng tâm tính được tự tại vô ngại; nhưng ông lại nghi rằng tâm tính đã bình đẳng như nhau, tại sao chỗ dụng tâm lại khác nhau như thế?.</em></p>
    </div>
    <h3 id="doan-ii-chi-me-von-khong-nhan">Đoạn II — Chỉ mê vốn không nhân</h3>
    <p>Phật bảo ông Phú Lâu Na: “Ông tuy trừ được lòng nghi, nhưng còn những điều lầm chưa dứt hết. Nay tôi lại đem những việc hiện tiền thế gian mà hỏi ông. Há ông không nghe trong thành Thất La Phiệt, có anh Diễn Nhã Đạt Đa, buổi mai lấy gương soi mặt, bỗng nhiên ưa cái đầu trong gương, lông mày, con mắt có thể thấy được, rồi giận trách cái đầu mình, sao lại không thấy mặt mày, cho là giống yêu quái, rồi không cớ gì phát điên bỏ chạy. Ý ông nghĩ thế nào, người đó vì nguyên nhân gì, vô cớ phát điên bỏ chạy?”.</p>
    <p>Ông Phú Lâu Na bạch: “Tâm người ấy điên, chứ không có duyên cớ gì khác”.</p>
    <p>Phật dạy: “Tính diệu giác viên mãn sáng suốt, bản lai là diệu minh cùng khắp; đã gọi là vọng, thì làm sao có nhân, nếu có đã gọi là vọng, thì làm sao có nhân, nếu có nguyên nhân, thì sao gọi là vọng? Chỉ tự các vọng tưởng xoay vần làm nguyên nhân cho nhau, theo cái mê, chứa cái mê, trải qua kiếp số như vi trần; tuy Phật phát minh, còn không biết trở về. Nguyên nhân cái mê như vậy, là nhân mê tự có, biết cái mê không có nhân, thì cái vọng không chỗ nương tựa, còn không có sinh, thì muốn đem cái gì mà làm cái diệt. Người được đạo Bồ đề như người tỉnh giấc kể chuyện trong chiêm bao; tâm dầu rõ ràng, nhưng không thể có nhân duyên gì lấy được những vật trong chiêm bao; huống nữa, cái mê lại không có nhân, vốn không có gì cả. Như anh Diễn Nhã Đạt Đa trong thành kia, đâu có nhân duyên, mà tự sợ đầu mình bỏ chạy, bỗng nhiên hết điên, thì cái đầu đâu phải từ ngoài đưa tới; dầu chưa hết điên, cái đầu cũng không hề mất. Phú Lâu Na, tính của cái vọng là như vậy, làm sao còn có nguyên nhân được”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Phật thấy ông Phú Lâu Na còn mắc míu ở chỗ cái mê, cái ngộ đối đãi lẫn nhau, nên nghi rằng nếu bản tính là mê, thì không thể giác ngộ và nếu bản tính là ngộ, thì lẽ gì lại hóa ra mê?</em></p>
      <p><em>Vì thế, Phật phương tiện lấy một người điên trong thành Thất La Phiệt mà làm ví dụ, để diệt trừ mối nghi hoặc của ông Phú Lâu Na. Người điên ấy tên là Diễn Nhã Đạt Đa; một buổi mai kia, Diễn Nhã Đạt Đa lấy gương soi mặt, thấy cái đầu trong gương mặt mày rõ ràng, bỗng nhiên phát điên, nghĩ mình không có đầu nữa, như loài yêu quái, rồi sợ hãi bỏ chạy.</em></p>
      <p><em>Nguyên do của sự sợ hãi bỏ chạy ấy, chỉ là vì người đó phát điên, chứ không có duyên cớ gì khác.</em></p>
      <p><em>Vọng niệm của chúng sinh thì cũng như vậy. Tâm tính của chúng sinh luôn luôn viên mãn sáng suốt, có gì là vọng, chỉ vì chúng sinh nhận thức không đúng, nên hình như có vọng; thế rồi, chúng sinh từ cái vọng này, sang cái vọng khác, xoay vần mãi mãi trong vô lượng vô số kiếp; vọng cho đến nỗi, khi được Phật chỉ dạy rành mạch, vẫn không chịu giác ngộ, trực nhận tâm tính.</em></p>
      <p><em>Xét cho cùng, thì nhận thức mê lầm, chỉ do nhận thức mê lầm mà có, chứ không do nguyên nhân gì khác. Chúng ta thử nghĩ đến việc anh Diễn Nhã Đạt Đa phát điên; công việc của anh làm, mọi người cũng thường làm; mấy ai lại không soi gương và soi gương thì ai lại không thấy cái đầu của mình trong gương; thế nhưng, anh Diễn Nhã Đạt Đa vẫn phát điên bỏ chạy được.</em></p>
      <p><em>Nhận thức mê lầm cũng có thể ví dụ với những em bé muốn mò trăng trong chậu nước. Trong đêm trăng, chậu nước trong nào cũng hiện ra bóng mặt trăng; nào phải có nhân duyên gì gây ra nhận thức sai lầm cho các em bé, tìm cách mò trăng trong chậu nước. Nhận thức mê lầm, thật không có nhân và cũng không có gì cả. Như các em bé, khi lớn lên, biết trong chậu nước thật không có mặt trăng, thì tất nhiên không mò mặt trăng trong chậu nước nữa. Anh Diễn Nhã Đạt Đa cũng vậy; khi anh hết điên, thì cái đầu của anh vẫn nguyên vẹn, không phải từ đâu đưa tới; nhưng dầu anh chưa hết điên, thì cái đầu cũng không phải, vì anh điên, tưởng mình không có đầu, mà hóa thành không có.</em></p>
    </div>
    <h3 id="doan-iii-chi-dut-cac-duyen-thi-het-dien-va-giac-tinh-von-cung-khap">Đoạn III — Chỉ dứt các duyên thì hết điên và giác tính vốn cùng khắp</h3>
    <p>“Ông chỉ không theo phân biệt ba thứ tiếp tục nơi thế gian, nghiệp quả, chúng sinh, thì ba duyên đã đoạn rồi, ba nhân không sinh ra nữa, và tính điên của anh Diễn Nhã Đạt Đa trong tâm ông tự hết. Hết, tức là tâm tính Bồ đề trong sạch sáng suốt, bản lai cùng khắp pháp giới, không do ai đưa lại, nào cần gì phải tu chứng nhọc nhằn vất vả.</p>
    <p>Ví như có người, ở nơi áo mình, buộc một hạt châu như ý, mà không hay biết, nên phải xin ăn rong ruổi phương xa, nghèo nàn rách rưới; tuy người ấy thật nghèo nàn, nhưng hạt châu không hề bị mất; bỗng nhiên có người khôn, chỉ hạt châu ra cho, thì người ấy muốn gì được nấy, thành giàu có lớn, rồi mới ngộ được hạt châu quý hóa ấy, không phải do ở ngoài đưa tới”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Nhận thức mê lầm của chúng sinh, cũng như cái điên của anh Diễn Nhã Đạt Đa, vốn không có nguyên nhân gì cả. Chúng sinh mãi mãi phát khởi tâm niệm phân biệt, thì Như Lai tạng tính theo duyên ấy, mà hiện ra có thế giới, chúng sinh, nghiệp quả. Nếu chúng sinh giác ngộ tất cả các pháp hữu vi đều do phân biệt biến hiện, không theo các phân biệt, thì đoạn được cái duyên làm cho các chủng tử mê lầm, sinh ra các pháp hữu vi; như thế, thì cái tính điên của tự tâm, tức là cái nhận thức mê lầm tự hết; hết mê lầm, tức là tâm tính bản lai thanh tịnh hiện tiền cùng khắp pháp giới; tâm tính ấy có sẵn, không phải do tu chứng mà được, cũng như người sẵn có trong áo mình hạt châu như ý, mà không tự biết, phải nghèo nàn rách rưới, kiếm ăn phương xa; đến khi được người ta chỉ hạt châu ra cho, thì người ấy muốn gì được nấy, thành giàu có lớn; người ấy sẵn có hạt châu, không biết thì hóa ra cực khổ, biết thì hóa thành giàu có, chứ hạt châu không phải từ ngoài đưa tới. Chúng sinh cũng vậy, chúng sinh sẵn có Như Lai tạng tính mà không tự biết, nên phải chịu luân hồi khổ não; đến khi nhờ Phật chỉ dạy, không theo những điều phân biệt giả dối, những nhận thức sai lầm, thì liền nhận được Như Lai tạng tính, đầy đủ diệu dụng rộng lớn; rồi mới biết mọi người đều sẵn có Như Lai tạng tính, chỉ cần phải chứng nhận mà thôi.</em></p>
    </div>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-kinh-thu-lang-nghiem-luoc-giang-bai-18-me-vong-khong-nhan-het-me-tuc-bo-de',
  slug: 'bai-18-me-vong-khong-nhan-het-me-tuc-bo-de',
  title: 'Mục IX: Mê vọng không có nhân, hết mê tức là Bồ Đề',
  type: 'article',
  status: 'published',
  order: 3,
  createdAt: '2026-12-17',
  updatedAt: '2026-12-17',
  learningMethods: [
    {
      type: 'reading',
      label: 'Bản đọc',
      icon: 'mdi:book-open-page-variant',
      readingContent,
      tableOfContents: [
        { id: 'muc-ix-chi-me-vong-khong-co-nhan-het-me-tuc-la-bo-de', label: 'Mục IX: Chỉ mê vọng không có nhân, hết mê tức là Bồ Đề' },
        { id: 'doan-i-nghi-giac-tinh-vi-nhan-gi-ma-co-vong', label: 'Đoạn I — Nghi giác tính vì nhân gì mà có vọng', indent: 1 },
        { id: 'doan-ii-chi-me-von-khong-nhan', label: 'Đoạn II — Chỉ mê vốn không nhân', indent: 1 },
        { id: 'doan-iii-chi-dut-cac-duyen-thi-het-dien-va-giac-tinh-von-cung-khap', label: 'Đoạn III — Chỉ dứt các duyên thì hết điên và giác tính vốn cùng khắp', indent: 1 },
      ],
    },
  ],
}

export default lesson
