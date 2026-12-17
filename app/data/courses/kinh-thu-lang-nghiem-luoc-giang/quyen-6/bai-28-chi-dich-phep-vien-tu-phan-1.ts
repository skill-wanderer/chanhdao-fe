import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <h2 id="muc-v-chi-dich-phep-vien-tu">Mục V: Chỉ đích phép viên tu</h2>
    <h3 id="doan-i-phong-hao-quang-hien-diem-lanh">Đoạn I — Phóng hào quang, hiện điềm lành</h3>
    <p>Khi bấy giờ, đức Thế Tôn nơi sư tử tọa, năm vóc đồng phóng ra hào quang báu, rọi xa trên đỉnh thập phương Như Lai số như vi trần và trên đỉnh các vị Pháp vương tử, các vị Bồ Tát. Các đức Như Lai kia, năm vóc cũng đồng phóng ra hào quang báu, từ các thế giới, số như vi trần, đến rọi trên đỉnh Phật và trên đỉnh các vị Đại Bồ Tát và A La Hán trong Hội; rừng cây, ao hồ đều diễn ra pháp âm; hào quang giao xen cùng nhau như lưới tơ báu. Cả trong đại chúng được cái chưa từng có; tất cả đều được Kim cương tam muội. Liền khi ấy, trời mưa hoa sen bách bảo màu xanh, màu vàng, màu đỏ, màu trắng xen lộn lẫn nhau, thập phương hư không hóa thành sắc thất bảo. Đất liền, núi sông của cõi Sa Bà nầy cùng một lúc không hiện ra, chỉ thấy vi trần quốc độ thập phương hợp thành một giới, tiếng hát ca ngợi tự nhiên nổi lên.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Trong đoạn nầy, đức Phật Thích Ca và thập phương Như Lai đồng phóng hào quang giao xen như lưới tơ báu, rừng cây, ao hồ đều diễn pháp âm, trời mưa hoa sen bách bảo đủ các màu sắc, thập phương hư không thành sắc thất bảo; thập phương thế giới hợp thành một thế giới, nổi lên tiếng ca ngợi công đức của Phật. Đó là điềm lành, chứng tỏ tam thế chư Phật đều đồng một pháp giới tính, thập phương thế giới đều đồng một pháp giới tính, chỉ do vọng tưởng hóa thành cách biệt, có lớn, có nhỏ, có một, có nhiều, có mê, có ngộ, nhưng sự thật vẫn luôn luôn viên dung, không có sai khác, cho đến loài hữu tình, vô tình cũng đều bằng bậc, không có sai khác. Tất cả đại chúng, được hào quang chư Phật soi đỉnh đầu, đều chứng được Kim cương tam muội, tức là Như huyễn tam muội, là Thủ Lăng Nghiêm tam muội.</em></p>
    </div>
    <h3 id="doan-ii-phat-bao-ngai-van-thu-lua-chon-can-vien-thong">Đoạn II — Phật bảo ngài Văn Thù lựa chọn căn Viên Thông</h3>
    <p>Khi bấy giờ, đức Như Lai bảo Ngài Văn Thù Sư Lỵ Pháp vương tử rằng: “Ông hãy xét trong 25 vị vô học Đại Bồ Tát và A La Hán, mỗi mỗi đều trình bày phương tiện hành đạo lúc đầu, đều nói tu tập tính viên thông chân thật; chỗ tu hành của các vị kia, thật không có hơn, kém, trước, sau gì khác nhau. Nay tôi muốn khiến cho ông A Nan khai ngộ, thì trong 25 phép tu, phép nào hợp với căn cơ của ông ấy; lại, sau khi tôi diệt độ rồi, chúng sinh trong cõi nầy vào thừa Bồ Tát, cầu đạo vô thượng, thì do pháp môn phương tiện gì, được dễ thành tựu hơn?”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Sau khi đại chúng đã nghe các vị Đại Bồ Tát và A La Hán trình bày những phương tiện tu chứng đi đến thành đạo, Phật dạy Ngài Văn Thù Sư Lỵ, vì ông A nan và các chúng sinh trong cõi Sa Bà, lựa chọn phép tu nào thích hợp hơn cả. Cả 25 vị thánh nhân đều chứng được tính viên thông, các phương pháp tu hành của các Ngài, thật không gì đáng gọi là hơn hay là kém, là nhanh hay là chậm, cho nên, sự lựa chọn của Ngài Văn Thù, cũng chỉ là sự lựa chọn, theo cơ cảm hiện tiền mà thôi.</em></p>
    </div>
    <h3 id="doan-iii-lua-ra-nhung-can-khong-phai-vien">Đoạn III — Lựa ra những căn không phải viên</h3>
    <p><strong>Chi 1.- Tán thán tính giác vốn diệu và chỉ rõ mê vọng vốn không.</strong></p>
    <p>Ngài Văn Thù Sư Lỵ Pháp vương tử, vâng từ chỉ của Phật, liền từ chỗ ngồi đứng dậy, đảnh lễ nơi chân Phật, dựa vào uy thần của Phật, nói bài kệ đáp lại:</p>
    <blockquote>
      <p>“Bản tính biển giác khắp đứng lặng,<br />
Tính khắp đứng lặng vốn nhiệm mầu,<br />
Bản minh chiếu ra hình như sở,<br />
Lập tướng sở, bỏ mất bản minh.<br />
Do mê vọng, mà có hư không,<br />
Nương hư không, lập thành thế giới;<br />
Tư tưởng chăm chú thành cõi nước,<br />
Hay biết mọi việc, là chúng sinh.<br />
Hư không sinh ra trong đại giác,<br />
Như một bọt nước sinh trong bể;<br />
Các nước hữu lậu, như vi trần,<br />
Đều nương hư không, mà phát sinh;<br />
Bọt nước diệt, vốn không hư không,<br />
Huống nữa là, hình tướng ba cõi”.</p>
    </blockquote>
    <p><strong>Chi 2- Nêu rõ phương tiện có mau chậm.</strong></p>
    <blockquote>
      <p>“Bản tính xoay về, vốn không hai,<br />
Phương tiện tu chứng có nhiều cách,<br />
Cách nào cũng thông vào bản tính,<br />
Nói thuận, nghịch, chỉ là phương tiện;<br />
Do hàng sơ tâm vào tam muội,<br />
Bên mau, bên chậm không đồng nhau”.</p>
    </blockquote>
    <p><strong>Chi 3.- Lựa ra 6 trần.</strong></p>
    <blockquote>
      <p>“Vọng tưởng kết lại thành sắc trần,<br />
Hay biết không thể thông suốt được;<br />
Làm sao, chính chỗ không thông suốt,<br />
Tu hành, lại được tính viên thông?<br />
Âm thanh xen lộn với lời nói,<br />
Chỉ nương theo ý vị danh từ;<br />
Nếu một, không trùm được tất cả,<br />
Thì làm sao, được tính viên thông?<br />
Hương, chỉ lúc hợp, mới rõ biết,<br />
Lúc rời cách, thì vốn không có;<br />
Nếu sở giác, không được thường xuyên,<br />
Thì làm sao, được tính viên thông?<br />
Vị, không phải bản nhiên tự có,<br />
Cần phải nếm, mới biết có vị;<br />
Nếu giác quan, không thường duy nhất,<br />
Thì làm sao, được tính viên thông?<br />
Xúc, do các vật chạm mà biết,<br />
Không vật chạm, thì không thành xúc;<br />
Khi hợp, khi ly, không nhất định,<br />
Thì làm sao, được tính viên thông?<br />
Pháp, cũng có tên là nội trần,<br />
Nương theo trần, tất phải có sở;<br />
Năng sở, không viên dung nhập một,<br />
Thì làm sao, được tính viên thông?”.</p>
    </blockquote>
    <p><strong>Chi 4- Lựa ra 5 căn.</strong></p>
    <blockquote>
      <p>“Cái thấy, tuy rỗng suốt rất xa,<br />
Nhưng thấy trước, mà không thấy sau;<br />
Bốn bề, còn thiếu mất một nửa,<br />
Thì làm sao, được tính viên thông!<br />
Mũi, có thở ra và thở vào,<br />
Chặng giữa, hiện không có hơi thở.<br />
Nếu không viên dung sự cách bức,<br />
Thì làm sao, được tính viên thông?<br />
Ngoài sở nhập, tính nếm không thành,<br />
Nhân các vị, mới có hay biết;<br />
Không có vị, rốt ráo không có,<br />
Thì làm sao, được tính viên thông?<br />
Thân biết xúc với cảnh sở xúc,<br />
Đều có hạn, không phải cùng khắp;<br />
Nếu không nhận tính không bờ bến,<br />
Thì làm sao, được tính viên thông?<br />
Ý căn xen với các loạn tưởng,<br />
Đứng lặng, rốt cuộc không thấy gì;<br />
Nếu không thoát được các tưởng niệm,<br />
Thì làm sao, được tính viên thông?</p>
    </blockquote>
    <p><strong>Chi 5- Lựa ra 6 thức.</strong></p>
    <blockquote>
      <p>“Nhãn thức, phát khởi nhờ căn trần,<br />
Gạn cùng, vốn không có tự tướng;<br />
Cả tự thể, còn không nhất định,<br />
Thì làm sao, được tính viên thông?<br />
Tâm nghe rỗng thấu cả mười phương,<br />
Là do sức hoằng thệ rộng lớn;<br />
Sơ tâm, không thể đến chỗ ấy,<br />
Thì làm sao, được tính viên thông?<br />
Quán đầu mũi, vốn là duyên cơ,<br />
Chỉ để nhiếp tâm được an trụ;<br />
Nếu cảnh quán, lại thành sở trụ,<br />
Thì làm sao, được tính viên thông?<br />
Thuyết pháp, diệu dụng các danh từ;<br />
Cốt phải đã được khai ngộ trước;<br />
Nếu lời nói, không phải vô lậu,<br />
Thì làm sao, được tính viên thông?<br />
Giữ giới, chỉ câu thúc cái thân,<br />
Ngoài cái thân, lấy gì câu thúc;<br />
Vốn không phải cùng khắp tất cả,<br />
Thì làm sao, được tính viên thông?<br />
Thần thông, do túc tập từ trước,<br />
Nào dính gì ý thức phân biệt;<br />
Tưởng niệm, không thoát ly sự vật,<br />
Thì làm sao, được tính viên thông?”</p>
    </blockquote>
    <p><strong>Chi 6.- Lựa ra 7 đại.</strong></p>
    <blockquote>
      <p>“Nếu quán cái tính của địa đại,<br />
Thì nó ngăn ngại, không thông suốt;<br />
Pháp hữu vi, không phải chân tính,<br />
Thì làm sao, được tính viên thông?<br />
Nếu quán cái tính của thủy đại,<br />
Quán tưởng, đâu phải là chân thật,<br />
Nếu không đi đến diệu chân như,<br />
Thì làm sao, được tính viên thông?<br />
Nếu quán hỏa đại, trừ dâm dục,<br />
Chán cái có, không phải thật ly;<br />
Phương tiện, không hợp với sơ tâm.<br />
Thì làm sao, được tính viên thông?<br />
Nếu quán cái tính của phong đại,<br />
Động, tĩnh, đâu phải không đối đãi;<br />
Đối đãi, trái với vô thượng giác,<br />
Thì làm sao, được tính viên thông?<br />
Nếu quán cái tính của không đại,<br />
Hư không vô tri, không hay biết;<br />
Không biết, khác hẳn với Bồ đề,<br />
Thì làm sao, được tính viên thông?<br />
Nếu quán cái tính của thức đại,<br />
Thức sinh diệt, đâu phải thường trụ,<br />
Để tâm trong phân biệt hư vọng,<br />
Thì làm sao, được tính viên thông?<br />
Tất cả các hành đều vô thường,<br />
Tưởng niệm, vốn trong vòng sinh diệt,<br />
Nhân và quả, khác nhau như thế,<br />
Thì làm sao, được tính viên thông?”.</p>
    </blockquote>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><strong>Chi 1- Tán thán tính giác vốn diệu và chỉ rõ mê vọng vốn không.</strong></p>
      <p><em>Ngài Văn Thù Sư Lỵ lĩnh từ chỉ của Phật, dựa vào uy thần của Phật, nói bài kệ để đáp lại. Ngài Văn Thù Sư Lỵ là hiện thân của trí Bát nhã, nhận rõ căn cơ của chúng sinh, mà phương tiện hóa độ; Ngài dựa vào thần lực của Phật, lựa chọn đường tu cho những căn cơ hiện tiền, vì tất cả các vị Đại Bồ Tát, đều dựa vào thần lực của Phật, mà làm Phật sự, thì Phật sự mới được viên mãn.</em></p>
      <p><em>Hai câu kệ “Bản tính biển giác khắp đứng lặng, tính khắp đứng lặng vốn nhiệm mầu”, chỉ rõ tính giác rộng sâu như bể, không có lay động, không có tạp nhiễm, nên thường đứng lặng; tính giác lại trùm khắp pháp giới, đầy đủ tất cả các sự vật, ra ngoài các danh tướng chân, vọng, mê, ngộ, nên gọi là cùng khắp. Bản tính của biển giác cùng khắp, đầy đủ, đứng lặng như thế, lại rất nhiệm mầu, duyên khởi ra tất cả sự vật như huyễn như hóa; nhưng, tất cả những sự vật ấy, đều là cảnh giới không nghĩ bàn, không sai khác.</em></p>
      <p><em>Hai câu kệ sau “Bản minh chiếu ra hình như sở, lập tướng sở, bỏ mất bản minh” chỉ tính bản giác vốn là sáng suốt, chứ không phải như những vật vô tri. Tính sáng suốt ấy, vẫn nhiệm mầu, chiếu ra thành cảnh giới, đó là tính bản minh. Tính bản minh hiện ra cảnh giới, thì cảnh giới tức là tính bản minh, không có sai khác, không có gì đáng gọi là năng, không có gì đáng gọi là sở. Nếu không nhận được tính bản minh chiếu ra, thành cảnh giới, lập cảnh giới, thành tướng sở minh, thì lại lầm tính bản minh là năng minh; do đó, bỏ mất thật tính của bản minh, bao trùm tất cả, không có năng, sở. Chính cái nhận thức mê lầm này, là cỗi gốc sinh ra tất cả các sự mê lầm khác, vì thế, nên gọi nó là căn bản vô minh.</em></p>
      <p><em>Bốn câu “Do mê vọng, mà có hư không, nương hư không, lập thành thế giới; tư tưởng chăm chú, thành cõi nước, hay biết mọi việc là chúng sinh” nghĩa là, đồng một giác tính, lại chia ra có năng, có sở, thì lúc chưa phân biệt, chỉ thấy có hư không, lúc phân biệt, lại thành có thế giới. Do cố chấp thật có cảnh vật ngoài giác tính, chấp mãi không thôi, lớp trước, lớp sau gắn chặt với nhau, nên thành ra hình tướng các cõi nước và những luồng tâm niệm nhận biết các sự vật, theo mỗi mỗi nghiệp, thì gọi là chúng sinh. Tâm niệm, sinh rồi lại diệt, diệt rồi lại sinh, thay đổi mãi mãi, song, vì tâm niệm phát khởi liên tục theo hiện nghiệp của mỗi loài, trong một thời gian nhất định, nên chúng sinh lầm nhận, thật có cái ta và cùng với cái ta ấy, mà luân hồi sống chết. Nhưng, dầu quanh quẩn trong vòng sinh diệt, chúng sinh luôn luôn có giác tính thường trụ, chỉ cần diệt trừ những nhận thức mê lầm, thì trực nhận được giác tính mà thôi.</em></p>
      <p><em>Sáu câu “Hư không sinh ra trong đại giác, như một bọt nước sinh trong bể; các nước hữu lậu như vi trần, đều nương hư không mà phát sinh; bọt nước diệt, vốn không hư không, huống nữa là, hình tướng ba cõi”, nghĩa là, giác tính trùm khắp mười phương ba đời, ra ngoài thời gian và không gian, chỉ do nhất niệm bất giác chia ra năng, sở, mới thành có hư không. Hư không không sinh ra như thế, chẳng khác gì một bọt nước nổi lên trên bể cả, thật là nhỏ bé, so với giác tính vô lượng vô biên. Hư không không có hình tướng; đối với cái không có hình tướng đó, các nước hữu lậu có hình, có tướng, như số vi trần, mới hiện ra. Nếu nhất niệm bất giác được diệt trừ, thì vốn không có hư không, làm gì còn có những Dục giới, Sắc giới, Vô sắc giới đối hiện với hư không? Chừng ấy, bọt nước tiêu diệt, bể cả vẫn mênh mông rộng lớn, không vì bọt nước, mà thành nhỏ bé, cũng không vì sinh ra nhiều bọt nước, mà có thay đổi.</em></p>
      <p><strong>Chi 2- Nêu rõ phương tiện có mau chậm.</strong></p>
      <p><em>Sáu câu “Bản tính xoay về, vốn không hai, phương tiện tu chứng có nhiều cách, cách nào cũng thông vào bản tính, nói thuận, nghịch, chỉ là phương tiện; do hàng sơ tâm vào tam muội, bên mau, bên chậm không đồng nhau” nghĩa là, tất cả các pháp môn tu hành đều là những phương tiện, để xoay về trực nhận giác tính. Giác tính vốn không hai, nhưng phương tiện xoay về giác tính thì nhiều; tất cả các phương tiện tu hành của 25 vị thánh nhân, đều đi đến thật chứng giác tính, không có hơn kém. Vì thế nên, dầu nói thuận, hay là nghịch, cũng chỉ là phương tiện, do các hàng sơ tâm tu chứng Thủ Lăng Nghiêm tam muội theo phương pháp nầy hoặc theo phương pháp khác, thì kết quả người mau, kẻ chậm không đồng nhau.</em></p>
      <p><strong>Chi 3- Lựa ra 6 trần.</strong></p>
      <p><em>Bốn câu “Vọng tưởng kết lại thành sắc trần, hay biết không thể thông suốt được; làm sao, chính chỗ không thông suốt, tu hành, lại được tính viên thông?” cốt để chỉ rõ chỗ khó khăn của hàng sơ tâm, trong lúc tu chứng về sắc trần. Sắc trần do vọng tưởng kết lại mà thành, có tính ngăn ngại, không thông suốt. Ông Ưu Ba Ni Sa Đà quán sắc trần tan rã, cho đến vi trần, rồi chia chẻ vi trần thành ra hư không; sắc đã thành không thì không không khác sắc; do đó, chứng được tính sắc, tức là chân không, tính không tức là chân sắc, vào được tính viên thông, không còn ngăn ngại, Ngài Văn Thù nhận thấy bản tính của sắc trần là ngăn ngại, không phải thông suốt; hàng sơ tâm khó bề do sắc trần mà vào được tính viên thông, nên lựa bỏ, cho là không thích hợp.</em></p>
      <p><em>Bốn câu “Âm thanh xen lộn với lời nói, chỉ nương theo ý vị danh từ; nếu một, không trùm được tất cả, thì làm sao, được tính viên thông?” cốt để chỉ rõ về ông Kiều Trần Na, nương theo lời nói của Phật mà ngộ đạo; nhưng lời nói xen lộn nhiều danh từ; nếu chỉ phân biệt danh từ, thì làm sao mà ngộ đạo được. Song, âm thanh không phải chỉ là lời nói, âm thanh còn là thanh trần, hiện ra khi động, khi tĩnh trong tính nghe. Ông Kiều Trần Na theo nghĩa lý của Phật dạy, quán bản tính của âm thanh duyên khởi như huyễn, không có tự tính, giác ngộ tính chung của các thanh trần và của các sự vật, nên vào được tính viên thông. Hàng sơ tâm tu chứng về thanh trần, thường mắc vào danh từ, không nhận được bản tính viên dung cùng khắp, nên Ngài Văn Thù lựa bỏ, cho là không thích hợp.</em></p>
      <p><em>Bốn câu “Hương, chỉ lúc hợp, mới rõ biết, lúc rời cách thì vốn không có; nếu sở giác, không được thường xuyên, thì làm sao, được tính viên thông?” nghĩa là, Ngài Hương Nghiêm đồng tử, khi nghe mùi thơm, ngộ được bản tính của mùi thơm, cũng như bản tính của các sự vật, đều duyên khởi như huyễn, không có gì là đi, là lại, là sinh, là diệt, nên chứng được tính viên thông. Hàng sơ tâm tu chứng về hương trần, tất nhiên gặp nhiều khó khăn, vì hương trần khi có, khi không, không phải thường xuyên; do đó, nên Ngài Văn Thù lựa bỏ, cho là không thích hợp.</em></p>
      <p><em>Bốn câu “Vị không phải bản nhiên tự có, cần phải nếm mới biết có vị; nếu giác quan, không thường duy nhất, thì làm sao, được tính viên thông?” nghĩa là, vị trần đối với thiệt căn mà thành có, nếu không có thiệt căn biết nếm vị, thì các vị không thể thành lập được. Các Ngài Dược Vương và Dược Thượng Bồ Tát do quán bản tính của vị trần, theo nhân duyên mà biến hiện, không phải có, không phải không, không phải tức là thân tâm, mà cũng không phải ra ngoài thân tâm, do đó, ngộ được bản tính của sự vật đều như huyễn, không có tự tính và chứng được tính viên thông. Hàng sơ tâm tu chứng về vị trần, chắc sẽ gặp nhiều khó khăn, vì vị trần là pháp đối đãi, là pháp sinh diệt, do phân biệt biến hiện; nếu không biết quán bản tính của vị trần, chỉ theo cái phân biệt vị nầy, vị khác, cái phân biệt căn là năng tri, trần là sở tri thì không thể chứng vào tính viên thông, do đó, Ngài Văn Thù lựa bỏ pháp môn này, cho là không thích hợp.</em></p>
      <p><em>Bốn câu “Xúc, do các vật chạm mà biết, không vật chạm, thì không thành xúc; khi hợp, khi ly, không nhất định, thì làm sao, được tính viên thông?” nghĩa là, Ngài Bạt Đà Bà La nhân xúc trần, mà ngộ được Phật pháp không làm cho tâm tính thanh tịnh, vì tâm tính bản lai vẫn là thanh tịnh; Phật pháp, cũng không làm cho phiền não mê lầm thành thanh tịnh, vì bản tính nó là nhiễm ô; nhưng Phật pháp là phương tiện tách rời tâm tính với phiền não mê lầm; do đó, Ngài phá trừ pháp chấp, chứng được tính viên thông. Nhưng, xúc trần, khi hợp thì có, khi ly thì không, không phải thường, không phải một. Hàng sơ tâm quán về xúc trần, khó viên dung được năng sở, rời bỏ được ly hợp, để chứng vào diệu chân như tính; vì thế Ngài Văn Thù lựa bỏ pháp môn nầy, cho là không thích hợp.</em></p>
      <p><em>Bốn câu “Pháp, cũng có tên là nội trần, nương theo trần, tất phải có sở; năng sở không viên dung nhập một, thì làm sao, được tính viên thông?” nghĩa là, Ma Ha Ca Diếp quán trần cảnh thay đổi tiêu diệt, ngộ biết tất cả đều không có tự tính. Ngài dùng cái tâm đã giác ngộ tính không, vào diệt tận định, thì liền nhận thấy, do nhân duyên phân biệt mà biến hiện ra các sự vật, ra thời gian, ra không gian; ngoài phân biệt ra, thì vốn không có gì, nên Ngài phá trừ được pháp chấp, chứng được tính viên thông. Hàng sơ tâm quán về pháp trần, thì khó bề dung hợp được năng tri và sở tri, dung hợp được quán trí và quán cảnh, vì thế, Ngài Văn Thù lựa bỏ pháp môn nầy, cho là không thích hợp.</em></p>
      <p><strong>Chi 4- Lựa ra 5 căn.</strong></p>
      <p><em>Bốn câu “Cái thấy, tuy rỗng suốt rất xa, nhưng thấy trước, mà không thấy sau; bốn bề, còn thiếu mất một nửa, thì làm sao, được tính viên thông?” nghĩa là, ông A Na Luật Đà quán về tính thấy, phát minh tính thấy bản lai cùng khắp mười phương, không có sinh diệt, không có năng sở, mà chứng được tính viên thông. Hàng sơ tâm quán về tính thấy, không nhận rõ tính bản minh không theo các căn, chỉ gá nơi căn mà phát hiện, nên thường mắc míu ở chỗ cái thấy chỉ thấy phía trước, mà không thấy được phía sau; vì thế, Ngài Văn Thù lựa bỏ pháp môn nầy, cho là không thích hợp.</em></p>
      <p><em>Bốn câu “Mũi có thở ra và thở vào, chặng giữa, hiện không có hơi thở; nếu không viên dung sự cách bức, thì làm sao, được tính viên thông?” nghĩa là, ông Bàn Đặc Ca quán cái hơi thở cùng tột các sinh diệt, ngộ được tâm tính bất sinh, bất diệt và chứng được tính viên thông; nhưng hàng sơ tâm quán hơi thở, thì thấy rằng lúc thở ra, thở vào thì có, còn ở chặng giữa, không thở ra, không thở vào thì không có; với hơi thở gián đoạn như thế, hàng sơ tâm khó bề đi đến diệu chân như tính thường trụ, không thay đổi; do đó, Ngài Văn thù lựa bỏ pháp môn nầy, cho là không thích hợp.</em></p>
      <p><em>Bốn câu “Ngoài sở nhập, tính nếm không thành, nhân các vị mới có hay biết; không có vị, rốt ráo không có, thì làm sao, được tính viên thông?” nghĩa là, ông Kiều Phạm Bát Đề quán tính biết vị, không phải tâm, không phải vật, duyên khởi như huyễn, nên chứng được tính viên thông; hàng sơ tâm quán về thiệt căn thì gặp khó khăn, vì thiệt căn đối với vị trần mà có, ngoài vị trần ra, không còn gì đáng gọi là thiệt căn; vì thế, nên Ngài Văn Thù lựa bỏ pháp môn nầy, cho là không thích hợp.</em></p>
      <p><em>Bốn câu “Thân biết xúc với cảnh sở xúc, đều có hạn, không phải cùng khắp; nếu không nhận tính không bờ bến, thì làm sao, được tính viên thông?” nghĩa là, ông Tất Lăng Già Bà Ta, trong lúc nhiếp tâm vào chính quán, bị gai độc đâm vào chân, sinh tâm biết đau, thì liền nhận rõ cái đau và cái biết đau đều do nhân duyên phân biệt biến thành, không có tự tính; nơi tâm không phân biệt, thật không có gì đáng gọi là cái đau và cái biết đau; do đó, Ngài nhiếp niệm không bao lâu, đã chứng được tính viên thông. Hàng sơ tâm quán về cái thân căn biết cảm xúc, thì gặp khó khăn, vì cái biết xúc và cái xúc đều có hạn lượng từng nơi, từng chỗ, không phải cùng khắp; nếu không nhận được bản tính của thân căn cùng khắp pháp giới, không có bờ bến, thì không thể chứng được tính viên thông; vì vậy, Ngài Văn Thù lựa bỏ pháp môn nầy, cho là không thích hợp.</em></p>
      <p><em>Bốn câu “Ý căn xen với các loạn tưởng, đứng lặng, rốt cuộc không thấy gì; nếu không thoát được các tưởng niệm, thì làm sao, được tính viên thông?” nghĩa là, Ngài Tu Bồ Đề tu phép quán không, đến khi phát minh tính giác là chân không, tính không là chân giác, thoát ly cái có và cái không, thì chứng được tính viên thông. Hàng sơ tâm quán về ý căn, thì khó thoát khỏi các vọng tưởng, khi ý sinh thì tất cả đều có, khi nhiếp niệm thì tất cả đều không, những vọng tưởng rằng có, rằng không, thay đổi nhau mà phát hiện, khó thoát ra được; vì thế Ngài Văn Thù lựa bỏ pháp môn này, cho là không thích hợp.</em></p>
      <p><strong>Chi 5- Lựa ra 6 thức.</strong></p>
      <p><em>Bốn câu “Nhãn thức, phát khởi nhờ căn trần, gạn cùng, vốn không có tự tướng; cả tự thể, còn không nhất định; thì làm sao, được tính viên thông?” nghĩa là, nhãn thức do nhãn căn duyên với sắc trần mà phát khởi ra, nếu không có căn trần duyên nhau, thì nhãn thức không do đâu mà phát khởi được. Nhãn thức theo duyên mà sinh, không có tự tướng, không có tự thể; hàng sơ tâm rất khó nương vào nhãn thức mà tu tập, để phát minh trí tuệ như ông Xá Lỵ Phất và chứng được tính viên thông. Vì thế Ngài Văn Thù lựa bỏ pháp môn nầy, cho là không thích hợp.</em></p>
      <p><em>Bốn câu “Tâm nghe, rỗng thấu cả mười phương, là do sức hoằng thệ rộng lớn, sơ tâm không thể đến chỗ ấy, thì làm sao, được tính viên thông?” nghĩa là, Ngài Phổ Hiền Bồ Tát đã chứng vào pháp giới tính, do đại nguyện rộng lớn, nghe khắp mười phương, hộ trì các chúng sinh phát Bồ đề tâm, hàng sơ tâm không thể làm được việc đó, nên Ngài Văn Thù lựa bỏ pháp môn này, cho là không thích hợp.</em></p>
      <p><em>Bốn câu “Quán đầu mũi, vốn là quyền cơ, chỉ để nhiếp tâm được an trụ; nếu cảnh quán, lại thành sở trụ, thì làm sao, được tính viên thông?” nghĩa là, ông Tôn Đà La Nan Đà thông suốt giáo lý của Phật, chỉ vì tâm thường tán loạn, nên chưa thật chứng, Phật dạy ông quán đầu mũi trắng, cốt để ông thu nhiếp tâm niệm, đối trị lòng tán loạn, đi đến dung hợp quán trí và quán lý, chứng được tính viên thông. Hàng sơ tâm trong lúc nhiếp tâm, thường mắc míu vào quán cảnh, khó thoát ra được, nên Ngài Văn Thù lựa bỏ pháp môn này, cho là không thích hợp.</em></p>
      <p><em>Bốn câu “Thuyết pháp, diệu dụng các danh từ, cốt phải đã được khai ngộ trước, nếu lời nói, không phải vô lậu, thì làm sao, được tính viên thông?” nghĩa là, Phật dạy ông Phú Lâu Na tu pháp môn thuyết pháp, vì ông đã tỏ ngộ đầy đủ các đạo lý của Phật, do ý nghĩ và lời nói của ông luôn luôn đúng với Phật pháp, nên trong lúc thuyết pháp, ông tự huân tập chủng tử vô lậu, đi đến chứng được tính viên thông. Hàng sơ tâm chưa rõ Phật pháp, thường mắc míu trong các danh từ, khó bề tu chứng pháp môn thuyết pháp có kết quả, nên Ngài Văn Thù lựa bỏ, cho là không thích hợp.</em></p>
      <p><em>Bốn câu “Giữ giới, chỉ câu thúc cái thân, ngoài cái thân, lấy gì câu thúc; vốn không phải cùng khắp tất cả, thì làm sao, được tính viên thông?” nghĩa là, Ông Ưu Ba Ly giữ giới thanh tịnh, cho đến cả thân và tâm đều yên lặng sáng suốt, do đó, chứng được tính viên thông. Hàng sơ tâm tu phép trì giới, chỉ biết câu thúc cái thân, thì giác quán bị ràng buộc với thân căn, khó thoát ra được; chính vì hàng sơ tâm khó quán cỗi gốc phiền não, giữ tâm giới được thanh tịnh, nên Ngài Văn Thù lựa bỏ pháp môn này, cho là không thích hợp.</em></p>
      <p><em>Bốn câu “Thần thông, do túc tập từ trước, nào dính gì ý thức phân biệt; tưởng niệm, không thoát ly sự vật, thì làm sao, được tính viên thông?” nghĩa là, ông Mục Kiền Liên đã nhiều đời tu tập thiền định, phát ra thần thông; nhân nghe bài kệ “nhân duyên” ngộ được tất cả sự vật đều duyên khởi như huyễn và chứng được tính viên thông. Hàng sơ tâm tu pháp môn này, thường mắc víu vào các sự vật, do thần thông biến hóa, khó do những biến hóa đó, mà chứng được pháp tính duyên khởi như huyễn, nên Ngài Văn Thù lựa bỏ pháp môn này, cho là không thích hợp.</em></p>
      <p><strong>Chi 6- Lựa ra 7 đại.</strong></p>
      <p><em>Bốn câu “Nếu quán cái tính của địa đại, thì nó ngăn ngại, không thông suốt; pháp hữu vi, không phải chân tính, thì làm sao, được tính viên thông?” nghĩa là, Ngài Trì Địa Bồ tát, nhân quán vi trần tạo ra thân thể, và vi trần tạo thành thế giới, đều như nhau không khác, nên diệt các phân biệt, ngộ được tính viên thông. Hàng sơ tâm quán về địa đại, thấy nó ngăn ngại không thông suốt, lại thấy nó là pháp hữu vi theo duyên mà sinh diệt, nên khó bề chứng được diệu chân như tính; vì thế Ngài Văn Thù lựa bỏ pháp môn này, cho là không thích hợp.</em></p>
      <p><em>Bốn câu “Nếu quán cái tính của thủy đại, quán tưởng, đâu phải là chân thật; nếu không đi đến diệu chân như, thì làm sao, được tính viên thông?” nghĩa là, Ngài Nguyệt Quang đồng tử quán về thủy đại, thấy chất nước tạo thành thân thể và chất nước trong thập phương thế giới, đều như nhau không khác, đi đến ngộ được tính thủy là chân không, tính không là chân thủy và chứng được tính viên thông. Hàng sơ tâm tu phép quán này, dễ mắc vào quán cảnh, khó bề nhận được bản tính như như bình đẳng, nên Ngài Văn Thù lựa bỏ, cho là không thích hợp.</em></p>
      <p><em>Bốn câu “Nếu quán hỏa đại, trừ dâm dục, chán cái có, không phải thật ly; phương tiện không hợp với sơ tâm, thì làm sao, được tính viên thông?” nghĩa là, Ngài Ô Sô Sắt Ma, tu phép quán về hỏa đại, hóa được lòng đa dâm thành lửa trí tuệ, chứng vào tính viên thông. Hàng sơ tâm tu theo phép này, thường mắc vào sự nhàm chán cái có và khó ra khỏi cái có, cái không, thiết thực thoát ly được nội thân, ngoại cảnh, đi đến không còn gì phải thoát ly nữa. Vì thế, Ngài Văn Thù lựa bỏ pháp môn này, cho là không thích hợp.</em></p>
      <p><em>Bốn câu “Nếu quán cái tính của phong đại, động, tĩnh, đâu phải không đối đãi; đối đãi, trái với vô thượng giác, thì làm sao, được tính viên thông?” nghĩa là, Ngài Lưu Ly Quang Bồ Tát quán cái thân, cái tâm và thế giới đều do sự lay động giả dối hiện ra. Do tất cả đều giả dối hiện ra, nên sự thật không hiện ra một cái gì. Do tất cả đều là lay động, nên không còn đối với cái gì mà gọi là lay động; nhân đó, mà Ngài chứng được tính viên thông. Hàng sơ tâm quán về phong đại, khó bề tiêu diệt cái đối đãi giữa lay động và không lay động; mà đã là đối đãi, thì không phải thường, không phải một, trái với tính viên thông, nên Ngài Văn Thù lựa bỏ pháp môn này, cho là không thích hợp.</em></p>
      <p><em>Bốn câu “Nếu quán cái tính của không đại, hư không vô tri, không hay biết, không biết, khác hẳn với Bồ đề, thì làm sao, được tính viên thông?” nghĩa là, Ngài Hư Không Tạng Bồ Tát quán tất cả sự vật đều do vọng tưởng biến hiện, không có tự tính, ngộ được tính giác là chân không và chứng được tính viên thông. Hàng sơ tâm quán về không đại, chỉ thấy cái hư không vô tri, vô giác, khó bề dung hợp năng quán và sở quán, nên Ngài Văn Thù lựa bỏ pháp môn này, cho là không thích hợp.</em></p>
      <p><em>Bốn câu “Nếu quán cái tính của thức đại, thức sinh diệt, đâu phải thường trụ, để tâm trong phân biệt hư vọng, thì làm sao, được tính viên thông?” nghĩa là, Ngài Di Lặc Bồ Tát tu phép quán duy thức, ngộ được tất cả sự vật, đều do phân biệt biến hiện, không phải một, không phải khác, không phải có, không phải không, do đó, chứng được tính viên thông. Hàng sơ tâm tu về thức đại, thì gặp khó khăn, vì thức là sinh diệt, không phải thường trụ và thức có nhiều phân biệt hư vọng, không phải vô phân biệt; vì thế, Ngài Văn Thù lựa bỏ pháp môn này, cho là không thích hợp.</em></p>
      <p><em>Bốn câu “Tất cả các hành đều vô thường, tưởng niệm, vốn trong vòng sinh diệt; nhân và quả, khác nhau như thế, thì làm sao, được tính viên thông?” nghĩa là, Ngài Đại Thế Chí Bồ Tát tu phép niệm Phật, luôn luôn phát ra những tưởng niệm giác ngộ huân tập tự tâm, do đó, chứng được tính viên thông. Hàng sơ tâm tu về pháp môn này, dễ mắc vào sự tướng, mắc vào các tưởng niệm sinh diệt, không biết niệm cái vô niệm, niệm cái vô sinh diệt, thì nhân cái sinh diệt ấy, khó đưa đến quả thường trụ; vì thế nên Ngài Văn Thù lựa bỏ, cho là không thích hợp.</em></p>
    </div>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-kinh-thu-lang-nghiem-luoc-giang-bai-28-chi-dich-phep-vien-tu-phan-1',
  slug: 'bai-28-chi-dich-phep-vien-tu-phan-1',
  title: 'Mục V (phần 1): Lựa chọn căn Viên thông (Đoạn I – III)',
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
        { id: 'muc-v-chi-dich-phep-vien-tu', label: 'Mục V: Chỉ đích phép viên tu' },
        { id: 'doan-i-phong-hao-quang-hien-diem-lanh', label: 'Đoạn I — Phóng hào quang, hiện điềm lành', indent: 1 },
        { id: 'doan-ii-phat-bao-ngai-van-thu-lua-chon-can-vien-thong', label: 'Đoạn II — Phật bảo ngài Văn Thù lựa chọn căn Viên Thông', indent: 1 },
        { id: 'doan-iii-lua-ra-nhung-can-khong-phai-vien', label: 'Đoạn III — Lựa ra những căn không phải viên', indent: 1 },
      ],
    },
  ],
}

export default lesson
