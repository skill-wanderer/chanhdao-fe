import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <h2 id="muc-iv-gan-hoi-dai-chung-ve-vien-thong">Mục IV: Gạn hỏi đại chúng về Viên Thông</h2>
    <h3 id="doan-i-trinh-bay-cho-ngo-xin-chi-day-can-tinh-vien-thong">Đoạn I — Trình bày chỗ ngộ, xin chỉ dạy căn tính Viên Thông</h3>
    <p>Ông A Nan và cả đại chúng, nhờ Phật khai thị, tuệ nhãn được viên dung thông suốt, không còn điều gì nghi hoặc, đồng thời chắp tay, đảnh lễ nơi hai chân mà bạch Phật rằng: “Ngày nay, chúng tôi thân tâm sáng suốt, chóng được vô ngại; song tuy ngộ được cái nghĩa một và sáu đều không còn, nhưng còn chưa rõ căn tính bản lai viên thông. Thưa Thế Tôn, chúng tôi xiêu giạt bơ vơ nhiều kiếp, ngờ đâu lại được dự vào dòng giống của Phật, như đứa con mất sữa, bỗng nhiên gặp được từ mẫu. Nếu nhân cơ hội nầy mà được thành đạo, chỗ bản ngộ phù hợp với đạo lý vi diệu đã được nghe, thì cùng với những người chưa nghe, không có sai khác. Xin Phật rủ lòng đại bi ban cho chúng tôi những pháp bí mật trang nghiêm; thành tựu lời chỉ dạy cuối cùng của Như Lai”. Nói lời ấy rồi, năm vóc gieo xuống đất, lui về an trụ nơi cơ cảm sâu nhiệm, trông mong Phật tâm truyền cho.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Ông A Nan và cả đại chúng, nhờ Phật khai thị, trí tuệ được viên thông, không còn nghi hoặc, nhưng còn chưa rõ trong sáu căn; căn nào thích hợp hơn hết với căn cơ của đại chúng và tất cả chúng sinh ở cõi Sa Bà, nên cầu Phật chỉ dạy những phương tiện nhiệm mầu nhất để hóa độ quần sinh, trang nghiêm quốc độ. Ông A Nan đã ngộ được pháp giới tính như như bình đẳng, nên đã nhận rõ đến khi thành đạo, giác ngộ bản tính, thì bản tính ấy, bình đẳng với bản tính tất cả chúng sinh, không có thêm bớt, không có sai khác. Ông A Nan đã giác ngộ được pháp giới tính bất tư nghì, tuyệt đường phô bày, ra ngoài đối đãi, nên trông mong Phật lấy tâm mà truyền tâm, để cho sự giác ngộ được thêm viên mãn.</em></p>
    </div>
    <h3 id="doan-ii-gan-hoi-trong-dai-chung">Đoạn II — Gạn hỏi trong đại chúng</h3>
    <p>Khi bấy giờ, đức Thế Tôn bảo khắp các vị Đại Bồ Tát và các vị lậu tận Đại A La Hán trong chúng rằng: “Các ông là những vị Bồ Tát và A La Hán sinh trưởng trong Phật pháp, đã chứng quả vô học, nay tôi hỏi các ông: Trong lúc ban đầu mới phát tâm, trong thập bát giới, ngộ được viên thông ở giới nào và do phương tiện gì được Tam ma đề?’’.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Để chỉ rõ căn nào là thích hợp hơn, Phật bảo các vị Đại Bồ Tát và các vị Đại A La Hán trong chúng trình bày đường lối tu tập của mình, từ lúc mới phát tâm cho đến khi được thành chính quả. Đại Bồ Tát là các vị đã chứng được thường trụ pháp thân, vào Kim Cương địa, Đại A La Hán là các vị A La Hán Đại thừa đã diệt trừ ngã chấp và pháp chấp, lên Đệ bát địa. Các vị đều trình bày đã giác ngộ tính viên thông ở giới nào để cho đại chúng thấy rõ trong thập bát giới, tu về giới nào cũng có thể được viên thông cả, nhưng đồng thời cũng để cho đại chúng thấy rõ chỗ khó, chỗ dễ, lựa chọn đường tu cho đúng với căn cơ của mình. Trong lúc trình bày, các vị thường nói đến hai chữ viên thông. Viên thông nghĩa là viên mãn, dung hòa, thông suốt vào diệu chân như tính, nói một cách khác là từng phần chứng nhập tâm tính, chứng nhập pháp giới tính.</em></p>
    </div>
    <h3 id="doan-iii-vien-thong-ve-thanh-tran">Đoạn III — Viên Thông về thanh trần</h3>
    <p>Bọn ông Kiều Trần Na, năm vị Tỷ Khưu, liền từ chỗ ngồi đứng dậy, đảnh lễ nơi chân Phật mà bạch Phật rằng: “Ở Lộc Uyển và ở Kê Viên, chúng tôi được xem thấy đức Như Lai khi mới thành đạo. Chúng tôi do tiếng nói của Phật, tỏ ngộ được Tứ đế. Phật hỏi trong hàng Tỷ Khưu, thì trước tiên tôi thưa đã hiểu. Như Lai ấn chứng cho tôi cái tên là A Nhã Đa. Đi sâu vào bản tính nhiệm mầu, thì âm thanh thật là viên dung; tôi do âm thanh mà được quả A La Hán. Phật hỏi về viên thông, như chỗ chứng của tôi, thì do âm thanh là hơn cả”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Ông Kiều Trần Na là một trong năm vị Tỷ Khưu được nghe Phật thuyết pháp lần đầu tiên tại Lộc Uyển. Ông được nghe Phật dạy về Tứ đế, bảo thế nầy là khổ, cần phải biết; thế này là tập, nguyên nhân của khổ, cần phải đoạn; thế nầy là diệt, trừ hết các khổ, cần phải chứng; thế này là đạo, đường tu diệt trừ các khổ, cần phải tu. Bọn ông Kiều Trần Na nhân tiếng nói của Phật mà ngộ đạo. Ông lại quán các âm thanh đều duyên khởi như huyễn, không có tự tính, thật chất là tính diệu chân như, nên chứng được tính viên thông nơi thanh trần, thành quả A La Hán.</em></p>
    </div>
    <h3 id="doan-iv-vien-thong-ve-sac-tran">Đoạn IV — Viên Thông về sắc trần</h3>
    <p>Ông Ưu Ba Ni Sa Đà liền từ chỗ ngồi đứng dậy, đảnh lễ nơi chân Phật mà bạch Phật rằng: “Tôi cũng được thấy Phật trong lúc mới thành đạo; tôi quán tướng bất tịnh, sinh lòng nhàm chán rời bỏ tột bậc, ngộ cái tính của các sắc, từ tướng bất tịnh đến tướng xương trắng, tướng vi trần, rồi tan về hư không; cả hai cái không và cái sắc đều không, thành đạo vô học. Đức Như Lai ấn chứng cho tôi cái tên là Ni Sa Đà; sắc của trần cảnh đã hết, sắc của tính diệu được mật viên. Tôi do sắc tướng mà chứng quả A La Hán. Phật hỏi về viên thông, như chỗ chứng của tôi, thì do sắc trần là hơn cả”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Ông Ưu Ba Ni Sa Đà tu phép quán bất tịnh, quán thân thể con người nhơ nhớp không có gì đáng ưa thích. Ông quán cái thân ấy, bên ngoài đầy mồ hôi ghét bẩn, bên trong chứa đựng những đồ ô uế, đến khi chết rồi, thì trương phình hôi thối, tan rã ra nước, chỉ còn xương trắng; xương trắng mục nát ra bụi, gặp luồng gió tan mất trong hư không, không còn gì cả. Ông quán cái sắc thân đã thành hư không, thì cái đối đãi giữa sắc và không cũng không còn, vì ngoài sắc thì không có không, ngoài không thì không có sắc, do đó, nhận được sắc và không không phải hai, sắc và không đều duyên khởi như huyễn, không có tự tính và chứng nhập tính viên thông, thành quả A La Hán.</em></p>
    </div>
    <h3 id="doan-v-vien-thong-ve-huong-tran">Đoạn V — Viên Thông về hương trần</h3>
    <p>Ông Hương Nghiêm đồng tử liền từ chỗ ngồi đứng dậy, đảnh lễ nơi chân Phật mà bạch Phật rằng: “Tôi nghe đức Như Lai dạy tôi quan sát chín chắn các tướng hữu vi. Khi ấy tôi từ giã Phật, đầu hôm về tĩnh tọa trong nhà thanh trai, thấy các Tỷ Khưu đốt hương trầm thủy, hơi hương vẳng lặng bay vào trong mũi tôi. Tôi quán cái hơi ấy, không phải là cây, không phải là không, không phải là khói, không phải là lửa, đi ra không dính vào đâu, đến nơi cũng không do đâu; do đó, ý niệm phân biệt tiêu diệt, phát minh tính vô lậu. Đức Như Lai ấn chứng cho tôi cái hiệu là Hương Nghiêm. Tướng hương tiền trần bỗng diệt, thì diệu tính của hương là mật viên. Tôi do hương nghiêm mà chứng quả A La Hán. Phật hỏi về viên thông, như chỗ chứng của tôi, thì do hương trần là hơn cả”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Ngài Hương Nghiêm đồng tử trình bày chỗ giác ngộ về hương trần. Trong lúc Ngài tịnh tọa, quán các pháp thế gian đều duyên sinh như huyễn, thì các vị Tỷ Khưu đốt hương trầm thủy; hơi hương bay đến nơi Ngài; Ngài quán cái mùi hương ấy do các nhân duyên cây hương, hư không, lửa khói v.v… hợp lại mà thành, thật là duyên khởi như huyễn, không có tự tính, không có gì đáng phân biệt, do đó, Ngài chứng được tính viên thông của hương trần, thành quả A La Hán.</em></p>
    </div>
    <h3 id="doan-vi-vien-thong-ve-vi-tran">Đoạn VI — Viên Thông về vị trần</h3>
    <p>Hai vị Pháp vương tử Dược Vương, Dược Thượng, cùng với năm trăm Phạm Thiên trong Hội, liền từ chỗ ngồi đứng dậy, đảnh lễ nơi chân Phật mà bạch Phật rằng: “Từ kiếp vô thỉ, chúng tôi làm lương y thế gian, trong miệng thường nếm những cỏ cây, kim thạch trong thế giới Sa Bà nầy, số mục lên đến mười vạn tám nghìn, biết hết các vị đắng, chua, mặn, nhạt, ngọt, cay v.v… cùng với các vị biến đổi, do các vị kia hòa hợp cùng sinh ra; thứ nào là lạnh, thứ nào là nóng, thứ nào có độc, thứ nào không độc, tôi đều biết cả. Được thừa sự các đức Như Lai, rõ biết bản tính của vị trần, không phải không, không phải có, không phải tức là thân tâm, không phải thoát ly thân tâm; do phân biệt đúng bản tính vị trần mà được khai ngộ. Nhờ Phật ấn chứng cho anh em chúng tôi cái danh hiệu là Dược Vương và Dược Thượng Bồ Tát; nay ở trong Hội nầy làm vị Pháp vương tử. Chúng tôi nhân vị trần mà giác ngộ, lên bậc Bồ Tát. Phật hỏi về viên thông, như chỗ chứng của chúng tôi, thì do vị trần là hơn cả’’.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Ngày Dược Vương, Dược Thượng Bồ Tát trình bày chỗ giác ngộ về vị trần. Hai Ngài là những vị lương y trong thế gian, đã từng nếm vô số các thứ cỏ cây, kim thạch, biết đủ các thứ vị, biết tính chất của mỗi thứ, là lạnh hay là nóng, là có độc hay không độc. Được thừa sự chư Phật, hai Ngài quán bản tính của các vị là duyên khởi như huyễn mà giác ngộ, lên bậc Bồ Tát.</em></p>
    </div>
    <h3 id="doan-vii-vien-thong-ve-xuc-tran">Đoạn VII — Viên Thông về xúc trần</h3>
    <p>Ông Bạt Đà Bà La, với mười sáu vị khai sĩ đồng bạn, liền từ chỗ ngồi đứng dậy, đảnh lễ nơi chân Phật mà bạch Phật rằng: “Bọn tôi, trước kia nơi đức Phật Uy Âm Vương, nghe pháp xuất gia. Trong lúc chư tăng tắm, tôi theo thứ lớp vào phòng tắm; bỗng nhiên ngộ được chân tính của nước, đã không rửa bụi, cũng không rửa mình, chặng giữa yên lặng, được chỗ không có gì. Túc tập không quên, nên đến ngày nay theo Phật xuất gia, được thành quả vô học. Đức Phật kia, gọi tôi tên là Bạt Đà Bà La. Do phát minh diệu tính của xúc trần, thành được bậc Phật tử trụ. Phật hỏi về viên thông, như chỗ chứng của tôi, thì do xúc trần là hơn cả”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Ngài Bạt Đà Bà La với mười sáu vị khai sĩ đồng bạn, trình bày chỗ ngộ về xúc trần. Các Ngài đang quán các pháp vô vi chỉ đối với hữu vi mà có, chứ không phải thật có, thì trong lúc đi tắm, liền giác ngộ được chân tính, vì nhận Phật pháp cũng như nước tắm, đã không rửa bụi, cũng không rửa mình; nó chỉ làm tách rời bụi ra khỏi mình, chứ không thêm bớt chút gì cả. Phật pháp cũng vậy; tâm tính bản nhiên thanh tịnh, không có gì phải diệt trừ; đối với tâm tính, mê lầm phiền não đều là như huyễn, hiển lộ tâm tính bản lai thanh tịnh, thực tế không thêm bớt gì nơi bản lai tâm tính, do đó, Ngài ngộ được tính viên thông mà chứng quả.</em></p>
    </div>
    <h3 id="doan-viii-vien-thong-ve-phap-tran">Đoạn VIII — Viên Thông về pháp trần</h3>
    <p>Ông Ma Ha Ca Diếp và bà Tử Kim Quang Tỷ Khưu Ny v.v… liền từ chỗ ngồi đứng dậy, đảnh lễ nơi chân Phật mà bạch Phật rằng: “Kiếp xưa, trong cõi nầy, có đức Phật ra đời, tên là Nhựt Nguyệt Đăng diệt độ rồi, chúng tôi thắp đèn sáng mãi cúng dàng xá lợi, lại lấy vàng thắm thếp hình tượng Phật. Từ đó đến nay, đời nào đời nào, thân thể thường viên mãn, sáng ngời như vàng thắm. Bọn Tử Kim Quang Tỷ Khưu Ny nầy, tức là quyến thuộc của tôi lúc đó, cũng đồng một thời phát tâm như tôi. Tôi quán trong thế gian, sáu trần đều dời đổi tan nát, chỉ dùng pháp không tịch, tu định diệt tận, thì thân tâm mới có thể trải qua trăm nghìn kiếp như một thời gian gẩy ngón tay. Tôi do quán được các pháp là rỗng không, mà thành quả A La Hán. Đức Thế Tôn bảo tôi tu hạnh Đầu Đà bậc nhất. Diệu tính của các pháp được khai ngộ, thì tiêu diệt các lậu. Phật hỏi về viên thông, như chỗ chứng của tôi, thì do pháp trần là hơn cả”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Ông Ma Ha Ca Diếp vị đại đệ tử của Phật, về sau, được truyền y bát, làm Tổ thứ nhất của Thiền tông; bà Tử Kim Quang Tỷ Khưu Ni là vợ của ông trong lúc còn tại gia. Hai chữ “v.v...”chỉ chỗ các quyến thuộc của ông đã đồng thời xuất gia theo Phật. Ông nhân quán các pháp trần mà ngộ đạo. Pháp trần là cái cảnh danh tướng lời nói đối với ý thức. Cảnh nầy cũng gọi là độc ảnh cảnh, nghĩa là cảnh do một mình ý thức, dùng các điều nhớ biết học tập mà hiện ra, chứ không phải là cảnh ở ngoài. Đối với một em bé sơ sinh, cảnh danh tướng lời nói nầy gần như không có, về sau, nhờ những sự nhớ biết học tập hàng ngày, em bé mới biết nhìn mẹ, nhìn cha, nhìn những người thân thuộc; rồi đi đến biết tên gọi của các sự vật, đó là cảnh danh tướng; còn cảnh lời nói, thì ai nói gì, em bé sơ sinh cũng không hiểu cả, đến khi lớn thêm một ít, thì biết phân biệt tiếng nói dịu, tiếng nói xẵng, nhưng vẫn chưa hiểu lời nói; vì thế, khi nghe người ta nói với em, một cách dịu ngọt, rằng mày là con chó con, em vẫn vui cười; ngược lại, nếu nói em bé dễ thương lắm, mà nói xẵng, thì em bé bật khóc; đến khi lớn lên, em bé học tập, hiểu được các lời nói, thì dầu nghe nói một cách xẵng, rằng em dễ thương lắm, em vẫn hiểu và vui vẻ; đó là cảnh lời nói. Người lớn, thì thường sống với cảnh danh tướng lời nói, hơn là sống với cảnh hiện thật. Người lớn, vừa thấy cái gì, thì đã đặt tên cái ấy rồi, dầu đối với những vật chưa hề thấy, cũng đem so sánh với những vật đã thấy, để đặt cho nó một cái tên, chỉ trừ những vật không quan tâm đến, mới chịu bỏ qua mà thôi. Do người lớn thường sống trong cảnh danh tướng lời nói, nên chỉ nghe nói mơ chua đã chảy nước bọt. Ảnh hưởng của danh tướng lời nói rất lớn đối với tư tưởng con người; phần nhiều những tâm niệm tham, sân, si không phải do hiện vật, mà lại do nghĩ điều này, nhớ điều khác mà phát khởi. Vì thế, nên giác ngộ cảnh danh tướng lời nói, đều do ý thức của mình hiện ra, là một điều quan trọng, để diệt trừ phiền não. Ông Ma Ha Ca Diếp quán các pháp trần, tức là cái cảnh danh tướng lời nói, đều do tưởng niệm mà thành, như cảnh chiêm bao không có thật tính, nên diệt-được phân biệt, trừ được cái mê lầm phiền não, đi đến diệt cả cái không phân biệt, chứng vào tính viên thông, thành quả A La Hán.</em></p>
    </div>
    <h3 id="doan-ix-vien-thong-ve-nhan-can">Đoạn IX — Viên Thông về nhãn căn</h3>
    <p>Ông A Na Luật Đà liền từ chỗ ngồi đứng dậy, đảnh lễ nơi chân Phật mà bạch Phật rằng: “Lúc tôi mới xuất gia, thường thích nằm ngủ, nên đức Như Lai thường quở tôi là loài súc sinh. Nghe lời Phật quở, tôi khóc lóc tự trách, suốt bảy ngày không ngủ, hư cả hai con mắt. Đức Thế Tôn dạy tôi tu pháp “Lạc kiến chiếu minh kim cương tam muội”. Tôi không do con mắt, xem thấy mười phương rỗng suốt tinh tường như xem cái quả trong bàn tay; đức Như Lai ấn chứng cho tôi thành quả A La Hán. Phật hỏi về viên thông, như chỗ chứng của tôi, thì xoay cái thấy trở về bản tính, đó là thứ nhất”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Ông A Na Luật Đà là con vua Bạch Phạn, em thúc bá của Phật. Lúc ông mới xuất gia, thường thích nằm ngủ nên bị Phật quở. Ông tự trách mình, suốt bảy ngày không ngủ, hư cả hai con mắt. Phật dạy quán nhãn căn, bản tính là viên thông, dầu phù trần căn có tổn thương, dầu tiền trần có thay đổi, cũng không hề vì thế mà khuy khuyết, mà sinh diệt. Ông đi sâu vào bản tính của nhãn căn, chứng được tính viên thông, thì cái sáng suốt của tự tâm xuất hiện, rỗng thấu mười phương không có gì ngăn ngại được; đó là Lạc kiến chiếu minh kim cương tam muội. Ông A Na Luật Đà nhận rõ tính diệu chân như của cái thấy, mà chứng được quả A La Hán.</em></p>
    </div>
    <h3 id="doan-x-vien-thong-ve-ty-can">Đoạn X — Viên Thông về tỷ căn</h3>
    <p>Ông Chu Lỵ Bàn Đặc Ca liền từ chỗ ngồi đứng dậy, đảnh lễ nơi chân Phật mà bạch Phật rằng: “Tôi thiếu tụng trì, không có tuệ đa văn. Khi mới gặp Phật, nghe pháp và xuất gia, tôi cố nhớ một câu kệ của Như Lai, song trong một trăm ngày, hễ nhớ trước thì quên sau, mà nhớ sau thì quên trước. Phật thương tôi ngu muội, dạy tôi phép an cư, điều hòa hơi thở ra vào. Tôi quán hơi thở, cùng tột các tướng sinh, trụ, dị, diệt nhỏ nhiệm, đến từng sát na; tâm tôi rỗng suốt, được đại vô ngại, cho đến hết các lậu, thành quả A La Hán, trước pháp tọa của Phật, được ấn chứng thành quả vô học. Phật hỏi về viên thông, như chỗ chứng của tôi, thì xoay hơi thở về tính rỗng không, đó là thứ nhất”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Ông Bàn Đặc Ca có ông anh tên là Chu Lỵ; bà mẹ của ông đẻ rơi người anh bên đường lớn, nên đặt tên là Chu Lỵ, về sau, đẻ rơi ông bên đường nhỏ, nên đặt tên là Bàn Đặc Ca. Đây nói Chu Lỵ Bàn Đặc Ca là nói về ông Bàn Đặc Ca, em ông Chu Lỵ để phân biệt với các ông Bàn Đặc Ca khác. Ông trình bày chỗ chứng ngộ về tỷ căn. Kiếp xưa, ông là một vị Đại pháp sư, vì bỏn xẻn Phật pháp, giữ kín không chịu hoằng dương, nên về sau bị quả báo ngu mê, học một câu kệ trong một trăm ngày, mà vẫn nhớ trước quên sau, nhớ sau quên trước. Phật từ bi thương xót, dạy cho ông nhiếp tâm điều hòa hơi thở ra vào. Ông quán hơi thở, thấy được các tướng sinh, trụ, dị, diệt, tâm niệm thanh tịnh sáng suốt, chứng được tính viên thông, thành quả A La Hán.</em></p>
    </div>
    <h3 id="doan-xi-vien-thong-ve-thiet-can">Đoạn XI — Viên Thông về thiệt căn</h3>
    <p>Ông Kiều Phạm Bát Đề liền từ chỗ ngồi đứng dậy, đảnh lễ nơi chân Phật mà bạch Phật rằng: “Tôi mắc khẩu nghiệp, khinh rẻ, chế giễu vị Sa Môn trong kiếp quá khứ, nên đời đời mắc bệnh nhai lại như trâu. Đức Như Lai chỉ dạy cho tôi pháp môn “Nhất vị thanh tịnh tâm địa”. Tôi nhờ vậy, mà diệt được phân biệt, vào Tam ma đề; tôi quán tính biết vị, không phải thân thể, không phải ngoại vật, liền đó vượt khỏi các lậu thế gian, bên trong giải thoát thân tâm, bên ngoài rời bỏ thế giới, xa rời ba cõi như chim sổ lồng, rời hết cấu nhiễm, tiêu diệt trần tướng, nên pháp nhãn được thanh tịnh, thành quả A La Hán. Đức Như Lai ấn chứng cho tôi lên bậc vô học. Phật hỏi về viên thông, như chỗ chứng của tôi, trả các vị về phân biệt, xoay cái biết về tự tính, đó là thứ nhất”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Ông Kiều Phạm Bát Đề quán tính biết vị duyên khởi như huyễn, không có tự tính, mà chứng nhập tính viên thông, thành quả A La Hán.</em></p>
    </div>
    <h3 id="doan-xii-vien-thong-ve-than-can">Đoạn XII — Viên Thông về thân căn</h3>
    <p>Ông Tất Lăng Già Bà Ta liền từ chỗ ngồi đứng dậy, đảnh lễ nơi chân Phật mà bạch Phật rằng: “Tôi lúc mới phát tâm theo Phật nhập đạo, thường nghe đức Như Lai dạy về những việc không vui được trong thế gian. Lúc đi khất thực trong thành, tâm tôi đang suy nghĩ pháp môn Phật dạy, giữa đường, không ngờ bị gai độc đâm vào chân, cả mình đau đớn. Tâm niệm tôi có biết cái đau đớn ấy; tuy biết đau đớn nhưng đồng thời giác biết nơi tâm thanh tịnh, không có cái đau và cái biết đau. Tôi lại suy nghĩ: Một thân thể này, lẽ đâu có hai tính biết; nhiếp niệm chưa bao lâu, thì thân tâm bỗng nhiên rỗng không; trong ba lần bảy ngày, các lậu đều tiêu hết, thành quả A La Hán; được Phật ấn chứng lên bậc vô học. Phật hỏi về viên thông, như chỗ chứng của tôi, thì thuần một giác tính, rời bỏ thân thể, đó là thứ nhất”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Ông Tất Lăng Già Bà Ta nhân tu về thân căn mà ngộ đạo. Trong lúc đi khất thực, ông đang chuyên tâm quán sát những sự thống khổ trên đời, thì bị gai độc đâm vào chân, cả mình đau đớn. Thân ông tuy biết đau đớn, nhưng ý thức trong quán của ông vẫn thanh tịnh, không thấy cái gì là cái đau và biết cái đau. Ông tự xét một thân thể lẽ đâu có hai tính biết, nên ông nhiếp niệm quán sát thân căn, thấy thân căn là duyên khởi như huyễn, không có tự tính, chứng được tính viên thông, và thành quả A La Hán.</em></p>
    </div>
    <h3 id="doan-xiii-vien-thong-ve-y-can">Đoạn XIII — Viên Thông về ý căn</h3>
    <p>Ông Tu Bồ Đề liền từ chỗ ngồi đứng dậy, đảnh lễ nơi chân Phật mà bạch Phật rằng: “Từ nhiều kiếp đến này, tâm tôi được vô ngại, tự nhớ thụ sinh nhiều đời như số cát sông Hằng; lúc còn trong thai mẹ, cũng liền biết tính không tịch, như thế cho đến mười phương đều thành rỗng không và cũng khiến cho chúng sinh chứng được tính không; nhờ đức Như Lai phát minh tính giác là chân không, nên tính không được viên mãn sáng suốt, chứng quả A La Hán, liền vào Bảo minh không hải của Như Lai, tri kiến đồng như Phật, được ấn chứng thành quả vô học; tính giải thoát rỗng không, tôi là hơn cả. Phật hỏi về viên thông, như chỗ chứng của tôi: Các tướng đều xoay vào phi tướng, năng phi và sở phi đều hết, xoay các pháp trở về chỗ không có gì, đó là thứ nhất”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Ông Tu Bồ Đề nhân ý căn mà chứng tính viên thông, ông tu phép quán không, quán tất cả sự sự vật vật đều không thật có. Về sau, nhờ Phật chỉ dạy tính giác là chân không, tính không là chân giác, sự vật vốn chưa hề sinh, làm gì có diệt, nên ông chứng được tính viên thông và thành quả A La Hán.</em></p>
    </div>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-kinh-thu-lang-nghiem-luoc-giang-bai-25-vien-thong-sau-tran-va-sau-can',
  slug: 'bai-25-vien-thong-sau-tran-va-sau-can',
  title: 'Mục IV (phần 1): Viên thông sáu trần và sáu căn',
  type: 'article',
  status: 'published',
  order: 4,
  createdAt: '2026-12-17',
  updatedAt: '2026-12-17',
  learningMethods: [
    {
      type: 'reading',
      label: 'Bản đọc',
      icon: 'mdi:book-open-page-variant',
      readingContent,
      tableOfContents: [
        { id: 'muc-iv-gan-hoi-dai-chung-ve-vien-thong', label: 'Mục IV: Gạn hỏi đại chúng về Viên Thông' },
        { id: 'doan-i-trinh-bay-cho-ngo-xin-chi-day-can-tinh-vien-thong', label: 'Đoạn I — Trình bày chỗ ngộ, xin chỉ dạy căn tính Viên Thông', indent: 1 },
        { id: 'doan-ii-gan-hoi-trong-dai-chung', label: 'Đoạn II — Gạn hỏi trong đại chúng', indent: 1 },
        { id: 'doan-iii-vien-thong-ve-thanh-tran', label: 'Đoạn III — Viên Thông về thanh trần', indent: 1 },
        { id: 'doan-iv-vien-thong-ve-sac-tran', label: 'Đoạn IV — Viên Thông về sắc trần', indent: 1 },
        { id: 'doan-v-vien-thong-ve-huong-tran', label: 'Đoạn V — Viên Thông về hương trần', indent: 1 },
        { id: 'doan-vi-vien-thong-ve-vi-tran', label: 'Đoạn VI — Viên Thông về vị trần', indent: 1 },
        { id: 'doan-vii-vien-thong-ve-xuc-tran', label: 'Đoạn VII — Viên Thông về xúc trần', indent: 1 },
        { id: 'doan-viii-vien-thong-ve-phap-tran', label: 'Đoạn VIII — Viên Thông về pháp trần', indent: 1 },
        { id: 'doan-ix-vien-thong-ve-nhan-can', label: 'Đoạn IX — Viên Thông về nhãn căn', indent: 1 },
        { id: 'doan-x-vien-thong-ve-ty-can', label: 'Đoạn X — Viên Thông về tỷ căn', indent: 1 },
        { id: 'doan-xi-vien-thong-ve-thiet-can', label: 'Đoạn XI — Viên Thông về thiệt căn', indent: 1 },
        { id: 'doan-xii-vien-thong-ve-than-can', label: 'Đoạn XII — Viên Thông về thân căn', indent: 1 },
        { id: 'doan-xiii-vien-thong-ve-y-can', label: 'Đoạn XIII — Viên Thông về ý căn', indent: 1 },
      ],
    },
  ],
}

export default lesson
