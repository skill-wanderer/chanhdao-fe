import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <h2 id="doan-xxvii-vien-thong-ve-nhi-can">Đoạn XXVII — Viên Thông về nhĩ căn</h2>
    <p><em>Chi 1 - Thuật lại chỗ tu chứng.</em></p>
    <p>Khi bấy giờ, Ngài Quán Thế Âm Bồ Tát liền từ chỗ ngồi đứng dậy, đảnh lễ nơi chân Phật mà bạch Phật rằng: “Thưa Thế Tôn, tôi nhớ vô số hằng sa kiếp về trước, có đức Phật ra đời, hiệu là Quán Thế Âm; từ đức Phật kia, tôi phát tâm Bồ đề. Đức Phật kia dạy tôi, do nghe nghĩ về tu, mà vào Tam ma đề.</p>
    <p>Ban đầu, ở trong tính nghe, vào được dòng viên thông, không còn tướng sở văn nữa. Trần tướng đã vẳng lặng, hai tướng động, tĩnh rõ thật không sinh. Như vậy thêm lần, các tướng năng văn, sở văn đều hết. Không dừng lại nơi chỗ dứt hết năng văn, sở văn mà tiến lên nữa, thì năng giác, sở giác đều không. Không giác tột bậc viên mãn, các tướng năng không, sở không đều diệt. Sinh diệt đã diệt, thì bản tính tịch diệt hiện tiền. Bỗng nhiên, vượt ngoài thế gian và xuất thế gian, sáng suốt cùng khắp mười phương, được hai cái thù thắng: Một là, trên hợp với bản giác diệu tâm thập phương chư Phật, cùng với chư Phật Như Lai đồng một từ lực; hai là, dưới hợp với tất cả chúng sinh lục đạo mười phương, cùng với các chúng sinh đồng một bi ngưỡng”.</p>
    <p><em>Chi 2.- Do từ lực, hiện ra 32 ứng thân.</em></p>
    <p>“Bạch Thế Tôn, do tôi cúng dường đức Quán Âm Như Lai, nhờ Ngài truyền thụ cho tôi Như huyễn Văn huân Văn tu Kim cương tam muội, được cùng chư Phật đồng một từ lực, nên làm cho thân tôi thành tựu 32 ứng thân vào các cõi nước.</p>
    <p>Bạch Thế Tôn, nếu các vị Bồ Tát vào Tam ma đề, tiến tu pháp vô lậu, thắng giải hiện đã viên mãn, tôi hiện ra thân Phật, vì họ mà thuyết pháp, khiến cho được giải thoát.</p>
    <p>Nếu các hàng hữu học tu phép Diệu minh vẳng lặng, chỗ thắng diệu đã viên mãn, tôi ở trước người kia, hiện ra thân Độc Giác, vì họ mà thuyết pháp, khiến cho được giải thoát.</p>
    <p>Nếu các hàng hữu học đoạn 12 nhân duyên; do các nhân duyên đã đoạn mà phát ra thắng tính và thắng tính đó hiện đã viên mãn, tôi ở trước người kia, hiện ra thân Duyên Giác, vì họ mà thuyết pháp, khiến cho được giải thoát.</p>
    <p>Nếu các hàng hữu học được phép không của Tứ đế, tu Đạo đế vào Diệt đế, thắng tính hiện viên mãn, tôi ở trước người kia, hiện ra thân Thanh Văn, vì họ mà thuyết pháp, khiến cho được giải thoát.</p>
    <p>Nếu chúng sinh muốn tâm được tỏ ngộ, không phạm vào cảnh ngũ dục và muốn cho thân được thanh tịnh, tôi ở trước người kia, hiện ra thân Phạm Vương, vì họ mà thuyết pháp, khiến cho được giải thoát.</p>
    <p>Nếu các chúng sinh muốn làm Thiên chúa, thống lĩnh chư thiên, tôi ở trước người kia, hiện ra thân Đế Thích, vì họ mà thuyết pháp, khiến cho được thành tựu.</p>
    <p>Nếu các chúng sinh muốn thân được tự tại đi khắp mười phương, tôi ở trước người kia, hiện ra thân Tự Tại Thiên, vì họ mà thuyết pháp, khiến cho được thành tựu.</p>
    <p>Nếu các chúng sinh muốn thân được tự tại, bay đi trên hư không, tôi ở trước người kia, hiện ra thân Đại Tự Tại Thiên, vì họ mà thuyết pháp, khiến cho được thành tựu.</p>
    <p>Nếu các chúng sinh muốn thống lĩnh quỷ thần, cứu giúp cõi nước, tôi ở trước người kia, hiện ra thân Thiên Đại Tướng Quân, vì họ mà thuyết pháp, khiến cho được thành tựu.</p>
    <p>Nếu các chúng sinh muốn sinh nơi thiên cung, sai khiến quỷ thần, tôi ở trước người kia, hiện ra thân Thái tử, con của Tứ Thiên Vương, vì họ mà thuyết pháp, khiến cho được thành tựu.</p>
    <p>Nếu các chúng sinh muốn làm vua cõi người, tôi ở trước người kia, hiện ra thân Vua, vì họ mà thuyết pháp, khiến cho được thành tựu.</p>
    <p>Nếu các chúng sinh muốn làm chủ gia đình danh tiếng, thế gian kính nhường, tôi ở trước người kia, hiện ra thân Trưởng giả, vì họ mà thuyết pháp, khiến cho được thành tựu.</p>
    <p>Nếu các chúng sinh thích đàm luận những lời hay, giữ mình trong sạch, tôi ở trước người kia, hiện ra thân Cư sĩ, vì họ mà thuyết pháp, khiến cho được thành tựu.</p>
    <p>Nếu các chúng sinh muốn trị cõi nước, chia đoán các bang, các ấp, tôi ở trước người kia, hiện ra thân Tể quan, vì họ mà thuyết pháp, khiến cho được thành tựu.</p>
    <p>Nếu các chúng sinh thích các số thuật, tự mình nhiếp tâm giữ thân, tôi ở trước người kia, hiện ra thân Bà La Môn, vì họ mà thuyết pháp, khiến cho được thành tựu.</p>
    <p>Nếu có người con trai muốn học phép xuất gia, giữ các giới luật, tôi ở trước người kia, hiện ra thân Tỷ Khưu, vì họ mà thuyết pháp, khiến cho được thành tựu.</p>
    <p>Nếu có người con gái muốn học phép xuất gia, giữ các cấm giới, tôi ở trước người kia, hiện ra thân Tỷ Khưu Ni, vì họ mà thuyết pháp, khiến cho được thành tựu.</p>
    <p>Nếu có người con trai thích giữ ngũ giới, tôi ở trước người kia, hiện ra thân Ưu bà tắc, vì họ mà thuyết pháp, khiến cho được thành tựu.</p>
    <p>Nếu có người con gái tự giữ ngũ giới, tôi ở trước người kia, hiện ra thân Ưu bà di, vì họ mà thuyết pháp, khiến cho được thành tựu.</p>
    <p>Nếu có người con gái lập thân trong nội chính, để tu sửa nhà nước, tôi ở trước người kia, hiện ra thân Nữ chúa hay thân Quốc phu nhân, mệnh phụ, đại gia, vì họ mà thuyết pháp, khiến cho được thành tựu.</p>
    <p>Nếu có chúng sinh không phá nam căn, tôi ở trước người kia, hiện ra thân đồng nam, vì họ mà thuyết pháp, khiến cho được thành tựu.</p>
    <p>Nếu có người xử nữ, thích thân xử nữ, không cầu sự xâm bạo, tôi ở trước người kia, hiện ra thân đồng nữ, vì họ mà thuyết pháp, khiến cho được thành tựu.</p>
    <p>Nếu có chư thiên muốn ra khỏi loài trời, tôi hiện ra thân chư thiên, vì họ mà thuyết pháp, khiến cho được thành tựu.</p>
    <p>Nếu có các con rồng muốn ra khỏi loài rồng, tôi hiện ra thân rồng, vì họ mà thuyết pháp, khiến cho được thành tựu.</p>
    <p>Nếu có Dược xoa muốn thoát khỏi loài mình, tôi ở trước họ, hiện ra thân Dược xoa, vì mà họ thuyết pháp, khiến cho được thành tựu.</p>
    <p>Nếu có Càn Thát Bà muốn thoát khỏi loài mình, tôi ở trước họ, hiện ra thân Càn Thát Bà, vì họ mà thuyết pháp, khiến cho được thành tựu.</p>
    <p>Nếu có A Tu La muốn thoát khỏi loài mình, tôi ở trước họ, hiện ra thân A Tu La, vì họ mà thuyết pháp, khiến cho được thành tựu.</p>
    <p>Nếu có Khẩn Na La muốn thoát khỏi loài mình, tôi ở trước họ, hiện ra thân Khẩn Na La, vì họ mà thuyết pháp, khiến cho được thành tựu.</p>
    <p>Nếu có Ma Hô La Già muốn thoát khỏi loài mình; tôi ở trước họ, hiện ra thân Ma Hô La Già, vì họ mà thuyết pháp, khiến cho được thành tựu.</p>
    <p>Nếu có chúng sinh thích làm người, tu cho được thân người, tôi hiện ra thân người, vì họ mà thuyết pháp, khiến cho được thành tựu.</p>
    <p>Nếu có loài phi nhân, hoặc có hình, hoặc không hình, hoặc có tưởng, hoặc không tưởng, muốn thoát khỏi loài mình, tôi ở trước họ, hiện ra cái thân như họ, vì họ mà thuyết pháp, khiến cho được thành tựu.</p>
    <p>Ấy gọi là 32 ứng thân diệu tịnh, vào các cõi nước. Những thân ấy đều do vô tác diệu lực của Văn huân Văn tu tam muội, mà tự tại thành tựu”.</p>
    <p><em>Chi 3- Do bi ngưỡng, bố thí 14 công đức vô úy.</em></p>
    <p>“Bạch Thế Tôn, do tôi lại dùng vô tác diệu lực của Văn huân Văn tu Kim cương tam muội ấy, cùng với tất cả lục đạo chúng sinh trong mười phương ba đời, đồng một lòng bi ngưỡng, nên khiến các chúng sinh, nơi thân tâm tôi, được 14 thứ công đức vô úy:</p>
    <p>Một, là do tôi không tự quán cái tiếng, mà quán cái tâm năng quán, nên khiến cho chúng sinh khổ não thập phương kia, quán cái âm thanh, thì liền được giải thoát.</p>
    <p>Hai, là tri kiến đã xoay trở lại, khiến cho các chúng sinh, dầu vào đống lửa, lửa không thể đốt được.</p>
    <p>Ba, là quán cái nghe đã xoay trở lại, khiến cho các chúng sinh bị nước lớn cuốn đi, mà không chết đuối.</p>
    <p>Bốn, là diệt hết vọng tưởng, tâm không sát hại, khiến các chúng sinh vào những nước quỷ, quỷ không thể hại được.</p>
    <p>Năm, là huân tập và thành tựu được tính nghe, cả sáu căn đều tiêu về bản tính, đồng như cái nghe, cái tiếng, có thể khiến cho chúng sinh, lúc đương bị hại, đao gãy từng đoạn, khiến cho các binh khí chạm vào thân người như cắt dòng nước, như thổi ánh sáng, bản tính không hề lay động.</p>
    <p>Sáu, là huân tập tính nghe sáng suốt thấy khắp pháp giới, thì các tính tối tăm không thể toàn được, có thể khiến cho chúng sinh, tuy các loài Dược xoa, La sát, Cưu bàn trà, Tỳ xá già, Phú dan na v.v... ở gần một bên, con mắt chúng vẫn không thể thấy được.</p>
    <p>Bảy, là các tiếng đều viên tiêu, thấy nghe đã xoay vào tự tính, rời các trần cảnh hư vọng, có thể khiến cho các chúng sinh, những thứ cùm, dây, gông, xiềng không thể dính vào mình được.</p>
    <p>Tám, là diệt tướng âm thanh, viên thông tính nghe, phát sinh từ lực cùng khắp, có thể khiến cho chúng sinh đi qua đường hiểm, giặc không cướp được.</p>
    <p>Chín, là huân tập phát ra tính nghe, rời các trần tướng, sắc dục không lôi kéo được, có thể khiến cho tất cả chúng sinh đa dâm, xa rời lòng tham dục.</p>
    <p>Mười, là thuần một thật tướng của âm thanh, không còn gì là tiền trần, căn và cảnh đều viên dung, không có năng, sở đối đãi, có thể khiến cho tất cả chúng sinh nóng giận, rời bỏ lòng thù ghét.</p>
    <p>Mười một, là tiêu diệt trần tướng, xoay về tính bản minh, thì pháp giới, thân, tâm đều như ngọc lưu ly, sáng suốt không ngăn ngại, có thể khiến cho những kẻ ngu ngốc u mê, xa rời hẳn sự si mê tối tăm.</p>
    <p>Mười hai, là viên dung các hình tướng, xoay tính nghe trở về đạo trường bất động, hòa vào thế gian mà không hủy hoại thế giới, cúng dường được chư Phật Như Lai như số vi trần, cùng khắp mười phương, ở bên mỗi mỗi đức Phật, làm vị Pháp vương tử, có thể khiến cho trong pháp giới những chúng sinh không con, cầu có con trai, sinh ra đứa con trai có phúc đức trí tuệ.</p>
    <p>Mười ba, là sáu căn viên thông, soi sáng không hai, trùm khắp thập phương thế giới, thành lập Đại viên kính không Như Lai tạng, vâng lĩnh pháp môn bí mật của thập phương vi trần Như Lai, không có thiếu sót, có thể khiến cho trong pháp giới những chúng sinh không con, cầu có con gái, sinh ra người con gái có tướng tốt, đoan chính, phúc đức, dịu dàng, được mọi người yêu kính.</p>
    <p>Mười bốn, là trong tam thiên đại thiên thế giới này, có trăm ức mặt trời, mặt trăng, các Pháp vương tử hiện ở trong thế gian, số lượng có đến 62 số cát sông Hằng, đều tu Phật pháp, nêu gương mẫu, giáo hóa chúng sinh, tùy thuận chúng sinh, phương tiện trí tuệ của mỗi mỗi vị không đồng nhau. Do tôi được tính viên thông, phát ra diệu tính của nhĩ căn, cho đến thân tâm nhiệm mầu bao trùm cùng khắp pháp giới, nên có thể khiến cho chúng sinh chấp trì danh hiệu của tôi, so với những người chấp trì danh hiệu của tất cả các vị Pháp vương tử số lượng bằng 62 số cát sông Hằng kia, phúc đức hai bên thật bằng bậc, không sai khác.</p>
    <p>Bạch Thế Tôn, một danh hiệu của tôi cùng với rất nhiều danh hiệu kia không khác, là do tôi tu tập được tính viên thông chân thật. Ấy gọi là 14 sức thí vô úy, đem phúc khắp cho chúng sinh”.</p>
    <p><em>Chi 4.- Theo cơ cảm hiện ra 4 diệu đức không nghĩ bàn.</em></p>
    <p>“Bạch Thế Tôn, do tôi đã được đạo tu chứng viên thông vô thượng đó, nên lại khéo được 4 vô tác diệu đức không nghĩ bàn:</p>
    <p>Một, là do tôi chứng được tính nghe chí diệu, nơi tâm tính không còn có tướng năng văn, các sự thấy, nghe, hay, biết không còn cách biệt và đều thành một bảo giác viên dung thanh tịnh, nên tôi có thể hiện ra rất nhiều hình dung nhiệm mầu, nói ra vô số thần chú bí mật. Trong đó, hoặc hiện ra 1 đầu, 3 đầu, 5 đầu, 7 đầu, 9 đầu, 11 đầu, như thế cho đến 108 đầu, 1.000 đầu, 10.000 đầu, 84.000 cái đầu, đầy đủ các tướng; hoặc hiện ra 2 tay, 4 tay, 6 tay, 12 tay, 14, 16, 18, 20, 24, như thế cho đến 108 tay, 1.000 tay, 10.000 tay, 84.000 cái tay bắt ấn; hoặc hiện ra 2 mắt, 3 mắt, 4 mắt, 9 mắt, như thế cho đến 108 mắt, 1.000 mắt, 10.000 mắt, 84.000 con mắt báu thanh tịnh; hoặc khi thì từ, hoặc khi thì oai, hoặc khi thì định, hoặc khi thì tuệ, cứu giúp chúng sinh được rất tự tại.</p>
    <p>Hai, là do cái nghe, cái nghĩ của tôi, thoát ra ngoài sáu trần như cái tiếng qua bức tường, không thể bị ngăn ngại, cho nên diệu dụng của tôi có thể hiện mỗi mỗi hình, tụng mỗi mỗi chú, hình đó, chú đó đều có thể đem sức vô úy mà bố thí cho các chúng sinh; vì thế, cõi nước thập phương như vi trần đều gọi tôi là vị Thí vô úy.</p>
    <p>Ba, là tôi tu tập, phát ra căn tính bản diệu viên thông thanh tịnh, nên đi qua thế giới nào, đều khiến cho chúng sinh xả thân, xả đồ trân bảo, cầu tôi thương xót.</p>
    <p>Bốn, là do tôi được tâm Phật, chứng đến chỗ rốt ráo, nên có thể đem các thứ quý báu cúng dường thập phương Như Lai, cả đến chúng sinh lục đạo trong pháp giới, ai cầu vợ thì được vợ, cầu con thì được con, cầu tam muội thì được tam muội, cầu sống lâu thì được sống lâu, như thế, cho đến cầu Đại Niết Bàn thì được Đại Niết Bàn”.</p>
    <p><em>Chi 5.- Kết luận về viên thông nhĩ căn.</em></p>
    <p>“Phật hỏi về viên thông, tôi do văn chiếu tam muội nơi nhĩ căn mà duyên tâm được tự tại; nhân tướng nhập lưu, được Tam ma đề, thành tựu quả Bồ đề, đó là thứ nhất. Bạch Thế Tôn, đức Phật Như Lai kia, khen tôi khéo được pháp môn viên thông, ở trong Đại hội, thụ ký cho tôi cái hiệu là Quán Thế Âm; do tôi thấy nghe thấu suốt mười phương, nên danh tiếng Quán Âm cùng khắp thập phương thế giới”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><strong>Chi 1- Thuật lại chỗ tu chứng.</strong></p>
      <p><em>Ngài Quán Thế Âm Bồ Tát trình bày chỗ tu chứng về nhĩ căn. Ngài đã phát Bồ đề tâm từ đời đức Phật Quán Thế Âm, trong vô số hằng sa kiếp về trước.</em></p>
      <p><em>Đức Phật Quán Thế Âm dạy Ngài, do nghe, nghĩ và tu, mà vào Tam ma đề. Nghe là nghe Phật pháp, hiểu rõ đạo lý của Phật, do đó, phát được văn tuệ. Nghĩ là suy nghĩ những điều đã học được, nhận rõ đạo lý ấy nơi tâm cảnh hiện tiền, do đó, phát ra tư tuệ. Sau khi nhận rõ đạo lý nơi tâm cảnh hiện tiền, thì luôn luôn đem cái đạo lý ấy, mà huân tập tâm tính, nương theo đạo lý ấy mà tu tập, diệt trừ các sự mê lầm, do đó, phát ra tu tuệ, thật chứng Tam ma đề.</em></p>
      <p><em>Quán Thế Âm Bồ Tát tu chứng nơi nhĩ căn, tức là tính nghe. Ngài quán cái tính nghe không thêm bớt, không thay đổi, không sinh diệt, cùng khắp mười phương, không bị ngăn ngại. Ngài quán các tướng động, tĩnh hiện ra trong tính nghe là như huyễn như hóa, không có tự tính, nên không còn phân biệt thật có năng, có sở, vào được dòng viên thông, nhận rõ hai tướng động, tĩnh, chỉ do phân biệt mà sinh, nhưng sự thật, thì chưa hề sinh. Ngài đi sâu vào trong tính viên thông, thì hai tướng năng văn và sở văn đều tiêu mất, chỉ còn thuần một tính giác cùng khắp mười phương, không có năng, sở đối đãi. Song, tuy các năng văn đã hết, nhưng những tướng năng giác, sở giác hãy còn, chưa đi đến chỗ tuyệt đối không năng, sở; do đó, Ngài lại đi sâu thêm vào tính viên thông, tiêu diệt các tướng năng giác, sở giác, nghĩa là xóa trừ pháp chấp. Lúc ấy, chỉ còn những sai lầm vi tế như người đã tỉnh giấc chiêm bao, nhưng còn nhớ lại một vài hình ảnh trong lúc chiêm bao, do đó, chỗ giác ngộ chưa được viên mãn. Ngài đi sâu thêm vào tính viên thông, nhận rõ mê và ngộ đều bình đẳng, không thấy trước kia, thật có mê lầm và hiện nay, thật có giác ngộ, nên xóa sạch những tướng năng không, sở không, chứng được vô sinh pháp nhẫn và tự tính thanh tịnh Niết Bàn xuất hiện. Lúc đó, Ngài đã nhập một với pháp giới tính, đồng một từ lực với thập phương chư Phật trong pháp giới tính, đồng một lòng bi ngưỡng với tất cả chúng sinh trong pháp giới tính.</em></p>
      <p><strong>Chi 2- Do từ lực, hiện ra 32 ứng thân.</strong></p>
      <p><em>Ngài phát khởi diệu dụng của pháp giới tính, thuận theo lượng hay biết của chúng sinh, mà hiện ra vô lượng thân như huyễn, trong vô lượng thế giới như huyễn, làm những Phật sự như huyễn, để hóa độ những chúng sinh như huyễn. Chẳng những, Ngài hiện ra thân Phật và thân các vị thánh nhân tam thừa để hóa độ; Ngài còn thuận theo chỗ mê tín của chúng sinh, hiện ra thân chư thiên, thân quỷ thần, để dắt dìu từng bước lên con đường giải thoát. Đối với các loài, Ngài hiện ra thân đồng loại, thân đồng sự, để kết duyên và hóa độ. Trong kinh nói 32 ứng thân là chỉ nói đại khái, để làm cho thấy được phần nào diệu dụng của pháp giới tính; sự thật, thì các vị pháp thân Bồ Tát, theo cơ cảm mà ứng hiện vô lượng vô biên, không phải chỉ có 32 ứng thân mà thôi.</em></p>
      <p><strong>Chi 3- Do bi ngưỡng, bố thí 14 công đức vô úy.</strong></p>
      <p><em>Lại do lòng bi ngưỡng, chúng sinh trông mong đức từ bi cứu độ, nên Ngài bố thí cho chúng sinh 14 thứ công đức vô úy, cứu giúp chúng sinh khỏi các tai nạn.</em></p>
      <p><strong>Chi 4.- Theo cơ cảm, hiện ra 4 diệu đức không nghĩ bàn.</strong></p>
      <p><em>Do Ngài Quán Thế Âm Bồ Tát chứng nhập pháp giới tính, phát ra diệu dụng không nghĩ bàn của pháp giới tính, nên biến hiện tự tại, cứu giúp chúng sinh, được chúng sinh tôn sùng tín ngưỡng và có thể thỏa mãn tất cả những mong ước của chúng sinh.</em></p>
      <p><strong>Chi 5- Kết luận về viên thông nhĩ căn.</strong></p>
      <p><em>Kết luận, Ngài Quán Thế Âm Bồ Tát nhận định phép tu viên thông về nhĩ căn là hơn tất cả; do Ngài khéo chứng tính viên thông nơi nhĩ căn, nên được đức Phật Quán Thế Âm thụ ký cho Ngài danh hiệu Quán Thế Âm Bồ Tát, một danh hiệu được thập phương chúng sinh cung kính chấp trì, nhất là trong những lúc nguy hiểm đau khổ.</em></p>
      <p><em>Nói tóm lại, chư Phật, Bồ Tát và tất cả chúng sinh cùng một pháp giới tính, không có sai khác. Chư Phật, Bồ Tát chứng ngộ được pháp giới tính, nên diệu dụng tự tại; chúng sinh chưa chứng ngộ được pháp giới tính, nên bị ràng buộc trong bản nghiệp. Vì thế, khi chúng sinh phát lòng tin chắc chắn, hướng về chỗ giác ngộ của chư Phật, Bồ Tát, xa rời hiện nghiệp của mình, dù là tạm thời, thì cũng được tạm thời ở trong pháp giới không đối đãi, không sinh diệt, trong đó, không có cái gì làm hại được cái gì, đồng thời, bất cứ cái gì cũng tùy tâm biến hiện cả. Hiểu được như thế, thì mới rõ sự thật cảm ứng không ra ngoài pháp giới tính và mặc dù, lòng từ bi của chư Phật, Bồ Tát vô lượng vô biên, nhưng nếu không có cảm, thì cũng không thể ứng được.</em></p>
      <p><em>Lại, chư Phật, Bồ Tát cứu giúp chúng sinh, cốt để cho chóng giác ngộ pháp giới tính; vì thế, chư Phật, Bồ Tát không nhất thiết cứu giúp mọi người thành kính cầu xin trong mọi trường hợp. Chỉ khi nào có lợi cho tiền đồ tu chứng của chúng sinh, thì chư Phật, Bồ Tát mới cứu giúp mà thôi.</em></p>
      <p><em>Chúng ta không nên vì không được cứu giúp, mà nghi ngờ lòng từ bi của chư Phật, Bồ Tát.</em></p>
    </div>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-kinh-thu-lang-nghiem-luoc-giang-bai-27-vien-thong-ve-nhi-can',
  slug: 'bai-27-vien-thong-ve-nhi-can',
  title: 'Mục IV (tiếp) · Đoạn XXVII: Viên thông về nhĩ căn',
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
        { id: 'doan-xxvii-vien-thong-ve-nhi-can', label: 'Đoạn XXVII — Viên Thông về nhĩ căn' },
      ],
    },
  ],
}

export default lesson
