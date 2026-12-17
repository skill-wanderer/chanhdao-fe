import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <h2 id="phan-thu-hai-phan-chinh-tong">Phần thứ hai - Phần Chính Tông</h2>
    <h2 id="chuong-i-chi-ngay-cho-vien-ngo">Chương I: Chỉ ngay chỗ viên ngộ</h2>
    <h2 id="muc-i-gan-hoi-cai-tam">Mục I: Gạn hỏi cái tâm</h2>
    <h3 id="doan-i-neu-truoc-nguyen-do-cua-thuong-tru-va-luu-chuyen">Đoạn I — Nêu trước nguyên do của thường trụ và lưu chuyển</h3>
    <p>Phật bảo ông A Nan: “Tôi với ông đồng phái, tình như anh em ruột; lúc ông mới phát tâm thì ở trong Phật pháp, thấy những tướng tốt gì mà bỏ được những ân ái sâu nặng thế gian?”.</p>
    <p>Ông A Nan bạch Phật: “Tôi thấy 32 tướng của Như Lai tốt đẹp lạ thường, hình thể sáng suốt như ngọc lưu ly, thường tự suy nghĩ: Tướng ấy không thể do dục ái sinh ra. Vì sao? Giống dâm dục nhơ nhớp, tanh hôi kết cấu, máu mủ xen lộn, làm sao sinh được thân vàng thắm chói trong sạch sáng suốt như vậy, nên tôi ước mong cắt tóc theo Phật tu học”.</p>
    <p>Phật dạy: “Hay thay, A Nan, các ông nên biết hết thảy chúng sinh từ vô thỉ đến nay sống chết nối luôn, đều do không biết thể tính trong sạch sáng suốt của thường trụ chân tâm mà lại chỉ dùng các vọng tưởng, vì vọng tưởng đó không chân thật nên mới có luân hồi. Nay ông muốn học đạo vô thượng Bồ đề, phát minh chân tính thì nên lấy tâm ngay thẳng mà đáp lại những câu hỏi của tôi. Thập phương Như Lai đều do một đường thoát ly sinh tử là dùng tâm ngay thẳng. Tâm mà nói là ngay thẳng thì cứ như vậy, từ địa vị đầu đến địa vị cuối cùng, chặng giữa, hẳn không có những tướng quanh co’’.</p>
    <p>A Nan, nay tôi hỏi ông: “Đương khi ông do 32 tướng của Như Lai mà phát tâm thì ông đem cái gì mà thấy và cái gì ưa muốn?’’.</p>
    <p>Ông A Nan bạch Phật: “Thưa Thế Tôn, ưa muốn như vậy là dùng cái tâm và con mắt của tôi. Do mắt thấy tướng tốt Như Lai, tâm sinh ưa muốn nên tôi phát tâm muốn tu hành thoát khỏi sống chết’’.</p>
    <p>Phật bảo ông A Nan: “Như lời ông nói: Thật do tâm và con mắt mà có ưa muốn. Nếu không biết tâm và con mắt ở đâu thì không thể hàng phục được trần lao; ví như ông vua một nước bị giặc xâm lấn, phát binh đánh dẹp, thì binh ấy cần biết giặc ở chỗ nào mới đánh dẹp được. Hiện ông còn mắc phải luân hồi là lỗi tại tâm và con mắt của ông. Nay tôi hỏi ông: “Tâm và con mắt ấy hiện ở chỗ nào?’’.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Trong đoạn nầy, sau khi Phật hỏi ông A Nan vì sao mà phát tâm xuất gia và được ông A Nan trả lời là do thấy Phật tướng tốt tuyệt vời, hình thể trong suốt nên sinh lòng ước mong, theo Phật xuất gia thì Phật liền nêu trước nguyên do vì đâu mà chư Phật thì thường trụ, còn chúng sinh trôi lặn trong lục đạo. Phật dạy tâm tính của chúng sinh vẫn trong sạch sáng suốt, thường còn mãi mãi, không thay không đổi, chỉ vì chúng sinh không biết tâm tính ấy, lầm dùng những tư tưởng sai trái nên mới phải xoay vần trong đường luân hồi.</em></p>
      <p><em>Phật dạy ông A Nan, muốn phát minh tâm tính, chứng đạo Bồ đề thì cần phải lấy tâm ngay thẳng mà đáp lại những câu hỏi của Phật. Phật ân cần dạy bảo như thế vì thập phương Như Lai đều do tâm ngay thẳng mà ra khỏi sống chết, thành đạo chứng quả. Phật còn chỉ rõ cái tâm ngay thẳng là cái tâm giữ luôn một mức như vậy, từ đầu đến cuối trong đường tu hành không có những ý nghĩ quanh co.</em></p>
      <p><em>Chúng ta hằng ngày nghe những đạo lý chân thật, nghe những điều hay lẽ phải không phải là ít, nhưng đến khi vào thật hành thì lắm lúc đạo lý lẽ phải đi một đường, ý nghĩ việc làm đi một nẻo, như học mãi đạo lý vô ngã vị tha mà những phiền não ngã si, ngã ái, ngã mạn, ngã kiến vẫn nặng nề, những đạo đức từ bi hỷ xả vẫn kém cỏi. Đó là biểu hiện của cái tâm không ngay thẳng, một trở lực rất lớn trên con đường tu tiến. Vì thế nên Phật ân cần dạy bảo phải giữ cái tâm cho ngay thẳng, nghĩa là khi được nghe lời dạy bảo, tự mình nhận rõ là phải, là đúng thì phải giữ cái tâm biết đúng, biết phải đó mà thật hành trong suy nghĩ, trong hành động ở mọi trường hợp, quyết không để cho những tư tưởng sai lầm lấn át những tư tưởng chân thật. Giữ được tâm ngay thẳng mãi mãi như vậy thì sự tu trì sẽ tiến bộ vượt mức và nhất định sẽ đưa đến thành đạo chứng quả. Phật nhận lời ông A Nan đáp: “Do con mắt thấy tướng tốt của Phật, tâm sinh ra ưa muốn nên phát tâm theo Phật tu hành” mà gạn hỏi ông A Nan cái tâm ở đâu, cốt để ông A Nan xét tìm nhận rõ những điều sai lầm và chứng được tâm tính.</em></p>
      <hr />
    </div>
    <h3 id="doan-ii-chap-tam-o-trong-than">Đoạn II — Chấp tâm ở trong thân</h3>
    <p>Ông A Nan bạch Phật: “Thưa Thế Tôn, tất cả mười loài chúng sinh trong thế gian đều cho cái tâm hay biết là ở trong thân. Dầu tôi xem con mắt như hoa sen xanh của Như Lai cũng ở trên mặt Phật; tôi thấy con mắt vật chất của tôi ở trên mặt tôi. Như vậy thì tâm hay biết thật ở trong thân”.</p>
    <p>Phật bảo ông A Nan: “Hiện nay ông ngồi trong giảng đường Như Lai. Ông hãy xem rừng Kỳ Đà hiện ở chỗ nào?’’.</p>
    <p>- Thưa Thế Tôn, giảng đường cao lớn thanh tịnh này ở trong vườn Cấp Cô Độc, còn rừng Kỳ Đà hiện thật ở ngoài giảng đường.</p>
    <p>- A Nan, nay ông ở trong giảng đường thì ông thấy cái gì trước?</p>
    <p>- Thưa Thế Tôn, tôi ở trong giảng đường, trước thấy Như Lai, sau xem đại chúng, rồi trông ra ngoài thấy vườn rừng.</p>
    <p>- A Nan, do đâu ông thấy được vườn rừng?</p>
    <p>- Thưa Thế Tôn, do các cửa giảng đường mở rộng nên tôi ở trong thấy suốt được đến ra ngoài xa.</p>
    <p>Khi ấy đức Thế Tôn, ở trong đại chúng, đưa cánh tay kim sắc xoa đầu ông A Nan, chỉ bảo ông A Nan và đại chúng rằng: “Có pháp Tam ma đề tên là Đại Phật Đỉnh Thủ Lăng Nghiêm Vương, gồm đủ muôn hạnh. Thập phương Như Lai đều do một pháp môn ấy vượt lên đường Diệu Trang Nghiêm. Ông nên chăm chú lắng nghe”. Ông A Nan đỉnh lễ, kính vâng lời Phật dạy.</p>
    <p>Phật bảo ông A Nan: “Như ông vừa nói: Ở trong giảng đường, do cửa mở rộng nên ông trông xa thấy được rừng vườn; phỏng có chúng sinh nào ở trong giảng đường, không thấy Như Lai mà lại thấy được ngoài giảng đường chăng?”.</p>
    <p>Ông A Nan bạch Phật: “Thưa Thế Tôn, ở trong giảng đường không thấy Như Lai mà thấy được rừng suối ở ngoài, thật không có lẽ nào như vậy”.</p>
    <p>- A Nan, chính ông cũng vậy. Cái tâm của ông rõ biết hết thảy. Nếu hiện nay cái tâm rõ biết ấy thật ở trong thân thì trước hết nó phải rõ biết trong thân thể. Vậy có chúng sinh nào, trước thấy bên trong thân, rồi sau mới thấy những vật ở ngoài không? Dầu không thấy được tim gan tì vị, nhưng móng tay mọc, tóc dài ra, gân chuyển, mạch nhảy, lẽ phải rõ biết, sao lại không biết? Đã không biết bên trong, sao lại biết được bên ngoài? Vậy nên biết rằng ông nói cái tâm hay biết hiện ở trong thân, thật không có lẽ nào như vậy”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Chấp là chấp nê, là có thành kiến. Y như thành kiến của mọi người, ông A Nan đã đáp lại Phật rằng tâm của ông ở trong thân. Phật đã bác cái thuyết đó như sau: Người ngồi trong giảng đường trước hết phải thấy Phật và đại chúng trong giảng đường rồi sau qua các cửa mới thấy được vườn rừng ở ngoài; vậy nếu tâm thật ở trong thân, thì cái tâm rõ biết hết thảy đó trước hết phải thấy được bên trong thân; dầu không thấy được lục phủ ngũ tạng, chứ gân chuyển, mạch nhảy quyết định là phải rõ biết, sao lại không biết. Nếu cái tâm ở trong thân lại không biết được gì bên trong thân thì làm sao biết được bên ngoài. Như thế thì biết cái thuyết tâm ở trong thân không đúng sự thật.</em></p>
      <hr />
    </div>
    <h3 id="doan-iii-chap-tam-o-ngoai-than">Đoạn III — Chấp tâm ở ngoài thân</h3>
    <p>Ông A Nan cúi đầu bạch Phật: “Tôi nghe lời Phật dạy như vậy, mới rõ tâm tôi thật ở ngoài thân. Vì sao? Ví như đèn thắp trong phòng, trước hết phải chiếu trong phòng, rồi sau mới do nơi cửa chiếu sáng ngoài sân. Hết thảy chúng sinh, không thấy bên trong thân mà riêng thấy bên ngoài cũng như ngọn đèn, để ở ngoài phòng, không thể chiếu sáng trong phòng. Nghĩa ấy rõ ràng, có lẽ không lầm, chưa biết có đúng với nghĩa lý rốt ráo của Phật hay không?”.</p>
    <p>Phật bảo ông A Nan: “Vừa rồi, các Tỷ Khưu theo tôi khất thực trong thành Thất La Phiệt, nay đã về rừng Kỳ Đà. Tôi đã thụ trai rồi, ông hãy xem trong hàng Tỷ Khưu, khi một người ăn thì các người khác có no không?”.</p>
    <p>Ông A Nan bạch Phật: “Thưa Thế Tôn, không; vì rằng các Tỷ Khưu tuy là A La Hán, nhưng thân thể khác nhau, lẽ nào một người ăn lại làm cho cả chúng đều no được”.</p>
    <p>Phật bảo ông A Nan: “Nếu cái tâm hay biết của ông thật ở ngoài thân thì thân và tâm riêng cách, tất nhiên không dính líu gì với nhau; vậy cái gì tâm biết thì thân không thể hay, cái gì thân hay thì tâm không thể biết. Nay tôi giơ tay Đâu la miên cho ông xem, trong khi mắt ông thấy thì tâm ông có biết là tay của tôi không?”.</p>
    <p>Ông A Nan bạch Phật: “Thưa Thế Tôn, đúng thế”.</p>
    <p>Phật bảo ông A Nan: “Nếu thân với tâm cùng hay biết một lúc với nhau thì làm sao tâm lại ở ngoài thân? Vậy nên biết rằng ông nói tâm hay biết hiện ở ngoài thân, thật không có lẽ nào như vậy”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Ông A Nan nghe Phật bác như vậy thì liền nghĩ rằng tâm ở ngoài thân cũng như cái đèn thắp ở ngoài sân thì không chiếu sáng được trong phòng. Phật lại bác: Nếu tâm thật ở ngoài thân thì tâm và thân riêng cách nhau như hai người, không còn dính dáng gì với nhau. Đã không dính dáng gì với nhau thì tâm riêng phần tâm, thân riêng phần thân, thân có cảm xúc gì, tâm cũng không thể rõ biết, như một người ăn thì người khác không thể no được. Nhưng hiện thật thì lại không phải thế: Mắt liền thấy thì tâm liền biết. Vậy cái thuyết tâm ở ngoài thân không thể thành lập.</em></p>
      <hr />
    </div>
    <h3 id="doan-iv-chap-tam-nup-sau-con-mat">Đoạn IV — Chấp tâm núp sau con mắt</h3>
    <p>Ông A Nan bạch Phật: “Thưa Thế Tôn, như lời Phật dạy: Vì không thấy bên trong, tâm không ở trong thân, vì thân tâm cùng biết, không thể rời nhau, tâm không ở ngoài thân, nay tôi suy nghĩ, biết tâm ở một chỗ!”.</p>
    <p>Phật dạy: “Chỗ ấy ở đâu?”.</p>
    <p>Ông A Nan bạch Phật: “Cái tâm hay biết đã không biết bên trong mà lại thấy bên ngoài, theo ý tôi nghĩ thì nó núp sau con mắt. Ví như có người lấy chén lưu ly úp vào hai con mắt, con mắt tuy có vật úp vào nhưng không làm ngăn ngại, con mắt kia liền thấy thì liền phân biệt được ngay. Song tâm hay biết của tôi không thấy bên trong là vì tâm ở nơi con mắt; nhưng lại thấy bên ngoài rõ ràng, không bị ngăn ngại, là vì tâm núp sau con mắt”.</p>
    <p>Phật bảo ông A Nan: “Như ông vừa nói: Tâm núp sau con mắt như con mắt núp sau chén lưu ly; vậy người kia, đương khi lấy chén lưu ly úp vào hai mắt, trông thấy núi sông thì có trông thấy chén lưu ly không?”.</p>
    <p>- Thưa Thế Tôn, đúng thế, người ấy đương khi lấy chén lưu ly úp vào hai mắt thật có thấy chén lưu ly.</p>
    <p>Phật bảo ông A Nan: “Nếu tâm ông núp sau con mắt như con mắt núp sau chén lưu ly thì trong khi trông thấy núi sông sao không trông thấy con mắt? Nếu trông thấy con mắt thì con mắt hình như ngoại cảnh, không thể liền thấy mà liền biết được. Nếu không thấy được con mắt thì sao lại nói rằng tâm hay biết núp sau con mắt như con mắt núp sau chén lưu ly? Vậy nên biết rằng ông nói cái tâm hay biết núp sau con mắt như con mắt núp sau chén lưu ly, thật không có lẽ nào như vậy”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Ông A Nan nghĩ: Do tâm không thấy bên trong thì tâm không thể ở trong thân, do thân và tâm gắn liền với nhau thì tâm không thể ở ngoài thân, nên nhận định rằng cái tâm núp phía sau con mắt. Ông nói rằng: Khi người ta lấy chén lưu ly úp vào hai con mắt thì con mắt vẫn thấy được cảnh vật ở ngoài, vậy cái tâm núp sau con mắt cũng có thể qua con mắt thấy các vật ở ngoài; đồng thời, vì tâm ở nơi con mắt nên tâm không thấy được bên trong thân. Thuyết ấy cũng bị Phật bác, vì con mắt núp sau chén lưu ly vẫn thấy chén lưu ly mà tâm núp sau con mắt thì lại không thấy được con mắt.</em></p>
      <hr />
    </div>
    <h3 id="doan-v-chap-nham-mat-thay-toi-la-thay-ben-trong-than">Đoạn V — Chấp nhắm mắt thấy tối là thấy bên trong thân</h3>
    <p>Ông A Nan bạch Phật: “Thưa Thế Tôn, nay tôi lại nghĩ như vầy: Trong thân thể chúng sinh này, phủ tạng ở trong, khiếu huyệt ở ngoài, có tạng thì tối, có khiếu thì sáng. Nay tôi trả lời Phật rằng: Mở mắt thấy sáng là thấy bên ngoài, nhắm mắt thấy tối gọi là thấy bên trong. Nghĩa ấy thế nào?”.</p>
    <p>Phật bảo ông A Nan: “Đương khi ông nhắm mắt thấy tối, cái cảnh tối ấy là đối với mắt hay không đối với mắt. Nếu đối với mắt thì cái tối trước mắt, sao lại ở trong thân? Nếu thành ở trong thân thì khi ở trong phòng tối, không có ánh sáng mặt trời, mặt trăng và đèn, cái gì ở trong phòng tối đó đều là tam tiêu lục phủ của ông hay sao? Còn như cái tối không đối với mắt, thì làm sao thành ra có thấy? Dầu tách rời lối thấy bên ngoài mà cho rằng con mắt đối vào trong nên thấy tối, thì nhắm mắt thấy tối, gọi là thấy bên trong thân; vậy mở mắt thấy sáng sao lại không thấy cái mặt? Nếu không thấy cái mặt thì cái nghĩa con mắt đối vào trong, không thành lập được. Còn như thấy được cái mặt thì cái tâm hay biết ấy và con mắt đều ở ngoài hư không, sao lại thành ở trong thân được? Nếu tâm và con mắt ở ngoài hư không thì tất nhiên không phải là thể chất của ông, vì không lẽ hiện nay Như Lai thấy mặt ông cũng là thân của ông hay sao? Và như thế thì con mắt đã biết, thân ông lẽ phải không biết. Nếu ông chấp rằng thân và con mắt đều có biết thì ông phải có hai tính biết, rồi chính một thân ông sẽ thành hai đức Phật hay sao? Vậy nên biết rằng ông nói thấy tối là thấy bên trong thân, thật không có lẽ nào như vậy”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Ông A Nan lại bạch Phật rằng: “Tâm vẫn ở trong thân nhưng vì lục phủ ngũ tạng tối đen nên không nhận rõ. Vậy khi mở mắt thấy sáng là tâm thấy bên ngoài, còn khi nhắm mắt thấy tối thì là tâm thấy bên trong chứ không phải thân ở trong tâm mà không thấy gì bên trong cả”.</em></p>
      <p><em>Phật lại bác rằng: “Khi ông nhắm mắt thấy tối thì cái tối đó đối lại với con mắt hay không đối lại với con mắt? Nếu đối lại với con mắt thì cái tối rõ ràng ở trước mắt, sao lại gọi là thấy bên trong thân? Nếu cái tối ở trước mắt mà cũng tức là ở trong thân thì khi ở trong phòng tối, tất cả các đồ dùng trong phòng đều ở trong thân hay sao? Còn nếu không đối thì làm sao thấy được? Dầu cho rằng tâm xoay lại phía sau mà thấy cái tối bên trong thân thì đến khi mở mắt ra, sao lại không thấy được cái mặt? Còn nếu thấy được cái mặt thì hóa ra tâm ở ngoài thân, làm sao thân có cảm giác mà tâm liền biết được? Lại nếu thân biết phần thân, tâm biết phần tâm thì hóa ra thành hai người, không còn dính dáng gì với nhau nữa. Vì những lẽ ấy, cái thuyết thấy tối là thấy bên trong thân, không đúng sự thật”.</em></p>
      <hr />
    </div>
    <h3 id="doan-vi-chap-tam-hop-voi-cho-nao-thi-lien-co-o-cho-ay">Đoạn VI — Chấp tâm hợp với chỗ nào thì liền có ở chỗ ấy</h3>
    <p>Ông A Nan bạch Phật: “Tôi thường nghe Phật chỉ dạy tứ chúng: Do tâm sinh nên các thứ pháp sinh, do pháp sinh nên các thứ tâm sinh. Nay tôi suy nghĩ thì tức cái thể suy nghĩ đó thật là tâm tính của tôi, hễ hợp với chỗ nào thì tâm liền có ở chỗ đó, chứ không phải ở trong, ở ngoài hay ở chặng giữa”.</p>
    <p>Phật bảo ông A Nan: “Nay ông nói rằng: Do pháp sinh nên các thứ tâm sinh, hễ hợp với chỗ nào thì tâm liền có ở chỗ đó. Cái tâm ấy nếu không có tự thể thì không thể hợp được; chứ còn nếu không có tự thể mà vẫn hợp được thì giới thứ 19 cùng trần thứ 7 hợp lại được hay sao? Nghĩa ấy quyết không đúng. Còn nếu có tự thể thì trong khi ông lấy tay tự gãi thân ông, cái tâm biết gãi của ông ở trong thân ra hay từ bên ngoài vào? Như ở trong thân ra thì lại phải thấy bên trong, còn như từ ngoài vào thì trước hết phải thấy cái mặt”.</p>
    <p>Ông A Nan bạch Phật: “Thấy là con mắt, còn tâm thì biết chứ không phải thấy như con mắt; nói tâm thấy là không đúng nghĩa”.</p>
    <p>Phật dạy: “Nếu con mắt thấy được thì khi ông ở trong phòng, cái cửa có thấy được không? Lại những người chết rồi, vẫn còn con mắt, lẽ ra phải thấy được vật; mà nếu thấy được vật thì sao gọi là chết. A Nan, lại nếu cái tâm hay biết của ông phải có tự thể thì có một thể hay có nhiều thể? Nay tâm ở nơi thân ông, thể ấy cùng khắp cả mình hay không cùng khắp? Nếu tâm có một thể thì ông lấy tay gãi một chi, lẽ ra cả tứ chi đều biết; mà nếu đều biết thì lại không biết gãi ở chỗ nào. Nếu biết chỗ gãi thì cái thuyết một thể của ông tự nhiên không thể thành lập được. Nếu như có nhiều thể thì thành ra nhiều người, còn biết cái thể nào là thể của ông. Nếu cái thể ấy cùng khắp cả, mình thì lại như trước kia, không biết được chỗ gãi. Nếu còn như không cùng khắp thì khi ông chạm trên đầu, đồng thời cũng chạm dưới chân, hễ đầu có biết, lẽ ra chân phải không biết, nhưng hiện nay ông lại không phải như thế. Vậy nên biết rằng hễ hợp với chỗ nào, tâm liền có ở chỗ đó, thật không có lẽ nào như vậy”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Ông A Nan cùng đường hết lẽ, liền dựa vào lời Phật dạy: “Do tâm sinh nên các thứ pháp sinh, do pháp sinh nên các thứ tâm sinh” mà đáp rằng: “Tâm không ở trong thân, ở ngoài hay là ở chặng giữa; hễ hợp với chỗ nào thì tâm liền có ở chỗ ấy”, như ông suy nghĩ thì tâm ở nơi cái điều đương suy nghĩ.</em></p>
      <p><em>Lời dạy trên kia của Phật cốt để chỉ rõ do tâm phân biệt mới có danh tướng các sự vật, rồi do danh tướng các sự vật mà sinh ra các tâm ưa, ghét, buồn, vui v.v… Ông A Nan không rõ ý Phật muốn chỉ dạy về pháp tướng, lại chấp rằng tâm hợp với chỗ nào thì liền có ở chỗ ấy, như tâm thấy một vật thì liền có ở nơi vật ấy. Phật đã bác cái thuyết ấy như sau: “Nếu tâm không có tự thể thì không có thể hợp với cái gì được, cũng như không thể chắp lông rùa mà thành ngòi bút được. Còn nếu như tâm ấy có tự thể thì khi tự lấy tay gãi một nơi trên thân thể, cái tâm đến hợp để biết gãi đó, ở bên trong thân mà ra hay là ở bên ngoài mà vào. Nếu ở bên trong thân mà ra thì phải thấy trong thân, còn nếu từ bên ngoài mà vào thì trước hết phải thấy cái mặt”.</em></p>
      <p><em>Ông A Nan lại cãi gượng: “Thấy là về phần con mắt, còn tâm thì biết, chứ đâu phải là thấy”.</em></p>
      <p><em>Phật dạy: “Những người chết rồi, con mắt vẫn còn; nếu thật là con mắt thấy thì lẽ ra họ phải còn thấy được, mà nếu họ còn thấy thì sao lại gọi là chết?”. Phật lại vặn thêm rằng: “Nếu cái tâm hay biết có tự thể thì cái tự thể ấy là một hay là nhiều và hiện nay tâm ở nơi thân thì cái tự thể cùng khắp cả mình hay không cùng khắp cả mình? Nếu tâm chỉ có một thể hay tâm cùng khắp cả mình thì khi lấy tay gãi nơi chân hoặc gãi nơi mặt, cái tâm kia chỉ có thể biết gãi, chứ không thể biết được gãi ở chỗ nào (vì ở nơi mặt hay ở nơi chân, không có gì sai khác). Nếu tâm có nhiều thể thì hóa ra nhiều người, còn biết cái thể nào là ông nữa. Nếu tự thể của tâm không cùng khắp cả mình thì khi đồng một thời chạm trên đầu và chạm dưới chân, cái tâm đã chạy trên đầu, biết chạm trên đầu thì không thể còn biết chạm dưới chân được, nhưng hiện nay người ta đồng thời đều biết cả hai nơi. Vậy cái thuyết tâm hợp với chỗ nào, liền có ở chỗ đó, không đúng sự thật.</em></p>
    </div>
    <h3 id="doan-vii-chap-tam-o-chang-giua">Đoạn VII — Chấp tâm ở chặng giữa</h3>
    <p>Ông A Nan bạch Phật: “Thưa Thế Tôn, trong khi Phật nói thật tướng với các vị pháp vương tử như Ngài Văn Thù, tôi có nghe đức Thế Tôn cũng dạy rằng: Tâm không ở trong, cũng không ở ngoài. Theo ý tôi nghĩ: Tâm ở trong thân, sao lại không thấy bên trong; tâm ở ngoài thân thì thân và tâm không cùng biết. Vì tâm không biết bên trong nên không thể nói tâm ở trong thân, vì thân và tâm cùng biết nên nói tâm ở ngoài cũng không đúng lý. Nay thân và tâm cùng biết, lại tâm không thấy được bên trong thân thì tâm phải ở chặng giữa”.</p>
    <p>Phật bảo ông A Nan: “Ông nói “ở chặng giữa” thì cái giữa ấy chắc không lẫn lộn và không phải không có chỗ. Nay ông nhận định cái giữa ấy ở chỗ nào, ở nơi cảnh hay ở nơi thân? Nếu ở nơi thân mà ở một bên thì không phải là giữa; còn nếu ở giữa thân thì cũng như ở trong thân. Nếu cái giữa ở nơi cảnh thì có thể nêu ra được hay không thể nêu ra được? Không nêu ra được thì cũng như không có cái giữa, còn nêu ra được thì lại không nhất định ở giữa. Vì sao? Ví như có người lấy một cây nêu, nêu một chỗ làm cái giữa, thì phương Đông trông qua, cái nêu lại ở phương Tây; phương Nam nhìn ra, cái nêu thành ở phương Bắc. Cái giữa nêu ra đã lẫn lộn thì tâm phải rối bời, không rõ ở đâu”.</p>
    <p>Ông A Nan bạch Phật: “Cái giữa của tôi nói, không phải hai thứ ấy. Như đức Thế Tôn thường dạy: Nhãn căn và sắc trần làm duyên, phát sinh nhãn thức. Nhãn căn có phân biệt, sắc trần không hay biết, nhãn thức sinh ra ở giữa thì tâm ở chỗ đó”.</p>
    <p>Phật dạy: “Nếu tâm ông ở giữa căn và trần thì cái thể tâm ấy gồm cả hai bên hay không gồm cả hai bên? Nếu gồm cả hai bên thì ngoại vật và tâm thể xen lộn, còn biết tâm là gì? Ngoại vật không phải có biết như tâm thể; bên có biết, bên không biết, trái hẳn lẫn nhau thì lấy cái gì làm cái ở giữa? Gồm cả hai bên cũng không được và nếu không phải có biết và cũng không phải không biết thì tức là không có thể tính, lấy gì làm cái tướng ở giữa. Vậy nên biết rằng ông nói cái tâm phải ở chặng giữa, thật không có lẽ nào như vậy”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Ông A Nan lại bạch Phật: “Thưa Thế Tôn, khi Phật nói về thật tướng với các vị Bồ Tát, tôi có nghe Phật dạy tâm không ở trong, cũng không ở ngoài; theo ý tôi nghĩ thì tâm chắc ở chặng giữa”.</em></p>
      <p><em>Phật dạy rằng: “Ông nói ở chặng giữa thì cái giữa ấy tất nhiên phải có chỗ chỉ ra được. Nhưng nếu cái giữa đó ở nơi thân thì tâm ở giữa thân, có khác gì tâm ở trong thân; còn nếu cái giữa ở nơi cảnh thì khi nêu một nơi gọi là ở giữa, từ phương Đông trông qua thì nó thành ở phương Tây, từ phương Nam nhìn ra thì nó thành ở phương Bắc, không có nơi nào nhất định là ở giữa”.</em></p>
      <p><em>Ông A Nan bạch Phật rằng: “Đức Thế Tôn thường dạy: Nhãn căn và sắc trần làm duyên, phát sinh ra nhãn thức. Nhãn căn là cái thấy thì có hay biết, sắc trần là hình tướng sự vật thì không hay biết. Cái nhãn thức nhận biết màu sắc khác nhau, phát sinh ra giữa khi cái thấy thấy hình tướng sự vật; cái nhãn thức ấy tức là tâm của tôi”.</em></p>
      <p><em>Phật dạy rằng: “Ông nói tâm của ông ở giữa nhãn căn biết thấy và sắc trần bị thấy thì cái tự thể của tâm ấy gồm cả hai bên hay là không gồm cả hai bên? Nếu nó gồm cả hai bên thì tâm và cảnh xen lộn với nhau, còn biết tâm là cái gì nữa. Ngoại vật thì không biết, cái thấy thì có biết, hai bên trái hẳn nhau thì lấy gì làm cái ở giữa. Lại đã không phải có biết, cũng không phải không biết thì không thành ra cái gì cả. Vậy nên cái thuyết tâm ở chặng giữa không đúng sự thật”.</em></p>
    </div>
    <h3 id="doan-viii-chap-tam-khong-dinh-dang-vao-dau-tat-ca">Đoạn VIII — Chấp tâm không dính dáng vào đâu tất cả</h3>
    <p>Ông A Nan bạch Phật: “Thưa Thế Tôn, trước đây tôi thấy Phật cùng chuyển pháp luân với 4 vị đại đệ tử là Đại Mục Liên, Tu Bồ Đề, Phú Lâu Na, Xá Lỵ Phất, Phật thường dạy: Cái tính của tâm hay biết cũng chẳng ở trong, cũng chẳng ở ngoài, cũng chẳng ở chặng giữa, chẳng ở chỗ nào cả, không dính dáng vào đâu tất cả thì gọi là tâm. Vậy tôi lấy cái không dính dáng của tôi mà gọi là tâm, có được chăng?”.</p>
    <p>Phật bảo ông A Nan: “Ông nói tính của tâm hay biết, không ở đâu cả. Vậy các vật tượng thế gian như hư không và các loài thủy, lục, không, hành, gọi là tất cả sự vật mà ông không dính dáng vào, là có hay là không có? Không, thì đồng như lông rùa, sừng thỏ, còn gì mà không dính dáng? Đã có cái không dính dáng thì không thể gọi là không. Không có tướng thì là không, không phải không thì có tướng; có tướng thì có chỗ ở, làm sao lại không dính dáng được. Vậy nên biết rằng ông nói cái không dính dáng vào đâu tất cả gọi là tâm hay biết, thật không có lẽ nào như vậy”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Ông A Nan bạch Phật: “Phật thường dạy cùng các vị đại đệ tử rằng: Tâm tính không ở trong, không ở ngoài, không ở giữa, không ở đâu cả; không dính dáng vào đâu tất cả thì gọi là tâm. Vậy tôi cứ lấy cái không dính dáng của tôi mà gọi là tâm có được chăng?”.</em></p>
      <p><em>Phật dạy câu này cũng như câu “ưng vô sở trụ nhi sinh kỳ tâm” hay câu “ưng sinh vô sở trụ tâm” trong kinh Kim Cương Bát Nhã cốt để chỉ rõ tâm vốn thường phân biệt mà thường giải thoát. Ông A Nan lại chấp cái “vô sở trụ”, cái không dính dáng vào đâu là tâm nên Phật bác rằng: “Theo ý ông, tất cả các sự vật giữa thế gian này là có hay là không có. Nếu sự vật hẳn thật là không có như lông rùa, sừng thỏ thì có gì đáng gọi là dính dáng hay không dính dáng? Cho nên đã có cái không dính dáng thì không thể gọi các sự vật là không có được. Nếu không phải có thì tức là không, nếu không phải không tức là có, mà đã là có thì không ở chỗ này tất phải ở chỗ khác, làm sao lại không dính dáng được. Vậy nên cái thuyết tâm là cái không dính dáng vào đâu, không đúng sự thật”.</em></p>
      <p><em>Phật gạn hỏi cái tâm ở đâu, ông A Nan đã trả lời bảy lần, nhưng không lần nào đúng cả. Người thông thường đều nghĩ rằng tâm ở trong thân, còn những người học đạo, khi được nghe nào là “Tam giới duy tâm”, nào là “Vạn pháp duy thức” thì có khi lại nghĩ rằng tâm ở ngoài thân. Ông A Nan dẫn cả những lời Phật dạy để chứng minh cho cái thuyết của mình, nhưng rồi cũng bị Phật bác; điều đó không khỏi làm cho các học giả phân vân, không còn biết tâm là thế nào nữa.</em></p>
      <p><em>Chúng ta hằng ngày sinh sống, cảm giác, nhận biết, suy nghĩ, ghi nhớ, toàn là do cái tâm, tưởng chừng không còn biết việc gì rõ hơn là biết cái tâm nhưng đến khi suy cho cùng, xét cho chín, thì phải giựt mình tự thú nhận không biết cái tâm là thế nào cả! Tại sao như vậy? Tâm như thế nào? Đó là những câu hỏi cần được giải đáp cụ thể. Hiện tiền chúng ta đâu phải vô tri vô giác như cây như đá, chúng ta nhất định có tâm và thực tế, ngoài cái tâm ra, cũng không còn biết lấy gì gọi là chúng ta nữa; nhưng chúng ta cần phải suy xét nhiều, bỏ hết thành kiến, theo lời Phật dạy, đi sâu vào tâm tính thì mới khỏi mơ hồ đối với cái tâm hiện đang làm cho chúng ta sống.</em></p>
    </div>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-kinh-thu-lang-nghiem-luoc-giang-bai-4-gan-hoi-cai-tam',
  slug: 'bai-4-gan-hoi-cai-tam',
  title: 'Mục I: Gạn hỏi cái tâm',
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
        { id: 'phan-thu-hai-phan-chinh-tong', label: 'Phần thứ hai - Phần Chính Tông' },
        { id: 'chuong-i-chi-ngay-cho-vien-ngo', label: 'Chương I: Chỉ ngay chỗ viên ngộ' },
        { id: 'muc-i-gan-hoi-cai-tam', label: 'Mục I: Gạn hỏi cái tâm' },
        { id: 'doan-i-neu-truoc-nguyen-do-cua-thuong-tru-va-luu-chuyen', label: 'Đoạn I — Nêu trước nguyên do của thường trụ và lưu chuyển', indent: 1 },
        { id: 'doan-ii-chap-tam-o-trong-than', label: 'Đoạn II — Chấp tâm ở trong thân', indent: 1 },
        { id: 'doan-iii-chap-tam-o-ngoai-than', label: 'Đoạn III — Chấp tâm ở ngoài thân', indent: 1 },
        { id: 'doan-iv-chap-tam-nup-sau-con-mat', label: 'Đoạn IV — Chấp tâm núp sau con mắt', indent: 1 },
        { id: 'doan-v-chap-nham-mat-thay-toi-la-thay-ben-trong-than', label: 'Đoạn V — Chấp nhắm mắt thấy tối là thấy bên trong thân', indent: 1 },
        { id: 'doan-vi-chap-tam-hop-voi-cho-nao-thi-lien-co-o-cho-ay', label: 'Đoạn VI — Chấp tâm hợp với chỗ nào thì liền có ở chỗ ấy', indent: 1 },
        { id: 'doan-vii-chap-tam-o-chang-giua', label: 'Đoạn VII — Chấp tâm ở chặng giữa', indent: 1 },
        { id: 'doan-viii-chap-tam-khong-dinh-dang-vao-dau-tat-ca', label: 'Đoạn VIII — Chấp tâm không dính dáng vào đâu tất cả', indent: 1 },
      ],
    },
  ],
}

export default lesson
