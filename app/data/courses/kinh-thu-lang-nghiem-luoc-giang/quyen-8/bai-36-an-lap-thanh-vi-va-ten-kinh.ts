import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <h3 id="doan-vi-an-lap-cac-thanh-vi">Đoạn VI — An lập các thánh vị</h3>
    <p><em>Chi 1.- Càn tuệ địa.</em></p>
    <p>“A Nan, thiện nam tử ấy, lòng dục ái khô cạn, căn và cảnh không ngẫu hợp, thân tàn hiện tiền, không còn tiếp tục sinh nữa, nắm cái tâm rỗng sáng, thuần là trí tuệ; tính trí tuệ sáng suốt cùng khắp, soi thấu thập phương thế giới; chỉ có cái tuệ khô khan ấy, nên gọi là Càn tuệ địa, tập khí ngũ dục mới khô cạn, chưa tiếp giáp với dòng nước pháp của các đức Như Lai”.</p>
    <p><em>Chi 2.- Thập tín.</em></p>
    <p>“Tức lấy cái tâm ấy, chính giữa chính giữa lần vào, tính viên diệu mở mang, từ chỗ chân diệu viên lại phát ra chân diệu. Tính diệu tín thường trụ, tất cả vọng tưởng diệt hết không còn, trung đạo được thuần chân; gọi là Tín tâm trụ.</p>
    <p>Chân tín tỏ rõ, tất cả đều viên thông, ba thứ ấm, giới, nhập không thể làm ngăn ngại; như thế, cho đến trong vô số kiếp quá khứ, vị lai, tất cả tập khí xả thân, thụ thân đều hiện ra trước mặt, thiện nam tử ấy đều có thể nhớ nghĩ được, không quên mất gì; gọi là Niệm tâm trụ.</p>
    <p>Tính diệu viên thuần chân, chân tinh phát hóa ra, các tập khí vô thỉ đều thông vào một tính tinh minh, chỉ dùng tinh minh ấy, tiến đến chỗ chân tịnh; gọi là Tinh tiến tâm.</p>
    <p>Tâm tinh hiện tiền, thuần dùng trí tuệ; gọi là Tuệ tâm trụ.</p>
    <p>Nắm giữ trí tuệ sáng suốt, lặng đứng cùng khắp, tính tịch diệu thường đứng lại; gọi là Định tâm trụ.</p>
    <p>Định quang phát minh, đi sâu vào tính sáng suốt, chỉ có tới, chứ không lui; gọi là Bất thối tâm.</p>
    <p>Tâm an nhiên đi tới, giữ gìn không mất, giao tiếp với khí phần thập phương Như Lai; gọi là Hộ pháp tâm.</p>
    <p>Giữ gìn tính giác minh, có thể dùng diệu lực xoay từ quang của Phật về nơi mình và hướng về Phật mà an trụ, cũng như hai gương sáng đối nhau, trong đó các bóng nhiệm mầu lớp lớp lồng nhau; gọi là Hồi hướng tâm.</p>
    <p>Tự tâm thầm xoay Phật quang trở về, được vô thượng diệu tịnh thường trụ của Phật, an trụ nơi vô vi, được không bỏ mất; gọi là Giới tâm trụ.</p>
    <p>Tự tại an trụ nơi giới, có thể đi khắp mười phương, tùy nguyện mà đi; gọi là Nguyện tâm trụ”.</p>
    <p><em>Chi 3.- Thập trụ</em></p>
    <p>“A Nan, thiện nam tử đó, dùng phương tiện chân chính phát được mười cái tâm ấy, tâm tính đã phát huy, mười cái dụng ấy xen lẫn với nhau, viên thành một tâm; gọi là Phát tâm trụ.</p>
    <p>Trong tâm phát ra sáng suốt, như ngọc lưu ly trong sạch, ở trong hiện ra vàng ròng; dùng cái diệu tâm trước kia, sửa sang thành chỗ nương đứng; gọi là Trị địa trụ.</p>
    <p>Tâm địa biết khắp, đều được rõ ràng, đi cùng mười phương, được không ngăn ngại; gọi là Tu hành trụ.</p>
    <p>Hạnh đồng với Phật, nhận khí phần của Phật như thân trung ấm tự cầu cha mẹ, âm tín thầm thông vào giống Như Lai; gọi là Sinh quý trụ.</p>
    <p>Đã vào đạo thai, chính mình nhờ được sự nuôi nấng của tính giác, như cái thai đã thành, tướng người không thiếu; gọi là Phương tiện cụ túc trụ.</p>
    <p>Hình dáng như Phật, tâm tướng cũng vậy; gọi là Chính tâm trụ.</p>
    <p>Thân tâm hợp thành, ngày càng tăng trưởng; gọi là Bất thối trụ.</p>
    <p>Linh tướng mười thân, một thời đầy đủ; gọi là Đồng chân trụ.</p>
    <p>Hình đã thành, ra khỏi thai, chính mình làm Phật tử; gọi là Pháp vương tử trụ.</p>
    <p>Nghi biểu đã thành người lớn, như khi một Quốc vương, phân công ủy nhiệm cho Thái tử các việc nước, thì Quốc vương kia, lúc Thái tử trưởng thành, bày ra lễ quán đỉnh; gọi là Quán đỉnh trụ”.</p>
    <p><em>Chi 4.- Thập hạnh.</em></p>
    <p>“A Nan, thiện nam tử đã thành Phật tử rồi, đầy đủ diệu đức vô lượng của Như Lai và tùy thuận mười phương; gọi là Hoan hỉ hạnh.</p>
    <p>Khéo biết làm lợi ích cho tất cả chúng sinh; gọi là Nhiêu ích hạnh.</p>
    <p>Tự giác và giác tha, được không chống trái; gọi là Vô sân hận hạnh.</p>
    <p>Theo các chủng loại mà hiện ra sắc thân cùng tột vị lai, ba đời đều bình đẳng, mười phương được thông suốt; gọi là Vô hận hạnh.</p>
    <p>Tất cả đều hợp về đồng, nơi các thứ pháp môn, được không sai lầm; gọi là Ly si loạn hạnh.</p>
    <p>Rồi ở trong đồng, hiện ra các cái khác, nơi mỗi mỗi tướng khác, mỗi mỗi đều thấy là đồng; gọi là Thiện hiện hạnh.</p>
    <p>Như vậy, cho đến mười phương hư không, đầy khắp vi trần và trong mỗi mỗi vi trần hiện ra thập phương thế giới; hiện vi trần, hiện thế giới, không ngăn ngại nhau; gọi là Vô trước hạnh.</p>
    <p>Các thứ hiện tiền, đều là Đệ nhất ba la mật đa; gọi là Tôn trọng hạnh.</p>
    <p>Viên dung như vậy, có thể thành tựu quy tắc của chư Phật mười phương; gọi là Thiện pháp hạnh.</p>
    <p>Mỗi mỗi đều là Nhất chân vô vi Thanh tịnh vô lậu, vì tính bản nhiên là như vậy; gọi là Chân thật hạnh”.</p>
    <p><em>Chi 5.- Thập hồi hướng</em></p>
    <p>“A Nan, thiện nam tử đó đầy đủ thần thông, thành tựu Phật sự rồi, toàn là một tinh chân thuần khiết, xa các lỗi lầm, chính khi hóa độ chúng sinh mà diệt tướng năng độ, sở độ, xoay tâm vô vi hướng về đường Niết Bàn; gọi là Cứu hộ nhất thiết chúng sinh, Ly chúng sinh tướng hồi hướng.</p>
    <p>Diệt hoại tất cả cái gì có thể diệt hoại, viễn ly các sự ly; gọi là Bất hoại hồi hướng.</p>
    <p>Tính bản giác đứng lặng, giác ngộ bằng Phật; gọi là Đẳng nhất thiết Phật hồi hướng.</p>
    <p>Tinh chân phát ra sáng suốt, tâm địa như Phật địa, gọi là Chí nhất thiết xứ hồi hướng.</p>
    <p>Thế giới và Như Lai, dung hợp vào nhau, được không ngăn ngại; gọi là Vô tận công đức tạng hồi hướng.</p>
    <p>Nơi đồng với Phật địa, trong ấy phát sinh ra các nhân thanh tịnh, nương nhân ấy mà phát huy, đi đến đạo Niết Bàn; gọi là Tùy thuận bình đẳng thiện căn hồi hướng.</p>
    <p>Chân căn đã thành tựu, thập phương chúng sinh đều là bản tính của mình, bản tính viên mãn thành tựu, không bỏ mất chúng sinh; gọi là Tùy thuận đẳng quán nhất thiết chúng sinh hồi hướng.</p>
    <p>Tức tất cả pháp, ly tất cả tướng, cả tức và ly, hai cái đều không dính; gọi là Chân như tướng hồi hướng.</p>
    <p>Thật được như như, mười phương không ngăn ngại; gọi là Vô phược giải thoát hồi hướng.</p>
    <p>Tính đức viên mãn thành tựu, lượng của pháp giới diệt; gọi là Pháp giới vô lượng hồi hướng”.</p>
    <p><em>Chi 6.- Tứ gia hạnh.</em></p>
    <p>“A Nan, thiện nam tử đó, tu hết 41 tâm thanh tịnh ấy rồi, thì lại thành tựu bốn thứ gia hạnh diệu viên:</p>
    <p>Tức lấy Phật giác, dùng làm tâm mình, như ra nhưng chưa ra, ví như dùi cây để cho ra lửa mà đốt cái cây; gọi là Noãn địa.</p>
    <p>Lại lấy tâm mình, thành chỗ đứng của Phật, hình như nương, nhưng không phải nương, ví như người lên chóp núi cao, thân đã vào hư không, nhưng ở dưới còn chút ngăn ngại; gọi là Đỉnh địa.</p>
    <p>Tâm và Phật là đồng, khéo được trung đạo, ví như người biết nhịn, không phải ôm vào, nhưng cũng không phải phát ra; gọi là Nhẫn địa.</p>
    <p>Số lượng đều tiêu diệt, mê, giác và trung đạo, cả hai đều không có gì; gọi là Thế đệ nhất địa”.</p>
    <p><em>Chi 7.- Thập địa</em></p>
    <p>“A Nan, thiện nam tử đó thông suốt đúng đắn đạo Đại Bồ đề, chỗ giác ngộ thông với Như Lai, cùng tột cảnh giới của Phật; gọi là Hoan hỉ địa.</p>
    <p>Tính khác nhập với đồng, tính đồng cũng diệt; gọi là Ly cấu địa.</p>
    <p>Thanh tịnh cùng tột, sáng suốt sinh ra; gọi là Phát quang địa.</p>
    <p>Sáng suốt tột, giác viên mãn; gọi là Diệm tuệ địa.</p>
    <p>Tất cả cái đồng, cái khác, không thể đến được; gọi là Nan thắng địa.</p>
    <p>Bản tính thanh tịnh vô vi, chân như tỏ lộ; gọi là Hiện tiền địa.</p>
    <blockquote>
      <p>Tột bờ bến chân như; gọi là Viễn hành địa.<br />
Một tâm chân như; gọi là Bất động địa.<br />
Phát cái dụng chân như; gọi là Thiện tuệ địa.</p>
    </blockquote>
    <p>A Nan, các Bồ Tát đó, từ đây về trước, công hạnh tu tập đã xong, công đức được viên mãn, cũng gọi địa nầy là Tu tập vị; bóng từ, mây diệu, trùm bể Niết Bàn; gọi là Pháp vân địa”.</p>
    <p><em>Chi 8- Kết thúc bằng hai quả vị Đẳng giác và Diệu giác.</em></p>
    <p>“Như Lai ngược dòng trở lại, vị Bồ Tát đó thuận dòng đi tới, giác ngộ vào chỗ giao tiếp với nhau; gọi là Đẳng giác.</p>
    <p>A Nan, từ tâm Càn tuệ đến Đẳng giác rồi, giác đó mới bắt đầu được Sơ càn tuệ địa trong tâm Kim Cương; như vậy lớp lớp tu đơn, tu kép 12 vị mới cùng tột Diệu giác, thành đạo Vô thượng.</p>
    <p>Các thứ địa ấy, đều lấy trí Kim cương quán sát mười thứ ví dụ như huyễn sâu xa, trong Xa ma tha, dùng phép Tỳ bà xá na của các đức Như Lai mà thanh tịnh tu chứng, lần lượt đi sâu vào.</p>
    <p>A Nan, như thế, đều dùng ba tiệm thứ tăng tiến, nên khéo thành tựu 55 vị trong đường Bồ đề chân thật. Làm cái quán như vậy, gọi là chính quán; nếu quán cách khác, gọi là tà quán”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><strong>Chi 1- Càn tuệ địa.</strong></p>
      <p><em>Trên con đường tu hành như thế, những phiền não mê lầm ngày càng được tiêu trừ, và do những phiền não mê lầm được tiêu trừ ít hay nhiều mà an lập các thánh vị. Các thánh vị, tuy có danh hiệu như nhau, nhưng lại khác nhau rất nhiều, tùy theo các thánh vị ấy, là của Tạng giáo, của Thông giáo, của Biệt giáo hay của Viên giáo. Trong đoạn kinh này, Phật an lập các Thánh vị theo Biệt giáo Thánh vị thứ nhất là Càn tuệ địa. Nơi Thánh vị này, không quán đã thành tựu, nhưng căn bản trí chỉ mới bắt đầu xuất hiện, chưa được viên mãn; chỉ khô khan có cái trí tuệ như thế, nên gọi là Càn tuệ địa.</em></p>
      <p><strong>Chi 2- Thập tín.</strong></p>
      <p><em>Mười Thánh vị sau là thập tín:</em></p>
      <p><em>Dùng căn bản trí, vừa mới phát khởi, quán bản lai tự tính, trừ diệt các vọng tưởng, nhận rõ thường trụ chân tâm, phát lòng tin chắc chắn quyết định thành Phật, thì gọi là Tín tâm trụ.</em></p>
      <p><em>Chân tín đã được phát minh, hiện nghiệp không làm trở ngại được, thì có thể nhớ lại vô số kiếp về trước; gọi là Niệm tâm trụ.</em></p>
      <p><em>Căn bản trí ngày càng phát huy, những tập khí mê lầm vô thỉ tuy còn, nhưng không làm trở ngại; tức dùng cái trí ấy xoay về chân lý, thì gọi là Tinh tiến tâm.</em></p>
      <p><em>Chân lý hiện tiền, trí tuệ sáng suốt, thì gọi là Tuệ tâm trụ.</em></p>
      <p><em>Trí được lý thì trí càng sáng suốt, lý được trí thì lý càng tịch tịnh; tuy tịch mà vẫn chiếu, tuy chiếu mà vẫn tịch; gọi là Định tâm trụ.</em></p>
      <p><em>Định, tuệ dung hòa, đi sâu vào tự tính, chỉ có tiến chứ không lui; gọi là Bất thối tâm.</em></p>
      <p><em>Tính tịch chiếu hiện tiền, giao tiếp với khí phần thập phương Như Lai; gọi là Hộ pháp tâm.</em></p>
      <p><em>An trụ nơi lý, trí dung hòa, tịch, chiếu không hai, thì xoay từ quang của Phật đem về tự tâm, và dùng tự tâm hướng theo Phật mà an trụ, như hai mặt kính đối chiếu với nhau, các bóng nhiệm mầu lớp lớp lồng với nhau; gọi là Hồi hướng tâm.</em></p>
      <p><em>Tâm luôn luôn hướng về Phật, trí tuệ của Phật càng soi sáng tự tâm; Phật tức là tâm, tâm tức là Phật, cảm ứng thành tính vô thượng diệu tịnh, thường trụ không thay đổi; an trụ nơi đạo vô vi, không còn tạm sa vào hữu vi; gọi là Giới tâm trụ.</em></p>
      <p><em>An trụ nơi tâm vô vi, tùy nguyện đi khắp mười phương mà không sa vào hữu vi, thì gọi là Nguyện tâm trụ.</em></p>
      <p><em>Mười vị thập tín trên đây, đều do phát huy căn bản trí vừa mới nẩy nở ở Càn tuệ địa, đi sâu vào bản lai tự tính, đầy đủ tín tâm, quyết định thành Phật.</em></p>
      <p><strong>Chi 3.- Thập trụ.</strong></p>
      <p><em>Mười Thánh vị sau là thập trụ:</em></p>
      <p><em>Khi đã dùng phương tiện chân chính, phát được mười tín tâm ở trên, thì đã phát thêm trí tuệ, khế hợp chân lý, tin chắc tự tâm là Phật, phát tâm rộng lớn, tu hành viên mãn quả Phật; gọi là Phát tâm trụ.</em></p>
      <p><em>Dùng cái tâm tính đã phát minh làm chỗ nương đứng, để trừ sạch những thói quen mê lầm; gọi là Trị địa trụ.</em></p>
      <p><em>Tâm tính hiện tiền, mọi việc đều tỏ rõ, đi khắp mười phương làm Phật sự, không còn gì ngăn ngại; gọi là Tu hành trụ.</em></p>
      <p><em>Hạnh đồng như Phật, nhận khí phần của Phật, vào giống Như Lai; gọi là Sinh quý trụ.</em></p>
      <p><em>Đã vào đạo thai, nhờ Phật chăm sóc, phương tiện ngày càng đầy đủ; gọi Phương tiện cụ túc trụ.</em></p>
      <p><em>Tâm tướng đồng như Phật, từ bi hóa độ chúng sinh cũng đồng như Phật; gọi là Chính tâm trụ.</em></p>
      <p><em>Vận dụng cả bi và trí, ngày thêm tiến mãi đến chỗ diệu viên; gọi là Bất thối trụ.</em></p>
      <p><em>Một thời đầy đủ mười thân; gọi là Đồng chân trụ. (Mười thân của Như Lai là Bồ đề thân, Nguyện thân, Hóa thân, Lực thân, Trang nghiêm thân, Uy thế thân, Ý sinh thân, Phúc thân, Pháp thân, Trí thân; vị này tuy chưa được nhất thiết chủng trí nhưng trí thể đã đầy đủ, tức tâm là Phật, nên có thể có đủ mười thân).</em></p>
      <p><em>Ra khỏi thánh thai, chính mình làm Phật tử; gọi là Pháp vương tử trụ.</em></p>
      <p><em>Bi, trí đầy đủ, có thể được Phật ủy thác làm các Phật sự, như các ông Vua, khi Thái tử lớn lên, làm lễ quán đỉnh, ủy thác cho một phần công việc; gọi là Quán đỉnh trụ.</em></p>
      <p><strong>Chi 4.- Thập hạnh.</strong></p>
      <p><em>Mười Thánh vị sau là thập hạnh:</em></p>
      <p><em>Trong mười vị trước, tu tập các đức tướng của Như Lai đã được đầy đủ, đến đây mới phát khởi các hạnh Bồ Tát.</em></p>
      <p><em>Các vị tu hành, phương tiện đầy đủ, bỏ được ý riêng, theo căn cơ dục vọng của thập phương chúng sinh mà hóa độ, thì gọi là Hoan hỉ hạnh.</em></p>
      <p><em>Trừ cái khổ phiền não, cho cái vui Bồ đề, khéo làm những việc lợi ích cho tất cả chúng sinh, thì gọi là Nhiêu ích hạnh.</em></p>
      <p><em>Tự giác cốt để giác tha, giác tha tức là tự giác, tùy cơ, tùy thời mà hóa độ, không trái với căn cơ của chúng sinh, thì gọi là Vô sân hận hạnh.</em></p>
      <p><em>Tùy thuận các loài mà hiện thân hóa độ, mười phương ba đời đầy đủ trong đương niệm, phát được Bồ đề nguyện rộng lớn không cùng; gọi là Vô tận hạnh.</em></p>
      <p><em>Nhận được thật tướng của các pháp, tùy theo căn cơ dạy bảo tất cả pháp môn, không có sai lầm; gọi là Ly si loạn hạnh.</em></p>
      <p><em>Lúc hiện thân hóa độ, trong thể không sai khác, hiện ra sai khác, mà mỗi mỗi cái sai khác hiện ra, đều là những cái sai khác của tính thể không sai khác, thì gọi là Thiện hiện hạnh.</em></p>
      <p><em>Vi trần và sát độ dung hợp; trong pháp tính chân không như huyễn, lớn và nhỏ đều bình đẳng; thập phương thế giới hiện trong một vi trần, mà thế giới cũng không nhỏ bớt, vi trần cũng không lớn thêm; vi trần và thế giới không ngăn ngại nhau, thì gọi là Vô trước hạnh.</em></p>
      <p><em>Tất cả các pháp đồng một pháp giới tính, bình thường nhật dụng đều là cảnh giới bất tư nghì, tất cả đều là Đệ nhất nghĩa ba la mật, thì gọi là Tôn trọng hạnh.</em></p>
      <p><em>Viên dung được như vậy, có thể thành tựu quỹ tắc của chư Phật mười phương, thì gọi là Thiện pháp hạnh.</em></p>
      <p><em>Tất cả các hạnh đều không rời thật tướng, không có sinh diệt, không có ngăn trở, đều là tự tính thanh tịnh tâm, thì gọi là Chân thật hạnh.</em></p>
      <p><strong>Chi 5- Thập hồi hướng.</strong></p>
      <p><em>Mười Thánh vị sau nữa là Thập hồi hướng:</em></p>
      <p><em>Các vị tu hành, trí tuệ mở mạng, phương tiện đầy đủ, trong nhất chân pháp giới làm các Phật sự, đồng nhất chân pháp giới làm các Phật sự, đồng thời xa rời những vọng tưởng còn sót lại; đương lúc hóa độ chúng sinh, diệt các tướng năng độ, sở độ, xoay tâm vô vi hướng về tự tính Niết Bàn; gọi là Cứu hộ chúng sinh, Ly chúng sinh tướng hồi hướng, nghĩa là hồi hướng cứu giúp tất cả chúng sinh mà rời bỏ tướng chúng sinh.</em></p>
      <p><em>Diệt trừ những cái có thể diệt trừ, xa rời tất cả các sự xa rời; gọi là Bất hoại hồi hướng.</em></p>
      <p><em>Tính bản giác yên lặng, bình đẳng với giác tâm chư Phật, thì gọi là Đẳng nhất thiết Phật hồi hướng.</em></p>
      <p><em>Tính bản giác được phát minh, tất cả các ly địa đều đồng như Phật địa, thì gọi là Chí nhất thiết xứ hồi hướng.</em></p>
      <p><em>Lý địa và bản giác, thế giới và Như Lai, cũng như căn thân và khí giới, đều viên dung vô ngại, thì gọi là Vô tận công đức tạng hồi hướng.</em></p>
      <p><em>Trong chỗ lý trí viên dung, đồng như Phật địa, phát huy những nhân hạnh thanh tịnh, hồi hướng đạo Niết Bàn, thì gọi là Tùy thuận bình đẳng thiện căn hồi hướng.</em></p>
      <p><em>Bình đẳng thiện căn đã thành tựu, viên chứng được tự tính thanh tịnh tâm, nhận thấy thập phương chúng sinh đều đồng một Như Lai tạng tính, đều đã thành Phật đạo, thì gọi là Tùy thuận đẳng quán nhất thiết chúng sinh hồi hướng, nghĩa là hồi hướng thuận theo bản lai tự tính, quán tất cả chúng sinh, tất cả chư Phật đều bình đẳng, không hai không khác và tất cả những sự sống chết, tất cả những hạnh hóa độ, chỉ là những biến hiện như huyễn trong Nhất chân pháp giới.</em></p>
      <p><em>Tức tất cả là pháp, ly hết tất cả các tướng, và cả cái tức, cái ly, đều không dính dáng, thì gọi là Chân như tướng hồi hướng.</em></p>
      <p><em>Không tức, không ly, thể tính chân như cùng khắp mười phương, tự tại độ sinh, không gì ngăn ngại; gọi là Vô phược giải thoát hồi hướng.</em></p>
      <p><em>Trong Nhất chân pháp giới, tất cả sự vật đều bình đẳng như hư không; gọi là Pháp giới vô lượng hồi hướng.</em></p>
      <p><strong>Chi 6- Tứ gia hạnh.</strong></p>
      <p><em>Tiếp theo mười vị hồi hướng là bốn vị gia hạnh:</em></p>
      <p><em>Pháp giới bình đẳng, tính đức được viên thành, chỗ giác ngộ như Phật; tức lấy cái Phật giác dùng làm tâm mình, diệt trừ các phân biệt pháp chấp nhỏ nhiệm, cũng như khi dùi cho ra lửa để đốt cái cây, mà mới có hơi ấm, thì gọi là Noãn địa.</em></p>
      <p><em>Lấy cái tâm mình, thành chỗ nương đứng của Phật, như lên núi cao, thân đã vào hư không mà bên dưới còn chút ngăn ngại, thì gọi là Đỉnh địa.</em></p>
      <p><em>Tâm và Phật đồng nhau, tâm và Phật đều không thể phân biệt, không phải quên, không phải nhớ, khéo được trung đạo; gọi là Nhẫn địa.</em></p>
      <p><em>Mê, ngộ bình đẳng, gọi là trung đạo và cả cái trung đạo cũng không còn nữa, thì gọi là Thế đệ nhất địa.</em></p>
      <p><strong>Chi 7- Thập địa.</strong></p>
      <p><em>Sau bốn vị Tứ gia hạnh là Thập địa:</em></p>
      <p><em>Qua Thế đệ nhất địa, diệt trừ được những pháp tướng mê lầm, giác ngộ, và diệt cả pháp tướng phi mê, phi giác tức là trung đạo, thì bình đẳng với bất bình đẳng, cũng đều bình đẳng, bản lai tự tính viên dung vô ngại hiện tiền trong nhật dụng; chỗ giác ngộ đã cùng tột cảnh giới chư Phật, diệt trừ được phân biệt ngã chấp và phân biệt pháp chấp, bắt đầu được pháp lạc nên gọi là Hoan hỉ địa, tức là Sơ địa.</em></p>
      <p><em>Tất cả những tính sai khác đều vào một tính “đồng” và tính “đồng” cũng diệt, thì gọi là Ly cấu địa.</em></p>
      <p><em>Nội tâm càng thanh tịnh, trí tuệ càng sáng suốt; gọi là Phát quang địa.</em></p>
      <p><em>Trí tuệ được sáng suốt tột bậc, thì giác ngộ được viên mãn; gọi là Diệm tuệ địa.</em></p>
      <p><em>Tất cả những cái đồng, cái khác không thể đến được, chân đế và tục đế viên dung không hai; gọi là Nan thắng địa.</em></p>
      <p><em>Vô vi chân như không nhiễm, không tịnh, thường thường hiện tiền, tự tính chân như lộ rõ; gọi là Hiện tiền địa.</em></p>
      <p><em>Tất cả đều là chân như, không có gì không phải chân như, cùng tột bờ bến chân như, thì gọi là Viễn hành địa.</em></p>
      <p><em>Một tâm chân như, thường trụ không thay đổi; gọi là Bất động địa.</em></p>
      <p><em>Phát ra cái dụng của chân như, hiện ra vô số thân hóa độ chúng sinh, đầy đủ bốn trí vô ngại; gọi là Thiện tuệ địa.</em></p>
      <p><em>Tu tập hoàn thành, công đức đầy đủ, từ bi trí tuệ viên mãn, đủ sức che chở vô lượng chúng sinh; gọi là Pháp vân địa, tức là Thập địa Bồ Tát.</em></p>
      <p><strong>Chi 8.- Kết thúc bằng hai quả vị Đẳng giác và Diệu giác.</strong></p>
      <p><em>Như Lai từ cực quả, thương xót chúng sinh đi ngược vào bể sinh tử mà hóa độ; Bồ Tát theo lời Phật dạy, từ bể sinh tử, phát căn bản trí, trải qua các vị tu hành, thuận theo bản tính, đi đến Phật quả; đến đây, Bồ Tát đã được đồng một giác tính bình đẳng với Như Lai, nên gọi là Đẳng giác.</em></p>
      <p><em>Đến Đẳng giác rồi, giác ngộ sinh tướng vô minh thì chứng được Nhân địa Như Lai, tức là Diệu giác, chuyển Dị thục thức thành Bạch tịnh thức, nhập một với pháp giới tính là then chốt của nhân quả, vào Kim cương đạo và được bậc Sơ càn tuệ địa trong Kim cương tâm. Từ đó, phát ra đại dụng của pháp giới tính, nhiệm vận độ sinh theo diệu dụng của pháp giới tính; Nhất thiết chủng trí, Nhất thiết trí trí, tùy duyên hóa hiện, độ thoát chúng sinh, như hạt châu Ma ni ánh ra nhiều sắc, mà vẫn không lúc nào rời tự tính thanh tịnh Niết Bàn, cho đến tột bậc nhân quả đồng thời và thành Phật đạo.</em></p>
      <p><em>Nói tóm lại người tu hành vào Càn tuệ địa, rồi lần lượt đi lên các bậc Thập tín, Thập trụ, Thập hạnh, Thập hồi hướng, Noãn địa, Đỉnh địa, Nhẫn địa, Thế đệ nhất địa, Thập địa, Đẳng giác, cho đến Diệu giác, cộng lại 12 bậc hoặc đơn, hoặc kép, đều do nương theo chính pháp tu phép chỉ quán, từ chính kiến mà vào thật chứng; nghĩa là, khi Căn bản trí bắt đầu nẩy nở ở Càn tuệ địa thì phát huy mãi mãi Căn bản trí đối trị phiền não chướng và sở tri chướng, đi đến nhập một với pháp giới tính, viên thành vô lượng vô biên công đức. Đó là đường lối tu hành đạo Đại Bồ đề chân chính. Từ khi phát tâm đến quả vị rốt ráo, đều một mặt thuận theo bản lai tự tính mà tu trì; tự tính làm nhân, Niết Bàn làm quả, đến nơi mới biết bản lai tự tính chỉ ở trước mắt, không hề sinh diệt, không hề lay động, không có gì đáng gọi là mê và cũng không có gì đáng gọi là ngộ.</em></p>
    </div>
    <h2 id="muc-vii-chi-day-ten-kinh">Mục VII: Chỉ dạy tên kinh</h2>
    <p>Khi bấy giờ, ngài Văn Thù Sư Lỵ Pháp vương tử, ở trong đại chúng, liền từ chỗ ngồi đứng dậy, đảnh lễ nơi chân Phật mà bạch Phật rằng: “Nên gọi kinh nầy là gì? Tôi và chúng sinh phải phụng trì thế nào?”</p>
    <p>Phật bảo ngài Văn Thù Sư Lỵ: “Kinh nầy tên là “Đại Phật đỉnh tất đát đa bát đát ra, vô thượng bảo ấn, thập phương Như Lai thanh tịnh hải nhãn”. Cũng gọi tên là “Cứu hộ thân nhân, độ thoát A Nan cập thử Hội trung Tính Tỷ Khưu Ni, đắc Bồ đề tâm, nhập biến tri hải”. Cũng gọi tên là “Như Lai mật nhân, tu chứng liễu nghĩa”. Cũng gọi tên là “Đại phương quảng Diệu liên hoa vương, thập phương Phật mẫu Đà la ni chú”. Cũng gọi tên là “Quán đỉnh chương cú, chư Bồ Tát vạn hạnh Thủ Lăng Nghiêm”. Các ông nên phụng trì”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Ngài Văn Thù Sư Lỵ xin Phật chỉ dạy tên kinh nầy để phụng trì; Phật dạy kinh nầy có năm tên là: “Đại Phật đỉnh tất đát đa bát đát ra, vô thượng bảo ấn, thập phương Như Lai thanh tịnh hải nhãn”, là “Cứu hộ thân nhân, độ thoát A Nan, cập thử Hội trung Tính Tỷ Khưu Ni, đắc Bồ đề tâm, nhập biến tri hải”, là “Như Lai mật nhân, tu chứng liễu nghĩa”, là “Đại phương quảng Diệu liên hoa vương, thập phương Phật mẫu Đà La ni chú”, là “Quán đỉnh chương cú, chư Bồ Tát vạn hạnh Thủ Lăng Nghiêm”. Trong năm tên kinh, có tên về Hiển giáo, có tên về Mật giáo, nhưng đều chỉ rõ kinh này chú trọng về căn bản trí, tức nơi mê lầm của chúng sinh, chuyển thức thành ra trí mà được giác ngộ. Chính vì thế, mà Ngài Văn Thù Sư Lỵ đứng ra thỉnh Phật chỉ dạy tên kinh, vì Ngài Văn Thù tiêu biểu cho căn bản trí.</em></p>
    </div>
    <h2 id="muc-viii-nghe-phap-duoc-tang-tien">Mục VIII: Nghe pháp được tăng tiến</h2>
    <p>Phật nói lời ấy rồi, liền khi đó, ông A Nan và cả đại chúng được nhờ đức Như Lai khai thị ý nghĩa mật ấn Bát đát ra, lại nghe được những tên gọi liễu nghĩa của kinh nầy, liền ngộ được Diệu lý tăng thượng để tu tiến vào các Thánh vị trong Thiền na; tâm niệm rỗng trống đứng lặng, ông đoạn trừ 6 phẩm phiền não vi tế trong tư hoặc tam giới.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Ông A Nan và cả đại chúng nghe Phật khai thị mật ấn và tên kinh, được giác ngộ thêm nhiều và đoạn trừ được sáu phẩm tư hoặc tam giới, đó là vì, lý tuy đã đốn ngộ, nhưng sự thì phải tiệm trừ, lại các vị thuận theo bản tính mà viên tu, một vị tức là tất cả các vị, tất cả các vị tức là một vị, nên khi đoạn 6 phẩm tư hoặc, thì chỗ giác ngộ lắm khi còn cao hơn các vị A La Hán Tiểu thừa.</em></p>
    </div>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-kinh-thu-lang-nghiem-luoc-giang-bai-36-an-lap-thanh-vi-va-ten-kinh',
  slug: 'bai-36-an-lap-thanh-vi-va-ten-kinh',
  title: 'Mục VI (Đoạn VI) & Mục VII – VIII: An lập các thánh vị và tên kinh',
  type: 'article',
  status: 'published',
  order: 2,
  createdAt: '2026-12-17',
  updatedAt: '2026-12-17',
  learningMethods: [
    {
      type: 'reading',
      label: 'Bản đọc',
      icon: 'mdi:book-open-page-variant',
      readingContent,
      tableOfContents: [
        { id: 'doan-vi-an-lap-cac-thanh-vi', label: 'Đoạn VI — An lập các thánh vị', indent: 1 },
        { id: 'muc-vii-chi-day-ten-kinh', label: 'Mục VII: Chỉ dạy tên kinh' },
        { id: 'muc-viii-nghe-phap-duoc-tang-tien', label: 'Mục VIII: Nghe pháp được tăng tiến' },
      ],
    },
  ],
}

export default lesson
