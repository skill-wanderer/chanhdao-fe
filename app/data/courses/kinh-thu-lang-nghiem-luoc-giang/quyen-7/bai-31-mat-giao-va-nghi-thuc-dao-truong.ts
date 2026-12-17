import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <h2 id="muc-iii-phat-khai-thi-ve-mat-giao-tham-giup-cho-nhung-nguoi-tu-hanh">Mục III: Phật khai thị về mật giáo, thầm giúp cho những người tu hành</h2>
    <p>“A Nan, ông hỏi cách nhiếp trì tâm niệm, thì tôi đã nói rằng: Người muốn vào Tam ma đề, tu học pháp môn nhiệm mầu, cầu đạo Bồ Tát, trước hết cần giữ 4 thứ luật nghi đó trong sáng như giá, như sương, tự không thể sinh ra được tất cả nhành lá: ba ý nghiệp, bốn khẩu nghiệp ác chắc không còn có nhân mà sinh được. A Nan, nếu giữ 4 việc như vậy không thiếu sót, thì tâm còn không duyên với sắc, hương, vị, xúc, tất cả ma sự làm sao mà phát sinh được. Nếu có tập khí cũ không thể diệt trừ, ông dạy người đó nhất tâm tụng thần chú vô thượng “Phật đỉnh quang minh ma ha tát đát đa bát đát ra” của tôi, đó là cái tâm chú do Vô vi tâm Phật của Vô kiến đỉnh tướng Như Lai, từ nơi đỉnh hiện ra, ngồi trên hoa sen báu mà nói.</p>
    <p>“Vả lại, ông cùng nàng Ma Đăng Già, do nhân duyên nhiều kiếp đời trước thành tập khí ân ái, không phải một đời hay là một kiếp; song, một phen tôi tuyên dương thần chú, thì nàng Ma Đăng Già thoát khỏi hẳn lòng yêu, thành quả A La Hán. Nàng kia, còn là dâm nữ, không có tâm tu hành, do sức thần chú giúp, cũng mau chứng quả vô học; thế thì bọn ông, những hàng Thanh Văn trong Hội nầy, cầu Tối thượng thừa, thì quyết định sẽ thành Phật, cũng ví như bụi bay gặp gió thuận, có khó khăn gì?</p>
    <p>Nếu có người, trong đời mạt pháp, muốn ngồi đạo trường tu hành, trước hết phải giữ cấm giới Tỷ Khưu thanh tịnh và cần phải lựa chọn những vị Sa Môn giữ giới thanh tịnh bậc nhất để làm thầy mình; nếu không gặp được tăng chúng thật thanh tịnh, thì giới luật nghi chắc không thành tựu được. Sau khi giới được thành tựu rồi, người đó đắp y mới, sạch sẽ, đốt hương, ở riêng một mình, tụng thần chú, do tâm Phật nói, một trăm tám biến; về sau, kết giới dựng lập đạo trường, cầu các đức vô thượng Như Lai, hiện ở trong các cõi nước mười phương, phóng hào quang đại bi đến rọi nơi đỉnh đầu mình.</p>
    <p>A Nan, những hàng thanh tịnh Tỷ Khưu, hoặc Tỷ Khưu Ni, hoặc bạch y đàn việt như vậy, trong đời mạt pháp, tâm diệt được tham dâm, giữ giới thanh tịnh của Phật, ở trong đạo trường, phát nguyện Bồ Tát, khi ra, khi vào, khi tắm, khi rửa, cả trong sáu thời đều hành đạo như vậy, không ngủ, đến ba lần bảy ngày, thì tôi tự hiện thân đến trước người ấy, xoa đỉnh an ủi, khiến cho khai ngộ”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Phật giáo có Hiển giáo và Mật giáo; Hiển giáo chỉ dạy đạo lý rành mạch, để cho các hàng đệ tử tự mình rõ được phương pháp huân tập tự tâm, diệt trừ các sự mê lầm và được giác ngộ. Song, đối với những người không thể học hiểu được Hiển giáo, mà lại có lòng tin chắc chắn đối với đạo Phật, thì có thể tu học Mật giáo. Mật giáo dạy những câu thần chú, mỗi câu đều có những hiệu quả nhất định; nếu người tu hành muốn được hiệu quả gì và tụng trì câu chú thích hợp, thì cũng có thể được hiệu quả mong muốn. Như muốn quy y, thì tụng trì chú Tam quy, muốn khẩu nghiệp được thanh tịnh, thì tụng trì chú Tịnh khẩu nghiệp v.v… Những câu chú nầy, thường để nguyên văn tiếng Phạn, không dịch, nhưng không phải hoàn toàn không có nghĩa. Các thầy về Mật tông, khi truyền chú, thường có giải thích ý nghĩa, để cho người tụng trì có thể miệng đọc chú, tay bắt ấn, ý quán tưởng; đó là Tam mật gia trì. Chỉ vì những câu chú, lời thì vắn, nghĩa thì rộng, nên không thể phiên dịch được mà thôi. Câu chú Thủ Lăng Nghiêm, gọi tên là Ma ha tát đát đa bát đát ra, có thể dịch là Đại bạch tán cái. Đại là lớn, chỉ cho cái thể rộng lớn, cái tướng rộng lớn, cái dụng rộng lớn của bản lai tự tính. Bạch là trắng, nghĩa là trong sạch, không bị hai chướng nhiễm ô. Tán cái là tàn lọng, có ý nghĩa là tự che chở cho mình và che chở cho tất cả chúng sinh, khỏi các sự khổ não. “Đại” tiêu biểu cho bản tính chân như, “Bạch” tiêu biểu cho trí tuệ, cho giải thoát, cho nhất thiết trí, “Tán cái” tiêu biểu cho từ bi, cho nhất thiết chủng trí v.v… Như thế, khi tụng chú Ma ha tát đát đa bát đát ra, thì trong ý phải quán Nhất chân như tâm, Tự tính thanh tịnh tâm và Diệu dụng từ bi phổ độ chúng sinh. Quán được như thế, thì tất cả nghiệp chướng thảy đều tiêu tan và quyết định không thể còn có ma sự được. Những câu chú lại còn là mật lệnh của chư Phật, kêu gọi các vị Kim Cương Tạng Vương Bồ Tát và các vị Hộ Pháp thiện thần giúp đỡ và gìn giữ những người tu học.</em></p>
      <p><em>Chú Lăng Nghiêm biểu hiện toàn thể toàn dụng của tự tâm, nên gọi là tâm chú. Tâm chú này có hiệu quả rất lớn, khi người trì tụng phát tâm cân xứng với thần chú nghĩa, nghĩa là cân xứng với bản lai tự tính.</em></p>
      <p><em>Muốn phát tâm được như thế, trước hết phải cần giữ giới luật cho thanh tịnh. Vì vậy, mà Phật đã dạy bốn điều quyết định trước kia là, thân tâm quyết định không phạm những giới căn bản là sát, đạo, dâm, vọng. Phật dạy cái tâm không dâm, cái tâm không sát v.v… lại dạy phải lấy trực tâm làm đạo trường, là vì, nếu pháp môn một đường, tâm niệm một ngã, thì không thể có kết quả được.</em></p>
      <p><em>Vậy, tu theo Mật giáo, không phải chỉ đọc thuộc câu chú là đủ, mà còn phải phát lòng tin chắc chắn, tin ở công đức Tam Bảo, tin ở bản lai tự tính, tin ở khả năng diệt trừ phiền não mê lầm, chứng quả Bồ đề; người tin được như thế, thì dầu không thấu hiểu sâu sắc đạo lý nhiệm mầu của Phật, cũng có thể thành Phật được.</em></p>
    </div>
    <h2 id="muc-iv-khai-thi-nhung-phap-tac-lap-dao-truong-tu-tri">Mục IV: Khai thị những pháp tắc lập đạo trường tu trì</h2>
    <h3 id="doan-i-ong-a-nan-xin-hoi-ve-quy-tac-dao-truong">Đoạn I — Ông A Nan xin hỏi về quy tắc đạo trường</h3>
    <p>Ông A Nan bạch Phật rằng: “Thưa Thế Tôn, tôi nhớ lời từ bi dạy bảo vô thượng của đức Như Lai, tâm đã khai ngộ, tự biết con đường tu chứng thành quả vô học, song, những người tu hành, trong đời mạt pháp, muốn lập đạo trường, cần kết giới thế nào, cho hợp với quy tắc thanh tịnh của chư Phật Thế Tôn?”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Ông A Nan nhờ Phật dạy bảo, tâm đã khai ngộ, tự mình đã biết con đường tu chứng Phật đạo, dầu không vào đạo trường và không trì chú, cũng chắc chắn sẽ thành Phật, không có nghi hoặc, nhưng vì lòng thương xót những người tu hành trong đời mạt pháp, chưa biết phương pháp huân tập đúng đắn, nên thỉnh cầu Phật dạy cho những quy tắc lập ra đạo trường và kết giới tu trì.</em></p>
    </div>
    <h3 id="doan-ii-khai-thi-nghi-thuc-dao-truong">Đoạn II — Khai thị nghi thức đạo trường</h3>
    <p>Phật bảo ông A Nan: “Nếu người trong đời mạt pháp, muốn lập đạo trường, trước hết, phải lấy phân con đại lực bạch ngưu ở núi Tuyết Sơn. Bạch ngưu nầy, ăn cỏ thơm ngon tốt trong núi và chỉ uống nước trong trên núi Tuyết Sơn, nên cái phân mịn màng; nên lấy cái phân nó, hòa hợp với hương chiên đàn để quét trên mặt đất. Nếu không phải ở Tuyết Sơn, thì phân bạch ngưu hôi nhớp, không thể trát đất được. Vậy thì, phải riêng ở nơi bình nguyên, đào bỏ các lớp đất trên mặt, lấy thứ đất vàng từ 5 thước trở xuống; rồi lấy 10 thứ hương là chiên đàn, trầm thủy, tô hợp, huân lục, uất kim, bạch giao, thanh mộc, linh lăng, cam tùng và kê thiệt, nghiền rây thành bột, trộn với đất ấy thành bùn, để trát trên mặt đất đạo trường, mỗi bề 1 trượng 6, thành cái đàn bát giác. Giữa trung tâm đàn, an trí một hoa sen làm bằng vàng, bạc, đồng, cây, giữa hoa để một cái bát, trong bát đựng trước nước mù sương tháng Tám và trong nước ấy tùy ý cắm các hoa lá hiện có. Rồi lấy 8 cái gương tròn, mỗi cái để một phía, chung quanh hoa sen và bát hoa. Bên ngoài những gương ấy, an trí 16 hoa sen và giữa các hoa sen để 16 lư hương cho trang hoàng. Trong lư hương đốt toàn hương trầm thủy, không cho thấy lửa. Lấy sữa bạch ngưu để trong 16 khí mãnh; lấy sữa làm bánh nướng và các thứ đường cát, bánh rán, bột sữa, tô hộp, mứt gừng, mật ong, bơ tốt, mật tốt, mỗi thứ 16 khí mãnh, đặt ở ngoài hoa sen và quanh vòng hoa sen; để cúng dâng cho Phật và các vị Đại Bồ Tát.</p>
    <p>Trong mỗi thời ăn cơm và ở giữa đêm, lấy nửa thăng mật và 3 cáp bơ, trước đàn để riêng một lư lửa nhỏ; lấy hương đâu lâu bà, nấu lấy nước thơm, rửa than cho sạch; rồi đốt than đỏ hồng trong lư và rót mật bơ vào, đốt cho hết khói để cúng dường chư Phật, Bồ Tát.</p>
    <p>Ở 4 phía ngoài, treo khắp phan và hoa; ở trong phòng đàn, an trí hình tượng hiện có của thập phương Như Lai và các vị Bồ Tát nơi 4 vách. Nên ở chính giữa để hình tượng Phật Lô Xá Na, Phật Thích Ca, Phật Di Lặc, Phật A Xơ, Phật Di Đà và các hình tượng đại biến hóa của Ngài Quán Âm, lại thêm, hình tượng các vị Kim Cương Tạng Bồ Tát để ở hai bên; những tượng của Đế Thích, Phạm Vương, Ô Sô Sắt Ma, Lam Địa Ca, Quân Trà Ly, Tỳ Câu Chi và Tứ Thiên Vương, Tần Na, Dạ Ca, v.v… treo ở hai bên cửa; lại lấy 8 cái gương treo úp trên hư không, mặt gương nầy đối chiếu với 8 gương trước, đã để trong đàn tràng, làm cho các hình ảnh lồng nhau nhiều lớp”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Phật dạy nghi thức thành lập đạo trường rất là rõ ràng; nghi thức ấy tuy là sự, nhưng vẫn tượng trưng cho lý, như hoa sen, tượng trưng cho nhân quả đồng thời, gương tròn, tượng trưng cho đại viên kính trí, bóng trong gương lồng nhau nhiều lớp, tượng trưng cho pháp giới duyên khởi trùng trùng vô tận v.v…</em></p>
    </div>
    <h3 id="doan-iii-khai-thi-tu-tri-duoc-chung">Đoạn III — Khai thị tu trì được chứng</h3>
    <p>“Trong tuần 7 ngày đầu, chí thành đảnh lễ danh hiệu thập phương Như Lai, các vị Đại Bồ Tát và A La Hán, thường trong 6 thời tụng chú đi quanh đàn, chí tâm hành đạo, một thời thường là 108 biến. Trong tuần 7 ngày thứ 2, một mặt chuyên tâm phát nguyện Bồ Tát, tâm không gián đoạn; trong luật nghi đạo, ta đã có chỉ dạy về nguyện. Trong tuần 7 ngày thứ 3, trong cả 12 thời, một mặt trì chú Bát đát ra của Phật; đến ngày thứ 7, thì thấy thập phương Như Lai một thời xuất hiện, trong chỗ ánh sáng các mặt gương giao xen và được Phật xoa đỉnh. Rồi, liền ở nơi đạo trường đó, tu phép Tam ma đề, có thể khiến cho những người tu học như vậy, trong đời mạt pháp, thân tâm được sáng suốt, trong sạch như ngọc lưu ly.</p>
    <p>A Nan, nếu trong các thầy truyền giới cho vị Tỷ Khưu ấy, hay trong 10 vị Tỷ Khưu đồng hội, có một người giới hạnh không thanh tịnh, thì những đạo trường như thế, phần nhiều là không thành tựu.</p>
    <p>Từ sau 3 tuần 7 ngày, ngồi nghiêm chỉnh an cư, trải qua một trăm ngày, thì những người có lợi căn, không rời khỏi chỗ ngồi, đã được quả Tu Đà Hoàn; dầu cho nơi thân tâm thánh quả chưa thành, nhưng đã quyết định tự biết sẽ thành Phật, không sai chạy. Ông hỏi về đạo trường, thì cách dựng lập như vậy”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Trong đoạn 3, Phật dạy phương pháp hành trì trong đàn, suốt ba tuần bảy ngày, rồi chính ở nơi đạo trường, tu phép như huyễn Tam ma đề, thì hiệu quả rất mau chóng và rất to lớn, nghĩa là, chỉ trong 100 ngày, những vị lợi căn đã chứng được quả Tu Đà Hoàn, tức là đã siêu phàm nhập thánh. Điều cốt yếu, là những người tu hành trong đạo trường phải thiết thật được giới, do đã thụ giới với các vị giới sư thanh tịnh và trong các vị đồng tu ở đạo trường, vị nào cũng giữ giới thanh tịnh, thì sự nghiệp tu trì mới có kết quả.</em></p>
    </div>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-kinh-thu-lang-nghiem-luoc-giang-bai-31-mat-giao-va-nghi-thuc-dao-truong',
  slug: 'bai-31-mat-giao-va-nghi-thuc-dao-truong',
  title: 'Chương III · Mục III & IV: Mật giáo và nghi thức đạo trường',
  type: 'article',
  status: 'published',
  order: 1,
  createdAt: '2026-12-17',
  updatedAt: '2026-12-17',
  learningMethods: [
    {
      type: 'reading',
      label: 'Bản đọc',
      icon: 'mdi:book-open-page-variant',
      readingContent,
      tableOfContents: [
        { id: 'muc-iii-phat-khai-thi-ve-mat-giao-tham-giup-cho-nhung-nguoi-tu-hanh', label: 'Mục III: Phật khai thị về mật giáo, thầm giúp cho những người tu hành' },
        { id: 'muc-iv-khai-thi-nhung-phap-tac-lap-dao-truong-tu-tri', label: 'Mục IV: Khai thị những pháp tắc lập đạo trường tu trì' },
        { id: 'doan-i-ong-a-nan-xin-hoi-ve-quy-tac-dao-truong', label: 'Đoạn I — Ông A Nan xin hỏi về quy tắc đạo trường', indent: 1 },
        { id: 'doan-ii-khai-thi-nghi-thuc-dao-truong', label: 'Đoạn II — Khai thị nghi thức đạo trường', indent: 1 },
        { id: 'doan-iii-khai-thi-tu-tri-duoc-chung', label: 'Đoạn III — Khai thị tu trì được chứng', indent: 1 },
      ],
    },
  ],
}

export default lesson
