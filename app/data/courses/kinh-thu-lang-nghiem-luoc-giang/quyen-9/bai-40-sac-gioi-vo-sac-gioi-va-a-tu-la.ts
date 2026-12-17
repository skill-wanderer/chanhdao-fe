import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <h2 id="doan-ii-sac-gioi">Đoạn II — Sắc Giới</h2>
    <p>“A Nan, tất cả những người tu tâm trong thế gian, không nhờ Thiền na, thì không có trí tuệ.</p>
    <p>Người nào giữ được cái thân không làm việc dâm dục, trong lúc đi, lúc ngồi, đều không nghĩ nhớ, lòng ái nhiễm không sinh, không còn ở trong Dục Giới, thì bản thân liền được làm phạm lữ; một loài như thế, gọi là Phạm Chúng Thiên.</p>
    <p>Tập quán ngũ dục đã trừ rồi, tâm ly dục hiện ra, vui vẻ thuận theo các luật nghi, thì người đó liền có thể thực hành những phạm đức; một loài như thế gọi là Phạm Phụ Thiên.</p>
    <p>Thân tâm hoàn toàn thanh tịnh, uy nghi không thiếu, cấm giới trong sạch, lại có thêm trí sáng, thì người đó liền được thống lĩnh phạm chúng, làm Đại Phạm Vương; một loài như thế, gọi là Đại Phạm Thiên.</p>
    <p>A Nan, ba loài tốt đó, tất cả khổ não không bức bách được; tuy không phải chân chính tu phép Tam ma đề của đạo Phật, nhưng trong tâm thanh tịnh, những lầm lạc của Dục Giới không lay động được, nên gọi là Sơ Thiền.</p>
    <p>A Nan, thứ nữa, các hàng Phạm Thiên khi thống lĩnh phạm chúng, lại tu tập phạm hạnh được viên mãn, làm cho tâm đứng lặng không lay động, và do sự đứng lặng ấy, sinh ra sáng suốt; một loài như thế gọi là Thiểu Quang Thiên.</p>
    <p>Hào quang sáng suốt thêm nhiều. chói sáng không cùng, ánh vào thập phương thế giới đều thành trong sáng như ngọc lưu ly; một loài như thế, gọi là Vô Lượng Quang Thiên.</p>
    <p>Nắm giữ hào quang viên mãn, tạo thành giáo thể, phát ra sự giáo hoá thanh tịnh, ứng dụng không cùng; một loài như thế, gọi là Quang Âm Thiên.</p>
    <p>A Nan, ba loài tốt ấy, tất cả lo buồn không bức bách được; tuy không phải chân chính tu hành phép Tam ma đề của đạo Phật, nhưng trong tâm thanh tịnh, những lầm lạc thô động đã dẹp xuống, nên gọi là Nhị thiền.</p>
    <p>A Nan, những loài trời như thế, khi dùng hào quang viên mãn làm việc giáo hóa, do sự giáo hóa càng rõ lẽ nhiệm mầu, phát ra hạnh tinh tiến, thông với cái vui yên lặng; một loài như thế, gọi là Thiểu Tịnh Thiên.</p>
    <p>Cảnh thanh tịnh hiện tiền, dẫn phát không có bờ bến, thân tâm được khinh an, thành cái vui yên lặng; một loài như thế gọi là Vô Lượng Tịnh Thiên.</p>
    <p>Thế giới và thân tâm, tất cả hoàn toàn thanh tịnh, đức thanh tịnh được thành tựu, cảnh giới thù thắng hiện tiền, dồn về vui yên lặng; một loài như thế gọi là Biến Tịnh Thiên.</p>
    <p>A Nan, ba loài tốt đó, đầy đủ công hạnh đại tùy thuận, thân tâm yên lặng, được cái vui vô lượng; tuy không phải chân chính được phép Tam ma đề của đạo Phật, nhưng trong tâm yên ổn, hoan hỷ được đầy đủ, nên gọi là Tam Thiền.</p>
    <p>A Nan, lại nữa, những loài trời đó, thân tâm không bị bức bách, nguyên nhân của khổ đã hết, lại xét cái vui không phải thường trụ, lâu rồi cũng phải tiêu tan, nên cả hai tâm khổ và vui, đồng thời đều phóng xả; những tướng thô nặng đã diệt, thì phúc thanh tịnh sinh ra; một loài như thế, gọi là Phúc Sinh Thiên.</p>
    <p>Tâm phóng xả được viên mãn, sự nhận hiểu cao xa càng thanh tịnh; trong cái phúc không gì trở ngại đó, được sự tùy thuận nhiệm mầu cùng tột vị lai; một loài như vậy, gọi là Phúc Ái Thiên.</p>
    <p>A Nan, từ cõi trời đó, có hai đường trẽ: Nếu dùng cái tâm sáng suốt thanh tịnh vô lượng trước kia, mà tu chứng an trụ nơi phúc đức viên mãn sáng suốt, thì một loài như thế, gọi là Quảng Quả Thiên.</p>
    <p>Nếu nơi cái tâm trước kia nhàm chán cả cái khổ và cái vui, lại nghiền ngẫm cái tâm phóng xả, tiếp tục không ngừng, đi đến cùng tột sự phóng xả, thân tâm đều diệt hết, ý nghĩ bặt mất, trải qua năm trăm kiếp; song, người ấy đã lấy cái sinh diệt làm nhân, thì không thể phát minh tính không sinh diệt, nên nửa kiếp đầu thì diệt, nửa kiếp sau lại sinh; một loài như thế gọi là Vô Tưởng Thiên.</p>
    <p>A Nan, bốn loài tốt ấy, tất cả những cảnh khổ vui trong thế gian không lay động được; tuy không phải là chỗ bất động chân thật của đạo vô vi; song, nơi cái tâm hữu sở đắc, công dụng đã thuần thục, nên gọi là Tứ Thiền.</p>
    <p>A Nan, trong đó, lại có năm bậc Bất Hoàn Thiên, các vị này đã diệt hết tập khí chín phẩm tư hoặc trong cõi dưới rồi, khổ vui không còn, bên dưới không có chỗ ở, nên an lập chỗ ở nơi chúng đồng phận của tâm phóng xả.</p>
    <p>A Nan, khổ vui cả hai đều diệt, không còn tâm niệm ưa ghét; một loài như thế, gọi là Vô Phiền Thiên.</p>
    <p>Tự tại phóng xả, không còn năng xả, sở xả; một loài như thế, gọi là Vô Nhiệt Thiên.</p>
    <p>Khéo thấy thế giới mười phương thảy đều đứng lặng, không còn tất cả những cấu nhiễm trầm trọng của trần cảnh; một loài như thế, gọi là Thiện Kiến Thiên.</p>
    <p>Tri kiến thanh tịnh hiện tiền, sử dụng được không ngăn ngại; một loài như thế, gọi là Thiện Hiện Thiên.</p>
    <p>Quán sát rốt ráo các cực vi, cùng tột tính của sắc pháp, vào tính không bờ bến; một loài như thế, gọi là Sắc Cứu Kính Thiên.</p>
    <p>A Nan, những bậc Bất Hoàn Thiên đó, chỉ riêng bốn vị Thiên Vương Tứ Thiền được có kính nghe, nhưng không thể thấy biết; cũng như hiện nay, có các thánh đạo trường nơi rừng sâu đồng rộng thế gian, đều là những nơi trụ trì của các vị A La Hán, nhưng những người thô thiển thế gian không thể thấy được.</p>
    <p>A Nan, mười tám loài trời đó, tâm thường ở trong định, không dính dáng với trần cảnh, song chưa hết cái lụy của hình hài; từ đó trở về, gọi là Sắc Giới”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Sắc giới gồm những loài trời, tuy còn sắc thân, nhưng đã quán sát được tác hại của ngũ dục, chuyên tâm tu tập Thiền na, phát ra trí tuệ và thoát ly được ngũ dục.</em></p>
      <p><em>Thiền na là tiếng Phạn, dịch ra Hán văn là Tịnh lự, tịnh là tâm được yên lặng, không có tán loạn, có tác dụng dứt trừ những lầm lạc; lự là suy nghĩ, quán sát đúng đắn, có tác dụng phát ra trí tuệ. Dục Giới có lự, không tịnh, Vô Sắc Giới có tịnh, không lự, chỉ ở Sắc Giới là có tịnh và có lự, do đó, nên riêng được cái tên là Thiền.</em></p>
      <p><em>Sắc Giới có bốn bậc là: Sơ thiền tức là Ly sinh hỷ lạc địa; Nhị thiền tức là Định sinh hỷ lạc địa; Tam thiền tức là Ly hỷ diệu lạc địa và Tứ thiền tức là Xả niệm thanh tịnh địa.</em></p>
      <p><em>Sơ thiền lại có ba bậc:</em></p>
      <p><em>Nếu rời bỏ ngũ dục, chẳng những nắm giữ cái thân không làm việc dâm dục, mà trong tất cả các thời đều không nghĩ nhớ đến ngũ dục, thì được gọi là Phạm Chúng Thiên.</em></p>
      <p><em>Nếu tập quán ngũ dục được trừ xong, tâm ly dục được tỏ rõ, vui vẻ với đức hạnh thanh tịnh, thì gọi là Phạm Phụ Thiên.</em></p>
      <p><em>Nếu giới đức hoàn toàn thanh tịnh, lại có thêm trí sáng chỉ dạy phương pháp tu hành ly dục, do đó, có khả năng thống lĩnh phạm chúng, thì gọi là Đại Phạm Thiên.</em></p>
      <p><em>Ba bậc của Sơ thiền, do rời bỏ được ngũ dục nên đã thoát được các khổ não và các sự lầm lạc của Dục Giới không lay động được. Khổ não là những sự buồn rầu căm tức, vì không thỏa mãn được lòng ưa muốn.</em></p>
      <p><em>Nhị thiền cũng chia ra ba bậc:</em></p>
      <p><em>Các vị từ Sơ thiền tu tập đức hạnh thanh tịnh viên mãn, định tâm kiên cố, hoàn toàn không có ngũ dục, phát sinh trí sáng suốt, thì gọi là Thiểu Quang Thiên.</em></p>
      <p><em>Định lực ngày càng tăng, trí sáng ngày càng phát triển, thế giới mười phương thảy đều trong sạch, thì lên bậc Vô Lượng Quang Thiên.</em></p>
      <p><em>Nếu dùng hào quang trí sáng làm công cụ giáo hóa, tuyên dương phương pháp tu hành thanh tịnh cùng khắp mọi nơi, thì lên bậc Quang Âm Thiên.</em></p>
      <p><em>Các bậc Nhị thiền thoát ly được ưu thụ, nên trong tâm thanh tịnh đã uốn dẹp được những sự lầm lạc thô thiển.</em></p>
      <p><em>Tam thiền cũng có ba bậc:</em></p>
      <p><em>Từ Quang Âm Thiên, rời bỏ hỷ thụ, tinh tiến tu hành, được cái vui nhẹ nhàng yên lặng, thì lên bậc Thiểu Tịnh Thiên.</em></p>
      <p><em>Định lực càng cao, sự thanh tịnh không có bờ bến, thân tâm được cái vui khinh an vô lượng, thì gọi là Vô Lượng Tịnh Thiên.</em></p>
      <p><em>Nếu trong và ngoài yên lặng, dồn về cái vui khinh an cùng khắp, thì gọi là Biến Tịnh Thiên.</em></p>
      <p><em>Ba bậc Tam thiền, rời bỏ được cái hỷ thụ ở Nhị thiền, được cái vui khinh an vô lượng, nên thân tâm, cho đến cảnh giới, thảy đều thanh tịnh.</em></p>
      <p><em>Tứ thiền có bốn bậc:</em></p>
      <p><em>Các vị Tam thiền nhận thấy cái vui khinh an không phải thường trụ, tu tập chính quán, rời bỏ cái vui và cái khổ, thân tâm chỉ có xả thụ, nên càng được thanh tịnh, thì lên bậc Phúc Sinh Thiên.</em></p>
      <p><em>Nếu tâm phóng xả được viên mãn, trí sáng càng thanh tịnh, thì tùy thuận được bản tính không có vui khổ, cùng tột vi lai của cõi mình, thì gọi là Phúc Ái Thiên.</em></p>
      <p><em>Từ cõi trời Phúc ái, có hai đường trẽ:</em></p>
      <p><em>Nếu dùng cái tâm phóng xả sáng suốt thanh tịnh mà tu nhiều phúc đức, thì lên bậc Quảng Quả Thiên.</em></p>
      <p><em>Nếu phát triển tâm phóng xả đến cùng tột, tiêu diệt các tưởng niệm, đi đến mọi tư tưởng đều bặt dứt trong 500 kiếp, thì gọi là Vô Tưởng Thiên.</em></p>
      <p><em>Song, các bậc Vô Tưởng Thiên không tu tập theo chánh pháp, dùng cái tâm sinh diệt làm bản nhân tu hành, nên không thể giác ngộ được tính bất sinh diệt; vì thế, mà khi nghiền ngẫm cùng tột tâm phóng xả, thì tư tưởng bặt dứt trong nửa kiếp trước, nhưng trong nửa kiếp sau, tư tưởng lại sinh ra. Vì cái diệt của Vô Tưởng Thiên đối với cái sinh mà có, nên hết diệt thì sinh, hết sinh thì diệt và không thể đi đến bản tính bất sinh, bất diệt.</em></p>
      <p><em>Bốn bậc Tứ thiền nầy, đã thoát ly được các cảnh khổ vui thế gian, nên tuy không phải là Bất động địa của chính pháp, nhưng trong tâm hữu sở đắc, công dụng cũng đã thuần thục.</em></p>
      <p><em>Ngang với Tứ thiền, còn có năm cõi gọi là Tịnh Cư Thiên hoặc Bất Hoàn Thiên, là chỗ ở của các bậc thánh nhân Nhị thừa. Các bậc này khi đã diệt trừ chín phẩm tư hoặc của Dục Giới, chứng quả A Na Hàm, thì không còn thác sinh vào cõi dưới được nữa và phải thiết lập chỗ ở ngang với Xả niệm thanh tịnh địa của Tứ thiền.</em></p>
      <p><em>Năm cõi Bất Hoàn Thiên là:</em></p>
      <p><em>Vô Phiền Thiên, trong ấy các tướng khổ đã diệt hết và hai cái tâm ưa vui, chán khổ cũng không còn, khác với Tứ thiền của phàm phu chỉ tạm rời bỏ khổ thụ, lạc thụ, chứ không diệt hết khổ vui.</em></p>
      <p><em>Cõi thứ hai, là Vô Nhiệt Thiên, trong ấy trí tuệ phát huy, không còn năng xả, sở xả.</em></p>
      <p><em>Cõi thứ ba, là Thiện Kiến Thiên, trong đó trí tuệ càng sáng suốt, nhận rõ ngoài tâm, không còn cảnh tượng lục trần.</em></p>
      <p><em>Cõi thứ tư, là Thiện Hiện Thiên, trong đó tác dụng trí tuệ được phát huy, tự tại biến hóa, không còn ngăn ngại.</em></p>
      <p><em>Cõi thứ năm, là Sắc Cứu Kính Thiên, trong đó xét tột bản tính của sắc pháp, là duyên sinh không sinh, duyên diệt không diệt, vào được tính không có bờ bến.</em></p>
      <p><em>Các vị A Na Hàm, ở trong năm cõi Bất Hoàn Thiên, tu tập diệt trừ 72 phẩm tư hoặc của Sắc Giới và Vô Sắc Giới, rồi chứng quả A La Hán. Tuy các cõi Bất Hoàn Thiên ở ngang với các cõi Tứ thiền và cùng một đồng phận của tâm phóng xả, nhưng những người ở các cõi Tứ thiền không thể thấy được, trừ các vị Thiên vương ở các cõi Tứ thiền riêng được kính nghe những lời dạy bảo, nhưng cũng không thể thấy được. Cũng như trong thế gian, hiện có các vị A La Hán trụ trì trong các đạo trường ở núi sâu đồng rộng, nhưng người thường thế gian không thể thấy được.</em></p>
      <p><em>Nói tóm lại, các cõi trời trong Sắc Giới, tâm thường ở trong định, nhưng chưa hết cái lụy của hình hài, vì thế, nên gọi là Sắc Giới.</em></p>
      <hr />
    </div>
    <h2 id="doan-iii-vo-sac-gioi">Đoạn III — Vô Sắc Giới</h2>
    <p>“Lại nữa, A Nan, từ chỗ cao nhất của Sắc giới, lại có hai đường trẽ. Nếu nơi tâm phóng xả, phát minh được trí tuệ, trí tuệ sáng suốt viên thông, thì ra khỏi cõi trần, thành vị A La Hán, vào Bồ Tát thừa; một loài như thế, gọi là Hồi Tâm Đại A La Hán.</p>
    <p>Nếu nơi tâm phóng xả, khi thành tựu được sự phóng xả rồi, lại cảm thấy cái thân làm ngăn ngại và tiêu cái ngăn ngại ấy vào hư không, thì một loài như thế gọi là Không xứ.</p>
    <p>Các chất ngại đã tiêu trừ rồi, nhưng không diệt được cái vô ngại, trong đó chỉ còn thức A lại gia và còn nguyên vẹn phần nửa vi tế của thức Mạt na; một loài như thế, gọi là Thức xứ.</p>
    <p>Sắc và không đã hết, cái tâm biết là hết ấy cũng diệt trừ, mười phương vẳng lặng, không còn gì nữa; một loài như thế, gọi là Vô sở hữu xứ.</p>
    <p>Thức tính vốn không lay động, lại dùng cái diệt mà diệt đến cùng; trong chỗ không thể hết, phát minh nhận cho là hết, nên hình như còn, mà không phải còn, hình như hết, mà không phải hết; một loài như thế, gọi là Phi tưởng phi phi tưởng xứ.</p>
    <p>Bọn này xét cùng cái không, nhưng không tột lý không; nếu từ thánh đạo cõi trời Bất Hoàn mà xét cùng, thì một loài như thế, gọi là Bất Hồi Tâm Độn A La Hán. Nếu từ cõi trời Vô Tưởng và ngoại đạo mà xét cùng cái không, không biết trở về, mê lầm không nghe chính pháp, thì sẽ vào trong luân hồi.</p>
    <p>A Nan, trên các cõi trời đó, mỗi mỗi đều là những phàm phu hưởng sự báo đáp của nghiệp quả và khi sự báo đáp ấy hết rồi, thì trở vào trong luân hồi. Thiên vương các cõi kia, thường là Bồ Tát, dùng Tam ma đề mà lần lượt tiến lên, hồi hướng về đường tu hành đạo Phật.</p>
    <p>A Nan, những cõi trời Tứ Không đó, thân tâm diệt hết, định tính hiện tiền, không có sắc pháp của nghiệp quả; từ đó đến cuối cùng, gọi là Vô Sắc Giới.</p>
    <p>Bọn đó, đều do không rõ Diệu giác minh tâm, chứa nhóm cái vọng, mà giả dối phát sinh ra ba cõi, giả dối theo bảy loài trong đó, mà chìm đắm và cá thể thụ sinh cũng theo từng loài”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Từ cõi trời Tứ thiền là cõi cao nhất của Sắc Giới, có hai đường trẽ:</em></p>
      <p><em>Nếu tu tập trí tuệ, vào các cõi trời Bất Hoàn, lên Sắc Cứu Kính Thiên, phát minh được trí tuệ sáng suốt viên mãn, ra khỏi cõi trần, thành vị A La Hán, rồi xoay lại vào Bồ Tát thừa, thì đó là những vị Hồi Tâm Đại A La Hán.</em></p>
      <p><em>Nếu nơi tâm phóng xả, khi đã bỏ được lạc thụ, khổ thụ rồi, lại cảm thấy cái thân làm ngăn ngại và tiêu diệt cái ngăn ngại ấy vào hư không, thì gọi là Không xứ.</em></p>
      <p><em>Nếu diệt cái tướng hư không, chỉ còn cái hay biết, thì gọi là Thức xứ.</em></p>
      <p><em>Nếu diệt cả cái hay biết nữa, không còn cái gì, thì gọi là Vô sở hữu xứ.</em></p>
      <p><em>Nếu diệt cái tướng không còn có gì đó, rồi nhận hết là sạch, nhưng sự thật thì chưa hết, thì gọi là Phi tưởng phi phi tưởng xứ.</em></p>
      <p><em>Các bậc này say đắm cái định, muốn đến tột cái không, nhưng lại không rõ đạo lý “sắc, tức là không”, nên cái không của họ, chỉ là cái không đối với cái có, không phải cái không chân thật. Các vị ở cõi trời Phi Phi Tưởng muốn diệt hết thức tâm, nhưng bản tính thức tâm là thường trụ, hành tướng thức tâm là vô gián, thì làm thế nào mà diệt được; do đó, nên nói là còn, thì cũng không là còn, nhưng nói là hết, thì thật không phải là hết. Họ tự nhận là Phi tưởng, nhưng sự thật, thì họ cũng là Phi phi tưởng.</em></p>
      <p><em>Nếu, từ cõi trời ngoại đạo lên Phi phi tưởng, mà không biết quay về tu tập chính pháp, thì quả báo hết rồi, sẽ vào trong luân hồi. Nếu, từ các cõi trời Bất Hoàn dưới, mà lạc về các định vô sắc, thì khi lên Phi phi tưởng xứ, sẽ vào Diệt tận định, thành các vị Bất Hồi Tâm Độn A La Hán.</em></p>
      <p><em>Để giáo hóa các vị trên Vô Sắc Giới quay về chính pháp, phát Bồ đề tâm, các vị Bồ Tát thường hiện thân làm Thiên vương ở các cõi đó. Không nên nhận lầm các vị Thiên vương này có chức trách thống trị. Từ Nhị thiền trở lên, không có ông vua thống trị. Duy các vị đạo cao đức trọng hơn cả, được quần chúng kính phục, thì được gọi là Thiên vương mà thôi. Các cõi này, vì không có sắc pháp ở trong và ở ngoài, nên thuộc về Vô Sắc Giới.</em></p>
      <p><em>Nói tóm lại, do không rõ bản lai tự tính, chúng sinh theo vọng tưởng mà giả dối hiện ra có ba cõi và giả dối gây nghiệp rồi chịu báo, luân hồi trong các loài.</em></p>
    </div>
    <h2 id="doan-iv-rieng-noi-them-ve-bon-giong-a-tu-la">Đoạn IV — Riêng nói thêm về bốn giống A Tu La</h2>
    <p>“Lại nữa, A Nan, trong ba cõi ấy, còn có bốn giống A tu la.</p>
    <p>Nếu từ loài quỷ, do sức bảo hộ chính pháp, được thần thông vào hư không, thì giống A tu la này, từ trứng sinh ra, thuộc về loài quỷ.</p>
    <p>Nếu từ cõi trời, đức kém phải sa đọa, chỗ ở gần với mặt trời, mặt trăng, thì giống A tu la đó, từ thai sinh ra, thuộc về loài người.</p>
    <p>Có chúa A tu la, nắm giữ thế giới, sức mạnh đến chỗ không phải sợ ai, có thể tranh quyền với Phạm Vương, Đế Thích và Tứ Thiên Vương; giống A tu la này, nhân biến hóa mà có, thuộc về loài trời.</p>
    <p>A Nan, riêng có một số A tu la thấp kém, sinh trong lòng biển lớn, lặn trong thủy huyệt, ban ngày đi chơi trên hư không, tối về ngủ dưới nước; giống A tu la này, nhân thấp khí sinh ra, thuộc về loài súc sinh.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>A tu la, dịch ra Hán văn là Phi thiên, tức là các loài quỷ thần; tuy có thần thông biến hóa, nhưng còn nhiều lòng giận ghét, không được lên các cõi trời. A tu la không thuộc về một loài nào nhất định, có giống A tu la thuộc về loài quỷ, có giống thuộc về loài người, có giống thuộc về loài trời, có giống thuộc về loài súc. Vì thế, nên có khi không nêu A tu la thành một loài riêng.</em></p>
    </div>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-kinh-thu-lang-nghiem-luoc-giang-bai-40-sac-gioi-vo-sac-gioi-va-a-tu-la',
  slug: 'bai-40-sac-gioi-vo-sac-gioi-va-a-tu-la',
  title: 'Mục VI (tiếp · Đoạn II – IV): Cõi Sắc giới, Vô sắc giới và A Tu La',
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
        { id: 'doan-ii-sac-gioi', label: 'Đoạn II — Sắc Giới' },
        { id: 'doan-iii-vo-sac-gioi', label: 'Đoạn III — Vô Sắc Giới' },
        { id: 'doan-iv-rieng-noi-them-ve-bon-giong-a-tu-la', label: 'Đoạn IV — Riêng nói thêm về bốn giống A Tu La' },
      ],
    },
  ],
}

export default lesson
