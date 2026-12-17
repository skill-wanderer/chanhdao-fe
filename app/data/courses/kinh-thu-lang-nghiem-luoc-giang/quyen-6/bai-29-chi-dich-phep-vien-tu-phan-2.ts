import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <h2 id="doan-iv-chon-lay-cai-can-vien-thong">Đoạn IV — Chọn lấy cái căn Viên Thông</h2>
    <p><strong>Chi 1.- Hợp với giáo thể cõi Sa Bà.</strong></p>
    <blockquote>
      <p>“Tôi nay xin bạch đức Thế Tôn,<br />
Phật ra đời trong cõi Sa Bà,<br />
Trong cõi này, lối dạy chân thật,<br />
Thanh tịnh, do chỗ nói và nghe;<br />
Nay muốn tu chứng Tam ma đề,<br />
Thật nên do cái nghe mà vào”.</p>
    </blockquote>
    <p><strong>Chi 2.- Xưng tán Ngài Quán Thế Âm.</strong></p>
    <blockquote>
      <p>“Rời cái khổ và được giải thoát,<br />
Hay thay cho Ngài Quán Thế Âm;<br />
Trong kiếp số như cát sông Hằng,<br />
Vào cõi Phật như số vi trần,<br />
Được sức tự tại rất to lớn,<br />
Bố thí vô úy cho chúng sinh.<br />
Ngài Quán Thế Âm, tiếng nhiệm mầu,<br />
Tiếng trong sạch và tiếng hải trào,<br />
Cứu đời, mọi việc được yên lành,<br />
Xuất thế gian, được quả thường trụ”.</p>
    </blockquote>
    <p><strong>Chi 3.- Xưng tán nhĩ căn.</strong></p>
    <blockquote>
      <p>“Tôi nay kính bạch đức Như Lai,<br />
Như lời Ngài Quán Âm vừa nói:<br />
Ví như, có người trong yên lặng,<br />
Chung quanh mười phương đều đánh trống,<br />
Thì đồng thời nghe khắp mười nơi,<br />
Như thế, mới là viên chân thật.<br />
Mắt bị ngăn che, không thấy được,<br />
Thiệt căn, tỷ căn cũng như vậy,<br />
Thân căn, lúc hợp mới biết xúc,<br />
Ý căn, phân vân không manh mối;<br />
Cách tường, nhĩ căn vẫn nghe tiếng,<br />
Dầu xa, dầu gần, đều nghe được;<br />
Năm căn so sánh thật không bằng,<br />
Như thế, mới là thông chân thật.<br />
Tính thanh trần, có động, có tĩnh,<br />
Trong tính nghe thành có, thành không;<br />
Khi không tiếng, gọi là không nghe,<br />
Đâu phải thật không còn tính nghe;<br />
Không tiếng, tính nghe đã không diệt,<br />
Có tiếng, tính nghe đâu phải sinh;<br />
Trọn rời cả hai thứ sinh điệt,<br />
Như thế, mới là thường chân thật.<br />
Dầu cho, trong lúc đương ngủ mê,<br />
Không vì không nghĩ, mà không nghe;<br />
Tính nghe ra ngoài sự suy nghĩ,<br />
Thân, ý không thể so bằng được”.</p>
    </blockquote>
    <p><strong>Chi 4.- Chuyển mê thành ngộ.</strong></p>
    <blockquote>
      <p>“Hiện nay, trong cõi Sa Bà nầy,<br />
Các thứ thanh luận được truyền bá,<br />
Do chúng sinh bỏ mất tính nghe,<br />
Theo thanh trần, nên bị lưu chuyển;<br />
A Nan, tuy có tính nhớ dai,<br />
Vẫn không khỏi mắc các tà niệm;<br />
Há không phải tùy chỗ chìm đắm,<br />
Xoay ngược dòng, thoát khỏi hư vọng.<br />
A Nan, ông hãy nghe cho chín,<br />
Nay tôi nương uy lực của Phật,<br />
Tuyên nói phép tam muội chân thật,<br />
Chắc như Kim cương vương, như huyễn,<br />
Không nghĩ bàn, xuất sinh chư Phật.<br />
Ông nghe tất cả pháp bí mật<br />
Của chư Phật, số như vi trần,<br />
Nếu trước hết, không trừ dục lậu,<br />
Nghe nhiều, chứa chấp thành lầm lỗi:<br />
Dùng cái nghe thụ trì Phật pháp,<br />
Sao lại không tự nghe cái nghe?<br />
Tính nghe không phải tự nhiên sinh,<br />
Nhân thanh trần mà có danh hiệu,<br />
Xoay cái nghe, thoát ly thanh trần,<br />
Cái thoát ly ấy, gọi là gì?<br />
Một căn, đã trở về bản tính,<br />
Thì cả sáu căn, được giải thoát.<br />
Thấy, nghe như bệnh lòa huyễn hóa,<br />
Ba cõi như hoa đốm hư không;<br />
Xoay tính nghe, gốc lòa tiêu trừ,<br />
Trần tướng tiêu, giác tính viên tịnh.<br />
Tột thanh tịnh, trí quang thông suốt,<br />
Thể tịch chiếu trùm khắp hư không,<br />
Trở lại xem các việc thế gian<br />
Thật giống như chiêm bao không khác.<br />
Nàng Ma Đăng Già là chiêm bao<br />
Thì còn ai bắt ông được nữa?<br />
Như các huyễn sư khéo trong đời,<br />
Lâm trò, thành ra các trai, gái;<br />
Tuy thấy các căn đều cử động,<br />
Cốt yếu, do cái máy giật dây;<br />
Nghỉ máy, tất cả đều yên lặng,<br />
Các trò, trở thành không có tính.<br />
Cả sáu căn cũng giống như thế,<br />
Vốn đều nương một tính tinh minh<br />
Chia ra thành sáu thứ hòa hợp;<br />
Một nơi, đã rời bỏ quay về,<br />
Thì cả sáu, đều không thành lập;<br />
Trong một niệm, trần cấu đều tiêu,<br />
Chuyển thành tính Viên minh tịnh diệu,<br />
Còn sót trần cấu là học vị,<br />
Sáng suốt cùng tột, tức Như Lai.<br />
Hỡi đại chúng và ông A Nan,<br />
Hãy xoay lại cái nghe điên đảo,<br />
Xoay cái nghe về, nghe tự tính,<br />
Nhận tự tính, thành đạo vô thượng;<br />
Thật tính viên thông là như thế”.</p>
    </blockquote>
    <p><strong>Chi 5.- Chọn lấy nhĩ căn làm phương tiện thích hợp.</strong></p>
    <blockquote>
      <p>“Đây thật là một đường thẳng tiến<br />
Vào Niết Bàn của vi trần Phật;<br />
Các đức Như Lai trong quá khứ<br />
Đều đã thành tựu pháp môn nầy;<br />
Các vị Bồ Tát trong hiện tại<br />
Điều viên minh vào pháp môn ấy;<br />
Những người tu học đời vị lai<br />
Đều nên nương theo pháp môn đó;<br />
Tôi cũng do pháp ấy mà chứng,<br />
Không phải chỉ Ngài Quán Thế Âm.<br />
Thật như lời đức Phật Thế Tôn<br />
Đã hỏi tôi về các phương tiện<br />
Để cứu giúp, trong đời mạt pháp,<br />
Những người cầu pháp xuất thế gian<br />
Thành tựu được tâm tính Niết Bàn<br />
Thì Ngài Quán Âm là hơn cả.<br />
Còn tất cả các phương tiện khác<br />
Đều là nhờ uy thần của Phật,<br />
Tức nơi sự, rời bỏ trần lao,<br />
Không phải phép tu học thường xuyên,<br />
Nông hay sâu cũng đồng nghe được.</p>
    </blockquote>
    <p><strong>Chi 6.- Đảnh lễ cầu gia bị.</strong></p>
    <blockquote>
      <p>“Xin đảnh lễ tính Như Lai tạng,<br />
Vô lậu, không còn sự nghĩ bàn,<br />
Nguyện gia bị cho đời vị lai,<br />
Nơi pháp môn nầy, không lầm lẫn.<br />
Đây là phương tiện dễ thành tựu,<br />
Nên đem dạy cho ông A Nan<br />
Cùng những kẻ trầm luân mạt kiếp,<br />
Chỉ dùng nhĩ căn mà tu tập,<br />
Thì viên thông chóng hơn pháp khác;<br />
Tâm tính chân thật là như thế”.</p>
    </blockquote>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><strong>Chi 1- Hợp với giáo thể cõi Sa Bà.</strong></p>
      <p><em>Sáu câu “Tôi nay xin bạch đức Thế Tôn, Phật ra đời ở cõi Sa Bà; trong cõi này, lối dạy chân thật, thanh tịnh, do chỗ nói và nghe; nay muốn tu chứng Tam Ma Đề, thật nên do cái nghe mà vào” nghĩa là, Ngài Văn Thù, sau khi lựa bỏ 24 pháp môn trước, cho là không thích hợp, thì nhận định rằng Phật ra đời ở cõi Sa Bà và trong cõi này, Phật dùng lời nói mà thuyết pháp, còn chúng sinh, thì dùng cái nghe mà lĩnh thụ. Chúng sinh đã đem cái nghe lĩnh thụ Phật pháp, thì cũng nên dùng cái nghe, để tu chứng Tam ma đề.</em></p>
      <p><strong>Chi 2.- Xưng tán Ngài Quán Thế Âm.</strong></p>
      <p><em>Sáu câu “Rời cái khổ và được giải thoát, hay thay cho Ngài Quán Thế Âm, trong kiếp số như cát sông Hằng, vào cõi Phật như số vi trần, được sức tự tại rất to lớn, bố thí vô úy cho chúng sinh.” cốt tán thán công đức của Ngài Quán Thế Âm tu chứng theo nhĩ căn, được giải thoát khỏi các phiền não mê lầm, nên đầy đủ sức tự tại to lớn, bố thí cái “không e sợ” cho tất cả chúng sinh, nơi vô lượng cõi Phật, trong hằng sa kiếp.</em></p>
      <p><em>Bốn câu “Ngài Quán Thế Âm, tiếng nhiệm mầu, tiếng trong sạch và tiếng hải trào, cứu đời, mọi việc được an, lành, xuất thế gian, được quả thường trụ”, khen ngợi Ngài Quán Thế Âm chứng được tính nghe nhiệm mầu, nên phát ra tiếng nói nhiệm mầu, tiếng nói thanh tịnh, tiếng nói ứng cơ hợp thời như nước thủy trào, cứu giúp thế gian được mọi sự an lành, nhưng vẫn không rời tự tính thanh tịnh.</em></p>
      <p><strong>Chi 3.- Xưng tán nhĩ căn.</strong></p>
      <p><em>Sáu câu “Tôi nay kính bạch đức Như Lai, như lời Ngài Quán Âm vừa nói: Ví như, có người trong yên lặng, chung quanh, mười phương đều đánh trống, thì đồng thời nghe khắp mười nơi, như thế, mới là viên chân thật”, cốt chỉ rõ cái nhĩ căn hiện tiền vẫn viên dung cùng khắp, hơn hẳn các căn khác; một người ở nơi yên lặng, nếu cả mười phương đều đánh trống, thì vẫn nghe tiếng trống khắp mọi nơi, không thiếu một chỗ nào; điều ấy, chứng tỏ cái nghe hiện tiền, thật là viên mãn cùng khắp mười phương, không thiếu một phương nào.</em></p>
      <p><em>Tám câu “Mắt bị ngăn che, không thấy được, thiệt căn, tỷ căn, cũng như vậy, thân căn, lúc hợp mới biết xúc, ý căn, phân vân không manh mối; cách tường, nhĩ căn vẫn nghe tiếng, dầu xa, dầu gần đều nghe được, năm căn so sánh thật không bằng, như thế, mới là thông chân thật”, cốt so sánh các căn khác với nhĩ căn, thì thấy rằng con mắt bị ngăn che, cách trở, thì không thấy, cho đến thiệt căn và tỷ căn, bị cách trở, cũng không biết vị và không biết hương; thân căn, khi hợp thì biết, khi ly thì không biết; còn ý căn, thì niệm niệm sinh diệt, thay đổi mãi mãi, khó tìm ra manh mối; duy có nhĩ căn, cách tường vẫn nghe tiếng, dầu xa, dầu gần đều nghe được rõ ràng, nhĩ căn thật là thông suốt, năm căn không thể bằng được.</em></p>
      <p><em>Tám câu “Tính thanh trần có động, có tĩnh, trong tính nghe thành có, thành không; khi không tiếng, gọi là không nghe, đâu phải thật không còn tính nghe. Không tiếng, tính nghe đã không diệt, có tiếng, tính nghe đâu phải sinh, trọn rời cả hai thứ sinh diệt như thế mới là thường chân thật”, nghĩa là, thanh trần có động, có tĩnh, nên trong tính nghe thành ra lúc có tiếng, lúc không tiếng; khi không có tiếng, người thế gian thường mê lầm gọi là không nghe; nếu thật không còn tính nghe, thì lấy gì biết được là không có tiếng. Tính nghe, nghe có tiếng, tính nghe, nghe không tiếng; tính nghe, lúc nào cũng thường trụ, không vì có tiếng hay không có tiếng mà có thay đổi. Thanh trần diệt, tính nghe đã không diệt, thì thanh trần sinh, tính nghe vốn không sinh, bản tính của cái nghe ra ngoài sinh diệt như thế, nên thật là thường trụ.</em></p>
      <p><em>Bốn câu “Dầu cho, trong lúc đương ngủ mê, không vì không nghĩ, mà không nghe; tính nghe ra ngoài sự suy nghĩ, thân, ý không thể so bằng được”, chỉ rõ tính nghe luôn luôn tồn tại, ra ngoài các sự phân biệt, dầu cho trong lúc ngủ mê, ý thức không còn phân biệt, nhưng tính nghe vẫn nguyên vẹn, nên đến khi nghe tiếng chày, thì lại chiêm bao lầm là tiếng trống. Bản tính của cái nghe ra ngoài các sự phân biệt như thế, thì chẳng những các căn khác, mà cả cái ý căn, trong vòng phân biệt, cũng không thể bì được.</em></p>
      <p><strong>Chi 4.- Chuyển mê thành ngộ.</strong></p>
      <p><em>Tám câu “Hiện nay trong cõi Sa Bà nầy, các thứ thanh luận được truyền bá, do chúng sinh bỏ mất tính nghe, theo thanh trần, nên bị lưu chuyển; A Nan, tuy có tính nhớ dai, vẫn không khỏi mắc các tà niệm; há không phải tùy chỗ chìm đắm, xoay ngược dòng, thoát khỏi hư vọng.” nghĩa là, trong cõi Sa Bà này, hiện có nhiều ngoại đạo truyền bá những thanh luận như “Thanh sinh luận”, “Thanh hiển luận”. Các ngoại đạo nầy nhận được “Danh ngôn cảnh”, tức là cái cảnh danh từ và lời nói, rồi lầm nhận do các danh từ, lời nói nên mới có sự nầy, vật khác. Vì thế, nên các ngoại đạo truyền bá cái luận “Thanh sinh” thì cho rằng do cái tiếng mà sinh ra có sự vật. Sau khi luận “Thanh sinh” bị bác, thì ngoại đạo lại đưa ra luận “Thanh hiển”, cho rằng do cái tiếng mà tỏ bày ra các sự vật. Tất cả các thanh luận ấy, đều do chúng sinh mê lầm, không nhận được tính nghe bản lai thường trụ và chỉ theo thanh trần sinh diệt, rồi lầm nhận rằng do thanh trần mà phát sinh, mà tỏ bày tất cả sự vật, trong đó, có cả tính nghe. Do chúng sinh bỏ mất tính nghe thường trụ, đi theo thanh trần sinh diệt, nên phải luân hồi mãi mãi. Chúng sinh, thì mê theo cái tiếng mà bỏ cái nghe như thế, còn ông A Nan, tuy được nghe nhiều Phật pháp, ghi nhớ không quên, nhưng vẫn còn mắc vướng vào những tướng danh từ, chưa thoát khỏi các vọng niệm. Song, tu hành là đi ngược lại dòng hư vọng, trở về chỗ chân thật; nay ông A Nan và các chúng sinh bị chìm đắm trong danh từ, bỏ mất tính nghe, thì tốt hơn hết là xoay ngược dòng lại, thoát ly thanh trần, thoát ly danh từ, để trở về tính nghe thường trụ; như thế mới là tùy chỗ chìm đắm, xoay ngược dòng để thoát khỏi hư vọng, để trở về chỗ chân thật.</em></p>
      <p><em>Năm câu “A Nan, ông hãy nghe cho chín, nay tôi nương uy lực của Phật, tuyên nói phép tam muội chân thật, chắc như Kim Cương vương, như huyễn, không nghĩ bàn, xuất sinh chư Phật” cốt nhắc nhở ông A Nan phải nghe cho chín những câu kệ sau đây, chỉ dạy phép tam muội chân thật là phép như huyễn Tam Ma Đề; phép Tam Ma Đề này ra ngoài cái có, cái không, cái năng, cái sở, dứt các đối đãi, ra ngoài lời nói và ý nghĩ; phép Tam Ma Đề nầy vững chắc như Kim Cương vương, phá được tất cả mê chấp phân biệt và không bị một sự vật nào phá nổi; phép Tam Ma Đề này xuất sinh chư Phật, vì tam thế chư Phật đều do như huyễn Tam Ma Đề mà chứng được căn bản trí, hậu đắc trí, nhất thiết chủng trí, viên mãn vô lượng vô biên công đức, đi đến viên thành Phật đạo.</em></p>
      <p><em>Sáu câu “Ông nghe tất cả pháp bí mật, của chư Phật, số như vi trần, nếu trước hết không trừ dục lậu, nghe nhiều, chứa chấp thành lầm lỗi; dùng cái nghe thụ trì Phật pháp, sao lại không tự nghe cái nghe?” cốt để cho ông A Nan rõ: Phàm học đạo, cốt để biết đường tu tập, nếu học đạo mà không tự mình tu tập, thì không khác gì một người chỉ nói ăn mà không ăn, rốt cuộc không thể no được. Ông A Nan nghe nhiều, nhớ nhiều Phật pháp, nhưng nếu không tu tập diệt trừ dục lậu, thì Phật pháp một đường, tâm niệm một ngã, có thể đi đến dùng ý thức mà phân biệt Phật pháp, phát sinh rất nhiều lầm lỗi. Hai chữ dục lậu ở đây, có nghĩa là ngũ dục và tam lậu, tức là dục lậu, hữu lậu và vô minh lậu; ngũ dục nằm trong dục lậu, nhưng nay, nêu riêng ra là vì ông A Nan bị huyễn thuật nàng Ma Đăng Già, đã không giữ được tâm thanh tịnh và gần phá giới thể. Ông A Nan từ lâu dùng cái nghe mà thụ trì Phật pháp, nhưng vẫn không khỏi cái nạn Ma Đăng Già; vì thế nên Ngài Văn Thù dạy ông A Nan phải tự nghe cái nghe của mình, đi đến thật chứng tính nghe, viên thành đạo quả.</em></p>
      <p><em>Sáu câu “Tính nghe không phải tự nhiên sinh, nhân thanh trần mà có danh hiệu, xoay cái nghe thoát ly thanh trần, cái thoát ly ấy, gọi là gì? Một căn, đã trở về bản tính, thì cả sáu căn, đều giải thoát” nghĩa là, tính nghe tuy bản lai không sinh, không diệt, không phải có, không phải không, không phải năng, không phải sở; do chúng sinh bỏ mất tính nghe, nên tạo thành các tướng năng văn và sở văn, đối đãi với nhau. Tướng năng văn (biết nghe) nương với thanh trần sở văn (bị nghe) mà có; tướng năng văn không phải tự nhiên mà sinh ra, nó đối với thanh trần mà phát hiện, do đó, mới có danh từ gọi nó là năng văn. Nếu quán về tính nghe, vào được dòng viên thông, không còn phân biệt, thì hai tướng động, tĩnh nơi thanh trần không còn tồn tại; tướng sở văn đã không còn, thì tướng năng văn đối với gì mà thành lập; chừng ấy, chỉ còn tính giác thanh tịnh, bản lai không có năng, sở và các tướng năng văn, sở văn chỉ là những sự vật duyên khởi trong giác tính, như huyễn như hóa không có tự tính. Như thế là nhĩ căn đã trở về bản tính vô phân biệt; trí vô phân biệt đã hiện tiền, thì tất cả các tướng năng, sở ở các căn khác đều không thể thành lập và cả sáu căn đều được giải thoát.</em></p>
      <p><em>Bốn câu “Thấy, nghe như bệnh lòa huyễn hóa, ba cõi như hoa đốm hư không, xoay tính nghe, gốc lòa tiêu trừ, trần tướng tiêu, giác tính viên tịnh” nghĩa là, các tướng năng kiến, năng văn, cũng như các tướng năng phân biệt khác, đối với giác tính, đều như bệnh lòa huyễn hóa và các tướng ba cõi, do phân biệt tạo thành, thật không khác gì hoa đốm giữa hư không. Vì vậy, khi xoay cái nghe trở về bản tính, không còn năng, sở, không còn phân biệt, thì cái cỗi gốc bệnh lòa phân biệt được tiêu trừ, do đó, các trần tướng hoa đốm đều tiêu diệt và giác tính bản lai viên dung thanh tịnh được tỏ bày.</em></p>
      <p><em>Sáu câu “Tột thanh tịnh, trí quang sáng suốt, thể tịch chiếu trùm khắp hư không, trở lại xem các việc thế gian, thật giống như chiêm bao không khác, nàng Ma Đăng Già là chiêm bao, thì còn ai bắt ông được nữa?” nghĩa là, càng đi sâu vào tính viên thông, không còn phân biệt, thì trí tuệ càng thêm sáng suốt, chứng được tâm tính bản lai yên lặng, biến hiện ra tất cả các sự vật như huyễn như hóa, nhưng vẫn không hề thấy thật có một sự vật nào; đó là thể tính tịch chiếu của tự tâm trùm khắp thập phương hư không, không còn một sự gì, vật gì ở ngoài thể tính tịch chiếu được. Trong thể tính tịch chiếu, trí tuệ trở lại xem các sự vật thế gian, thì toàn thể các sự vật thế gian đều như cảnh chiêm bao không khác. Cảnh chiêm bao do ý thức biến hiện, hình như có, nhưng không thật có, có thể dùng để làm ví dụ với cảnh thế gian do phân biệt biến hiện, hình như có, chứ không thật có. Đến chỗ đó, thì toàn thể sự vật thế gian như là chiêm bao, nàng Ma Đăng Già cũng là chiêm bao, còn có sự gì, vật gì sinh ra được phiền não mê lầm, còn có ai mà bắt ông A Nan được nữa.</em></p>
      <p><em>Sáu câu “Như các huyễn sư khéo trong đời, làm trò, thành ra các trai, gái, tuy thấy các căn đều cử động, cốt yếu, do cái máy giật dây nghỉ máy, tất cả đều yên lặng, các trò trở thành không có tính”, cốt dùng huyễn sư giật dây để ví dụ cái phân biệt giả dối, dùng các trò huyễn để ví dụ với các tướng thế gian. Các nhà huyễn thuật giật dây, làm cho các hình tượng trò huyễn cử động như người thật, thì ví dụ với cái phân biệt giả dối vọng động tạo thành các sự vật thế gian. Các nhà huyễn thuật nghỉ giật dây, thì tất cả các trò huyễn đều yên lặng, không thành cái trò gì cả, cũng như dẹp được cái phân biệt giả dối, thì các sự vật thế gian đều không thành lập được.</em></p>
      <p><em>Năm câu “Cả sáu căn cũng giống như thế, vốn đều nương một tính tinh minh, chia ra thành sáu thứ hòa hợp; một nơi, đã rời bỏ quay về, thì cả sáu, đều không thành lập” nghĩa là, đem cái ví dụ trước hợp lại, với sáu căn hiện tiền, thì thấy rõ sáu căn vốn đồng một thể tính bản minh, do nhân duyên giả dối chia thành sáu thứ căn đối đãi với mỗi mỗi trần; nếu một căn trở về bản tính, không phân biệt năng, sở, thì cả sáu căn đều không thành lập được.</em></p>
      <p><em>Bốn câu “Trong một niệm trần cấu đều tiêu, chuyển thành tính viên minh tịnh diệu. Còn sót trần cấu là học vị, sáng suốt cùng tột, tức Như Lai” nghĩa là, chúng sinh bị cấu nhiễm là do thấy thật có tiền trần sở tri đối với cái tâm năng tri, vì thế, nên đến khi nhận được tính không phân biệt, không còn năng, sở, thì trần tướng đều tiêu tan và tất cả những cấu nhiễm do trần tướng gây ra, đều không còn nữa; chừng ấy, tất cả những sự biến hiện đều là chân tính viên mãn sáng suốt thanh tịnh nhiệm mầu, toàn vọng tức là chân, không còn có điều gì sai khác. Các vị còn sót lại những trần cấu mê lầm, nghĩa là những tập khí mê chấp, là các bậc hữu học và vô học; đến khi sáng suốt cùng tột, diệt trừ tất cả các tập khí nhỏ nhiệm, nhập một với pháp giới tính thì tức là Như Lai.</em></p>
      <p><em>Nói tóm lại, bản tính thanh tịnh không hề thêm bớt; bản tính của chúng sinh và bản tính của Phật đều bình đẳng không có sai khác; tu hành chỉ là trừ diệt những mê lầm phiền não và gột rửa những thói quen phiền não mê lầm; hết mê lầm tức là giác ngộ, không còn tìm đâu xa nữa.</em></p>
      <p><em>Năm câu “Hỡi đại chúng và ông A Nan, hãy xoay lại cái nghe điên đảo; xoay cái nghe về, nghe tự tính, nhận tự tính, thành đạo vô thượng; thật tính viên thông là như thế” kêu gọi ông A Nan và tất cả đại chúng nên tu pháp môn nhĩ căn viên thông, xoay cái năng văn, hằng ngày dong ruổi theo thanh trần, trở về quan sát trực nhận tính nghe; tính nghe hiện tiền; tức là thành đạo; lối tu chứng tính viên thông thiết thật là như vậy.</em></p>
      <p><strong>Chi 5.- Chọn lấy nhĩ căn làm phương tiện thích hợp.</strong></p>
      <p><em>Mười câu “Đây thật là một đường thẳng tiến, vào Niết Bàn của vi trần Phật; các đức Như Lai trong quá khứ, đều đã thành tựu pháp môn nầy; các vị Bồ Tát trong hiện tại, đều viên minh vào pháp môn ấy; những người tu học đời vị lai, đều nên nương theo pháp môn đó; tôi cũng do pháp ấy mà chứng, không phải chỉ Ngài Quán Thế Âm.” cốt để tán thán phép tu nhĩ căn viên thông là phổ biến; tam thế chư Phật như số vi trần, đều do chứng tính viên thông nơi thập bát giới, chứng tính viên thông nơi nhĩ căn, mà vào tự tính thanh tịnh Niết Bàn. Các đức Như Lai trong quá khứ đều đã thành tựu tính viên thông nơi nhĩ căn; các vị Bồ Tát hiện tại đều đã sáng suốt chứng nhập tính viên thông ấy; phép tu chứng tính viên thông nơi nhĩ căn có hiệu nghiệm như thế, nên tất cả những người tu học đời vị lai đều nên nương theo pháp môn đấy mà tu học. Ngài Văn Thù lại nói thêm là chính Ngài cũng do tu tập pháp môn nhĩ căn viên thông mà chứng quả, chứ không phải chỉ riêng một mình Ngài Quán Thế Âm, để chỉ rõ người tu hành, lúc nào cũng phải tu chứng viên thông mới thành đạo quả. Tính viên thông là một, nên dầu tu chứng tính viên thông theo phương tiện nào, thì cũng chứng được tính viên thông nơi nhĩ căn; như thế, việc chứng tính viên thông nơi nhĩ căn là rất cần thiết để viên thành đạo quả.</em></p>
      <p><em>Sáu câu “Thật như lời đức Phật Thế Tôn, đã hỏi tôi về các phương tiện, để cứu giúp, trong đời mạt pháp, những người cầu pháp xuất thế gian, thành tựu được tâm tính Niết Bàn, thì Ngài Quán Âm là hơn cả” cốt tổng kết đáp lại lời Phật hỏi về các phương tiện rằng phương tiện tu hành của Ngài Quán Thế Âm về nhĩ căn viên thông là hơn tất cả và có thể cứu giúp những người tu hành trong đời mạt pháp, chứng ngộ tâm tính.</em></p>
      <p><em>Năm câu “Còn tất cả các phương tiện khác, đều là nhờ uy thần của Phật, tức nơi sự, rời bỏ trần lao, không phải phép tu học thường xuyên, nông hay sâu cũng đều nghe được,” cốt lựa bỏ các phương tiện khác, tức nơi sự mà rời bỏ được trần lao. Các vị tu chứng theo các phương tiện này, cũng như các vị tu chứng nhĩ căn viên thông, đều nhờ uy thần của Phật gia bị mà được giác ngộ; vì tất cả các người tu hành, nếu không được chư Phật, Bồ Tát che chở hộ trì, thì khó mà thành tựu được. Song, những pháp môn phương tiện khác, chỉ thích hợp với một số người nhất định, do những khó khăn đã kể trên kia, nên không phải là pháp tu học thường xuyên, có thể dạy cho tất cả mọi người, dầu căn cơ nông hay sâu cũng đều nghe được.</em></p>
      <p><strong>Chi 6.- Đảnh lễ cầu gia bị.</strong></p>
      <p><em>Bốn câu “Xin đảnh lễ tính Như Lai tạng, vô lậu, không còn sự nghĩ bàn, nguyện gia bị cho đời vị lai, nơi pháp môn này, không lầm lẫn”, nghĩa là, vô lượng chư Phật, Bồ Tát trong mười phương ba đời, cũng như vô lượng chúng sinh, đều do tính Như Lai tạng biến hiện; tính Như Lai tạng không có mê ngộ, nên thật là vô lậu; không có đối đãi, nên không còn sự nghĩ bàn. Ngài Văn Thù đỉnh lễ tính Như Lai tạng, tức là đảnh lễ pháp giới tính, đảnh lễ thập phương chư Phật, Bồ Tát, đảnh lễ Phật tính của tất cả chúng sinh; Ngài đảnh lễ để cầu gia bị cho đời vị lai, không lầm lẫn về pháp môn nầy.</em></p>
      <p><em>Sáu câu “Đây là phương tiện dễ thành tựu, nên đem dạy cho ông A Nan, cùng những kẻ trầm luân mạt kiếp, chỉ dùng nhĩ căn mà tu tập, thì viên thông chóng hơn pháp khác; tâm tính chân thật là như thế”, cốt kết luận phương tiện tu hành về nhĩ căn dễ đi đến kết quả viên thông hơn các phương tiện khác, nên có thể dạy cho ông A Nan và những người chìm đắm đời mạt pháp, chỉ nên do nhĩ căn mà tu chứng. Câu “Tâm tính chân thật là như thế”, cốt để chỉ rõ Ngài Văn Thù đích xác từ tâm tính thanh tịnh thật thấy như thế, thật biết như thế, chứ không phải chỉ lấy lý mà suy diễn.</em></p>
      <p><em>Nói tóm lại, tâm tính của tất cả chúng sinh luôn luôn là thanh tịnh, là viên dung, giống như tâm tính của Phật, không có sai khác, chỉ vì chúng sinh không giác ngộ được tâm tính ấy, lầm chia ra có năng, có sở, nên mới biến hiện ra có thân, có cảnh, có thế giới, có chúng sinh. Tâm tính là một, nhưng phương tiện diệt trừ mê lầm, xoay về trực nhận tâm tính, thì có nhiều pháp môn; tất cả các pháp môn đều đi đến chứng nhập tâm tính, không có gì là hơn kém, nhưng đối với căn cơ của mỗi mỗi chúng sinh, thì hiệu quả của từng pháp môn có khác nhau, do đó, nên chia ra có thuận, có nghịch, có mau, có chậm; dầu sao, tất cả các pháp môn cũng chỉ là phương tiện giúp cho trực nhận tâm tính mà thôi. Ngài Văn Thù lựa bỏ các pháp môn khác cũng chỉ đối chiếu với căn cơ hiện tiền mà lựa bỏ và những khó khăn của Ngài nêu ra cũng chỉ là những khó khăn đối với căn cơ hiện tiền; vì thế, dầu tu pháp môn nào, nếu biết vượt những khó khăn đó, thì nhất định cũng thành đạo chứng quả. Cuối cùng, Ngài Văn Thù chọn pháp môn tu chứng tính viên thông nơi nhĩ căn là thích hợp hơn cả. Ngài đã nêu ra nhiều ưu điểm của pháp môn này, nhưng không phải chỉ có pháp môn này, mới có những ưu điểm như thế. Sự thật, thì dầu tu chứng pháp môn nào, khi giác ngộ tính viên thông, thì cũng đồng thời chứng tính viên thông nơi nhĩ căn, không có gì sai khác. Phương tiện tu chứng tính viên thông, là phương tiện chủ yếu để thành đạo chứng quả; vì thế, nên tất cả những người phát tâm tu hành Phật pháp đều nên nhận rõ bản tính viên thông của mình, nương theo bản tính ấy mà tu tập, thì Phật tính hiển nhiên nơi tâm cảnh hiện tiền, chúng ta không cần tìm đâu xa nữa.</em></p>
    </div>
    <h2 id="doan-v-nghe-phap-duoc-chung">Đoạn V — Nghe pháp được chứng</h2>
    <p>Lúc ấy, ông A Nan cùng cả đại chúng, thân tâm tỏ rõ, nhận được sự khai thị to lớn, xem quả Bồ đề và Đại Niết Bàn của Phật, cũng như có người nhân có việc phải đi xa, chưa trở về được, song đã biết rõ con đường về nhà. Trong Pháp hội, cả đại chúng, thiên long bát bộ, hàng Nhị thừa hữu học và tất cả các Bồ Tát mới phát tâm, số lượng bằng mười số cát sông Hằng, đều được bản tâm xa trần tướng, rời cấu nhiễm, được pháp nhãn thanh tịnh. Bà Tính Tỷ Khưu Ni nghe nói bài kệ xong, thành quả A La Hán; vô lượng chúng sinh đều phát tâm Vô đẳng đẳng vô thượng chính đẳng chính giác.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Ông A Nan và cả đại chúng nghe nói về các đường lối tu hành, lại nghe Ngài Văn Thù phân tích rành mạch, thì chỗ giác ngộ càng thêm viên mãn, biết rõ con đường tu hành đi đến viên thành Phật quả; những chúng dự thính đều nhận được bản lai tâm tính và đầy đủ con mắt trạch pháp, bà Tính Tỷ Khưu Ni chứng quả A La Hán; vô lượng chúng sinh đều phát Bồ đề tâm. Nói tóm lại, tất cả những người có ít nhiều văn tuệ đều được rất nhiều lợi ích trên đường tu chứng đạo Bồ đề.</em></p>
    </div>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-kinh-thu-lang-nghiem-luoc-giang-bai-29-chi-dich-phep-vien-tu-phan-2',
  slug: 'bai-29-chi-dich-phep-vien-tu-phan-2',
  title: 'Mục V (phần 2): Chọn lấy căn Viên thông và chứng ngộ (Đoạn IV – V)',
  type: 'article',
  status: 'published',
  order: 3,
  createdAt: '2026-12-17',
  updatedAt: '2026-12-17',
  learningMethods: [
    {
      type: 'reading',
      label: 'Bản đọc',
      icon: 'mdi:book-open-page-variant',
      readingContent,
      tableOfContents: [
        { id: 'doan-iv-chon-lay-cai-can-vien-thong', label: 'Đoạn IV — Chọn lấy cái căn Viên Thông' },
        { id: 'doan-v-nghe-phap-duoc-chung', label: 'Đoạn V — Nghe pháp được chứng' },
      ],
    },
  ],
}

export default lesson
