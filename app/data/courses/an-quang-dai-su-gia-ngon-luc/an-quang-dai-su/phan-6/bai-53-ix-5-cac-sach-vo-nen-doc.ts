import type { Lesson, QuizQuestion } from '~/types/course'

const lessonMaterialUrl = (file: string): string => {
  const base = 'https://raw.githubusercontent.com/skill-wanderer/chanhdao-material/main/an-quang-dai-su-gia-ngon-luc/8.khuyen-nhu-cac-thien-tin-tai-gia/5.cac-sach-vo-nen-doc'
  return `${base}/${encodeURIComponent(file)}`
}

const readingContent = `
<div class="prose-content">
  <section class="space-y-8">
    <header class="mb-2">
      <h2 class="!mt-0">5. Các sách vở nên đọc</h2>
    </header>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8 first-of-type:border-t-0 first-of-type:pt-0">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Thuật rộng nguyện luân, giảng sâu xa duyên khởi thì chỉ có mình kinh Vô Lượng Thọ. Chuyên giảng về pháp quán cũng như dạy rõ các nhân vãng sanh thì chỉ có mình Thập Lục Quán Kinh (kinh Quán Vô Lượng Thọ Phật). Hai kinh trên đây pháp môn rộng lớn, đế lý tinh vi, kẻ độn căn đời mạt thật khó thể được lợi ích.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Tìm lấy một bản kinh câu văn giản dị nhưng nghĩa lại giàu, dùng ít chữ nhưng nghĩa lý phong phú, độ khắp ba căn, hạ thủ dễ nhưng thành công cao, dùng sức ít mà đạt hiệu quả nhanh chóng, chuyên ròng tu một hạnh lại viên thành vạn đức, khiến cho nhân tâm mau chóng khế hợp quả giác thì chỉ có mình kinh Phật Thuyết A Di Đà mà thôi!</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Ấy là vì một phen nghe đến y báo, chánh báo trang nghiêm, thượng thiện nhân cùng nhóm họp, ắt sẽ sanh lòng tin chân thành, phát nguyện khẩn thiết, quyết có cái thế [mạnh mẽ] như sông ngòi tuôn chảy không sao ngăn được. Từ đấy giữ chặt khư khư, chấp trì vạn đức hồng danh, niệm đâu chú tâm vào đó mãi cho đến khi nhất tâm bất loạn. Làm được như vậy thì ngay trong đời này đã dự vào dòng thánh, lâm chung theo Phật vãng sanh, khai Phật tri kiến, cùng thọ dụng như Phật.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Bởi thế biết rằng một pháp Trì Danh bao gồm vạn hạnh, toàn sự tức lý, toàn vọng tức chân, nhân tột biển quả, quả thấu nguồn nhân. Thật đúng là đường tắt để quay về gốc, là cửa ngõ trọng yếu để nhập đạo.</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Kinh A Di Đà có bản Yếu Giải do đại sư Ngẫu Ích trước tác, lý - sự đều đạt tới mức cùng cực, là bản chú giải bậc nhất kể từ khi đức Phật nói ra kinh này, diệu cực xác thực, dù cổ Phật tái hiện trong thế gian chú giải lại kinh này cũng chẳng thể hay hơn được! Chớ nên xem thường, hãy tin nhận chắc chắn.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Kinh Vô Lượng Thọ có bản sớ giải của pháp sư Huệ Viễn đời Tùy, giải văn thích nghĩa thật là trong sáng, gãy gọn. Kinh Quán Vô Lượng Thọ có bản [chú giải] Tứ Thiếp Sớ của hòa thượng Thiện Đạo. Ngài chỉ muốn khiến cho ba căn cùng được lợi ích nên đa phần phát huy về mặt sự tướng. Sau phần nói về Thượng Phẩm Thượng Sanh, Ngài phát huy sự hơn kém của hai cách Chuyên Tu và Tạp Tu, khiến người đọc sanh lòng tin chân thành kiên cố. Dù đức Thích Ca Mâu Ni Phật và chư Phật hiện thân bảo bỏ pháp môn Tịnh Độ này để tu các pháp môn khác cũng chẳng thay đổi ý nguyện chút nào; có thể nói sách ấy là kim chỉ nam cho hành giả Tịnh nghiệp.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Còn như cuốn Quán Kinh Diệu Tông Sao của tông Thiên Thai thì do đế lý cực viên dung nên trung hạ căn chẳng được lợi ích, chẳng bằng sách Tứ Thiếp Sớ lợi khắp ba căn, lợi căn hay độn căn đều được lợi ích cả!</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Cổ nhân muốn cả thế gian cùng tu nên lấy kinh A Di Đà làm nhật khóa, bởi lẽ kinh này ngôn từ ngắn gọn, nghĩa lý phong phú, hạnh giản dị, hiệu quả nhanh chóng. Bậc đại sĩ hoằng pháp chú sớ, ngợi khen kinh này từ cổ đến nay chẳng đếm được hết. Trong số đó, tìm lấy bản rộng lớn, tinh vi thì không bản nào bằng được tác phẩm Sớ Sao của ngài Liên Trì; còn thẳng chóng, yếu diệu thì không chi bằng tác phẩm Yếu Giải của ngài Ngẫu Ích. U Khê đại sư dùng pháp ấn Đế - Quán bất nhị của tông Thiên Thai để soạn Lược Giải Viên Dung Trung Đạo Sao lý cao thâm nhưng sơ cơ vẫn lãnh hội được, văn giảng minh bạch nhưng người tu lâu [đọc đến] vẫn khâm phục.</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Về Tịnh Độ thì chọn lấy sách như Di Đà Sớ Sao, ngôn từ giản dị nhưng tinh vi, lý sâu xa nhưng dễ nhận, thật là cuốn sách trọng yếu trong Tịnh Độ, là người hướng dẫn tốt cho kẻ sơ cơ.</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Phẩm Phổ Hiền Hạnh Nguyện của kinh Hoa Nghiêm dùng mười đại nguyện vương để dẫn dắt quy hướng Tịnh Độ. Đọc phẩm này sẽ biết rằng pháp Niệm Phật cầu sanh Tây Phương chính là chỗ quy kết sau cùng để thành Phật trong một đời của kinh Hoa Nghiêm, thật là phương tiện tối thắng để tự lợi khi tu nhân, là phương tiện tối thắng để lợi tha khi đắc quả của mười phương chư Phật.</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Phẩm Hạnh Nguyện nghĩa lý bao la, văn tự vi diệu. Tụng đến khiến cho chấp trước ta - người - chúng sanh của con người biến mất nào còn có nữa, thiện căn vãng sanh Tịnh Độ ngày càng thấy tăng trưởng, ắt sẽ tự hành dạy người; nhưng chẳng được nghĩ rằng “chưa trì kinh này, dù có tu Tịnh Độ cũng là bạc phước, thiên lệch!”</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Các vị Liên Trì, Ngẫu Ích v.v... cũng đều cực lực tán dương [kinh Di Đà]. Trong Di Đà Yếu Giải có câu: “Trong giáo pháp cả một đời của đức Như Lai, chỉ mình kinh Hoa Nghiêm nói về một đời viên mãn, nhưng cái nhân để viên mãn chỉ trong một đời là ở phần cuối kinh: ngài Phổ Hiền dùng mười đại nguyện vương dẫn dắt hướng về Cực Lạc để khuyến tấn Thiện Tài và Hoa Nghiêm hải chúng.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Ôi! Điều kinh Hoa Nghiêm đã dạy lại nằm trọn trong kinh này, nhưng thiên hạ xưa nay tin thì ít, nghi lại nhiều, nói càng nhiều nghĩa càng hao, tôi chỉ còn có cách mổ tim vẩy máu mà thôi!”</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Vì thế, ngài Vô Ẩn nói: “Hoa Nghiêm là quảng bản Di Đà (bản kinh Di Đà nói rộng), kinh Di Đà là lược bản Hoa Nghiêm (bản kinh Hoa Nghiêm nói giản lược)”. Xem lời của hai vị đại sư ắt biết rằng xem kinh mà thiếu con mắt viên đốn chính là cô phụ ân Phật nhiều lắm!</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Cuối quyển 5 kinh Lăng Nghiêm là chương Đại Thế Chí Niệm Phật Viên Thông, đấy chính là lời khai thị tối thượng của Tịnh tông. Chỉ riêng mình chương này đã có thể sánh cùng bốn kinh tạo thành Tịnh Độ ngũ kinh!</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Sách Tịnh Độ Thập Yếu do đại sư Ngẫu Ích dùng mắt kim cang xem khắp các sách xiển dương Tịnh Độ mà soạn thành một tác phẩm khế lý, khế cơ, chí cực không thể thêm gì được nữa. [Trong sách ấy, cuốn] thứ nhất là Di Đà Yếu Giải do đại sư tự soạn, văn uyên thâm nhưng dễ lãnh hội, lý viên đốn nhưng duy tâm, không gì tuyệt hơn. Hãy nên thường xem, đọc, nghiền ngẫm. Chín cuốn còn lại không cuốn nào lý viên mãn, từ ngữ hay khéo, khế hợp thời cơ sâu xa bằng cuốn Yếu Giải. Dù chưa thể hiểu trọn vẹn mỗi một cuốn, nhưng một phen giở xem khác nào uống thuốc tiên, dần dà lâu ngày, phàm chất ắt thành xác tiên vậy.</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Sách Tịnh Độ Thánh Hiền Lục chép tỉ mỉ các hạnh nguyện khi tu nhân và công đức khi đã đắc quả của Phật Di Đà, và các việc tự hành dạy người của các vị Bồ Tát Quán Âm, Thế Chí, Văn Thù, Phổ Hiền, Mã Minh, Long Thọ... Kế đến là các sự tích vãng sanh của từ Viễn Công (tổ Huệ Viễn), Trí Giả cho đến các đại tổ sư, thiện tri thức đầu đời Thanh; rồi đến sự tích niệm Phật vãng sanh của tỳ kheo ni, vua quan, sĩ thứ, phụ nữ, ác nhân, súc sanh. Lại còn chọn chép cả những ngôn luận thiết yếu ngõ hầu người đọc có căn cứ để chọn lấy pháp, không cách nào nghi ngờ được nữa, bèn noi gương cổ nhân tận lực tu Tịnh nghiệp. So với việc tham phỏng thiện tri thức, đọc sách này lại càng thật sự quan yếu hơn.</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Sách Long Thư Tịnh Độ Văn đoạn nghi khởi tín, bao lượt phân tích, trình bày rành rẽ, chia môn định loại pháp môn tu trì, là cuốn sách hướng dẫn quý bậc nhất của người sơ cơ. Nếu muốn lợi lạc khắp hết thảy, chẳng thể không bắt đầu từ cuốn sách này.</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Sách Pháp Uyển Châu Lâm (gồm một trăm quyển) luận rõ nhân quả, lý - sự cùng nêu, sự tích báo ứng rành rẽ phân minh. Đọc đến không lạnh mà run, dù ở trong nhà kín phòng tối vẫn thường như đang đối diện Phật, trời, chẳng dám nảy sanh chút ác niệm nào. Thượng - trung - hạ căn đều được lợi ích, chẳng đến nỗi vướng mối tệ nhận lầm đường nẻo, chấp lý phế sự, ngả theo thiên tà, cuồng vọng. Như ngài Mộng Đông nói: “Người khéo bàn tâm tánh ắt chẳng bỏ lìa nhân quả, người tin sâu nhân quả rốt cuộc sẽ hiểu thật rõ tâm tánh”. Lẽ ấy thế đương nhiên như thế.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Câu nói này của ngài Mộng Đông quả là lời bàn luận cùng tột thiên cổ chẳng sửa đổi được, mà cũng là mũi kim đâm thẳng xuống đỉnh đầu những kẻ cuồng huệ buông tuồng vậy.</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Bộ An Sĩ Toàn Thư giác thế, dạy người tận thiện tận mỹ, bàn đạo luận đức, vượt cổ siêu kim, lời lẽ giản dị nhưng súc tích, lý sâu nhưng dễ hiểu, dẫn những sự tích có chứng cứ đích xác, phát huy tột cùng uyên nguyên những nghĩa luận, đúng là của báu để lưu truyền cho con cháu, mà cũng là bộ kỳ thư để tuyên giảng.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Mỗi lời đều là tâm pháp của Phật, của Tổ, là đạo mạch thánh hiền, là đạo trọng yếu khiến đời yên, dân hiền, là bí phương rạng rỡ, tốt lành. Nếu có thể hành đúng theo sách ấy sẽ nối chí thánh hiền, liễu sanh thoát tử giống như đưa ra giấy cầm đồ để lấy lại vật cũ, sánh với những thiện thư khác được lưu thông trong đời thì có khác nào đem quả núi sánh với đụn đất, biển cả sánh với vũng nước vậy!</p>
      <p class="!mb-0 text-justify indent-8 leading-8">An Sĩ tiên sinh họ Châu, tên Mộng Nhân, còn có tên là Tư Nhân, người Côn Sơn, tỉnh Giang Tô, thông hiểu rộng khắp kinh sách của tam giáo (Phật - Nho - Lão), tin tưởng sâu xa vào pháp môn Niệm Phật, đến tuổi nhược quan (chừng 20 tuổi) đi học bèn chán con đường khoa cử, phát Bồ Đề tâm, soạn sách giác ngộ người đời, ngõ hầu trước là để ai nấy chẳng lầm lỗi, sau là thoát khỏi biển khổ sanh tử.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Vì thế, ông viết cuốn sách khuyên kiêng giết hại đặt tên là Vạn Thiện Tiên Tư, sách giới dâm tên Dục Hải Hồi Cuồng. Ấy là vì chúng sanh tạo nghiệp chỉ hai sự này là nhiều nhất, mà sửa lỗi thì cũng chỉ hai sự này là khẩn yếu nhất. Ông còn soạn Âm Chất Văn Quảng Nghĩa (giảng rộng nghĩa lý bài Âm Chất Văn của Văn Xương Đế Quân) ngõ hầu với mỗi một pháp, ai cũng biết phân biệt đầu mối, đều biết kiêng dè. Sách phê bình, biện luận cùng tột, tinh vi, đáng gọi là bậc công thần của Đế Quân, triệt để bóc trần, phơi bày tất cả cái tâm rủ lòng giáo huấn khiến cho ngàn đời trước, ngàn đời sau cả người giáo huấn lẫn người được giáo huấn không buồn bã, tiếc nuối gì. Ấy là vì tiên sinh kỳ tài diệu ngộ, đã dùng những sự tích thế gian để phát huy những nghĩa lý áo diệu, u vi của Phật, Tổ, khiến cho người nhã, kẻ tục cùng xem, người trí, kẻ ngu cùng hiểu.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Lại vì trong các pháp môn tu hành, chỉ có pháp Tịnh Độ là thiết yếu nhất nên tiên sinh lại soạn cuốn Tây Quy Trực Chỉ để giảng rõ đại sự niệm Phật cầu sanh Tây Phương, liễu sanh thoát tử. Bởi lẽ, tích đức tu thiện chỉ được phước nhân - thiên, phước hết lại phải đọa lạc. Niệm Phật vãng sanh là dự vào địa vị Bồ Tát, quyết định đạt thành Phật đạo.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Ba cuốn sách đầu tuy dạy người tu thiện nghiệp thế gian, nhưng vẫn gồm đủ pháp liễu sanh thoát tử. Cuốn sách thứ tư tuy dạy người pháp liễu sanh tử, nhưng phải tận lực hành điều thiện thế gian. Thật có thể nói là tiên sinh hiện thân cư sĩ để thuyết pháp độ sanh. Ai bảo tiên sinh chẳng phải là Bồ Tát tái lai, tôi chẳng dám tin.</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Văn bút lẫn nghĩa luận của sách Cảm Ứng Thiên Vựng Biên thảy đều siêu tuyệt, nhưng chẳng được quán thông Phật pháp như An Sĩ Toàn Thư. Ngoại trừ sách An Sĩ Toàn Thư ra, tôi cho rằng cuốn này là hay nhất.</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Sách Cảm Ứng Thiên giảng thẳng [vào vấn đề], là sách do bậc đại thông gia soạn, lời chú giải thuần dùng văn bạch thoại, chỉ đọc qua một lượt, sẽ tự hiểu rõ ý nghĩa. Lúc con cái còn nhỏ, rất nên bảo chúng đọc sách này để nhờ sách này răn dạy con cái mình, tương lai chúng ắt sẽ được thọ dụng chân thật hòng gỡ bỏ mối lo cho mình.</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Sách Cư Sĩ Truyện do tiến sĩ Bành Thiệu Thăng ở Tô Châu soạn vào thời Càn Long. Ông xem khắp các sách vở, chọn lấy những gương đại trung, đại hiếu, thanh cao, chánh trực, liêm khiết, hữu công danh giáo, hiểu sâu Phật pháp từ đời Hán đến nay, ghi chép những sự nhập đạo, tu chứng của họ, và chép cả những câu văn phát huy Phật pháp. Số người được chép lên đến mấy trăm người, chép thành sáu quyển.</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Tam Giáo Bình Tâm Luận do học sĩ Lưu Mật đời Nguyên soạn. Trước hết, sách chỉ rõ tam giáo đều khuyên người dứt ác tu lành, chẳng nên phế một giáo nào. Tiếp đó, sách luận rõ công dụng cùng cực của từng giáo sâu cạn bất đồng. Cuối cùng sách đả phá sạch những thuyết của Hàn Dũ, Âu Dương, Trình, Chu.</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Thích Thị Kê Cổ Lược chép theo năm tháng các đời, ghi sự tích của Thích Nho thành từng mục. Từ Phục Hy cho đến cuối đời Minh, quốc gia thái bình hay loạn lạc, Phật pháp hưng thịnh hay suy vong, tội do hủy báng, phước do tin tưởng, lợi ích do tu trì, pháp ngữ của tổ sư, hạnh chân thật của chư Tăng, và những kẻ trung thứ lỗi lạc, kẻ gian ác cùng cực đều chép tỉ mỉ cả khiến cho ai nấy giở xem liền biết pháp giới, ngồi ngay ngắn xem khắp cổ kim, há phải đâu chỉ có ích cho riêng người tu đạo, mà còn là của báu kỳ lạ trong tay áo của những ai đọc sách để luận cổ suy kim nữa!</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Nếu đã có tín tâm, hãy nên đọc các sách Tịnh Độ. Nếu chẳng thể đọc nhiều thì chọn lấy cuốn sách dễ hiểu, nghĩa lý rộng rãi nhất như cuốn Kính Trung Kính Hựu Kính (trong các con đường tắt nhất, lại là con đường tắt hơn nữa). Cuốn sách này thâu thập yếu nghĩa của các nhà, phân môn chia loại, khiến người xem đến chẳng phí sức nghiên cứu, tìm đọc mà ngộ thẳng vào chỗ yếu diệu, cốt tủy của Tịnh Độ. Đối với kẻ sơ cơ, sách này có lợi ích rất lớn.</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Cao Tăng Truyện quyển 1, 2, 3, 4; Cư Sĩ Truyện, Tỳ Kheo Ni Truyện, Thiện Nữ Nhân Truyện, Tịnh Độ Thánh Hiền Lục đều ghi chép lời lẽ tốt lành, hành vi cao đẹp của chư cổ đức. Xem đến ắt sẽ nảy lòng vui mừng ngưỡng mộ, trọn chẳng đến nỗi mắc lỗi được chút ít đã cho là đủ, cam phận kém hèn.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Hoằng Minh Tập, Quảng Hoằng Minh Tập, Đàm Tân Văn Tập, Chiết Nghi Luận, Hộ Pháp Luận, Tam Giáo Bình Tâm Luận, Tục Nguyên Giáo Luận, Nhất Thừa Quyết Nghi Luận đều là những sách hộ trì giáo pháp. Đọc đến chẳng những không bị tà ma, ngoại đạo mê hoặc, lại còn phá tan được thành lũy tà kiến của chúng nữa. Các sách này đọc đến sẽ khiến cho chánh kiến kiên cố, chúng có thể dùng để chứng tỏ, soi sáng kinh giáo. Chớ bảo là “cứ nhất tâm đọc kinh, chẳng thèm dòm dõi gì đến những sách ấy”. Cái tri kiến sai biệt ấy nếu không đả thông được, khi gặp địch rất có thể bị chuốc lấy nhục vậy!</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Sách Mộng Đông Ngữ Lục do cư sĩ Tiền Y Am trích tuyển những câu nói chuyên dạy về Tịnh Độ trong Mộng Đông Di Tập soạn thành, lưu truyền ở phương Nam ngõ hầu đáp ứng nỗi hận đã lâu của những người vô duyên hội ngộ. Toàn tập thì có ở Bắc kinh, nhưng ở phương Nam chỉ có lược bản này. Sách này văn từ, nghĩa lý tinh diệu, là trước tác đáng xếp hạng nhất sau sách của các vị Ngẫu Ích, Tỉnh Am.</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Ngài Mộng Đông nói: “Thật vì sanh tử, phát Bồ Đề tâm, dùng tín nguyện sâu trì danh hiệu Phật”. Mười sáu chữ này là đại cương tông của pháp môn Niệm Phật. Một đoạn khai thị này tinh vi, thiết thực đến cùng cực, hãy nên đọc kỹ.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Toàn bộ sách Mộng Đông Ngữ Lục văn từ, nghĩa lý chu đáo, đích thật là kim chỉ nam trong Tịnh tông. Nếu còn muốn đọc thêm nữa thì cuốn Di Đà Yếu Giải của Ngẫu Ích lão nhân, đúng là một tác phẩm hướng dẫn tốt ngàn đời chỉ có một.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Nếu có thể một lòng hành theo hai cuốn sách này sẽ chẳng cần phải nghiên cứu hết thảy kinh luận nào nữa. Nếu thường xem ba kinh Tịnh Độ và các sách như Tịnh Độ Thập Yếu v.v... ngửa tin lời chân thành của Phật, của Tổ, phát lòng tin chân thành, phát nguyện thiết tha, dùng lòng chí thành cung kính trì danh hiệu Phật, dù ở trong nhà tối phòng kín vẫn như đang đối trước Phật, trời, khắc kỷ giữ lễ, thành thật, cẩn thận, e dè, chẳng giống như những kẻ trong đời hiện tại trọn chẳng câu thúc, phóng túng không biết e sợ gì. Quang tôi dù còn là phàm phu sanh tử, vẫn dám bảo đảm ngay trong đời này các hạ sẽ giã biệt Sa Bà, cao dự hải hội, tự làm đệ tử Phật Di Đà, làm bạn hiền của các vị đại sĩ.</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Có các sách Tịnh Độ, các giáo nghĩa Tịnh Độ như thế, phải nên hiểu biết trọn vẹn; dù chẳng đọc khắp các kinh cũng chẳng bị khiếm khuyết chi! Còn như chẳng biết đến pháp môn Tịnh Độ, dẫu thâm nhập nghĩa lý mọi kinh, triệt ngộ tự tâm lại toan liễu sanh thoát tử thì chẳng biết phải mất mấy đại kiếp mới mãn được nguyện ấy! Chẳng biết đến món thuốc A Già Đà (Hán dịch là Đối Trị, trị được hết thảy các bệnh) trị chung vạn bệnh này thật đáng đau buồn thay! Biết nhưng không tu, hoặc tu nhưng chẳng chuyên chí lại càng đáng đau tiếc hơn nữa!</p>
    </div>
    <div class="my-10 flex items-center justify-center gap-4" aria-hidden="true"><span class="h-px w-20 bg-gradient-to-r from-transparent to-brand-primary"></span><span class="text-xl text-brand-primary">❀</span><span class="h-px w-20 bg-gradient-to-l from-transparent to-brand-primary"></span></div>
  </section>
</div>
`

const questions: QuizQuestion[] = [
  {
    question: "Tại sao kinh Phật Thuyết A Di Đà được xem là phương tiện tu trì tối thắng, độ khắp ba căn và dễ hạ thủ cho người đời mạt hơn kinh Vô Lượng Thọ và Thập Lục Quán Kinh?",
    options: {
      a: "Kinh A Di Đà đòi hỏi hành giả phải quán thông tri kiến Thiên Thai viên đốn mới có thể đạt được nhất tâm bất loạn.",
      b: "Kinh A Di Đà chỉ dành riêng cho bậc hạ căn tu tập vì không yêu cầu phát nguyện khẩn thiết hay giữ lòng tin chân thành.",
      c: "Kinh A Di Đà tập trung giải thích sâu xa lý duyên khởi tinh vi và hệ thống mười sáu phép quán tưởng phức tạp.",
      d: "Kinh A Di Đà có câu văn giản dị, nghĩa lý phong phú, dùng ít sức mà đạt hiệu quả nhanh chóng, giúp người tu mau chóng khế hợp quả giác.",
    },
    answer: "d",
  },
  {
    question: "Tác phẩm chú giải kinh A Di Đà nào được đánh giá là 'bậc nhất kể từ khi đức Phật nói ra kinh này', đạt tới mức lý - sự cùng cực mà dù cổ Phật tái hiện cũng không thể chú giải hay hơn?",
    options: {
      a: "Di Đà Yếu Giải của đại sư Ngẫu Ích.",
      b: "Di Đà Sớ Sao của ngài Liên Trì.",
      c: "Quán Kinh Diệu Tông Sao của tông Thiên Thai.",
      d: "Lược Giải Viên Dung Trung Đạo Sao của U Khê đại sư.",
    },
    answer: "a",
  },
  {
    question: "Theo nội dung văn bản, mối quan hệ giữa kinh Hoa Nghiêm và kinh A Di Đà được các đại sư Ngẫu Ích và Vô Ẩn lý giải như thế nào?",
    options: {
      a: "Kinh Hoa Nghiêm và kinh Di Đà mâu thuẫn nhau vì một bên dạy tu nhân thế gian, một bên dạy liễu sanh thoát tử.",
      b: "Kinh Hoa Nghiêm là bản Di Đà nói rộng (quảng bản), còn kinh A Di Đà là bản Hoa Nghiêm nói giản lược (lược bản).",
      c: "Kinh A Di Đà là bản kinh độc lập hoàn toàn, không liên quan đến mười đại nguyện vương của ngài Phổ Hiền.",
      d: "Kinh Hoa Nghiêm chỉ khuyến tấn riêng Thiện Tài Đồng Tử chứ không hướng đến Hoa Nghiêm hải chúng.",
    },
    answer: "b",
  },
  {
    question: "Bộ sách An Sĩ Toàn Thư của cư sĩ Châu Mộng Nhân bao gồm những tác phẩm cấu thành nào dưới đây?",
    options: {
      a: "Dục Hải Hồi Cuồng",
      b: "Vạn Thiện Tiên Tư",
      c: "Tây Quy Trực Chỉ",
      d: "Âm Chất Văn Quảng Nghĩa",
    },
    answer: ["a", "b", "c", "d"],
  },
  {
    question: "Vì sao tác phẩm Tứ Thiếp Sớ của hòa thượng Thiện Đạo lại được xem là kim chỉ nam lợi khắp ba căn hơn Quán Kinh Diệu Tông Sao?",
    options: {
      a: "Vì Tứ Thiếp Sớ khuyên hành giả nên đổi tu pháp môn khác nếu thấy các pháp môn đó có vẻ thâm diệu hơn.",
      b: "Vì Diệu Tông Sao áp dụng tri lý viên dung làm cho người hạ căn dễ dàng đốn ngộ hơn.",
      c: "Vì Tứ Thiếp Sớ đa phần phát huy về sự tướng và làm rõ sự hơn kém giữa Chuyên Tu và Tạp Tu, giúp củng cố tín nguyện kiên cố cho mọi căn cơ.",
      d: "Vì Tứ Thiếp Sớ bỏ qua phần Thượng Phẩm Thượng Sanh để chỉ tập trung vào tầng lớp hạ căn.",
    },
    answer: "c",
  },
  {
    question: "Những tác phẩm nào dưới đây được giới thiệu trong nguồn tài liệu là có vai trò đả phá tà kiến, củng cố chánh kiến hoặc minh định nhân quả sâu sắc?",
    options: {
      a: "Tam Giáo Bình Tâm Luận",
      b: "Hoằng Minh Tập",
      c: "Kính Trung Kính Hựu Kính",
      d: "Pháp Uyển Châu Lâm",
    },
    answer: ["a", "b", "d"],
  },
  {
    question: "Mười sáu chữ nào được ngài Mộng Đông đề ra và được xem là 'đại cương tông của pháp môn Niệm Phật'?",
    options: {
      a: "Giữ chặt khư khư, chấp trì hồng danh, niệm đâu chú đó nhất tâm bất loạn.",
      b: "Tôn kính Phật đảnh, giữ lòng chí thành, nhiếp trọn sáu căn tột biển quả giác.",
      c: "Thật vì sanh tử, phát Bồ Đề tâm, dùng tín nguyện sâu trì danh hiệu Phật.",
      d: "Đoạn nghi khởi tín, phân môn chia loại, chuyên ròng một hạnh viên thành vạn đức.",
    },
    answer: "c",
  },
  {
    question: "Sách Tịnh Độ Thánh Hiền Lục ghi chép những thông tin và sự tích quan trọng nào?",
    options: {
      a: "Những ngôn luận thiết yếu làm căn cứ để người đọc noi gương cổ nhân tận lực tu Tịnh nghiệp.",
      b: "Sự tích vãng sanh của các vị đại tổ sư Tịnh Độ như ngài Huệ Viễn, Trí Giả.",
      c: "Hạnh nguyện tu nhân và công đức đắc quả của Phật Di Đà cùng các đại Bồ Tát.",
      d: "Sự tích niệm Phật vãng sanh của tỳ kheo ni, vua quan, phụ nữ, ác nhân và súc sanh.",
    },
    answer: ["a", "b", "c", "d"],
  },
  {
    question: "Sách Cư Sĩ Truyện do tiến sĩ Bành Thiệu Thăng biên soạn thời Càn Long tập trung ghi chép nội dung gì?",
    options: {
      a: "Gương đại trung, đại hiếu, thanh cao, hiểu sâu Phật pháp và sự nhập đạo, tu chứng của mấy trăm cư sĩ từ đời Hán trở đi.",
      b: "Những bài phân tích đoạn nghi khởi tín dành riêng cho người sơ cơ mới bước vào Tịnh Độ.",
      c: "Niên biểu lịch sử hưng suy của Phật giáo và Nho giáo từ thời Phục Hy đến cuối đời Minh.",
      d: "Lời chú giải thuần bằng văn bạch thoại răn dạy trẻ nhỏ kiêng điều ác làm điều thiện.",
    },
    answer: "a",
  },
  {
    question: "Chương nào nằm ở cuối quyển 5 kinh Lăng Nghiêm được đánh giá là lời khai thị tối thượng của Tịnh tông, có thể sánh cùng bốn kinh tạo thành Tịnh Độ ngũ kinh?",
    options: {
      a: "Chương Thập Lục Quán Tưởng.",
      b: "Chương Tây Quy Trực Chỉ.",
      c: "Chương Đại Thế Chí Niệm Phật Viên Thông.",
      d: "Phẩm Phổ Hiền Hạnh Nguyện.",
    },
    answer: "c",
  },
]

const lesson: Lesson = {
  id: 'lesson-an-quang-dai-su-gia-ngon-luc-bai-53-ix-5-cac-sach-vo-nen-doc',
  slug: 'bai-53-ix-5-cac-sach-vo-nen-doc',
  title: '5. Các sách vở nên đọc',
  type: 'article',
  status: 'published',
  order: 6,
  learningMethods: [
    {
      type: 'reading',
      label: 'Bản đọc',
      icon: 'mdi:book-open-page-variant',
      infographicUrl: lessonMaterialUrl('Danh_Mục_Kinh_Tịnh_Độ.png'),
      readingContent,
    },
    {
      type: 'slide',
      label: 'Slide',
      icon: 'mdi:presentation',
      slideUrl: lessonMaterialUrl('Lộ_Trình_Tu_Học_Tịnh_Tông.pdf'),
    },
    {
      type: 'video',
      label: 'Video',
      icon: 'mdi:play-circle-outline',
      videoUrl: 'https://www.youtube.com/embed/NyHnrPZSxNw',
    },
    {
      type: 'audio',
      label: 'Audio',
      icon: 'mdi:headphones',
      audioEmbedUrl: 'https://open.spotify.com/embed/episode/1QbEzMynUl6M22dKUF9QaC?si=C_Z8QCY3SeiXez9rQE9TOw',
    },
  ],
  quiz: {
    title: 'Câu hỏi ôn tập - Các sách vở nên đọc',
    passPercentage: 70,
    questions,
  },
}

export default lesson
