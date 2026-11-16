import type { Lesson, QuizQuestion } from '~/types/course'

const lessonMaterialUrl = (file: string): string => {
  const base = 'https://raw.githubusercontent.com/skill-wanderer/chanhdao-material/main/an-quang-dai-su-gia-ngon-luc/7.giai-quyet-nhung-nghi-hoac-thuong-gap/7.luan-ve-bang-phat'
  return `${base}/${encodeURIComponent(file)}`
}

const readingContent = `
<div class="prose-content">
  <section class="space-y-8">
    <header class="mb-2">
      <h2 class="!mt-0">7. Luận về báng Phật</h2>
    </header>

    <div class="space-y-4 border-t border-brand-primary/20 pt-8 first-of-type:border-t-0 first-of-type:pt-0">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Hễ ai đời trước quả thật có gieo căn lành, chẳng cần biết là vì học hỏi hay vì cầu đạo, thì đều có thể tạo thành mầm mống đại sự xuất thế. Tham, sân, si, hoặc nghiệp phiền não, các thứ ác báo như tật bệnh liên miên đều là nhân duyên xuất ly sanh tử nhập Phật pháp, miễn sao người ấy tự có thể phản tỉnh hay không.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Nếu chẳng thể tự phản tỉnh, đừng kể chi hạng người tầm thường thấp thỏi bị thế giáo buộc ràng, ngay cả những người như Hối Am, Dương Minh, Tĩnh Tiết, Phóng Ông v.v... dù học vấn, trình độ, mức tu dưỡng đều kỳ đặc, trác tuyệt, rốt cục vẫn chẳng thể triệt ngộ tự tâm, liễu thoát sanh tử. Cái học vấn, tu dưỡng, sự hiểu biết của họ có thể làm cơ sở cho vô thượng diệu đạo, nhưng vì chẳng thể tự phản tỉnh nên rốt cuộc lại thành chướng đạo. Đủ thấy nhập đạo thật khó, khó còn hơn lên trời nữa!</p>
    </div>

    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Phật thấy chúng sanh đều là Phật. Chúng sanh thấy Phật đều là chúng sanh. Do Phật thấy chúng sanh đều là Phật nên tùy thuận cơ nghi mà thuyết pháp, mong họ tiêu trừ được vọng nghiệp, tự chứng được cái mình vốn sẵn có. Dù hết thảy chúng sanh đều chứng được Niết Bàn rốt ráo, Phật trọn chẳng thấy mình là người cứu độ, chúng sanh là người được độ bởi họ vốn dĩ là Phật.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Do chúng sanh thấy Phật là chúng sanh nên chín mươi lăm phái ngoại đạo ở Tây Thiên (Ấn Độ) cùng bọn nho sĩ câu nệ, rỗng tuếch xứ này không ai là chẳng dốc sạch tâm lực hủy báng đủ cách mong sao Phật pháp diệt sạch hoàn toàn chẳng còn tung tích gì thì lòng mới khoái. Nhưng mặt trời chói lọi giữa hư không, toan dùng hai tay che kín, càng khiến quang minh của Phật pháp càng thêm tỏ rõ, càng bộc lộ cái nông cạn, hèn kém của chính mình mà thôi!</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Người có túc căn do nhân duyên báng Phật, bài Phật bèn lại được quy y Phật pháp, làm đệ tử Phật, thay Phật hoằng dương, giáo hóa. Người không túc căn sẽ vì nghiệp lực ấy vĩnh viễn đọa trong A Tỳ địa ngục. Đợi đến lúc nghiệp báo hết rồi, thiện căn được nghe danh hiệu Phật trong kiếp xưa sẽ phát hiện, nhờ đó mới được nhập Phật pháp, sẽ tạm gieo thiện căn. Đến khi nghiệp tận tình không, khôi phục lại cái mình vốn sẵn có mới thôi.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Phật ân thật là rộng lớn sâu xa cùng cực, chẳng thể hình dung nổi! Một câu gieo vào tâm, mãi mãi là hạt giống đạo. Ví như nghe tiếng cái trống có bôi thuốc độc, xa gần đều chết tươi; ăn chút kim cang, quyết định chẳng tiêu được. Tin được như vậy mới gọi là chánh tín.</p>
    </div>

    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Phật pháp không điều nào lớn lao chẳng bao gồm, không điều nhỏ nhặt nào chẳng nêu. Ví như một cơn mưa thấm ướt khắp cả, cây cỏ cùng được tươi tốt, cái đạo “tu thân, tề gia, trị quốc” không gì là chẳng đủ. Xưa nay, văn chương chỉ thịnh một thời, nhưng công nghiệp đồn lan vũ trụ. Phàm những ai chí hiếu, nhân từ, ngàn đời cùng ngưỡng mộ. Con người mới chỉ biết dõi theo vết tích, chưa biết tìm đến gốc.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Nếu khảo sát kỹ đến cội nguồn, sẽ thấy tinh thần, chí khí, tiết tháo của những vị ấy đều được vun bồi bởi việc học Phật. Chẳng cần phải nhắc tới những chuyện khác, ngay như tâm pháp do hàng thánh nhân Tống Nho đề xướng ra cũng vẫn phải mượn Phật pháp làm khuôn mẫu, huống hồ là những chuyện khác! Bọn Tống Nho khí lượng hẹp hòi, muốn hậu thế nghĩ chính họ đã phát minh ra tâm pháp ấy, bèn thốt lên những lời báng Phật, hòng khỏa lấp cái tội mượn trộm Phật pháp. Từ Tống sang Nguyên, tới Minh, không đời nào chẳng vậy.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Cứ thử tận tâm khảo sát, không ai là chẳng được lợi ích nơi Phật pháp. Họ giảng về tịnh tọa, giảng về tham cứu cho thấy họ có dụng công; lâm chung biết trước lúc đi, cười nói rồi qua đời chính là những điểm biểu lộ cuối cùng của họ. Những mẫu chuyện, những sự tích như vậy chép đầy trong các truyện ký Lý học, nào phải chỉ có một chuyện. Học Phật có phải là mối lo cho xã hội hay chăng?</p>
    </div>

    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Bản thể của Nho và Phật đương nhiên chẳng hai. Về mặt công phu của Nho và Phật, nếu chỉ bàn hời hợt sẽ thấy rất tương đồng, nếu bàn sâu sẽ thấy khác nhau như trời với đất. Vì sao như vậy? Nho lấy Thành (chân thành) làm gốc, Phật lấy Giác làm tông.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Thành chính là “minh đức” (cái đức sáng tỏ), do Thành khởi Minh, do Minh nên có Thành. Hễ Thành và Minh hợp nhất sẽ “minh minh đức” (làm sáng tỏ cái đức sáng ngời). Giác có Bổn Giác và Thỉ Giác. Do Bổn Giác mà Thỉ Giác phát khởi, dùng Thỉ Giác để chứng Bổn Giác. Thỉ và Bổn hợp nhất tức là thành Phật. Bổn Giác tức là Thành, Thỉ Giác là Minh. Nếu thuyết pháp như thế thì Nho và Phật trọn chẳng khác gì nhau.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Các hạ bảo mình “học Phật, học Khổng, thấy Lý chẳng ngoài một chương sách Đại Học là điều quyết định chẳng còn ngờ vực gì nữa”; đấy chỉ là bàn luận một cách nông cạn. Nếu luận về mặt thứ lớp sâu cạn của công phu tu chứng thì đại để tương đồng, nhưng sở chứng, sở đạt bất đồng rất lớn. Nho chỉ có thể “minh minh đức”, há có thể đoạn trọn Tam Hoặc, đầy đủ cả phước lẫn huệ như Phật chăng? Há có thể như Bồ Tát chứng Pháp Thân, phá một phần vô minh, thấy một phần Phật Tánh hay chăng? Há có thể như Thanh Văn, Duyên Giác đoạn sạch Kiến Hoặc lẫn Tư Hoặc hay chăng?</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Điều thứ ba, dù Thanh Văn chỉ đoạn được Kiến Tư Hoặc là hạng thấp kém nhất, nhưng các ngài đã đắc lục thông tự tại. Bởi thế, ngài Tử Bách nói: “Nếu buông vọng tình xuống được thì dù là vách núi vẫn có thể đi xuyên qua được”. Sơ Quả còn phải bảy lượt sanh lên trời, bảy lần sanh xuống nhân gian, nhưng đạo lực của các ngài đã đạt tới mức tùy ý chẳng phạm sát giới. Vì thế, các ngài đi đến đâu, loài trùng giạt ra cả. Do đó, mới nói: “Sơ Quả cày đất, trùng tránh xa bốn tấc”, huống hồ là Nhị, Tam, Tứ Quả ư!</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Hãy khoan nói tới những người học theo Nho Giáo cái đã, hãy bàn về thánh nhân thôi. Cố nhiên, đa phần thánh nhân là bậc đại quyền thị hiện. Không nói tới bổn địa của các ngài, nếu chỉ căn cứ trên mặt Tích, e rằng các ngài còn chưa thể đoạn sạch được Kiến Hoặc, Tư Hoặc như thế được, huống hồ là sánh với các vị Pháp Thân đại sĩ thuộc bốn mươi địa vị phá vô minh, chứng pháp tánh ư? Cho dù bảo “minh minh đức” tạm ngang ngửa với “phá vô minh” đi nữa, phải nhớ rằng phá vô minh có bốn mươi mốt địa vị, “minh minh đức” có ngang bằng được với địa vị đầu tiên là Sơ Trụ hay chăng? Có ngang bằng được với địa vị cuối cùng là Đẳng Giác hay chăng? Dù “minh minh đức” có ngang ngửa với địa vị Đẳng Giác đi nữa, đối với minh đức vẫn chưa thể minh đến cùng cực được! Phải đến khi phá được một phần vô minh mới đáng gọi là “Thành - Minh hợp nhất, Thỉ - Bổn vô nhị” vậy!</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Do lẽ đó, tôi nói: “Xét về Thể thì đồng, nhưng phát huy công phu chứng đạt chẳng đồng!” Người đời vừa nghe nói “đồng” bèn tưởng Nho Giáo bao gồm trọn Phật giáo, nghe nói “khác” bèn tưởng Phật giáo hoàn toàn khác với Nho giáo. Họ chẳng biết đến nguyên ủy “đồng nhưng bất đồng, bất đồng nhưng đồng”; bởi thế, cứ tranh luận tưng bừng, ai nấy lo bảo vệ môn đình của mình, ai nấy đều đánh mất tấm lòng trị thế độ nhân của Phật, Bồ Tát cả!</p>
    </div>

    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Kể từ khi đại pháp truyền vào Trung Quốc, đế vương các đời không ai chẳng sùng phụng Phật giáo; chỉ có Tam Võ hủy diệt Phật giáo, nhưng người kế vị lại hưng thạnh Phật giáo. Ví như tiết Đông, đông cứng lại chắc nịch để thành tựu vẻ tươi tốt, sum suê cho tiết Xuân, tiết Hạ. Mặt trời chói lọi giữa hư không, toan dùng hai tay che lấp; ngửa mặt khạc nhổ trời, chính mình bị giây bẩn.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Tam Võ là Ngụy Thái Võ, Châu Võ Đế, Đường Võ Tông. Thoạt đầu họ đều thâm tín Phật pháp, dốc ý tu tập. Ngụy Thái Võ tin lời sàm hoặc của Hoắc Hạo, Châu Võ Đế tin lời sàm tấu của Vệ Nguyên Tung, Đường Võ Tông tin lời vu báng của Lý Đức Dụ và đạo sĩ Triệu Quy Chân.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Hủy diệt Phật pháp chưa lâu la gì, cả người chủ xướng lẫn kẻ tán trợ đều mắc phải ương họa cùng cực. Ngụy Võ Đế phế Phật rồi, chưa đầy năm sáu năm, Hoắc Hạo bị diệt tộc, bản thân Ngụy Võ Đế cũng bị ám sát. Con lên nối ngôi lại ra sức phục hưng Phật giáo.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Sau khi Châu Võ Đế phế Phật, Nguyên Tung bị biếm truất và xử tội chết, khoảng năm sáu năm sau, vua thân mắc ác tật, khắp mình lở loét, chết chưa đầy ba năm, Tùy Văn Đế lên ngôi lại phục hưng Phật giáo.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Đường Võ Đế phế Phật rồi, chưa đầy một năm sau, Quy Chân bị tru lục, Đức Dụ chết trên đường bỏ trốn, Võ Tông uống kim đan của đạo sĩ dâng, lưng nổi nhọt loét mà chết. Tuyên Tông lại phục hưng Phật giáo.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Tống Huy Tông lúc đầu cũng thâm tín Phật pháp, sau nghe lời yêu vọng của đạo sĩ Lâm Linh Tố, bắt đổi tượng Phật thành hình tượng Đạo giáo, xưng Phật là Đại Giác Kim Tiên, gọi Tăng là “đức sĩ”, bắt Tăng mặc áo đạo sĩ, mỗi khi làm lễ Tăng phải ngồi phía sau đạo sĩ. Hạ chiếu chưa lâu, kinh thành bị lụt lớn khác gì hồ, biển. Vua tôi hoảng sợ, sai Linh Tố trị thủy, càng phù phép nước càng dâng tràn. Chợt có bậc đại thánh Tăng Già xuất hiện trong cung cấm, vua đốt hương van nài, Tăng Già chống tích trượng lên mặt thành, nước liền rút sạch. Vua liền hạ chiếu phục hồi quy chế Phật giáo như cũ. Chưa đầy sáu bảy năm sau, cha con cùng bị giặc Kim bắt đi. Người Kim phong Huy Tông làm Hôn Đức Hầu, Khâm Tông làm Trọng Hôn Hầu, cha con cùng chết tại thành Ngũ Quốc.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Phật là đại sư ba cõi, cha lành cả bốn loài, bậc thánh của các thánh, là trời trong trời, dạy người bỏ vọng về chân, nghịch trần hợp giác, dứt trừ hoặc nghiệp huyễn vọng, khôi phục tâm tánh vốn sẵn có. Cảm ân, báo đức, hộ trì lưu thông Phật pháp còn chưa đủ, huống hồ là cậy vào thế lực nhất thời, đoạn diệt huệ nhãn của chúng sanh, cắt đứt con đường bằng phẳng của trời người, đào hố sâu địa ngục, ắt chuốc quả báo nhãn tiền, luân hồi muôn kiếp, để tiếng xấu cho đời, thật đúng là tấm gương đành rành vậy!</p>
    </div>

    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Cái rộng, dày, cao, sáng nhất trong thế gian không gì bằng trời, đất, nhật, nguyệt; nhưng mặt trời chính ngọ rồi phải xế bóng, trăng tròn rồi phải khuyết, bờ cao sụp thành hang, hang sâu đùn thành gò, biển xanh biến thành ruộng dâu, ruộng dâu biến thành biển xanh.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Xưa nay, bậc đạo cao đức trọng không ai bằng Khổng Tử, vẫn bị tuyệt lương ở đất Trần, bị hãm nơi đất Khuông, chu du các nước, chẳng gặp được vua hiền; chỉ có một đứa con, tuổi vừa năm mươi đã chết mất, may còn một cháu để duy trì dòng dõi. Từ đấy tính xuống, Nhan Uyên đoản mạng, Nhiễm Bá Ngưu cũng đoản mạng, Tử Hạ bị mù, Tả Khâu Minh cũng bị mù, Khuất Nguyên trầm mình dưới sông (Khuất Nguyên tận trung bị gian thần sàm tấu. Về sau vì Sở Hoài Vương bị vua Tần bắt giữ, ông khôn ngăn phẫn uất, nhưng chẳng làm gì được bèn tự trầm nơi sông Mịch La vào ngày mồng Năm tháng Năm), Tử Lộ bị bằm nát như tương (Tử Lộ làm quan ở nước Vệ. Vệ Khoái Công hồ đồ bị con giành ngôi, Tử Lộ tử nạn, bị địch quân bằm nát nhừ).</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Trời, đất, nhật, nguyệt còn chẳng thể thường hằng bất biến; đại thánh, đại hiền cũng chẳng thể chỉ gặp toàn thuận lợi chẳng có nghịch cảnh; chỉ những ai biết vui theo mạng trời, dù gặp cảnh ngộ nào cũng đều an vui cả; thế nhưng mấy trăm ngàn năm sau, từ thiên tử cho đến thứ dân không ai là chẳng kính ngưỡng những vị ấy. Nếu cứ dựa trên tình cảnh khi ấy mà luận, tựa hồ họ chẳng có phước báo gì; nhưng nếu dựa trên đạo hạnh lưu truyền hậu thế để luận, ai có phước hơn nổi những vị ấy chăng?</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Người sanh trong cõi đời ngàn tính vạn toán làm đủ mọi chuyện xét đến cùng cực chẳng qua chỉ để thân mình no ấm, con cháu quý hiển mà thôi! Thế nhưng, vải thô cũng che được thân, cần gì phải lượt, là, the, vóc; miệng dùng rau dưa cho qua bữa, cần gì phải cá, thịt, hải sản? Con cháu thì hoặc đọc sách, hoặc cấy cày, hoặc buôn bán để tự nuôi thân, cần gì phải giàu đến trăm vạn?</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Vả những kẻ mưu tính sao cho con cháu được giàu sang đến vạn đời, chắc không ai hơn được Tần Thủy Hoàng! Vua Tần thôn tính sáu nước, đốt sách, chôn Nho sĩ, thâu binh khí trong thiên hạ đúc thành chuông lớn, không điều nào chẳng nhằm mục đích khiến dân ngu yếu chẳng thể làm loạn được. Nào ngờ Trần Thiệp vừa đứng lên, quần hùng đua nhau nổi dậy. Họ Tần nhất thống sơn hà chưa quá mười hai, mười ba năm, thân đã diệt, nước đã mất, con cháu bị tru lục hết sạch; khác nào cắt cỏ nhổ tận rễ, không còn chút gì nữa! Muốn cho con cháu được an lạc, hóa ra lại khiến chúng mau bị chết sạch hết cả.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Tào Tháo làm Thừa Tướng thời Hán Hiến Đế, chuyên quyền, bất cứ điều gì hắn làm không ngoài mục đích giảm thế lực của vua, tăng oai quyền cho mình, mong sau khi mình chết đi, con mình sẽ xưng đế. Vừa chết đi, Tào Phi liền soán ngôi, thây cha chưa liệm, Phi đã chuyển hết các phi tần của cha sang cung mình. Tào Tháo chết đi, đọa mãi trong ác đạo hơn một ngàn bốn trăm năm. Đến đời vua Càn Long nhà Thanh, ở Tô Châu có kẻ mổ heo, thấy trên gan phổi heo có hai chữ Tào Tháo. Có kẻ láng giềng trông thấy, sanh lòng hoảng sợ lớn, liền xuất gia, pháp danh là Phật An, nhất tâm niệm Phật liền được vãng sanh Tây Phương. Việc này có ghi trong Tịnh Độ Thánh Hiền Lục. Tào Tháo phí sạch tâm cơ mưu tính cho con cháu. Tuy con hắn được làm hoàng đế, nhưng chỉ ở ngôi được bốn mươi lăm năm liền bị diệt quốc. Hằng ngày lại còn phải đánh nhau với Đông Ngô và Tây Thục, có bao giờ được hưởng một ngày an vui đâu?</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Tiếp đó, hai nhà Tấn (Tây Tấn và Đông Tấn), Tống, Tề, Lương, Trần, Tùy và các nhà Lương, Đường, Tấn, Hán, Châu thời Ngũ Đại đều chẳng trường cửu, tựu trung nhà Đông Tấn tồn tại lâu dài nhất, nhưng chỉ được một trăm lẻ ba năm. Các triều khác thì hoặc là hai, ba năm, hoặc tám chín năm, mười năm, hai mươi năm, bốn mươi năm, năm mươi năm rồi liền diệt vong. Đây mới chỉ kể những triều đại chánh thống, còn như những kẻ chiếm càn lãnh thổ, ngụy xưng vương triều, số ấy nhiều lắm, tồn tại còn ngắn ngủi hơn nữa.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Xét cái tâm thuở đầu của họ, không ai là chẳng muốn cho con cháu được an lạc, phú quý, tôn vinh; xét đến kết quả thực sự: lại khiến cho con cháu càng mau gặp phải kiếp nạn, bị tru lục, diệt môn tuyệt tộc. Dù quý như thiên tử giàu có như bốn biển, vẫn chẳng thể giữ cho con cháu đời đời hưởng phước, huống chi kẻ phàm phu trơ trụi? Từ vô lượng kiếp đến nay, những ác nghiệp đã tạo còn dày hơn đại địa, sâu hơn biển cả, có đảm bảo gia đạo thường hưng thạnh, chỉ có phước không tai ương chăng?</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Phải biết rằng: muôn pháp trong thế gian thảy đều hư giả, trọn chẳng chân thật, như mộng, như huyễn, như bọt nước, như bóng dáng, như sương móc, như ánh chớp, như bóng trăng in trong nước, như hoa đốm trên không, như ánh nước dợn lúc trời nóng, như thành Càn Thát Bà (Càn Thát Bà là tiếng Phạn, Hán dịch là Tầm Hương, là nhạc thần của Thiên Đế. Thành trì của họ huyễn hiện chẳng thật, như ta thường nói “thẩn lâu hải thị”<sup class="ml-0.5 text-xs font-semibold text-brand-accent">49</sup> vậy!).</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Chỉ có mỗi một niệm tâm tánh của chính mình hằng cổ hằng kim (xưa nay luôn thường hằng), chẳng biến, chẳng hoại, tuy chẳng biến hoại nhưng thường tùy duyên. Do ngộ tịnh duyên liền thành Thanh Văn, thành Duyên Giác, thành Bồ Tát, thành Phật. Do công đức sâu hay cạn mà quả vị cao hay thấp. Do mê nhiễm duyên thì sanh lên trời, sanh trong nhân gian, đọa vào Tu La, đọa súc sanh, đọa ngạ quỷ, đọa địa ngục. Do tội phước nặng hay nhẹ mà có khổ hay vui, [thời gian thọ quả] có dài hay ngắn. Nếu là kẻ chẳng biết Phật pháp, chẳng biết làm cách nào được!</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Ông đã sùng tín Phật pháp, sao chẳng do nghịch cảnh ấy nhìn thấu tướng trạng thế gian, bỏ mê nhiễm duyên, theo ngộ tịnh duyên, nhất tâm niệm Phật cầu sanh Tây Phương. Nhờ đó, vĩnh viễn thoát khỏi luân hồi lục đạo, cao đăng quả vị Tứ Thánh, há chẳng phải là nhờ cái họa nhỏ này mà thường hưởng phước lớn ư?</p>
    </div>

    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Phật ân thật là rộng lớn, trọn khắp, chẳng có cùng tận. Vì sao nói thế? Do hết thảy chúng sanh đều có Phật tánh, đều có thể thành Phật, nhưng vì mê chẳng ngộ, đến nỗi lại đem sức công đức Phật tánh ấy dùng lầm vào sáu trần cảnh, khởi tham - sân - si, tạo giết - trộm - dâm, do Hoặc tạo nghiệp, do nghiệp thọ báo, trải kiếp dài lâu luân hồi lục đạo, trọn chẳng có ngày ra. Trong những kiếp xưa, Phật đã biết rõ điều này, bèn phát đại nguyện muốn cho hết thảy chúng sanh trong khắp các pháp giới tận cõi hư không cùng ngộ được Phật tánh sẵn có, cùng thoát luân hồi sanh tử, cùng thành đạo Vô Thượng Chánh Giác, cùng nhập Vô Dư Niết Bàn.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Từ đấy, vì chúng sanh trong khắp pháp giới Ngài trải kiếp dài lâu hành đạo Bồ Tát, không việc gì có lợi ích mà Phật chẳng đề cao, tu trọn lục độ, chẳng chấp trước một pháp nào, hành hạnh khó làm, nhẫn được chuyện khó nhẫn. Phật bố thí quốc thành, vợ, con, đầu, mắt, tủy, não... không tiếc nuối gì. Vì thế, kinh Pháp Hoa nói: “Ta thấy đức Thích Ca Như Lai trong vô lượng kiếp, hành hạnh khó, hạnh khổ, tích công chứa đức cầu Bồ Tát đạo chưa từng dừng nghỉ. Xem khắp tam thiên đại thiên thế giới, thậm chí chẳng có chỗ nào nhỏ bằng hạt cải mà chẳng phải là chỗ Bồ Tát xả thân mạng vì chúng sanh cả! Sau đấy mới được thành Bồ Đề đạo”.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Chỉ một hạnh bố thí dù thọ cả kiếp còn chẳng thể nói hết, huống hồ là các hạnh khác như Trì Giới, Nhẫn Nhục, Tinh Tấn, Thiền Định, Trí Huệ và Tứ Nhiếp, vạn hạnh ư? Mãi cho đến khi Hoặc nghiệp hết sạch, phước huệ viên mãn, triệt chứng tự tâm, thành đạo Vô Thượng, Phật bèn vì khắp các chúng sanh giảng pháp mình đã chứng, chỉ vì để ai nấy đều chứng được pháp Ngài đã chứng. Thế nhưng thượng căn ít ỏi, trung căn, hạ căn lại nhiều; cho nên Phật lại tùy cơ lập giáo, khiến ai nấy tùy phận được lợi.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Đến khi việc một đời đã xong, Phật bèn nhập Niết Bàn, nhưng vẫn chẳng bỏ tấm lòng đại bi, lại thị hiện thành Chánh Giác trong thế giới khác để tiếp tục tế độ. Phật thị hiện sanh trong cõi này hay cõi khác như thế, chẳng thể dùng toán số, thí dụ để tính được nổi. Ví như vầng mặt trời chói lọi vì chiếu thế gian nên mọc lặn chẳng ngừng, cũng như người đưa thuyền vì đưa người qua sông nên qua lại chẳng ngừng!</p>
    </div>

    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Phật nghĩ thương xót chúng sanh từ vô thỉ trước đến tận vị lai sau, trên đến bậc Đẳng Giác Bồ Tát, dưới đến lục đạo phàm phu, không một ai chẳng thuộc trong vòng đại bi thệ nguyện của Ngài. Ví như hư không bao trùm hết thảy, từ sâm la vạn tượng cho đến trời đất đều bị hư không bao trùm cả. Cũng lại như ánh sáng mặt trời chiếu khắp muôn phương, dù kẻ sanh manh trọn đời chẳng thấy được ánh sáng vẫn được ánh mặt trời soi tới, được sống đúng nghĩa con người. Nếu như không có ánh mặt trời chiếu thấu, sẽ chẳng có duyên sanh sống được; [như vậy thì] nào có phải là cứ phải đích thân thấy được ánh sáng thì mới được thọ ân ư?</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Kẻ thế trí biện thông đem cái hiểu biết câu nệ, rỗng tuếch của mình để chê bai, phản bác Phật pháp, bảo là: “Phật pháp làm hại thánh đạo, dối đời lừa người”, trọn chẳng khác gì kẻ sanh manh chửi mặt trời, bảo mặt trời chẳng có quang minh! Hết thảy ngoại đạo đều lấy trộm nghĩa lý trong kinh Phật rồi làm như chính đạo mình có giáo nghĩa ấy; có kẻ còn trộm danh Phật pháp để hành tà pháp. Do đó ta biết rằng Phật pháp chính đạo gốc của mọi pháp thế gian, xuất thế gian. Ví như biển cả chảy ngầm dưới mặt đất, những chỗ đầy ắp nước, chảy thành dòng thì là vạn con sông, nhưng không con sông nào lại chẳng đổ vào biển cả.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Những kẻ báng Phật kia phải đâu là báng Phật, mà là báng chính mình đó. Bởi vì một niệm tâm tánh của họ toàn thể là Phật. Từ đầu Phật đã dùng bao cách thuyết pháp, giáo hóa như thế những mong họ bỏ mê về chân, tự chứng Phật tánh chính mình sẵn có mới thôi. Do Phật tánh đáng tôn trọng nhất, đáng yêu tiếc nhất, nên Phật chẳng hề tiếc công như vậy, dù họ chẳng tin nhận, Phật cũng chẳng nỡ buông bỏ. Nếu như chúng sanh chẳng sẵn có Phật tánh, chẳng kham làm Phật, nhưng Phật cứ uổng công bày cách như thế thì Phật chính là kẻ si dại bậc nhất trong thế gian, mà cũng là kẻ đại vọng ngữ bậc nhất trong thế gian, lẽ nào tám bộ trời rồng, tam thừa thánh hiền lại cùng chịu hộ vệ, y chỉ Phật ư?</p>
    </div>

    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Phật xem hết thảy chúng sanh giống như con một, yêu thương không thiên vị ai, luôn muốn cho chúng sanh được độ thoát, vì hết thảy chúng sanh đều có Phật tánh, đều kham làm Phật. Bởi thế, dù là hạng Nhất Xiển Đề tuyệt chẳng có tín tâm, Phật không hề có một niệm buông bỏ. Nếu đúng cơ duyên, họ sẽ tự sanh lòng tin, quy y, y giáo tu trì ngõ hầu đoạn Hoặc chứng Chân, liễu sanh thoát tử.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Kinh Lăng Nghiêm nói: “Mười phương Như Lai thương xót chúng sanh như mẹ nhớ con. Nếu con bỏ trốn, mẹ dù nhớ cũng chẳng làm gì được! Nếu con nhớ mẹ như mẹ nhớ con, từ đời này sang đời khác mẹ con chẳng hề xa nhau. Nếu tâm chúng sanh nhớ Phật, niệm Phật thì trong hiện tại hoặc trong tương lai nhất định thấy Phật, cách Phật chẳng xa như người nhiễm hương, thân có mùi thơm”.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Kinh Pháp Hoa dạy: “Nếu có vô lượng trăm ngàn vạn ức chúng sanh chịu các khổ não, nghe đến Bồ Tát Quán Thế Âm này, nhất tâm xưng danh thì Quán Thế Âm Bồ Tát liền lập tức xem xét âm thanh ấy, khiến họ đều được giải thoát”.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Kinh còn chép: “Vị Quán Thế Âm Bồ Tát này hay ban cho sự không sợ hãi cho những chỗ hoảng sợ, nạn gấp nên thế giới Sa Bà này đặt tên cho Ngài là Thí Vô Úy”.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Ấy là vì xét về thể thì tâm của chúng sanh và tâm của Phật, Bồ Tát chẳng khác gì nhau, chỉ vì chúng sanh mê muội, trái giác theo trần, đến nỗi đây kia ngăn cách, chẳng được chở che. Nếu như trái trần xuôi giác, một dạ xưng danh, sẽ tự nhiên cảm ứng đạo giao, Phật, Bồ Tát rủ lòng từ gia bị, dù gặp hiểm nạn cũng thành yên vui!</p>
    </div>

    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Điều trọng yếu trong việc học đạo là đối trị tập khí. Thường có kẻ học vấn càng sâu, tập khí càng thạnh. Ấy là vì coi học đạo giống như học nghề, cho nên càng học nhiều, càng nghịch đạo. Đó chính là cội nguồn khiến cho cả Nho lẫn Thích trong nước ta cùng suy cả!</p>
    </div>

    <div class="my-10 flex items-center justify-center gap-4" aria-hidden="true"><span class="h-px w-20 bg-gradient-to-r from-transparent to-brand-primary"></span><span class="text-xl text-brand-primary">❀</span><span class="h-px w-20 bg-gradient-to-l from-transparent to-brand-primary"></span></div>
    <h3 class="!mt-10 !mb-3">Chú thích:</h3>
    <div class="space-y-2 rounded-xl bg-surface-card px-5 py-4 text-base leading-7 text-text-secondary">
      <p class="!mb-0 text-justify"><sup class="mr-0.5 text-xs font-semibold text-brand-accent">49</sup> . Thẩn lâu hải thị: lầu sò chợ biển. Người cổ Trung Hoa tin ngoài biển có giống sò rất lớn gọi là Thẩn, hơi thở của chúng tạo thành những ảo ảnh nhìn xa như lầu gác, chợ búa trên mặt biển.</p>
    </div>
  </section>
</div>
`

const questions: QuizQuestion[] = [
  {
    question: 'Theo tác giả, yếu tố then chốt nào quyết định các phiền não hay bệnh tật trong đời có thể trở thành nhân duyên giúp một người nhập Phật pháp?',
    options: {
      a: 'Mức độ uyên bác và trình độ học vấn cao.',
      b: 'Khả năng tự phản tỉnh của chính người đó.',
      c: 'Sự trì tụng kinh điển một cách đều đặn nhưng máy móc.',
      d: 'Việc đạt được vị thế và danh vọng cao trong xã hội.',
    },
    answer: 'b',
  },
  {
    question: 'Theo nội dung văn bản, lý do chính khiến các nhà Nho thời Tống (Tống Nho) thốt ra những lời báng Phật là gì?',
    options: {
      a: 'Vì họ bị ảnh hưởng hoàn toàn bởi giáo lý của chín mươi lăm phái ngoại đạo.',
      b: 'Nhằm khỏa lấp tội mượn trộm tâm pháp của Phật giáo làm của mình.',
      c: 'Vì họ muốn chứng minh học thuyết Nho giáo không lấy Thành làm gốc.',
      d: 'Vì họ nhận thấy Phật giáo hoàn toàn trái ngược với Nho giáo về mặt bản thể.',
    },
    answer: 'b',
  },
  {
    question: 'Khi so sánh công phu tu chứng giữa Nho giáo và Phật giáo, tác giả rút ra kết luận gì về khái niệm "minh minh đức"?',
    options: {
      a: '"Minh minh đức" hoàn toàn tương đương với việc phá sạch bốn mươi mốt địa vị vô minh.',
      b: '"Minh minh đức" chưa thể đoạn trọn Tam Hoặc hay phá hết Vô Minh như Phật và các vị Bồ Tát.',
      c: '"Minh minh đức" giúp người tu đạt ngay được lục thông tự tại như bậc Sơ Quả Thanh Văn.',
      d: '"Minh minh đức" vượt trội hơn Phật giáo vì lấy "Thành" làm gốc ban đầu.',
    },
    answer: 'b',
  },
  {
    question: 'Hậu quả chung của các cuộc phế Phật thời Tam Võ (Ngụy Thái Võ, Châu Võ Đế, Đường Võ Tông) được ghi nhận trong văn bản là gì?',
    options: {
      a: 'Các đạo sĩ và quần thần đều được hưởng phước báu lâu dài nhờ phế bỏ chùa phiền.',
      b: 'Phật giáo bị diệt vong hoàn toàn và không thể khôi phục lại ở Trung Quốc.',
      c: 'Kẻ chủ xướng và tán trợ đều gặp ương họa thảm khốc, triều đại kế vị lại ra sức phục hưng Phật giáo.',
      d: 'Các hoàng đế Tam Võ được sống lâu và triều đại của họ tồn tại hàng trăm năm.',
    },
    answer: 'c',
  },
  {
    question: 'Sự tích Tống Huy Tông ép Tăng sĩ mặc áo đạo sĩ và đổi tượng Phật dẫn đến hậu quả trực tiếp nào trước mắt theo văn bản?',
    options: {
      a: 'Tống Huy Tông lập tức nhường ngôi cho Khâm Tông để xoa dịu thiên tai.',
      b: 'Đạo sĩ Lâm Linh Tố làm phép thành công khiến nước lụt rút sạch ngay lập tức.',
      c: 'Kinh thành bị ngập lụt lớn như biển và phù phép của đạo sĩ Lâm Linh Tố không thể ngăn được nước.',
      d: 'Kinh thành bị giặc Kim chiếm đóng ngay trong ngày ban hành sắc lệnh.',
    },
    answer: 'c',
  },
  {
    question: 'Ví dụ về Tần Thủy Hoàng và Tào Tháo được tác giả sử dụng nhằm minh định triết lý nào?',
    options: {
      a: 'Quyền lực thế gian là phương tiện duy nhất giúp con người giải thoát luân hồi.',
      b: 'Kẻ có quyền lực tuyệt đối luôn bảo vệ được triều đại bền vững qua muôn đời.',
      c: 'Sự tàn bạo là con đường duy nhất để duy trì nền hòa bình lâu dài cho đất nước.',
      d: 'Mọi mưu tính gian hùng để con cháu giàu sang vạn đời chỉ là mộng huyễn, càng tính toán mưu gian lại càng khiến con cháu mau diệt vong.',
    },
    answer: 'd',
  },
  {
    question: 'Theo văn bản, điều gì duy nhất trong mỗi con người là hằng cổ hằng kim, không bị biến hoại theo thời gian?',
    options: {
      a: 'Dòng dõi gia tộc và tài sản tích lũy qua các đời.',
      b: 'Danh tiếng và công nghiệp đồn lan trong vũ trụ.',
      c: 'Một niệm tâm tánh của chính mình.',
      d: 'Thân xác phàm phu và các giác quan của con người.',
    },
    answer: 'c',
  },
  {
    question: 'Ẩn dụ "nghe tiếng trống bôi thuốc độc" hay "ăn chút kim cang" trong bài viết tượng trưng cho điều gì?',
    options: {
      a: 'Tác hại ghê gớm của các giáo lý ngoại đạo đối với tâm trí người tu hành.',
      b: 'Sự nguy hiểm của việc tập luyện các công phu thiền định không đúng cách.',
      c: 'Một câu danh hiệu hay hạt giống Phật pháp gieo vào tâm thì mãi mãi là hạt giống đạo không thể tiêu mất.',
      d: 'Việc nghe thấy lời báng Phật sẽ lập tức làm hủy hoại toàn bộ thiện căn của con người.',
    },
    answer: 'c',
  },
  {
    question: 'Tại sao tác giả lại nhận định rằng những kẻ cậy thế chê bai, phản bác Phật pháp thực chất là đang "báng chính mình"?',
    options: {
      a: 'Vì hành vi đó làm tổn hại đến uy tín của các thánh nhân Nho giáo.',
      b: 'Vì họ sẽ lập tức bị tước đoạt toàn bộ tài sản và danh vọng thế gian.',
      c: 'Vì toàn thể một niệm tâm tánh của chính họ vốn dĩ là Phật.',
      d: 'Vì họ sẽ bị hình phạt của triều đình thế gian trừng phạt ngay lập tức.',
    },
    answer: 'c',
  },
  {
    question: 'Cội nguồn khiến cho việc học đạo của cả Nho lẫn Thích trong nước bị suy vi, theo đoạn cuối của văn bản, là do đâu?',
    options: {
      a: 'Do người tu hành không chịu tham gia các hoạt động xã hội.',
      b: 'Do sự cấm đoán và can thiệp quá mức từ chính quyền phong kiến.',
      c: 'Do coi việc học đạo giống như học nghề, học vấn càng sâu thì tập khí càng thạnh.',
      d: 'Do thiếu hụt các kinh sách và tài liệu giảng dạy chuẩn mực.',
    },
    answer: 'c',
  },
]

const lesson: Lesson = {
  id: 'lesson-an-quang-dai-su-gia-ngon-luc-bai-32-viii-7-luan-ve-bang-phat',
  slug: 'bai-32-viii-7-luan-ve-bang-phat',
  title: '7. Luận về báng Phật',
  type: 'article',
  status: 'published',
  order: 9,
  learningMethods: [
    {
      type: 'reading',
      label: 'Bản đọc',
      icon: 'mdi:book-open-page-variant',
      infographicUrl: lessonMaterialUrl('Chánh_Tín_Và_Nhân_Quả.png'),
      readingContent,
    },
    {
      type: 'slide',
      label: 'Slide',
      icon: 'mdi:presentation',
      slideUrl: lessonMaterialUrl('Luận_Về_Báng_Phật.pdf'),
    },
    {
      type: 'video',
      label: 'Video',
      icon: 'mdi:play-circle-outline',
      videoUrl: 'https://www.youtube.com/embed/e8TM2AQsCYQ',
    },
    {
      type: 'audio',
      label: 'Audio',
      icon: 'mdi:headphones',
      audioEmbedUrl: 'https://open.spotify.com/embed/episode/27YYxTDeRU2kBAXDaOP6pl?si=V1ug3A99SZqct6ty1zQO1w',
    },
  ],
  quiz: {
    title: 'Câu hỏi ôn tập - Luận về báng Phật',
    passPercentage: 70,
    questions,
  },
}

export default lesson