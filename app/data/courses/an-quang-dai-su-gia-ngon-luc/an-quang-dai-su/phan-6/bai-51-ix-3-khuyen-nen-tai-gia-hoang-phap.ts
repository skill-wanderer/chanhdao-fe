import type { Lesson, QuizQuestion } from '~/types/course'

const lessonMaterialUrl = (file: string): string => {
  const base = 'https://raw.githubusercontent.com/skill-wanderer/chanhdao-material/main/an-quang-dai-su-gia-ngon-luc/8.khuyen-nhu-cac-thien-tin-tai-gia/3.khuyen-nen-tai-gia-hoang-phap'
  return `${base}/${encodeURIComponent(file)}`
}

const readingContent = `
<div class="prose-content">
  <section class="space-y-8">
    <header class="mb-2">
      <h2 class="!mt-0">3. Khuyên nên tại gia hoằng pháp</h2>
    </header>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8 first-of-type:border-t-0 first-of-type:pt-0">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Như Lai thuyết pháp hằng thuận chúng sanh. Gặp cha nói Từ, gặp con nói Hiếu, ngoài tận hết luân thường, trong tiêu trừ tình lự. Nếu như khôi phục được chân tâm vốn có thì gọi là Phật đệ tử, chứ nào có phải vì đầu tóc mà luận đâu!</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Huống nữa, quý hương (làng) tuốt trong núi sâu, người biết pháp ít ỏi. Kẻ cao minh vì chẳng thông ngôn ngữ nên đều chẳng đến đấy. Hãy cậy vào lòng thành ấy, kiệt lực học đạo, tu hiếu đễ, ngõ hầu cảm hóa xóm giềng. Trai giới thành lập, giết trộm dâm liền tiêu.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Nghiên cứu kinh luận Tịnh Độ ắt hiểu yếu đạo xuất thế. Thọ trì An Sĩ Toàn Thư sẽ hiểu khuôn mẫu tốt lành khiến cuộc đời thuần dịu. Dùng pháp môn Tịnh Độ khuyên dụ cha mẹ, dùng pháp môn Tịnh Độ dạy con và người thân bè bạn, chính là vì sanh tử đại sự đau đáu lo cho thân sau.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Chẳng cần phải chọn riêng một nơi mà gia đình liền thành đạo tràng, cha mẹ, anh em, vợ con, bằng hữu, thân thích, người quen biết đều thành pháp quyến. Tự hành, dạy người, miệng khuyên, thân siêng gắng khiến cho mọi người cùng quy hướng Tịnh Độ, đều thoát khổ luân, đáng gọi là bậc cao tăng còn để tóc, là đệ tử Phật tại gia vậy!</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Hai vị lệnh thân hiện còn sống thì hãy nên dùng những cảm ứng, sự tích của pháp môn Tịnh Độ để thường giảng nói khiến họ phát tâm hoan hỷ, tin nhận phụng hành. Nếu chẳng coi đấy là hiếu, dù có tận sức làm hết những điều thế gian coi là hiếu, rốt cuộc có ích lợi gì cho cha mẹ đâu? Vua Đại Vũ là đại thánh nhân, vẫn chẳng cứu được hồn [cha là] Cổn hóa thành Hoàng Nai (chữ Năng đọc thành Nai, có nghĩa là con ba ba có ba chân) sống trong Vũ Uyên. Thấy vậy chẳng nên kinh sợ, tỉnh ngộ mong dẫn dắt thần thức cha mẹ cao dự hải hội, thân cận Di Đà hòng chứng được vô lượng quang thọ vốn có sẵn trong tâm ư?</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Cư sĩ Chí Liên dù giỏi khổ hạnh, nhưng chỉ e với tông chỉ Tịnh Độ vẫn còn có điều chẳng biết, hoặc có tâm cầu chuyển nữ thân hoặc mong sanh vào chốn an vui trong đường trời người nên chẳng thể buông xuống triệt để được, đến nỗi vô biên lợi ích bị mất cả vào điều vui thế gian nhỏ nhặt. Phải nên thường giảng nói khiến cho bà ấy chí hướng quyết định. Khuyên một chúng sanh vãng sanh Tịnh Độ chính là thành tựu cho một chúng sanh thành Phật. Thành Phật rồi ắt độ vô lượng chúng sanh, công ấy bắt đầu từ ta, công đức lợi ích ấy há nghĩ bàn nổi chăng?</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Tự mình đã tu Tịnh Độ, lại còn phải đem pháp môn này bảo khắp với mọi người: anh em, thê thiếp, con cái, bảo họ [các người] lẽ nào chẳng chịu phát tâm, đành bỏ mất lợi ích lớn lao này ư? Nếu thiên tánh của họ gần với pháp môn này thì còn gì tốt hơn! Nếu tánh họ hơi xa, giồi mài mãi<sup class="ml-0.5 text-xs font-semibold text-brand-accent">56</sup> cũng sẽ nhiễm từ từ, dù xa cũng thành gần. Đấy đáng gọi là lòng yêu mến sâu xa, đáng gọi là lòng từ rộng lớn. Bỏ tấm lòng từ ái này chỉ đáng gọi là hữu danh vô thật!</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Thái phu nhân niên kỷ đã tám mươi ba, phải thường khuyến dụ bà tín nguyện niệm Phật. Nếu bảo bà suốt ngày niệm Phật chỉ e bà làm không nổi. Trước đây đã toan lập cách trợ niệm ngay khi còn sống, nhưng nghĩ chưa ra. [Đến khi] Trấn Thủ Sứ Vương Duyệt Sơn đưa mẹ lên thăm núi, [tôi thấy] quyến thuộc của ông ta rất đông bèn tìm ra một cách trợ niệm rất tuyệt diệu, đã trình bày sơ lược với ông ta, nay sẽ thưa cùng các hạ. Dù các hạ chẳng thực hành được cũng chẳng đến nỗi coi thường bỏ qua, đó cũng là đạo tự lợi lợi tha vậy.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Trong quyến thuộc của các hạ, các ông con trai ai nấy đều có chức nghiệp, cố nhiên khó thể luôn luôn làm được. Nhưng các bà con dâu thì vô sự thanh nhàn, những kẻ hầu gái như các bà vú v.v... ắt chẳng có việc gì quan trọng, ông nên bảo họ căn theo đồng hồ suốt ngày ở quanh thái phu nhân lớn tiếng niệm Phật chừng nửa giờ. Hết lượt bèn đổi phiên, cả ngày chẳng dứt tiếng niệm Phật.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Thái phu nhân nếu niệm theo được thì càng tốt; bằng không thì chỉ nhiếp tâm lắng nghe suốt ngày, thường chẳng lìa Phật. Các người khác cũng chẳng mất sức, bởi lẽ cả ngày bất quá chỉ phải niệm một lượt hay hai lượt, nhưng thời gian cách khoảng giữa hai lượt cũng khá dài. Bọn họ không có chuyện gì quan trọng, bèn nhờ đấy mà dốc tận lòng hiếu, gieo thiện căn; ngay đến bọn hầu gái cũng nhờ vào nhân này, gieo duyên xuất ly sanh tử.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Từ nay trở đi, lấy cách này làm lệ thường; dù thái phu nhân tuổi thọ quá cao cũng chẳng được nửa chừng bỏ dở. Pháp này lợi ích chẳng thể nghĩ bàn. Phàm ai có tín tâm muốn thành tựu đạo nghiệp vãng sanh cho cha mẹ thì hãy nên khuyên họ làm theo cách này.</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Mẹ ông tuổi cao nhưng với pháp môn Tịnh Độ chưa thể hiểu đúng, tu trì, hãy thường nói với mẹ về nỗi khổ luân hồi trong sáu đường, sự vui trong thế giới Cực Lạc. Người sanh trong thế gian siêu thăng cực khó, đọa lạc cực dễ. Nếu chẳng vãng sanh Tây Phương, đừng nói là nhân đạo chẳng đáng nương cậy, dù sanh lên trời phước thọ thật lâu, một khi phước lực đã tận vẫn phải đọa lạc trong nhân gian như cũ và phải thọ khổ trong tam đồ ác đạo. Nếu chẳng biết Phật pháp thì chẳng biết làm sao được; còn như nay đã hiểu đại lược Phật pháp, há đành nhường mối đại lợi ích này cho người khác, tự mình cam tâm luân hồi trong lục đạo, thoạt ra thoạt vào, vĩnh viễn không có ngày giải thoát ư? Cứ nói như vậy, may ra mẹ sẽ phát khởi được túc thế thiện căn, tin nhận phụng hành.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Bồ Tát độ sanh tùy thuận cơ nghi, trước hết dùng dục để nhử, sau mới khiến cho nhập vào Phật trí. Ông cực lực tu hạnh hiếu đễ, lại đem pháp môn Tịnh Độ khuyên lơn, hướng dẫn quyến thuộc của mình và hết thảy những ai hữu duyên cùng làm người trong hội Liên Trì thì công đức rất lớn.</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Con hiếu thờ cha mẹ thì phải đặt cái gốc lên trước, đặt cái ngọn ra sau, nuôi thân cha mẹ, khai đạo tinh thần. Nếu chỉ biết báo bổ công lao, phụng dưỡng cho cha mẹ an nhàn, lập thân hành đạo để cha mẹ được vẻ vang, chẳng biết đem đạo thường trụ vô sanh, pháp niệm Phật vãng sanh để khuyên dụ cha mẹ tu trì, khiến cho cha mẹ lúc sống niệm Phật hiệu, chết đi sanh về cõi Phật, giã biệt nỗi khổ sanh tử hư huyễn, hưởng thường trụ chân lạc, phụng sự Di Đà, chen vai cùng hải chúng nghe viên âm, tam Hoặc trừ sạch, thấy diệu cảnh, viên minh tứ trí, chẳng lìa An Dưỡng, vào khắp mười phương thượng cầu hạ hóa, rộng làm Phật sự, triệt chứng Phật tánh vốn sẵn có trong tâm, làm thuyền từ độ khắp mọi người trong biển khổ.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Nếu vậy thì đúng là thấy nhỏ quên lớn, được gần bỏ xa, chính là kiến giải hạn hẹp của kẻ hèn, chẳng phải là tầm nhìn rộng lớn của bậc thông đạt. Nếu như ông có thể làm cho mẹ hiền cũng giống như mình, cũng như quyến thuộc cùng thoát Sa Bà, đồng sanh An Dưỡng, đồng chứng vô lượng quang thọ, đồng hưởng pháp lạc tịch quang, đồng làm pháp vương tử của Phật A Di Đà, đồng làm đại đạo sư của trời người thì mới là trọn hết tấm lòng hiếu tử, mới xứng với công cha mẹ nuôi dạy. Đấy mới đúng là hiếu từ nuôi dạy, chứ chẳng phải như thế gian nói hiếu từ nuôi dạy đâu!</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Hành đạo hiếu thì không còn gì lớn hơn được nữa, hết thảy các điều lành không gì chẳng thâu tóm, nhưng đạo hiếu có thế gian, xuất thế gian, lớn, nhỏ, bổn, tích sai khác.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Đạo hiếu thế gian là chăm nom, phụng dưỡng cho cha mẹ được yên ổn, đón trước ý khiến cha mẹ vui vẻ, cho đến lập thân hành đạo để dương danh hậu thế. Dù lớn nhỏ khác nhau nhưng đều là chuyện thuộc về mặt sắc thân; dẫu cho đại hiếu ngút trời, rốt cuộc chẳng ích lợi gì cho tâm tánh, sanh tử của cha mẹ cả! Đúng là chỉ uổng công đuổi theo cái ngọn, chẳng xét đến cái gốc. Huống hồ là sát sanh để dâng lên cha mẹ hay để cúng tế khiến cho cha mẹ càng bị oán thù kết chặt, mãi mãi phải đền trả chẳng ngơi ư?</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Đạo hiếu xuất thế gian, xét về mặt Tích cũng giống như thế gian chăm nom, phụng dưỡng... cho đến lập thân dương danh, nhưng cái gốc là khiến cho cha mẹ huân tu đại pháp của Như Lai. Cha mẹ còn sống thì khéo léo khuyên dụ sao cho cha mẹ ăn chay niệm Phật cầu sanh Tây Phương. Ăn chay ắt chẳng tạo sát nghiệp, vừa diệt được túc ương. Niệm Phật thì ngầm thông Phật trí, thầm hợp diệu đạo. Nếu quả thật tin sâu, nguyện thiết cầu sanh Tây Phương, ắt đến lúc lâm chung được Phật tiếp dẫn, gởi thân nơi chín phẩm sen. Từ đấy siêu phàm nhập thánh, liễu sanh thoát tử, mãi mãi xa lìa các khổ trong chốn Sa Bà, thường hưởng các sự vui trong chốn Cực Lạc. Cha mẹ đã khuất bèn thay cha mẹ dốc sức tu Tịnh nghiệp, chí thành hồi hướng cho cha mẹ. Nếu tâm thật sự chân thiết, cha mẹ sẽ được lợi ích; nếu chưa vãng sanh liền được vãng sanh. Nếu đã vãng sanh, phẩm sen sẽ cao thêm. Đã phát tâm được như thế thì sẽ tương ứng với bốn hoằng thệ nguyện, khế hợp Bồ Đề giác đạo; há đâu chỉ riêng cha mẹ được lợi ích mà công đức thiện căn, phẩm vị đài sen của chính mình cũng sẽ cao siêu thù thắng! Huống lại dùng chính thân mình thuyết pháp khiến cho khắp mọi đồng luân cùng phát lòng hiếu thuận. Đạo hiếu ấy mới là thật nghĩa rốt ráo, chẳng phải như thế gian chỉ mong lợi lạc cho sắc thân và đời này, bỏ qua tâm tánh và đời sau chẳng buồn bàn tới! Vì thế biết rằng đạo Phật lấy hiếu làm gốc. Do đó, kinh Phạm Võng dạy: “Hiếu thuận với cha mẹ, sư tăng, Tam Bảo. Hiếu thuận là pháp chí đạo. Hiếu gọi là Giới”’.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Lại như trong các giới Giết - Trộm - Dâm - Dối, kinh đều nói phải sanh tâm từ bi, tâm hiếu thuận. Trong giới “Chẳng thực hành phóng sanh, cứu mạng”, kinh Phạm Võng dạy: “Hết thảy người nam là cha ta, hết thảy người nữ là mẹ ta, đời đời chẳng lúc nào ta chẳng sanh ra từ họ. Vì thế lục đạo chúng sanh đều là cha mẹ ta, giết chúng sanh để ăn thịt chính là giết cha mẹ mình”. Bởi thế mới nói đạo Hiếu của Phật giáo gồm khắp tứ sanh lục đạo từ vô thỉ trước đến tận vị lai sau, chẳng thể đem chuyện chỉ biết một đời một thân ra so sánh được. Biết vậy rồi mà chẳng kiêng giết phóng sanh, ăn chay niệm Phật thì làm sao trọn hết được đạo hiếu chí cực không chi hơn được nữa đây?</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Tự mình đã tu trì Tịnh nghiệp thì cũng phải nên dạy hết mọi người quen biết cùng tu Tịnh nghiệp. Nên dựa theo phần Phổ Khuyến Môn trong sách Long Thư Tịnh Độ khiến cho ai nấy tùy phần tùy sức gieo thiện căn chẳng thể nghĩ bàn này. Đã muốn đem pháp này dạy người thì nên dạy từ thân đến sơ, nỡ nào để thê thiếp, con cái chẳng được hưởng lợi ích này ư? Văn Vương nghiêm nhặt với vợ góa cho đến huynh đệ để giữ yên nhà cửa đất nước. Đạo tự hành, dạy người thế gian, xuất thế gian không pháp nào chẳng vậy!</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Tự mình cải ác tu thiện, nhất tâm niệm Phật; phàm hết thảy người thân đều là kẻ hữu duyên, cũng nên dạy họ pháp này. Với những người phản đối, hãy khởi tâm thương xót, đừng bắt buộc họ phải làm. Cứ đè đầu bò bắt gặm cỏ thì vạn vạn phần chẳng làm được! Nếu bảo: “Tôi nhất tâm niệm Phật, các sự chẳng bận tâm đến nữa” thì chẳng những là bị trở ngại nơi pháp thế gian, mà cũng chẳng hợp với Phật pháp. Làm đúng với địa vị thì mới nên.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Khuyên người niệm Phật tu hành dĩ nhiên là công đức bậc nhất, nhưng dưới đến vợ con, trên lên cha mẹ, ông bà đều phải nên khuyên nhủ. Nếu chẳng thể khéo léo dùng phương tiện khuyên nhủ gia đình, khiến cho quyến thuộc mình cùng được hưởng lợi ích chẳng thể nghĩ bàn liễu thoát sanh tử ngay trong đời này thì chính là bỏ gốc theo ngọn, chỉ biết lợi người ngoài mà chẳng biết làm lợi cho người thân, có nên chăng?</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Với những người trong nhà, vào những khi nhàn hạ vô sự, hãy dùng lời lẽ khúc chiết, uyển chuyển tỏ bày tận lý khiến tâm người nghe biết được lẽ phải trái, nên, không nên; vô hình trung ắt sẽ khiến cho tâm thức người nghe được mài giũa giần, nhiễm dần mà chuyển biến.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Còn như khi cái tánh ngu bướng, ngạo nghễ của người ấy trỗi dậy, nếu thấy đối trị được thì hãy dùng những danh ngôn chí lý để ôn hòa bình tĩnh đối trị. Nếu không được thì cứ mặc kệ, đừng động đến kẻ ấy nữa, đợi khi kẻ ấy hết nóng, lại ôn hòa, bình tĩnh cùng kẻ ấy bàn luận khúc nhôi, lâu dần kẻ ấy cũng bị cảm hóa. Trọn chẳng nên dùng đến những phương cách bắt buộc, mạnh mẽ, dữ dội...</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Nay là lúc pháp nhược ma cường, muốn hộ trì Phật pháp thì ở ngoài đời dễ hơn, làm Tăng sẽ khó. Nếu các hạ nghiêm trì năm giới, chuyên niệm Di Đà, khắc kỷ, giữ lễ, lời nói tương xứng hành vi, sau đấy lại rộng khuyến hóa, chỉ dạy nhằm lợi khắp quần sanh, đừng cậy mình làm thầy mà tự cao, chẳng được nhận tiền tài để hưởng thọ. Ở nhà thì dạy cho cả nhà, ra đại chúng bèn vì đại chúng trình bày rõ khiến ai nấy đều ngưỡng mộ đức mà tin theo lời mình. Đấy gọi là thân đã chánh thì chẳng ra lệnh mà người hành theo, lấy thân mình làm gương, hễ gió thổi qua là cỏ phải rạp xuống.</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Tôi hay viết câu liễn như sau:</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Xả Tây Phương tiệp kính, cửu giới chúng sanh thượng hà dĩ viên thành Phật đạo?<br />
      Ly Tịnh Độ pháp môn, thập phương chư Phật bất năng phổ lợi quần manh.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">(Bỏ đường tắt Tây Phương, cửu giới chúng sanh dùng chi viên thành Phật đạo?<br />
      Rời pháp môn Tịnh Độ, mười phương chẳng thể lợi khắp quần manh)</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Các hạ hãy khởi phát đại dũng mãnh, phát đại tinh tấn gánh vác pháp này. Dùng những ngôn luận hoằng dương Tịnh Độ xứng với căn cơ của cổ nhân để bảo ban làng xóm, sống trong trần lao chẳng nhiễm, tu Chân ngay trong cõi Tục thì mới hợp với ý nghĩa “viên dung, vượt thoát khỏi danh và mạng” vậy.</p>
    </div>
    <div class="my-10 flex items-center justify-center gap-4" aria-hidden="true"><span class="h-px w-20 bg-gradient-to-r from-transparent to-brand-primary"></span><span class="text-xl text-brand-primary">❀</span><span class="h-px w-20 bg-gradient-to-l from-transparent to-brand-primary"></span></div>
    <h3 class="!mt-10 !mb-3">Chú thích:</h3>
    <div class="space-y-2 rounded-xl bg-surface-card px-5 py-4 text-base leading-7 text-text-secondary">
      <p class="!mb-0 text-justify"><sup class="mr-0.5 text-xs font-semibold text-brand-accent">56</sup>. Ý nói khuyên nhủ, khuyến dụ dần dần.</p>
    </div>
  </section>
</div>
`

const questions: QuizQuestion[] = [
  {
    question: "Theo nội dung bài viết, lý do chính khiến một người tu tại gia hoàn toàn có thể được coi là \"bậc cao tăng còn để tóc, là đệ tử Phật tại gia\" là gì?",
    options: {
      a: "Vì họ kiệt lực học đạo bằng cách rời bỏ gia đình, lên núi sâu nghiên cứu kinh luận cùng các vị cao minh.",
      b: "Vì họ giữ giới nghiêm ngặt nhưng từ chối việc khuyên bảo quyến thuộc để tránh gây trở ngại cho đạo nghiệp cá nhân.",
      c: "Vì họ biết dùng pháp môn Tịnh Độ tự hành dạy người, biến gia đình thành đạo tràng và khuyên dụ quyến thuộc cùng quy hướng Tịnh Độ.",
      d: "Vì họ tích lũy được nhiều tài bảo và danh vọng thế gian nhờ sống trong trần lao mà không bị nhiễm ô.",
    },
    answer: "c",
  },
  {
    question: "Điển tích Vua Đại Vũ không cứu được thần thức của cha (Cổn) hóa thành Hoàng Nai sống trong Vũ Uyên được tác giả dẫn ra nhằm minh họa cho điều gì?",
    options: {
      a: "Lực cảm ứng kỳ diệu của việc trợ niệm khi con cái dốc lòng niệm Phật cho cha mẹ lúc lâm chung.",
      b: "Sự bất lực của đạo hiếu thế gian dẫu tận sức làm cũng không giúp thần thức cha mẹ thoát khỏi cảnh khổ sanh tử.",
      c: "Tai hại của việc sát sanh cúng tế khiến cha mẹ bị đọa lạc vào đường tam đồ ác đạo.",
      d: "Việc cúng tế cha mẹ không đúng nghi thức sẽ làm thần thức cha mẹ biến thành loài thủy sinh ba chân.",
    },
    answer: "b",
  },
  {
    question: "Phương pháp trợ niệm niệm Phật cho Thái phu nhân (83 tuổi) do tác giả đề xuất được thiết lập như thế nào để vừa duy trì tiếng niệm Phật cả ngày vừa không làm người thân kiệt sức?",
    options: {
      a: "Yêu cầu Thái phu nhân tự mình gắng sức niệm Phật liên tục theo đồng hồ suốt cả ngày đêm không nghỉ.",
      b: "Phân chia các bà con dâu và hầu gái thanh nhàn luân phiên nhau niệm Phật lớn tiếng chừng nửa giờ mỗi lượt theo đồng hồ.",
      c: "Mỗi ngày chỉ cần tập trung niệm Phật một lượt duy nhất vào buổi sáng rồi để Thái phu nhân nghỉ ngơi.",
      d: "Thỉnh các vị Tăng sĩ từ trên núi xuống chia ca niệm Phật lớn tiếng quanh giường Thái phu nhân.",
    },
    answer: "b",
  },
  {
    question: "Theo bài viết, những hành động nào dưới đây thể hiện đúng tinh thần \"đạo hiếu xuất thế gian\"?",
    options: {
      a: "Sát sanh các loài vật bổ dưỡng để dâng lên phụng dưỡng cha mẹ an hưởng tuổi già.",
      b: "Thay cha mẹ đã khuất dốc sức tu Tịnh nghiệp và chí thành hồi hướng cho cha mẹ.",
      c: "Khéo léo khuyên dụ cha mẹ ăn chay, niệm Phật cầu sanh Tây Phương Cực Lạc.",
      d: "Lập thân hành đạo để dương danh hậu thế, giúp danh tiếng cha mẹ được vẻ vang với đời.",
    },
    answer: ["b", "c"],
  },
  {
    question: "Đoạn văn trích dẫn kinh Phạm Võng để khẳng định mối quan hệ giữa Giới luật và Đạo hiếu như thế nào?",
    options: {
      a: "Giết hại chúng sanh làm thức ăn được coi là hành vi hiếu thuận nếu mục đích là nuôi dưỡng cha mẹ hiện tại.",
      b: "Giới luật chỉ dành cho người xuất gia, còn người tại gia chỉ cần thực hành đạo hiếu thế gian là đủ.",
      c: "Đạo hiếu chỉ bắt đầu có hiệu lực khi một người thọ trì An Sĩ Toàn Thư và Long Thư Tịnh Độ.",
      d: "Hiếu thuận là pháp chí đạo và hiếu thuận được gọi là Giới; lục đạo chúng sanh đều từng là cha mẹ ta.",
    },
    answer: "d",
  },
  {
    question: "Khi người trong nhà có tính khí ngu bướng, ngạo nghễ hoặc phản đối việc tu hành Tịnh Độ, tác giả khuyên nên ứng xử như thế nào?",
    options: {
      a: "Vào những khi nhàn hạ, dùng lời lẽ khúc chiết, uyển chuyển tỏ bày để tâm thức họ được nhiễm dần và mài giũa.",
      b: "Lúc tánh ngạo nghễ của họ trỗi dậy mà không đối trị được thì cứ mặc kệ, đợi khi họ hết nóng mới ôn hòa bàn luận.",
      c: "Khởi tâm thương xót đối với người phản đối và không bắt buộc họ phải làm theo ngay.",
      d: "Áp dụng các phương cách bắt buộc, mạnh mẽ và dữ dội để ép họ tu trì ngay lập tức.",
    },
    answer: ["a", "b", "c"],
  },
  {
    question: "Trong bối cảnh \"pháp nhược ma cường\", bài viết đưa ra lời khuyên nào đối với người cư sĩ để hộ trì Phật pháp một cách hiệu quả nhất?",
    options: {
      a: "Nghiêm trì năm giới, chuyên niệm Di Đà, lấy thân làm gương (thân giáo), ở nhà dạy người nhà, ra ngoài rộng khuyến hóa mà không nhận tiền tài cúng dưỡng.",
      b: "Từ bỏ đời sống trần lao, lên núi sâu ẩn dật để tránh sự quấy nhiễu của ma quân.",
      c: "Nhanh chóng xuất gia làm Tăng để dễ dàng hoằng pháp và thâu nhận tiền tài nhằm xây dựng chùa chiền.",
      d: "Chỉ tập trung tu niệm cho riêng mình, tuyệt đối không bàn luận Phật pháp với người xung quanh.",
    },
    answer: "a",
  },
  {
    question: "Theo tác giả, cuốn sách nào nên được thọ trì để hiểu rõ \"khuôn mẫu tốt lành khiến cuộc đời thuần dịu\"?",
    options: {
      a: "An Sĩ Toàn Thư",
      b: "Long Thư Tịnh Độ",
      c: "Kinh Tịnh Độ Nghiên Cứu",
      d: "Kinh Phạm Võng",
    },
    answer: "a",
  },
  {
    question: "Ý nghĩa của câu liễn \"Xả Tây Phương tiệp kính, cửu giới chúng sanh thượng hà dĩ viên thành Phật đạo? Ly Tịnh Độ pháp môn, thập phương chư Phật bất năng phổ lợi quần manh\" được thể hiện qua những điểm nào?",
    options: {
      a: "Pháp môn Tây Phương Tịnh Độ là con đường tắt (tiệp kính) để chúng sanh trong cửu giới viên thành Phật đạo.",
      b: "Người tu hành phải bỏ cõi tục vào núi sâu cạo tóc mới có thể hoằng dương được diệu pháp này.",
      c: "Chúng sanh chỉ cần niệm Phật mà không cần phải tu hiếu đễ hay phụng dưỡng cha mẹ.",
      d: "Pháp môn Tịnh Độ là phương tiện thiết yếu để mười phương chư Phật phổ độ và mang lại lợi ích rộng khắp cho chúng sanh.",
    },
    answer: ["a", "d"],
  },
  {
    question: "Vì sao tác giả lại khuyên nên giảng giải cho cha mẹ hiểu về sự nguy hiểm của việc cầu phước báu sanh lên cõi trời?",
    options: {
      a: "Vì phước trời dẫu thọ lâu dài nhưng khi phước lực đã tận vẫn phải đọa lạc nhân gian và chịu khổ trong tam đồ ác đạo.",
      b: "Vì người sanh trong thế gian siêu thăng cõi trời rất dễ dàng nên không cần phải nỗ lực cầu vãng sanh.",
      c: "Vì sanh lên cõi trời sẽ khiến người tu mất đi cơ hội chuyển đổi nữ thân thành nam thân.",
      d: "Vì cõi trời là nơi dành riêng cho các bậc đại thánh nhân như Vua Đại Vũ nghỉ ngơi.",
    },
    answer: "a",
  },
]

const lesson: Lesson = {
  id: 'lesson-an-quang-dai-su-gia-ngon-luc-bai-51-ix-3-khuyen-nen-tai-gia-hoang-phap',
  slug: 'bai-51-ix-3-khuyen-nen-tai-gia-hoang-phap',
  title: '3. Khuyên nên tại gia hoằng pháp',
  type: 'article',
  status: 'published',
  order: 4,
  learningMethods: [
    {
      type: 'reading',
      label: 'Bản đọc',
      icon: 'mdi:book-open-page-variant',
      infographicUrl: lessonMaterialUrl('Tại_Gia_Hoằng_Pháp_Tịnh_Độ.png'),
      readingContent,
    },
    {
      type: 'slide',
      label: 'Slide',
      icon: 'mdi:presentation',
      slideUrl: lessonMaterialUrl('Đạo_Tràng_Tại_Gia.pdf'),
    },
    {
      type: 'video',
      label: 'Video',
      icon: 'mdi:play-circle-outline',
      videoUrl: 'https://www.youtube.com/embed/hl--hVveTUs',
    },
    {
      type: 'audio',
      label: 'Audio',
      icon: 'mdi:headphones',
      audioEmbedUrl: 'https://open.spotify.com/embed/episode/4eMv9GMWdd8XOhydw4dt44?si=2n4kIPteSkudYiY0jQ-o9A',
    },
  ],
  quiz: {
    title: 'Câu hỏi ôn tập - Khuyên nên tại gia hoằng pháp',
    passPercentage: 70,
    questions,
  },
}

export default lesson
