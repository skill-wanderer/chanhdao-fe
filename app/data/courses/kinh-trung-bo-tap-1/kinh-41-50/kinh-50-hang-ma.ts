import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <p class="text-center italic text-text-muted">(Màratajjanìya Sutta)</p>
    <p>Như vầy tôi nghe.</p>
    <p>Một thời Tôn giả Maha Moggallana trú giữa dân chúng Bhagga, tại Sumsumaragira, rừng Bhessakalavana, vườn Lộc Uyển.</p>
    <p>Lúc bấy giờ, Tôn giả Maha Moggallana đang đi kinh hành ngoài trời. Khi ấy Ác ma đi vào bụng Tôn giả Maha Moggallana, ở trong bao tử. Rồi Tôn giả Maha Moggallana nghĩ như sau: "Nay sao bụng của Ta lại nặng nặng như có gì chồng chất quá đầy?" Rồi Tôn giả Maha Moggallana từ chỗ kinh hành bước xuống, đi vào tự viện, và ngồi trên chỗ đã soạn sẵn.</p>
    <p>Sau khi ngồi, Tôn giả Maha Moggallana tự chánh niệm. Tôn giả Maha Moggallana thấy Ác ma, sau khi đi vào trong bụng, đang ở trong bao tử. Thấy vậy, Tôn giả liền nói với Ác ma:</p>
    <p>-- Hãy đi ra, Ác ma! Hãy đi ra, Ác ma! Chớ có phiền nhiễu Như Lai và đệ tử Như Lai. Chớ có khiến cho Ngươi bị bất hạnh, đau khổ lâu dài!</p>
    <p>Rồi Ác ma suy nghĩ: "Vị Sa-môn này không biết ta, không thấy ta, lại nói như sau: "Hãy đi ra, Ác ma! Hãy đi ra Ác ma! Chớ có phiền nhiễu Như Lai, và đệ tử Như Lai. Chớ có khiến cho Ngươi bị bất hạnh, đau khổ lâu dài"". Chính vị Bổn sư cũng chưa biết ta mau như vậy, làm sao vị đệ tử này có thể biết ta được?"</p>
    <p>Rồi Tôn giả Maha Moggallana lại nói với Ác ma như sau:</p>
    <p>-- Này Ác ma, ta biết Ngươi. Đừng có nghĩ rằng: "Vị ấy không biết ta". Ngươi là Ác ma. Này Ác ma, Ngươi nghĩ như sau: "Vị Sa-môn này không biết ta, không thấy ta, lại nói như sau: "Hãy đi ra, Ác ma! hãy đi ra Ác ma! Chớ có phiền nhiễu Như Lai và đệ tử Như Lai. Chớ có khiến cho Ngươi bị bất hạnh, đau khổ lâu dài!" Chính vị Bổn sư cũng không biết ta mau như vậy, làm sao vị đệ tử này có thể biết ta được?"</p>
    <p>Rồi Ác ma suy nghĩ như sau: "Vị Sa-môn này biết ta, thấy ta và nói như sau: "Hãy đi ra, Ác ma! Hãy đi ra, Ác ma! Chớ có phiền nhiễu Như Lai và đệ tử Như Lai. Chớ có khiến cho Ngươi bị bất hạnh, đau khổ lâu dài"". Rồi Ác ma từ miệng Tôn giả Maha Moggallana bước ra, và đứng dựa nơi cửa (miệng?). Tôn giả Maha Moggallana thấy Ác ma đứng dựa nơi cửa thấy vậy, bèn nói Ác ma:</p>
    <p>-- Ác ma, ở đây, ta cũng thấy Ngươi. Ngươi chớ có nghĩ rằng: "Vị ấy không thấy ta". Này Ác ma, nay Ngươi đang đứng dựa nơi cửa (miệng?). Này Ác ma, thuở xưa, ta-là Ác ma tên là Dusi, và chị ta tên là Kali. Ngươi là con trai chị ta. Như vậy Ngươi là cháu ta.</p>
    <p>Này Ác ma, lúc bấy giờ, Thế Tôn Kakusandha, bậc A-la-hán, Chánh Đẳng Giác ra đời. Thế Tôn Kakusandha, bậc A-la-hán Chánh Đẳng Giác có hai vị đệ tử tên là Vidhura, và Sanjiva, hai bậc tối thượng, hai bậc Hiền giả. Này Ác ma, đối với các vị đệ tử của Thế Tôn Kakusandha, bậc A-la-hán, Chánh Đẳng Giác không một ai ở đây có thể bằng Tôn giả Vidhura về thuyết pháp. Này Ác ma, vì lý do này, Tôn giả Vidhura được gọi là Vidhura (Vô song). Còn Tôn giả Sanjiva là vị đi rừng, đi gốc cây, đi các chỗ không người và chứng Diệt thọ tưởng định không khó khăn gì.</p>
    <p>Này Ác ma, thuở xưa, Tôn giả Sanjiva đang ngồi nhập Diệt thọ tưởng định dưới một gốc cây. Này Ác ma, các người chăn bò, chăn thú, làm ruộng, các lữ hành thấy Tôn giả Sanjiva đang ngồi nhập Diệt thọ tưởng định dưới một gốc cây, thấy vậy liền nói với nhau như sau: "Thật vị diệu thay, này các Tôn giả! Thật hy hữu thay, này các Tôn giả! Vị Sa-môn này chết mà vẫn ngồi. Chúng ta hãy hỏa táng ngài!" Rồi này Ác ma, các người chăn bò, chăn thú, làm ruộng, các lữ hành liền thâu lượm cỏ, củi và phân bò chồng lên thân Tôn giả Sanjiva, đốt lửa và bỏ đi.</p>
    <p>Này Ác ma, Tôn giả Sanjiva, sau khi đêm ấy đã tàn, liền xuất định, phủi áo, vào buổi sáng đắp y, cầm y bát vào làng khất thực. Này Ác ma, các người chăn bò, chăn thú, làm ruộng, các lữ hành thấy Tôn giả Sanjiva đang đi khất thực, thấy vậy liền nghĩ: "Thật vị diệu thay, này các Tôn giả! Thật hy hữu thay, này các Tôn giả! Vị Sa-môn này chết mà vẫn ngồi, nay được sống lại". Này Ác ma, vì lý do này, Tôn giả Sanjiva được xưng danh là Sanjiva, Sanjiva.</p>
    <p>Này Ác ma, rồi Ác ma Dusi nghĩ như sau: "Ta không biết chỗ đến và chỗ đi của các vị Tỷ-kheo có giới hạnh và thiện pháp này. Vậy nay ta hãy nhập vào hàng Bà-la-môn gia chủ và nói như sau: "Hãy đến phỉ báng, mạ lị, thống trách và nhiễu hại các vị Tỷ-kheo có giới hạnh và thiện tánh. Do bị phỉ báng, mạ lị, thống trách và nhiễu hại bởi các Người, các vị ấy có thể đổi tâm và như vậy, Ác ma Dusi mới có dịp để chi phối họ. "</p>
    <p>Rồi này Ác ma, Ác ma Dusi nhập vào hàng Bà-la-môn gia chủ và phỉ báng, mạ lị, thống trách và nhiễu hại các vị Tỷ-kheo có giới hạnh và thiện tánh như sau: "Những kẻ trọc đầu, Sa-môn giả hiệu, tiện nô, hắc nô, sanh tự gót chân này. Họ nói: "Chúng tôi tu thiền, chúng tôi tu thiền" và với hai vai thụt xuống, với mặt cúi xuống, mê mê dại dại, tu thiền, mê thiền, si thiền, dại thiền. Ví như con cú đậu trên cành cây, khi đang rình chuột; tu thiền, mê thiền, si thiền, dại thiền; cũng vậy, những kẻ trọc đầu, Sa-môn giả hiệu, tiện nô, hắc nô, sanh tự gót chân này. Chúng nói: "Chúng tôi tu thiền, chúng tôi tu thiền". Và với hai vai thụt xuống, với mặt cúi xuống, mê mê dại dại, tu thiền, mê thiền, si thiền, dại thiền. Ví như con giả can trên bờ sông, khi đang rình cá; tu thiền, mê thiền, si thiền, dại thiền; cũng vậy, những kẻ trọc đầu, Sa-môn giả hiệu, tiện nô, hắc nô, sanh tự gót chân này. Họ nói: "Chúng tôi tu thiền, chúng tôi tu thiền" và với hai vai thụt xuống, với mặt cúi xuống, mê mê dại dại, tu thiền, mê thiền, si thiền, dại thiền. Ví như con mèo ngồi bên đống rác, khi đang rình chuột; tu thiền, mê thiền, si thiền, dại thiền; cũng vậy, những kẻ trọc đầu, Sa-môn giả hiệu, tiện nô, hắc nô, sanh tự gót chân này. Họ nói: "Chúng tôi tu thiền, chúng tôi tu thiền" và với hai vai thụt xuống, với mặt cúi xuống, mê mê dại dại, tu thiền, mê thiền, si thiền, dại thiền. Ví như con lừa, gánh nặng được đặt xuống, đang tu thiền, mê thiền, si thiền, dại thiền; cũng vậy, những kẻ trọc đầu, Sa-môn giả hiệu, tiện nô, hắc nô, sanh tự gót chân này. Chúng nói: "Chúng tôi tu thiền, chúng tôi tu thiền", và với hai vai thụt xuống, với mặt cúi xuống, mê mê dại dại, tu thiền, mê thiền, si thiền, dại thiền". Này Ác ma lúc bấy giờ, phần lớn những người ấy sau khi thân hoại mạng chung phải sanh vào cõi dữ, ác thú, đọa xứ, địa ngục.</p>
    <p>Rồi này Ác ma, Thế Tôn Kakusandha, bậc A-la-hán, Chánh Đẳng Giác gọi các Tỷ-kheo:</p>
    <p>"-- Này các Tỷ-kheo, những Bà-la-môn gia chủ bị Ác ma Dusi nhập vào và nói: "Hãy đến phỉ báng, mạ lị, thống trách và nhiễu hại các Tỷ-kheo có giới hạnh và thiện tánh. Do bị phỉ báng, mạ lị, thống trách và nhiễu hại bởi các Người, các vị ấy có thể đổi tâm, và như vậy Ác ma Dusi mới có dịp để chi phối họ".</p>
    <p>Này các Tỷ-kheo, hãy đến biến mãn một phương với tâm câu hữu với từ, rồi an trú, cũng vậy phương thứ hai, cũng vậy phương thứ ba, cũng vậy phương thứ tư. Như vậy cùng khắp thế giới, trên, dưới, bề ngang, hết thảy phương xứ, cùng khắp vô biên giới, an trú biến mãn với tâm câu hữu với từ, quảng đại, vô biên, không hận, không sân. Với tâm câu hữu với bi... với tâm câu hữu với hỷ..., biến mãn một phương với tâm câu hữu với xả, rồi an trú; cũng vậy phương thứ hai, cũng vậy phương thứ ba, cũng vậy phương thứ tư. Như vậy cùng khắp thế giới, trên, dưới, bề ngang, hết thảy phương xứ, cùng khắp vô biên giới, an trú biến mãn với tâm câu hữu với xả, quảng đại, vô biên, không hận, không sân".</p>
    <p>Rồi Ác ma, các Tỷ-kheo ấy được Thế Tôn Kakusandha, bậc A-la-hán, Chánh Đẳng Giác khuyến khích như vậy, khuyến giáo như vậy, đi đến khu rừng, đi đến gốc cây, đi đến các chỗ không vắng, biến mãn một phương với tâm câu hữu với từ rồi an trú; cũng vậy phương thứ hai, cũng vậy phương thứ ba; cũng vậy phương thứ tư. Như vậy cùng khắp thế giới, trên, dưới, bề ngang, hết thảy phương xứ, cùng khắp vô biên giới, an trú biến mãn với tâm câu hữu với từ, quảng đại, vô biên, không hận, không sân. Với tâm câu hữu với bi... với tâm câu hữu với hỷ... biến mãn một phương với tâm câu hữu với xả rồi an trú; cũng vậy phương thứ hai, cũng vậy phương thứ ba, cũng vậy phương thứ tư. Như vậy, cùng khắp thế giới, trên, dưới, bề ngang, hết thảy phương xứ, cùng khắp vô biên giới, an trú biến mãn với tâm câu hữu với xả, quảng đại, vô biên, không hận, không sân.</p>
    <p>Này Ác ma, rồi Mara Dusi suy nghĩ như sau: "Làm như vậy, ta không thể biết chỗ đến hay chỗ đi của các Tỷ-kheo có giới hạnh và thiện tánh. Vậy ta hãy nhập vào các Bà-la-môn gia chủ và nói như sau: "Hãy đến tán thán, tôn trọng, đảnh lễ cúng dường các Tỷ-kheo có giới hạnh và thiện tánh này. Do được tán thán, tôn trọng, đảnh lễ, cúng dường, các vị ấy có thể đổi tâm và như vậy, Ác ma Dusi mới có dịp để chi phối họ".</p>
    <p>Rồi này Ác ma, Ác ma Dusi nhập vào các Bà-la-môn gia chủ và nói: "Hãy đến tán thán, tôn trọng, đảnh lễ, cúng dường các Tỷ-kheo có giới hạnh và thiện tánh. Những vị này được các Ngươi tán thán, tôn trọng, đảnh lễ, cúng dường có thể đổi tâm, và như vậy Ác ma Dusi mới có dịp để chi phối họ", Rồi này Ác ma, những Bà-la-môn gia chủ, bị Ác ma Dusi xâm nhập, tán thán, tôn trọng, đảnh lễ, cúng dường các Tỷ-kheo có giới hạnh và thiện tánh. Này Ác ma, sau một thời gian những vị này mạng chung và phần lớn sau khi thân hoại mạng chung được sanh lên thiện thú, Thiên giới và đời này.</p>
    <p>Rồi này Ác ma, Thế Tôn Kakusamdha, bậc A-la-hán, Chánh Đẳng Giác gọi các Tỷ-kheo:</p>
    <p>"-- Này các Tỷ-kheo, các Bà-la-môn gia chủ bị Ác ma Dusi xâm nhập và nói như sau: "Các Ngươi hãy đến tán thán, tôn trọng, đảnh lễ, cúng dường các Tỷ-kheo có giới hạnh và thiện tánh. Những vị này được các Ngươi tán thán, tôn trọng, đảnh lễ, cúng dường có thể đổi tâm và như vậy Ác ma Dusi mới có dịp đẻ chi phối họ". Này các Tỷ-kheo, các Ngươi hãy sống quán bất tịnh trên thân, (quán) tưởng nhàm chán đối với các món ăn, (quán) tưởng bất khả lạc đối với tất cả thế gian, quán tánh vô thường đối với tất cả hành".</p>
    <p>Và này Ác ma, những Tỷ-kheo ấy được Thế Tôn Kakusandha khuyến khích như vậy, khuyến giáo như vậy, đi đến khu rừng, đi đến gốc cây, đi đến các chỗ trống vắng, sống quán (tánh) bất tịnh trên thân, (quán) tưởng nhàm chán đối với các món ăn, (quán) tưởng bất khả lạc đối với tất cả thế gian, quán tánh vô thường đối với tất cả hành.</p>
    <p>Rồi này Ác ma, Thế Tôn Kakusandha, bậc A-la-hán, Chánh Đẳng Giác, buổi sáng đắp y, mang y bát, với Tôn giả Vidhura là thị giả, đi vào làng để khất thực.</p>
    <p>Rồi này Ác ma, Ác ma Dusi nhập vào một đứa trẻ, cầm một hòn đá, đánh trên đầu Tôn giả Vidhura khiến bể đầu. Rồi này Ác ma, Tôn giả Vidhura với đầu bị bể và với máu chảy, vẫn đi sau lưng Thế Tôn Kakusandha, bậc A-la-hán, Chánh Đẳng Giác. Rồi này Ác ma, Thế Tôn Kakusandha bậc A-la-hán, Chánh Đẳng Giác nhìn xung quanh với cái nhìn con voi chúa và suy nghĩ như sau: "Thật vậy, Ác ma Dusi không biết sự vừa phải". Này Ác ma, khi Thế Tôn nhìn xung quanh, thì Ác ma Dusi liền từ chỗ ấy từ trần và sinh vào cõi địa ngục.</p>
    <p>Này Ác ma, địa ngục ấy được ba tên gọi: Sáu xúc xứ địa ngục, Thiết qua địa ngục, Biệt thọ khổ địa ngục. Rồi các người giữ địa ngục đến ta và nói như sau: "Này Tôn giả, khi cọc sắt sẽ gặp cọc sắt trong tim của Ngươi, Ngươi mới hiểu như sau: "Ta sẽ bị trụng nước sôi một ngàn năm ở địa ngục.''</p>
    <p>Và ta, này Ác ma, ta bị trụng nước sôi, trải nhiều năm, nhiều trăm năm, nhiều ngàn năm trong địa ngục. Trải qua một vạn năm trong đại địa ngục ấy, ta bị nấu sôi và cảm thọ cảm giác gọi là Vutthanima. Do vậy, này Ác ma, thân của ta là như vậy, thân như con người, và đầu ta là như vậy, đầu như con cá.</p>
    <blockquote>
      <p><em>1. Địa ngục ấy thế nào<br />
      Dusi bị nấu sôi<br />
      Vì đánh Vidhura,<br />
      Đệ tử Kakusandha.<br />
      Có trăm loại cọc sắt,<br />
      Tự cảm thọ riêng biệt<br />
      Địa ngục là như vậy,<br />
      Dusi bị nấu sôi.<br />
      Vì đánh Vidhura,<br />
      Đệ tử Kakusandha</em></p>
      <p><em>Tỷ-kheo đệ tử Phật,<br />
      Hiểu biết rõ như vậy.<br />
      Vì Ngươi đánh Tỷ-kheo,<br />
      Kanha chịu khổ thọ,</em></p>
      <p><em>2. Dựng lên giữa biển cả,<br />
      Cung điện trải nhiều kiếp,<br />
      Bằng ngọc chói lưu ly,<br />
      Huy hoàng cùng chiếu diệu.<br />
      Tiên nữ múa tại đây,<br />
      Trang sức màu dị biệt.</em></p>
      <p><em>Tỷ-kheo đệ tử Phật,<br />
      Hiểu biết rõ như vậy.<br />
      Vì Ngươi đánh Tỷ-kheo,<br />
      Kanha chịu khổ Thọ,</em></p>
      <p><em>3. Ai Thế Tôn khuyến khích,<br />
      Được chư Tăng chứng kiến,<br />
      Với ngón chân rung chuyển,<br />
      Lâu đài Vijayanta!</em></p>
      <p><em>Tỷ-kheo đệ tử Phật,<br />
      Hiểu biết rõ như vậy.<br />
      Vì Ngươi đánh Tỷ-kheo,<br />
      Kanha chịu khổ thọ,</em></p>
      <p><em>4. Với ngón chân rung chuyển<br />
      Lâu đài Vijayanta?<br />
      Đầy đủ thần thông lực,<br />
      Chư thiên cũng hoảng sợ.</em></p>
      <p><em>Tỷ-kheo đệ tử Phật,<br />
      Hiểu biết rõ như vậy.<br />
      Vì Ngươi đánh Tỷ-kheo,<br />
      Kanha chịu khổ thọ,!</em></p>
      <p><em>5. Ai hỏi vị Sakka,<br />
      Tại lầu Vijayanta,<br />
      Hiền giả, Người có biết,<br />
      Chứng ái tận giải thoát?<br />
      Sakka đã chân thành,<br />
      Trả lời câu được hỏi.</em></p>
      <p><em>Tỷ-kheo đệ tử Phật,<br />
      Hiểu biết rõ như vậy.<br />
      Vì Ngươi đánh Tỷ-kheo,<br />
      Kanha chịu khổ thọ,</em></p>
      <p><em>6. Ai từng hỏi Phạm thiên,<br />
      Tại hội chúng Thiện pháp,<br />
      Hiền giả nay vẫn chấp,<br />
      Các tà kiến thuở xưa,<br />
      Có thấy cảnh huy hoàng,<br />
      Phạm thiên cảnh Thiên giới?<br />
      Brahmà đã chân thành,<br />
      Tiếp tục đáp câu hỏi:<br />
      Tôn giả, tôi không chấp,<br />
      Các tà kiến thuở xưa!<br />
      Tôi thấy sự huy hoàng,<br />
      Phạm thiên cảnh Thiên ơi!<br />
      Sao nay tôi nói được,<br />
      Tôi thường hằng thường tại?</em></p>
      <p><em>Tỷ-kheo đệ tử Phật,<br />
      Hiểu biết rõ như vậy.<br />
      Vì Ngươi đánh Tỷ-kheo,<br />
      Kanha chịu khổ thọ!</em></p>
      <p><em>7. Ai với sự giải thoát,<br />
      Cảm xúc Cao sơn đảnh,<br />
      Rừng Đông Videha,<br />
      Và người nằm trên đất,</em></p>
      <p><em>Tỷ-kheo đệ tử Phật,<br />
      Hiểu biết rõ như vậy.<br />
      Vì Ngươi đánh Tỷ-kheo,<br />
      Kanha chịu khổ thọ.</em></p>
      <p><em>8. Thật sự lửa không nghĩ:<br />
      "Ta đốt cháy kẻ ngu",<br />
      Kẻ ngu đột kích lửa,<br />
      Tự mình bị thiêu cháy.<br />
      Cũng vậy, này Ác ma,<br />
      Ngươi đột kích Như Lai.</em></p>
      <p><em>Tự mình đốt cháy mình<br />
      Như kẻ ngu chạm lửa,<br />
      Ác ma tạo ác nghiệp,<br />
      Do nhiễu hại Như Lai,<br />
      Ngươi nghĩ chăng, Ác ma,<br />
      "Ác quả không đến ta".<br />
      Điều ác Ác ma làm,<br />
      Chất chứa đã lâu rồi,<br />
      Ác ma, hãy tránh Phật,<br />
      Chớ vọng tưởng Tỷ-kheo!</em></p>
      <p><em>Tỷ-kheo chống Ác ma,<br />
      Tại rừng Bhesakala,<br />
      Vị Dạ xoa, thất vọng,<br />
      Biến mất tại chỗ ấy.</em></p>
    </blockquote>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-kinh-trung-bo-tap-1-kinh-50-hang-ma',
  slug: 'kinh-50-hang-ma',
  title: '50. Kinh Hàng Ma',
  type: 'article',
  status: 'published',
  order: 10,
  createdAt: '2026-12-21',
  updatedAt: '2026-12-21',
  learningMethods: [
    {
      type: 'reading',
      label: 'Bản đọc',
      icon: 'mdi:book-open-page-variant',
      readingContent,
    },
  ],
}

export default lesson
