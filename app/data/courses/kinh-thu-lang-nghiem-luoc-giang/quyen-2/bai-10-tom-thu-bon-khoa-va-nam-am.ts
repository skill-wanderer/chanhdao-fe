import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <h2 id="muc-vi-tom-thu-bon-khoa-va-bay-dai-ve-nhu-lai-tang-de-phat-khoi-cho-chan">Mục VI: Tóm thu bốn khoa và bảy đại về Như Lai Tạng để phát khởi chỗ chân ngộ</h2>
    <h3 id="doan-i-tom-thu">Đoạn I — Tóm thu</h3>
    <p>“A Nan, ông còn chưa rõ tất cả các tướng huyễn hóa nơi tiền trần, chính nơi tâm mà sinh ra, rồi theo nơi tâm mà diệt mất. Cái huyễn hóa giả dối gọi là tướng, mà cái tính chính là tâm tính nhiệm mầu sáng suốt; như vậy, cho đến 5 ấm, 6 nhập, 12 xứ và 18 giới, nhân duyên hòa hợp giả dối có sinh ra, nhân duyên chia lìa giả dối gọi rằng diệt; mà không biết rằng sinh, diệt, đi, lại đều vốn là tính chân như cùng khắp, không lay động, nhiệm mầu, sáng suốt, thường trụ của Như Lai tạng. Trong tâm tính chân thường đó, cầu cho ra những cái đi, lại, mê, ngộ, sống, chết, hẳn không thể được”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Bốn khoa là 5 ấm, 6 nhập, 12 xứ và 18 giới. Năm ấm là năm cái ngăn che làm cho không nhận được tâm tính; ngăn che do hình tướng (thân và cảnh) thì gọi là sắc ấm; ngăn che do cảm giác thì gọi là thụ ấm; ngăn che do tưởng tượng các danh tướng thì gọi là tưởng ấm; ngăn che do tâm niệm thay đổi, đáp ứng với sự vật thì gọi là hành ấm; ngăn che do những tập quán sai lầm chứa chấp trong tiềm thức thì gọi là thức ấm.</em></p>
      <p><em>Sáu nhập là 6 cách thu nạp tiền cảnh: Nhãn căn thì thu nạp sắc trần; nhĩ căn thì thu nạp thanh trần; tỷ căn thì thu nạp hương trần; thiệt căn thì thu nạp vị trần; thân căn thì thu nạp xúc trần, còn ý căn thì thu nạp pháp trần.</em></p>
      <p><em>Mười hai xứ là 12 chỗ, sinh ra có hay biết, tức là nhãn căn với sắc trần, nhĩ căn với thanh trần, tỷ căn với hương trần, thiệt căn với vị trần, thân căn với xúc trần và ý căn với pháp trần.</em></p>
      <p><em>Mười tám giới tức là 18 cái riêng biệt, gồm có 6 căn, 6 trần và 6 thức, từ nhãn thức, nhĩ thức, tỷ thức, thiệt thức, thân thức cho đến ý thức.</em></p>
      <p><em>Còn bảy đại là địa đại, thủy đại, hỏa đại, phong đại, không đại, kiến đại và thức đại. Bảy thứ này cùng khắp mười phương nên gọi là đại. Các kinh Tiểu thừa chỉ dạy có 4 đại là địa, thủy, hỏa, phong, sinh ra các thứ có hình tướng; kinh Lăng Nghiêm là kinh Đại thừa nên chỉ bày đủ bảy đại.</em></p>
      <p><em>Phật dạy tất cả các tướng đều là huyễn hóa, do phân biệt mà phát hiện, nên theo phân biệt mà sinh diệt. Nhưng thật tính của các tính huyễn hóa đó tức là tâm tính, hay nói một cách khác là Như Lai tạng tính. Phật chỉ tâm tính là Như Lai tạng tính, cốt để cho chúng ta thấy rõ tâm tính của Phật và tâm tính của chúng ta, bình đẳng như nhau, không có sai khác. Rồi Phật dạy cho biết rằng 5 ấm, 6 nhập, 12 xứ và 18 giới do nhân duyên hòa hợp giả dối có sinh ra, do nhân duyên chia lìa giả dối gọi rằng diệt, nhưng sự thật thì tất cả các sự vật sinh diệt đều là tâm tính thường trụ nhiệm mầu sáng suốt, nghĩa là đồng một tính chân như, không sai không khác. Trong tâm tính chân như đó, sinh cũng là tâm tính, diệt cũng là tâm tính, sự cũng là tâm tính, vật cũng là tâm tính, cho đến mê, ngộ; sống, chết, không gian, thời gian đều là tâm tính chân như, không có sai khác.</em></p>
      <p><em>Trong đoạn này và các đoạn sau, Phật tóm thu cả 4 khoa, 7 đại, chỉ rõ 4 khoa, 7 đại đều là huyễn hóa, sự thật vốn là tâm tính, là pháp giới tính hay nói một cách khác, là tính chân như nhiệm mầu của Như Lai tạng. Tâm tính đó chân thật bình đẳng, không có sai khác nên gọi là chân như, tuy không có sai khác, nhưng biến hiện tất cả các sự vật, với các tướng huyễn hóa hình như có sai khác, nên gọi là nhiệm mầu. Tác dụng nhiệm mầu không ngăn ngại thể tính chân như, thể tính chân như không ngăn ngại tác dụng nhiệm mầu; thể tính và tác dụng vốn không rời nhau, nên gọi là tính chân như nhiệm mầu.</em></p>
      <hr />
    </div>
    <h3 id="doan-ii-thu-nam-am-la-sac-thu-tuong-hanh-thuc">Đoạn II — Thu năm ấm là sắc, thụ, tưởng, hành, thức</h3>
    <p><em>Chi 1- Thu sắc ấm.</em></p>
    <p>“A Nan, làm sao 5 ấm vốn là tính chân như nhiệm mầu của Như Lai tạng. A Nan, ví như có người đem con mắt trong sạch, xem hư không trong sáng, chỉ thấy một hư không trong sáng, hẳn không thấy gì. Người kia không lý do gì, lại bắt con mắt không lay động; ngó chăm mãi, phát ra mỏi mệt thì ở giữa hư không, riêng thấy có hoa đốm lăng xăng và có tất cả những tướng giả dối lộn xộn; nên biết sắc ấm cũng lại như vậy.</p>
    <p>A Nan, các hoa đốm lăng xăng ấy, không phải từ hư không mà đến, không phải từ con mắt mà ra. Thật vậy, A Nan, nếu từ hư không mà đến, thì đã từ hư không mà đến, rồi phải trở vào hư không; mà đã có ra có vào, thì không phải là hư không nữa. Hư không, nếu lại không phải là hư không, thì tự nhiên không thể dung nạp hoa đốm sinh diệt trong ấy, như thân thể ông A Nan, không dung nạp được một ông A Nan nữa.</p>
    <p>Nếu hoa đốm từ con mắt mà ra, thì đã từ con mắt mà ra, rồi phải trở vào con mắt; lại cái tính hoa đốm ấy đã từ con mắt mà ra, thì lẽ ra phải có thấy. Nếu như có thấy thì khi đi ra, đã làm hoa đốm giữa hư không, đến khi xoay về, phải thấy được con mắt. Nếu không có thấy, thì khi đi ra đã làm mờ hư không, đến khi trở về phải làm mờ con mắt. Lại như thế, khi thấy hoa đốm, lẽ ra con mắt không mờ, làm sao, chỉ khi thấy hư không trong suốt, thì mới gọi là con mắt trong sáng? Vậy nên biết rằng sắc ấm là giả dối, vốn không phải tính nhân duyên, không phải tính tự nhiên”.</p>
    <p><em>Chi 2- Thu thụ ấm.</em></p>
    <p>“A Nan, ví như có người tay chân yên ổn, trăm vóc điều hòa, bỗng như quên mình, không có gì là trái là thuận; người ấy không lý do gì, lấy hai bàn tay xoa nhau giữa hư không, thì nơi hai bàn tay giả dối sinh ra những cảm xúc trơn, rít, lạnh, nóng. Nên biết thụ ấm cũng lại như vậy.</p>
    <p>A Nan, các cảm xúc giả dối kia, không phải từ hư không mà đến, không phải từ bàn tay mà ra. Thật vậy, A Nan, nếu từ hư không mà đến, thì đã sinh cảm xúc nơi bàn tay, sao lại không sinh cảm xúc nơi thân thể, không lẽ hư không lại biết lựa chỗ sinh ra cảm xúc. Nếu như từ bàn tay mà ra, thì lẽ ra không cần hai bàn tay phải hợp lại. Lại đã từ bàn tay mà ra, thì khi bàn tay hợp lại, biết có cảm xúc, đến khi bàn tay rời ra, thì cảm xúc phải chạy vào, và xương tuỷ cánh tay, lẽ ra phải biết đường vào của cảm xúc; rồi lại phải có tâm hay biết, biết ra, biết vào, và phải có một vật đi lại trong thân, sao lại phải chờ đến hai tay hợp lại mới gọi là cảm xúc. Vậy nên biết rằng thụ ấm là giả dối, vốn không phải tính nhân duyên, không phải tính tự nhiên”.</p>
    <p><em>Chi 3- Thu tưởng ấm.</em></p>
    <p>“A Nan, ví như có người, khi nghe nói đến quả mơ chua thì trong miệng có nước bọt chảy ra; khi nghĩ đến đứng trên dốc cao thì lòng bàn chân ghê rợn. Nên biết tưởng ấm cũng lại như vậy.</p>
    <p>A Nan, câu chuyện mơ chua như thế, không phải do quả mơ sinh ra, không phải do cái miệng mà vào. Thật vậy, A Nan, nếu do quả mơ sinh ra, thì quả mơ tự nói lấy, sao phải đợi người ta nói; nếu do cái miệng mà vào, thì lẽ ra cái miệng tự nghe lấy, cần gì đến lỗ tai; nếu riêng mình lỗ tai nghe, thì nước bọt kia, sao không từ lỗ tai chảy ra. Câu chuyện nghĩ đến đứng trên dốc cao cũng giống như vậy. Vậy nên biết rằng tưởng ấm là giả dối, vốn không phải tính nhân duyên, không phải tính tự nhiên”.</p>
    <p><em>Chi 4- Thu hành ấm.</em></p>
    <p>“A Nan, ví như dòng nước dốc, sóng mòi nối nhau, lớp trước lớp sau, không vượt khỏi nhau. Nên biết hành ấm cũng lại như vậy.</p>
    <p>A Nan, dòng nước như vậy không nhân hư không mà sinh, không nhân nước mà có, không phải tính nước, cũng không ra ngoài hư không và nước. Thật vậy, A Nan, nếu nhân hư không mà sinh, thì cả thập phương hư không vô cùng tận, phải thành dòng nước vô cùng tận và tự nhiên thế giới đều bị chìm đắm cả. Nếu nhân nước mà có, thì dòng nước dốc ấy bản tính lẽ ra không phải là nước nữa và hiện nay, đã có thể chỉ ra hai tướng của nước và của dòng nước khác nhau. Nếu dòng nước dốc tức là tính nước thì khi nước đứng lại, lẽ ra không phải là nước nữa; nếu ra ngoài hư không và nước thì không có cái gì ở ngoài hư không, và ngoài nước ra, không thể có dòng nước. Vậy nên biết rằng hành ấm là giả dối, vốn không phải tính nhân duyên, không phải tính tự nhiên”.</p>
    <p><em>Chi 5- Thu thức ấm.</em></p>
    <p>“A Nan, ví như có người lấy bình tần già, bịt cả hai lỗ, rồi vác đầy bình hư không, đi xa nghìn dặm, đem cho nước khác. Nên biết thức ấm cũng lại như vậy.</p>
    <p>A Nan, cái hư không đó, không phải đến từ phương kia, cũng không phải đưa vào phương này. Thật vậy, A Nan, nếu đến từ phương kia, thì trong cái bình đã đựng hư không đem đi, ở chỗ cũ cái bình phải thiếu hư không; nếu đưa vào phương nầy, thì khi mở miệng bình trút ra, phải thấy hư không ra. Vậy nên biết rằng thức ấm là giả dối, vốn không phải tính nhân duyên, không phải tính tự nhiên”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><strong>Chi 1- Thu sắc ấm.</strong></p>
      <p><em>Trong đoạn này, Phật chỉ rõ bản tính của 5 ấm là sắc, thụ, tưởng, hành, thức, đều là tâm tính chân như nhiệm mầu. Phật ví dụ sắc ấm như hoa đốm giữa hư không. Một người có con mắt tốt, trông giữa hư không, không thấy gì cả; nếu cứ ngó chăm chăm, không chớp mắt, thì vì ngó chăm mãi sinh ra mỏi mệt, người đó lại thấy giữa hư không có hoa đốm.</em></p>
      <p><em>Hoa đốm đó không phải từ hư không mà đến, cũng không phải từ con mắt mà ra. Vì nếu từ hư không mà đến thì rồi phải trở vào hư không và nếu có vật ra vào, thì hư không không thành hư không nữa. Còn nếu từ con mắt mà ra, thì rồi phải trở vào con mắt. Nếu hoa đốm từ con mắt mà ra và lại thấy được, thì khi trở về phải thấy con mắt; còn nếu như hoa đốm không thấy được, thì khi đi ra đã làm mờ hư không, đến khi trở về, phải làm mờ con mắt. Lại nếu như thế thì con mắt thấy hoa đốm phải sáng tỏ hơn con mắt thường.</em></p>
      <p><em>So sánh thì biết tất cả hình tướng sự vật đều do nhận thức sai lầm biến hiện ra; giả dối không thật, không phải nhân duyên, không phải tự nhiên; chúng ta không rõ như thế nên bị hình tướng ngăn che, không nhận được tâm tính, đó là sắc ấm. Nếu chúng ta nhận được sắc tướng như bóng trong gương, nhận được các tiếng như tiếng ù trong tai, thì toàn thể sắc ấm, vốn là tâm tính chân như nhiệm mầu, không có gì ngăn che cả.</em></p>
      <p><strong>Chi 2- Thu thụ ấm.</strong></p>
      <p><em>Phật ví dụ thụ ấm như có người lấy hai bàn tay xoa nhau giữa hư không, thì nơi hai bàn tay, giả dối sinh ra có nhiều cảm xúc: trơn, rít, lạnh, nóng, v.v… Các cảm xúc đó không phải do hư không mà đến, cũng không phải từ bàn tay mà ra; nó là giả dối, không phải nhân duyên, cũng không phải tự nhiên. Chúng sinh nơi một tâm tính chia ra có thân, có cảnh, thân đối với cảnh, cảnh đối với thân, thành ra có cảm giác sáng, tối, động, tĩnh, thơm, thối, chua, ngọt, lạnh, nóng, có, không, v.v…, nào khác gì người lấy hai bàn tay xoa nhau. Nếu nhận biết được thân cũng là tâm tính, cảnh cũng là tâm tính, thì tất cả cảm giác đều là giả dối, thật chất vốn là tâm tính chân như nhiệm mầu.</em></p>
      <p><strong>Chi 3- Thu tưởng ấm.</strong></p>
      <p><em>Phật ví dụ tưởng ấm như có người, khi nghe nói đến quả mơ chua thì trong miệng có nước bọt chảy ra, hay khi nghĩ đến đứng trên dốc cao thì lòng bàn chân ghê rợn.</em></p>
      <p><em>Qua những ví dụ của Phật, chúng ta nhận thấy tác động của danh tướng đối với tâm không phải là ít. Chỉ nghe nói quả mơ, rồi tưởng tượng ra có quả mơ, tưởng tượng mình đương ăn quả mơ và quả mơ chua quá nên nước bọt mới chảy ra. Xét cho kỹ thì tại sao, khi lỗ tai nghe nói quả mơ mà trong miệng lại chảy ra nước bọt? Người ta thường ngày đặt tên cho các sự vật để giao thiệp với nhau, rồi lại nương theo những tên gọi mà tưởng tượng ra sự vật, sinh ra lòng tham lam, tìm kiếm, đến nỗi vì những danh tướng giả dối, nào là danh, là lợi, nào là mình, là người, mà gây lắm điều tội ác. Biết được những điều tưởng tượng danh tướng là giả dối, không phải tính nhân duyên, không phải tính tự nhiên thì mới rõ thật chất của nó là tâm tính chân như nhiệm mầu.</em></p>
      <p><strong>Chi 4- Thu hành ấm.</strong></p>
      <p><em>Phật ví dụ hành ấm như một dòng nước dốc, lớp nước trước, lớp nước sau, nối nhau không dứt. Luồng tâm niệm của chúng ta, thật như một vòi nước hay như một ngọn đèn, do lớp trước, lớp sau nối nhau không hở, nên giống như là có tự thể, sự thật thì vẫn thay đổi mãi mãi. Hình tướng tâm niệm sinh diệt, không phải do pháp giới tính chân như thường trụ bất diệt sinh ra, không phải là bản tính của tự tâm, nhưng cũng không ra ngoài tự tâm và pháp giới tính. Tâm niệm trong lúc giả dối sinh ra, thật không có gì đáng gọi là sinh; trong lúc giả dối diệt mất, thật không có gì đáng gọi là diệt; nên thật chất vốn là tâm tính chân như nhiệm mầu.</em></p>
      <p><strong>Chi 5- Thu thức ấm.</strong></p>
      <p><em>Phật ví dụ thức ấm như một người lấy một cái bình, hình dáng như con chim, bịt cả hai lỗ, vác đầy hư không, đi xa nghìn dặm, đem cho nước khác. Chúng sanh thấy có cái ta, nên trong tiềm thức luôn luôn có tập quán nhận cái ta khác với mọi sự mọi vật; cho đến trong lúc chết, cũng bo bo giữ cái ta đến cùng, nên tiềm thức ôm mãi cái tập quán nhận có cái ta ấy, đưa từ thân này sang thân khác. Nhưng thức tâm cùng khắp mười phương, không hề đi đâu; còn cái ta chỉ là danh tướng giả dối, không hề thật có, thế mà cứ mê lầm, nên phải luân hồi mãi mãi trong lục đạo. Nhận biết cái ta là không thật có, thì cái luồng tâm niệm tiềm tàng chỉ là huyễn hóa, giả dối, làm sống thân nầy, rồi làm sống thân khác, rõ ràng không phải nhân duyên, không phải tự nhiên và thật chất vốn là tâm tính chân như nhiệm mầu.</em></p>
    </div>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-kinh-thu-lang-nghiem-luoc-giang-bai-10-tom-thu-bon-khoa-va-nam-am',
  slug: 'bai-10-tom-thu-bon-khoa-va-nam-am',
  title: 'Mục VI (phần 1): Tóm thu bốn khoa và Năm ấm',
  type: 'article',
  status: 'published',
  order: 5,
  createdAt: '2026-12-17',
  updatedAt: '2026-12-17',
  learningMethods: [
    {
      type: 'reading',
      label: 'Bản đọc',
      icon: 'mdi:book-open-page-variant',
      readingContent,
      tableOfContents: [
        { id: 'muc-vi-tom-thu-bon-khoa-va-bay-dai-ve-nhu-lai-tang-de-phat-khoi-cho-chan', label: 'Mục VI: Tóm thu bốn khoa và bảy đại về Như Lai Tạng để phát khởi chỗ chân ngộ' },
        { id: 'doan-i-tom-thu', label: 'Đoạn I — Tóm thu', indent: 1 },
        { id: 'doan-ii-thu-nam-am-la-sac-thu-tuong-hanh-thuc', label: 'Đoạn II — Thu năm ấm là sắc, thụ, tưởng, hành, thức', indent: 1 },
      ],
    },
  ],
}

export default lesson
