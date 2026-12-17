import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <h2 id="chuong-ii-nuong-cho-ngo-ma-vien-tu">Chương II: Nương chỗ ngộ mà viên tu</h2>
    <h2 id="muc-i-neu-ra-cai-can-de-chi-cho-me">Mục I: Nêu ra cái căn để chỉ chỗ mê</h2>
    <h3 id="doan-i-xin-khai-thi-cach-coi-nut">Đoạn I — Xin khai thị cách cởi nút</h3>
    <p>Ông A Nan bạch Phật rằng: “Thưa Thế Tôn, tuy Như Lai đã dạy nghĩa quyết định thứ hai, song tôi xem trong thế gian, những người cởi nút, nếu không biết đầu nút ở đâu, thì chắc không thể cởi được. Bạch Thế Tôn, tôi và các hàng hữu học Thanh Văn trong Hội này cũng giống như vậy. Từ vô thỉ đến nay, chúng tôi cùng sinh, cùng diệt với các thứ vô minh, tuy được thiện căn nghe nhiều Phật pháp thế này, nhưng tiếng là xuất gia mà cũng như người sốt rét cách nhật; xin nguyện đức Đại từ thương xót kẻ chìm đắm, chính nơi thân tâm hiện nay, chỉ cho chúng tôi thế nào là nút, do đâu mà cởi, cũng khiến cho chúng sinh khổ não vị lai được khỏi luân hồi, không sa vào ba cõi”.</p>
    <p>Nói lời ấy rồi ông A Nan và cả đại chúng, năm vóc gieo xuống đất, khóc lóc thành khẩn, trông mong lời khai thị vô thượng của đức Như Lai.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Trong đoạn này, ông A Nan nghe Phật dạy phải xét trừ cỗi gốc phiền não, nghĩa là phải cởi cho được cái nút ràng buộc, thì mới được giải thoát, nên ông yêu cầu Phật, chính nơi thân tâm hiện tiền, chỉ cho thế nào là nút, do đâu mà cởi.</em></p>
    </div>
    <h3 id="doan-ii-thap-phuong-nhu-lai-phong-hao-quang-dong-mot-loi-neu-ra-cai-can">Đoạn II — Thập phương Như Lai phóng hào quang, đồng một lời nêu ra cái căn</h3>
    <p>Khi bấy giờ, đức Thế Tôn thương xót ông A Nan và hàng hữu học trong Hội, lại cũng vì tất cả chúng sinh đời vị lai tạo cái nhân xuất thế, làm cái đạo nhãn tương lai; Ngài dùng tay sáng ngời xoa đỉnh đầu ông A Nan. Liền khi ấy, trong tất cả thế giới, chư Phật mười phương, sáu thứ rung động; các đức Như Lai, số như vi trần; trong các cõi ấy, mỗi Ngài đều có hào quang báu từ nơi đỉnh đầu phát ra; hào quang ấy, đồng một thời từ các cõi kia đến rừng Kỳ Đà, soi nơi đỉnh đầu của đức Như Lai; tất cả đại chúng đều được cái chưa từng có.</p>
    <p>Khi bấy giờ, ông A Nan và cả đại chúng đều nghe các đức Như Lai mười phương, số như vi trần, tuy khác miệng, nhưng đồng một lời, bảo ông A Nan rằng: “Hay thay cho A Nan! Ông muốn biết cái câu sinh vô minh là cái đầu nút, khiến ông phải luân hồi sinh tử, thì nó chính là sáu căn của ông, chứ không phải vật gì khác; ông lại muốn biết tính vô thượng Bồ đề, khiến ông chóng chứng đạo quả an vui, giải thoát, vẳng lặng, diệu thường, thì cũng chính là sáu căn của ông, chứ không phải vật gì khác”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Pháp giới tính như như bình đẳng, vốn không có cột, không có cởi; nhưng đã trót vì mê lầm, hóa ra có ràng buộc, thì cũng phải dùng phương tiện cởi mở để cho được giải thoát. Giải thoát và ràng buộc là do nhận thức đúng đắn hay nhận thức sai lầm nơi căn trần đối hiện; vì thế, nên thập phương Như Lai đồng một lời bảo ông A Nan rằng cái nút vô minh, khiến cho ông phải luân hồi, tức là sáu căn của ông, cũng như cái tri kiến cho ông được giải thoát, cũng tức là sáu căn của ông, chứ không phải vật gì khác.</em></p>
    </div>
    <h3 id="doan-iii-chi-ro-can-tran-de-lua-bo-cai-vong-thuc">Đoạn III — Chỉ rõ căn trần để lựa bỏ cái vọng thức</h3>
    <p>Ông A Nan, tuy được nghe pháp âm như vậy, tâm còn chưa rõ, cúi đầu bạch Phật: “Làm sao cái khiến cho tôi bị luân hồi, sống chết hay được an vui, diệu thường, cũng đều là sáu căn, chứ không phải vật gì khác?.</p>
    <p>Phật bảo ông A Nan: “Căn và trần, đồng một nguồn, cột và cởi không phải hai, cái thức phân biệt là luống dối như hoa đốm giữa hư không. A Nan, nhân cái trần, mà phát ra cái biết của căn, nhân cái căn, mà có ra cái tướng của trần, tướng phần sở kiến và kiến phần năng kiến đều không có tự tính, như những hình cây lau gác vào nhau”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Ông A Nan chưa rõ điều ấy, nên Phật lại dạy thêm: Căn và trần đồng một nguồn, cột và cởi không phải hai, cái thức phân biệt là luống dối như hoa đốm giữa hư không. Căn là năng tri, là chủ quan hay biết; trần là sở tri, là khách quan bị hay biết; theo phân biệt của thế gian thì hình như khác nhau lắm, nhưng xét cho kỹ, thì chủ và khách, năng và sở đều đối đãi với nhau mà thành; nếu không có sở, thì lấy gì mà gọi là năng, nếu không có năng, thì do đâu mà lập thành sở; năng và sở đối hiện ra nhau, nương với nhau mà có; ngoài năng không có sở, ngoài sở không có năng, năng và sở không thể tách rời nhau, nên phải đồng một nguồn, không thể có bản tính khác nhau được; vì vậy, theo pháp tướng, kiến phần năng tri và tướng phần sở tri đều do một thức thể biến hiện, như hai cái tay của một thân người, thật không có gì đáng phân biệt một bên là năng, một bên là sở.</em></p>
      <p><em>Căn và trần đồng một thể tính, đồng một nguồn gốc, không thể tách rời nhau, nhưng chúng sinh mê lầm không rõ điều ấy, nơi căn trần đối hiện, lại giả dối phân biệt, nhận cái căn thuộc về tâm năng tri và cái trần là cảnh sở tri, làm cho ngoài tâm có cảnh, ngoài cảnh có tâm, tâm và cảnh đối lập với nhau, sinh ra những điều ràng buộc. Chư Phật, Bồ Tát giác ngộ căn và trần là đồng thể; nơi căn trần đối hiện, không phân biệt năng sở, nên được giải thoát khỏi các sự ràng buộc. Như thế, thì cột cũng chính nơi căn trần đối hiện mà bị ràng buộc, cởi cũng chính là nơi căn trần đối hiện mà được giải thoát, chứ không phải có thay đổi gì nơi căn trần cả.</em></p>
      <p><em>Căn và trần đã không có lỗi, thì cái lỗi do đâu? Tất cả những điều mê lầm đều do cái thức phân biệt, chia ra sự này, vật khác, trong sự thật không hai, không khác; cái thức phân biệt như thế, chỉ do mê lầm mà thành, không có thật thể, nên ví dụ như hoa đốm giữa hư không; nếu nhận rõ nhân cái trần mới thành cái căn, nhân cái căn mới thành cái trần, thì trần và căn đều không có tính riêng, đều nương nhau mà phát hiện như huyễn như hóa và cái thức phân biệt thật có căn riêng, có trần riêng, lại càng giả dối như huyễn như hóa nữa.</em></p>
      <p><em>Khi chúng ta xem một bụi lau, các cây lau gác nhau, làm cho ở giữa thành những hình chéo, những hình vuông khác nhau; tất cả những hình như vậy đều không có tự thể, đều do các cây lau gác lại với nhau mà thành, nên mỗi khi có một cây lau lay động, thì hình gác đó cũng thay đổi theo, không có gì là nhất định. Cái thức cũng giống như vậy, nó theo duyên mà phát khởi, như huyễn như hóa, không có gì là nhất định.</em></p>
    </div>
    <h3 id="doan-iv-lua-bo-cai-vong-de-bay-to-cho-thanh-tinh-chan-that">Đoạn IV — Lựa bỏ cái vọng để bày tỏ chỗ thanh tịnh chân thật</h3>
    <p>“Vậy nên nay ông chính nơi tri kiến, lập ra tướng tri kiến, thì tức là cỗi gốc vô minh; chính nơi tri kiến, không có tướng tri kiến, thì đó là vô lậu chân tịnh Niết Bàn, làm sao trong ấy lại còn có vật gì khác”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Xét như trên thì rõ, cột và cởi đều do nhận thức sai lầm hay đúng đắn. Nếu nơi tri kiến, phân biệt lập thành những tướng năng tri và sở tri thì tức là cỗi gốc vô minh. Nếu nơi tri kiến, không thấy có tướng năng tri, sở tri thì tức là giác ngộ, là chân như trí, là căn bản trí, là tự tính thanh tịnh Niết Bàn, chứ không phải tìm đâu xa nữa.</em></p>
    </div>
    <h3 id="doan-v-noi-bai-ke-chi-ro-chan-va-vong-khong-co-tinh-he-theo-tinh-vien-th">Đoạn V — Nói bài kệ chỉ rõ chân và vọng không có tính, hễ theo tính Viên Thông thì xoay về bản giác</h3>
    <p>Khi bấy giờ, đức Thế Tôn muốn lặp lại nghĩa này mà nói bài kệ rằng:</p>
    <blockquote>
      <p>“Nơi chân tính hữu vi là không,<br />
Vì duyên sinh nên giống như huyễn;<br />
Vô vi, thì không sinh, không diệt,<br />
Chẳng thật như hoa đốm hư không.<br />
Nói cái vọng để tỏ cái chân,<br />
Vọng, chân ấy, cả hai đều vọng;<br />
Còn không phải chân và phi chân,<br />
Làm sao có năng kiến, sở kiến,<br />
Thức ở giữa, không có thật tính,<br />
Vậy nên, như hình lau gác nhau.<br />
Cột và cởi đồng một sở nhân,<br />
Thánh và phàm không có hai đường.<br />
Hãy xét tính hình lau gác nhau,<br />
Đâu phải là không hay là có.<br />
Mê mờ nghĩa đó, là vô minh,<br />
Phát minh nghĩa đó, thì giải thoát.<br />
Cởi nút, tuy phải theo thứ lớp,<br />
Sáu đã cởi, một cũng không còn.<br />
Nơi các căn, chọn tính viên thông,<br />
Nhập lưu được, thì thành chánh giác.<br />
Thức A đà na rất nhỏ nhiệm,<br />
Tập khí lưu hành như nước dốc;<br />
E lầm là chân hay phi chân,<br />
Nên tôi thường không diễn giảng đến.<br />
Tự tâm trở chấp lấy tự tâm,<br />
Không phải huyễn, thành ra pháp huyễn,<br />
Không chấp trước, không gì phi huyễn<br />
Cả cái phi huyễn còn không sinh,<br />
Pháp huyễn, làm sao thành lập được.<br />
Ấy gọi là như huyễn Tam ma đề,<br />
Bảo giác chắc như Kim Cương vương,<br />
Không nhiễm, tịnh như Diệu Liên hoa;<br />
Gẩy ngón tay, vượt hàng vô học;<br />
Pháp ấy, không gì so sánh được,<br />
Là một đường thẳng vào Niết Bàn,<br />
Của các đức Thế Tôn mười phương”.</p>
    </blockquote>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Trong đoạn này, Phật tóm tắt những đạo lý đã dạy từ trước, trong một bài kệ, để chỉ rõ đường lối tu hành như huyễn Tam ma đề.</em></p>
      <p><em>Hai câu đầu “Nơi chân tính hữu vi là không. Vì duyên sinh nên giống như huyễn” cốt chỉ rõ tất cả các pháp hữu vi thế gian đều không có tự tính. Đối với vọng tưởng của chúng sinh, thì các pháp hữu vi là có, nhưng sự thật, thì các pháp hữu vi không thật có. Phật nêu ba chữ “nơi chân tính” để chỉ rõ rằng Phật đương nói về thật tính của sự vật, chứ không phải nói theo sự hiểu biết thông thường của thế gian, do đó, tránh được cái lỗi “thế gian tương vi”. Mỗi khi lập ra tỷ lượng thì đều đủ ba phần “tông, nhân và dụ”. Trong câu này, “Nơi chân tính hữu vi là không” thuộc về tông, “vì duyên sinh” thuộc về nhân và “giống như huyễn” thuộc về dụ. Như có người hỏi, tại sao nơi chân tính, các pháp hữu vi lại là không thật có, thì đáp rằng vì các pháp ấy là duyên sinh. Nếu họ lại hỏi tại sao duyên sinh lại không thật có, thì đáp rằng vì nó như các trò huyễn thuật.</em></p>
      <p><em>Duyên sinh là thế nào? Duyên sinh là do những ảnh hưởng, đối đãi, kết hợp, nương tựa, liên hệ của các sự vật khác mà hóa ra có, như do các chữ kết hợp lại mà thành một câu văn. Câu văn này, chỉ là sự kết hợp của các chữ, ngoài các chữ thì không còn gì đáng gọi là câu văn; lại khi thêm một số chữ, bớt một số chữ hay xáo lộn một số chữ, thì câu văn đã thay đổi, không còn là câu văn trước nữa; như thế, câu văn thật là duyên sinh, không có tự tính. Song, nói câu văn cho dễ hiểu, chứ tất cả sự sự vật vật, thân thể cũng như hoàn cảnh, đều đối đãi với nhau mà thành, do cái này có nên cái kia có, do cái kia có nên cái này có, vốn không có tự tính, nên đều là duyên sinh cả. Tất cả sự sự vật vật, tức là tất cả các pháp hữu vi, dầu thuộc về tâm hay thuộc về cảnh, đều duyên sinh như thế, đều không có tự tính như thế, nên chỉ hình như có, chứ không phải thật có. Các nhà huyễn thuật, nơi không có cây, thôi miên quần chúng, làm cho thấy có cây; nơi không có cọp, làm cho thấy có cọp; cái cây đó, con cọp đó chỉ hình như có, chứ không phải thật có, nên dùng làm ví dụ. Đạo lý của câu này rất quan trọng, nhận rõ và thật chứng đạo lý này, thì được giải thoát khỏi tất cả các sự mê lầm của thế gian.</em></p>
      <p><em>Hai câu thứ hai “Vô vi thì không sinh, không diệt, chẳng thật như hoa đốm hư không”, cốt đối trị các pháp chấp, lầm nhận thật có Niết Bàn, thật có giải thoát. Các pháp vô vi có sáu thứ là: Hư không vô vi, Trạch diệt vô vi, Phi trạch diệt vô vi, Tưởng thụ diệt vô vi, Bất động vô vi, Chân như vô vi.</em></p>
      <p><em>Vô vi chỉ đối với hữu vi mà lập thành; hữu vi đã không thật có, thì đối với gì mà gọi là vô vi. Vì thế, nên Phật bác sự cố chấp thật có vô vi như sau: Các pháp vô vi không thật có, vì không sinh, không diệt vậy, như hoa đốm giữa hư không.</em></p>
      <p><em>Hai câu thứ ba “Nói cái vọng, để tỏ cái chân, vọng, chân ấy, cả hai đều vọng” cốt để chỉ rõ sự thật là tuyệt đối, không thể dùng những tư tưởng để đối đãi mà hình dung sự thật được. Vì thế, khi nói các pháp hữu vi là vọng để bày tỏ vô vi là chân, thì đó chỉ là phương tiện. Đến khi nhận rõ hữu vi, vô vi đều không thật có thì mới biết cái chân, đối với cái vọng, chưa phải là sự thật. Người tu hành khi trực nhận các pháp hữu vi là giả dối, không thật có, thì đã nhận đúng sự thật rồi; nếu trong khi ấy, lại lập ra cái “không thật có”, đối đãi với cái “thật có”, thì đã vẽ rắn thêm chân, tự che lấp sự thật mà thôi.</em></p>
      <p><em>Bốn câu sau “Còn không phải chân và phi chân, làm sao có năng kiến, sở kiến, thức ở giữa, không có thật tính, vậy nên, như hình lau gác nhau” cốt để chỉ rõ chân tính là tuyệt đối, cả cái đối đãi thành chân với không chân cũng không còn, huống nữa, là cái đối đãi thành năng và sở. Căn và trần đối đãi với nhau mà thành, nên đều là duyên sinh như huyễn; vậy cái thức, ở giữa căn trần, do căn trần duyên nhau mà có phân biệt, thì lại càng duyên sinh như huyễn. Căn và trần, ví dụ như những cây lau, do tứ đại kết hợp mà thành, nên cùng với các pháp hữu vi đều là duyên sinh như huyễn; các cây lau, căn trần gác lại với nhau thành những hình vuông, hình chéo ở giữa, tức là cái thức phân biệt, thì cái thức ấy rõ ràng là giả dối, không có gì là chắc thật cả.</em></p>
      <p><em>Sáu câu sau “Cột và mở đồng một sở nhân, thánh và phàm không có hai đường. Hãy xét tính hình lau gác nhau, đâu phải là không hay là có. Mê mờ nghĩa đó, là vô minh, phát minh nghĩa đó, là giải thoát”, cốt để chỉ rõ nơi căn, trần đối hiện, phát ra vọng tưởng phân biệt, thì tức là cột và cũng chính nơi căn, trần đối hiện, nhận rõ tất cả đều duyên khởi như huyễn, không có gì đáng phân biệt, thì tức là cởi. Như thế, cột và cởi đồng nhân nơi căn, trần hiện tiền mà có, chứ không phải ngoài căn, trần mà có, do đó, thánh và phàm cũng chỉ khác nhau ở chỗ nhận thức đúng đắn và nhận thức sai lầm mà thôi. Phật dạy, hãy xét những hình chéo, hình vuông do các cây lau gác lại mà thành, để nhận rõ thật tính của nó là thế nào. Nói rằng có, thì ngoài các cây lau ra, không có các hình lau gác; nói rằng không, thì khi các cây lau gác nhau, vẫn thấy hình như có những hình chéo và hình vuông. Tất cả các pháp, bản tính đều như vậy; nó đều là duyên khởi, không có tự tính, như huyễn như hóa, ra ngoài cái có và cái không; nhân duyên hội họp, thì nó hình như có, nhưng không phải thật có. Nếu mê lầm, không nhận rõ pháp tính như thế, chấp có thật ngã, thật pháp, thì tức là vô minh. Nếu phát minh ra được đạo lý ấy, nhận rõ pháp tính là duyên khởi như huyễn, thì liền được giải thoát.</em></p>
      <p><em>Bốn câu sau “Cởi nút, tuy phải theo thứ lớp, sáu đã cởi, một cũng không còn. Nơi các căn, chọn tính viên thông, nhập lưu được, thì thành chính giác” cốt chỉ cho biết, về lý, tuy có thể ngộ liền được như thế, nhưng về sự, thì cần phải nương theo lý mà tu tập, lần lượt trừ thói quen mê lầm, cũng như cởi nút phải theo thứ lớp. Đến khi sáu nút đều đã cởi xong, nếu lại chấp còn cái một, thì tức là vẽ rắn thêm chân, vì do có các nút, nên có sự đối đãi giữa một và sáu, các nút đã cởi hết rồi, không còn gì đáng gọi là sáu, thì do đâu mà có cái một. Bản tính của các căn là diệu chân như tính, ra ngoài các sự phân biệt, nào có, nào không, nào năng, nào sở. Tính ấy, cũng tức là bản tính của tất cả sự vật, không cuộc vào một thân nào, không cuộc vào một pháp nào, thông suốt cùng khắp, không có gì ngăn ngại, nên gọi là viên thông. Tính viên thông ấy, mọi người đều có sẵn; khi quan sát thật tính sự vật, chứng nhập tính viên thông, thì là nhập lưu và thành chính giác.</em></p>
      <p><em>Bốn câu “Thức A Đà Na rất nhỏ nhiệm, tập khí lưu hành như nước dốc; e lầm là chân hay phi chân. Nên tôi thường không diễn giảng đến” cốt chỉ rằng tu tập tức là huân tập thức thứ tám A Đà Na với những tâm niệm tự giác. A Đà Na thức, dịch là chấp trì thức, bản tính là vô ký, không phải thiện, không phải ác, tùy theo sự huân tập mà hiện ra có thiện, có ác, có mê, có ngộ. Chúng sinh mãi theo vọng tưởng chấp có thật ngã, dùng vọng tưởng ấy huân tập A Đà Na thức, làm cho trong A Đà Na thức có những tập khí (tức là những chủng tử) chấp ngã. Do có những tập khí chấp ngã như thế, nên gọi A Đà Na thức là A Lại Gia thức, tức là cái tạng thức nắm giữ tập khí chấp ngã.</em></p>
      <p><em>Khi diệt trừ được ngã chấp, nghĩa là khi chủng tử vô ngã trí đủ sức ngăn cản không cho chủng tử chấp ngã phát khởi ra hiện hành, thì A Đà Na thức lại đổi tên là Dị thục thức.</em></p>
      <p><em>Dị là khác, thục là thành thục; dị thục gồm có ba nghĩa: Nghĩa thứ nhất, là khác thời gian mà thành thục, như mỗi ngày học một ít chữ, lâu ngày thành người biết chữ. Nghĩa thứ hai, là khác loài mà thành thục, như người học toán học, lúc học trong sách thì khác, đến khi ra ứng dụng, thì lại làm được những bài toán không có trong sách. Nghĩa thứ ba, là biến ra khác mà thành thục, tức là do sự huân tập lâu ngày, chất chứa trong tạng thức, mà có thể biến ra những kết quả đột xuất, khác với những điều đã được huân tập, như người học rộng, suy xét nhiều, có thể phát minh những điều chưa có trong sách vở, hoặc khác hẳn với những điều đã ghi trong sách vở.</em></p>
      <p><em>Vì Dị thục thức theo cái nhân của sự huân tập mà hiện ra quả, nên tùy sự huân tập, cái quả nơi Dị thục thức thường có thay đổi.</em></p>
      <p><em>Đến khi diệt hết pháp chấp, nghĩa là các chủng tử pháp chấp bị chân như trí ngăn cản không cho hiện hành, thì Đệ bát thức biến thành thuần thiện, không còn là vô ký, do đó, không thể chịu các phiễn não mê lầm huân tập nữa. Khi ấy, A Đà Na thức đổi tên là Bạch tịnh thức (Am Ma La thức), kết hợp với Đại viên kính trí và người tu hành được lên Kim cương địa, nghĩa là chứng được thường trụ pháp thân.</em></p>
      <p><em>Thức A Đà Na là cái sức làm cho có sống, nên rất nhỏ nhiệm; nó phát sinh ra ý thức, nhưng ý thức không thể trực tiếp biết nó được. Nó theo các sự huân tập mà thành những thói quen, gọi là tập khí hay là chủng tử; những thói quen nầy, sinh rồi diệt, diệt rồi sinh, kín đáo tiếp tục mãi mãi trong Đệ bát thức, chỉ khi nào gặp nhân duyên khởi ra hiện hành, thì mới thấy được mà thôi. Ví dụ trong Đệ bát thức còn tập khí nóng giận, ngày thường không ai biết được, đến khi gặp trường hợp nào đó, phát ra nóng giận thì mới rõ tập khí nóng giận vẫn còn, chứ không phải mất hẳn. Tập khí còn mãi như vậy, nhưng không phải đứng yên một chỗ. Ví dụ dòng nước dốc, lớp trước, lớp sau nối nhau không dứt, nên thấy hình như có dòng nước ở mãi một chỗ; sự thật, thì dòng nước đó không lúc nào đứng yên. Dòng tập khí cũng vậy, không lúc nào đứng yên. Phật thường ít nói đến Đệ bát thức, vì nó nhỏ nhiệm khó nhận; nếu nói là chân, thì trong Đệ bát thức của chúng sinh còn rất nhiều tập khí phiền não mê lầm cần phải dứt trừ; nhưng, nếu nói là phi chân (không phải là chân) thì ngoài Đệ bát thức ra, không biết lấy gì mà tu tập nữa. Ví như cái kho, đưa vào vật gì, thì giữ vật ấy; khi đưa cát vào đầy kho, thì gọi là kho cát, khi đưa vàng vào đầy kho, thì gọi là kho vàng, chứ bản tính của cái kho, không phải là vàng hay là cát. Đệ bát thức cũng vậy, nó tùy sự huân tập, mà có hiện tượng thay đổi, nhưng bản thân của nó, thì không thay đổi.</em></p>
      <p><em>Huân tập, có nghĩa như là ướp các mùi; ướp mùi thối vào cái áo, thì cái áo hôi thối, ướp mùi thơm vào cái áo, thì cái áo hóa thơm. Đệ bát thức cũng vậy; đem những tâm niệm phiền não mê lầm mà huân tập, thì Đệ bát thức hóa thành có nhiều tập khí phiền não mê lầm; ngược lại, nếu đem những tâm niệm từ bi giác ngộ mà huân tập, thì Đệ bát thức cũng hóa thành có nhiều tập khí từ bi giác ngộ.</em></p>
      <p><em>Tu tập là đổi những thói quen mê lầm phiền não thành những thói quen từ bi giác ngộ, cho nên, cần phải có công tu tinh tiến lâu ngày, mới được kết quả. Chỉ khi nào, tập khí giác ngộ có đủ sức mạnh lấn át được tập khí mê lầm, thì mới chứng được những đạo quả trên con đường Bồ đề.</em></p>
      <p><em>Năm câu sau “Tự tâm trở chấp lấy tự tâm, không phải huyễn, thành ra pháp huyễn. Không chấp trước, không gì phi huyễn, cả cái phi huyễn còn không sinh, pháp huyễn, làm sao thành lập được”, cốt chỉ rõ pháp giới tính (tâm tính) là duy nhất, không có gì là năng, là sở, là vọng, là chân; chỉ vì mê lầm chia ra năng sở, phát ra chấp trước, nên mới phân biệt có tâm, có cảnh, có căn, có trần và tất cả sự vật; đó chỉ là đem tự tâm mà đối lập, mà chấp trước cái tự tâm mà thôi. Do chấp trước như thế, nên chia ra có năng tri, có sở tri, có căn thân, có hoàn cảnh, đối đãi với nhau thành ra các pháp như huyễn, mặc dầu bản tính của tất cả đều là pháp giới tính, thường trụ không thay đổi, không có gì là huyễn hóa cả. Nếu không chấp trước nữa, thì tất cả các pháp, do vọng tưởng chấp trước tạo thành, đều là như huyễn, kể cả cái tính phi huyễn, cũng là như huyễn. Như thế, thì chẳng những không sinh ra cái tướng sai khác như huyễn của tất cả các sự vật, mà cũng không sinh ra cái tướng phi huyễn nữa.</em></p>
      <p><em>Bốn câu sau “Ấy gọi như huyễn Tam ma đề, bảo giác chắc như Kim Cương vương, không nhiễm, tịnh như Diệu Liên hoa, gẩy ngón tay, vượt hàng vô học” chỉ rõ phép tu như thế là tu “như huyễn Tam ma đề” nghĩa là quán tất cả các pháp thế gian và xuất thế gian đều như huyễn, hình như có, chứ không phải thật có, nghĩa là, đem tính như huyễn mà lan khắp, mà in vào tất cả các pháp; ngoài tính như huyễn ra, không còn một pháp nào nữa. Tu theo pháp như huyễn Tam ma đề như thế, thì được trí giác ngộ quý báu, vững chắc, không gì có thể phá hoại được, cũng như chất Kim Cương vương cứng chắc, không vật gì có thể phá hoại được. Trong như huyễn Tam ma đề, chân và vọng đều như huyễn, nhiễm và tịnh đều như huyễn, nên ví dụ với hoa sen nhiệm mầu, sinh ở nơi bùn mà không dính bùn. Như huyễn Tam ma đề, công dụng lớn lao, làm cho ở trong cảnh giới chúng sinh mà vẫn không rời tự tính thanh tịnh Niết Bàn, nên tu theo pháp này, trong giây lát là đã vượt trên hàng vô học Tiểu thừa, còn ở trong vòng có với không, chưa diệt trừ được pháp chấp.</em></p>
      <p><em>Ba câu sau: “Pháp ấy, không gì so sánh được, là một đường thẳng vào Niết Bàn, của các đức Như Lai mười phương”, cốt để chỉ rõ pháp như huyễn Tam ma đề, không thay đổi cảnh giới mà giác ngộ pháp giới tính, phát ra diệu dụng như huyễn của pháp giới tính, hóa độ chúng sinh như huyễn, đó là phép tu tối cao, tối diệu, không gì có thể so sánh được. Thập phương Như Lai đều do con đường ấy, mà vào tự tính thanh tịnh Niết Bàn, mà viên mãn vô lượng vô biên công đức. Các vị Bồ Tát tu các pháp môn khác, khi đã giác ngộ, cũng phải dùng như huyễn Tam ma đề để độ sinh thành Phật. Các vị Bồ Tát tu như huyễn Tam ma đề, thì đi thẳng một đường vào tự tính thanh tịnh Niết Bàn, vì như huyễn không có lỗi, nghĩa là luôn luôn hợp với trung đạo, ra ngoài cái có và cái không. Pháp như huyễn Tam ma đề thật là thù thắng, nó chính nơi cảnh giới vọng tưởng mà chứng nhập cảnh giới bất tư nghì, nó phá trừ phiền não mê lầm đến tột gốc, đồng thời làm cho người tu hành làm rất nhiều việc mà vẫn không bị tán loạn, vẫn luôn luôn tinh tiến trên con đường tu tập.</em></p>
      <p><em>Bài kệ này, ý nghĩa rất sâu xa, thật là câu chú Hiển giáo của Kinh Thủ Lăng Nghiêm. Người tu hành luôn luôn ghi nhớ bài kệ này, tu tập theo bài kệ này, thì nhất định thành đạo chứng quả.</em></p>
    </div>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-kinh-thu-lang-nghiem-luoc-giang-bai-22-neu-ra-cai-can-de-chi-cho-me',
  slug: 'bai-22-neu-ra-cai-can-de-chi-cho-me',
  title: 'Chương II · Mục I: Nêu ra cái căn để chỉ chỗ mê',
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
        { id: 'chuong-ii-nuong-cho-ngo-ma-vien-tu', label: 'Chương II: Nương chỗ ngộ mà viên tu' },
        { id: 'muc-i-neu-ra-cai-can-de-chi-cho-me', label: 'Mục I: Nêu ra cái căn để chỉ chỗ mê' },
        { id: 'doan-i-xin-khai-thi-cach-coi-nut', label: 'Đoạn I — Xin khai thị cách cởi nút', indent: 1 },
        { id: 'doan-ii-thap-phuong-nhu-lai-phong-hao-quang-dong-mot-loi-neu-ra-cai-can', label: 'Đoạn II — Thập phương Như Lai phóng hào quang, đồng một lời nêu ra cái căn', indent: 1 },
        { id: 'doan-iii-chi-ro-can-tran-de-lua-bo-cai-vong-thuc', label: 'Đoạn III — Chỉ rõ căn trần để lựa bỏ cái vọng thức', indent: 1 },
        { id: 'doan-iv-lua-bo-cai-vong-de-bay-to-cho-thanh-tinh-chan-that', label: 'Đoạn IV — Lựa bỏ cái vọng để bày tỏ chỗ thanh tịnh chân thật', indent: 1 },
        { id: 'doan-v-noi-bai-ke-chi-ro-chan-va-vong-khong-co-tinh-he-theo-tinh-vien-th', label: 'Đoạn V — Nói bài kệ chỉ rõ chân và vọng không có tính, hễ theo tính Viên Thông thì xoay về bản giác', indent: 1 },
      ],
    },
  ],
}

export default lesson
