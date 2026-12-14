import type { Lesson, QuizQuestion } from '~/types/course'

const lessonMaterialUrl = (file: string): string => {
  const base = 'https://raw.githubusercontent.com/skill-wanderer/chanhdao-material/main/an-quang-dai-su-gia-ngon-luc/8.khuyen-nhu-cac-thien-tin-tai-gia/4.khuyen-nen-song-trong-coi-tran-hoc-dao'
  return `${base}/${encodeURIComponent(file)}`
}

const readingContent = `
<div class="prose-content">
  <section class="space-y-8">
    <header class="mb-2">
      <h2 class="!mt-0">4. Khuyên nên sống trong cõi trần học đạo</h2>
    </header>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8 first-of-type:border-t-0 first-of-type:pt-0">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Niệm Phật dĩ nhiên quý tại chuyên nhất; nhưng cư sĩ trên có cha mẹ, dưới có vợ con, ngoài lo toan tính mong cầu giàu sướng, thật chẳng thích hợp [để xuất gia]. Đối với những việc bên trong cần nên làm thì hãy gắng sức làm, bất tất phải bỏ sạch hết thảy mới là tu hành. Nếu bỏ sạch hết thảy nhưng vẫn nuôi dưỡng cha mẹ, vợ con chẳng thiếu sót thì cũng được. Nếu không là trái với đạo hiếu, tuy bảo là tu hành nhưng lại trái nghịch với Phật pháp. Điều này chẳng thể chẳng biết.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Lại phải nên dùng những lợi ích của pháp môn Tịnh Độ để khuyên lơn cha mẹ, khiến họ niệm Phật cầu sanh Tây Phương. Nếu họ tin nhận phụng hành, lúc lâm chung nhất định được vãng sanh. Một phen được vãng sanh bèn siêu phàm nhập thánh, liễu sanh thoát tử, cao dự hải hội, thân cận Di Đà thẳng cho đến khi thành Phật mới thôi. Đạo hiếu thế gian sao sánh bằng được!</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Nếu lại còn có thể đem điều ấy bảo ban cho khắp mọi người biết khiến cho cha mẹ người nào cũng đều được vãng sanh thì công đức giáo hóa quy về mình, khiến cho phẩm vị liên đài của cha mẹ và của mình đều được tăng cao. Kinh Thi chép: “Hiếu tử bất quỹ, vĩnh tứ nhĩ loại” (con hiếu chẳng thiếu thốn, [trời] luôn ban thưởng cho các ngươi). Muốn hiếu với cha mẹ, hãy nên suy nghĩ sâu xa rồi tận lực thực hành.</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Hoàn cảnh của mỗi người vạn phần chẳng giống nhau; xét đến hoàn cảnh của ông, thật sự là ở tại gia có lợi ích lớn hơn, nếu xuất gia chỉ được lợi ích nhỏ. Ông nhờ tổ nghiệp tạm sanh sống được, trên còn mẹ già để thờ, giữa có anh em để nhờ cậy, trong nhà có vợ hiền, dưới gối chưa có con cái gì. Bác cả nhà ông hơi tin Phật pháp, chú ba, chú tư cũng chẳng chống đối đạo pháp chi lắm, ông ở nhà dốc sức tu tịnh nghiệp cũng có thể hướng dẫn bà cụ phát lòng tin niệm Phật, cầu được liễu thoát, lại cũng có thể giúp anh em ở ngoài lo liệu việc nhà, cũng như xướng xuất vợ con, em dâu v.v... cùng tu Tịnh nghiệp để làm kế sách cùng thoát luân hồi.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Ngoài ra còn tùy duyên khai thị, hướng dẫn xóm giềng, thân thích. Vậy thì nhà mình biến thành đạo tràng, mọi người: thân mẫu, anh, em, vợ, con, cháu, xóm giềng, bằng hữu đều thành pháp quyến; tùy sức tùy phần, thân làm, miệng khuyên, khiến cho cả miền Vĩnh Gia, những kẻ lạc đường, những người thuộc tà kiến chủng tánh đều được nạp vào lò luyện pháp môn Tịnh Độ viên đốn chí cực lớn lao, luyện thành pháp khí, cùng tu tịnh nghiệp, tương lai cùng ngự Liên Bang, cùng chứng Bồ Đề. [Lợi ích như thế] vẫn thua việc ông xuất gia làm tăng, bỏ mẹ đi xa, khiến người nhà hờn oán thiếu người nương dựa, mẹ ôm lòng phiền con hay sao?</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Vả nữa, tất cả những kẻ chẳng hiểu đạo lý đến nơi đến chốn ắt sẽ trở mặt chê Phật pháp trái nghịch thế đạo, lầm lạc hủy báng, khiến cho bọn họ tạo khẩu nghiệp phải đọa ác đạo, chưa thấy ích gì mà trước đã tạo nên sự tổn hại lớn lao vậy. Huống chi mẹ ông đã chẳng bằng lòng, há chẳng nên tuân theo ý mẹ, vẫn cứ ôm ấp tấm lòng đó ư? Nếu mẹ ông chẳng chấp thuận cho ông tu hành thì xuất gia còn chấp nhận được, nay mẹ ông hoan hỷ cho ông tu hành, sao lại muốn bỏ mẹ để tu hành?</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Trong Phật pháp, lục độ vạn hạnh, các thứ công nghiệp đều vì lợi ích chúng sanh. Ông không xuất gia ắt sẽ lợi ích rất lớn cho mẹ. Chỉ riêng một lẽ đó đã rất nên thuận theo lòng mẹ, cứ ở nhà học đạo khiến mẹ quen thấy, chẳng mong mẹ tin tưởng mà tự nhiên mẹ tin tưởng, không công đức nào lớn hơn; huống hồ nào phải chỉ lợi ích riêng cho một mình mẹ ông thôi đâu!</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Thêm nữa, mẹ không bằng lòng cho xuất gia thì đừng nghĩ tới chuyện ấy nữa. Bởi lẽ trong giới luật nhà Phật, cha mẹ chẳng cho phép xuất gia, cứ tự ý mình đi xuất gia, nhà chùa sẽ chẳng cho phép xuống tóc và thọ giới v.v... Không vậy, cả thầy lẫn trò đều mắc tội!</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Hiện tại mọi ngăn cấm đều rỡ bỏ cả, người tại gia nghiên cứu, tu tập nhiều như rừng, người được lợi ích sanh Tây Phương cũng thường thấy, cần gì phải xuất gia bỏ cha mẹ? Chuyện ấy Quang tôi tuyệt đối chẳng tán thành. Căn cứ trên thực tế mà nói, trong hiện tại tu tại gia tốt hơn. Vì sao vậy? Vì đối với hết thảy đều vô ngại. So với người tại gia, người xuất gia bị chướng ngại nhiều hơn; bởi thế, nếu không phải là người phát tâm chân thật, ắt sẽ thành phường hạ lưu, vô ích đối với Phật pháp, nhục lây đến Phật.</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Nếu muốn xuất thế thì chẳng cần gì phải tách ra ở riêng, chỉ y theo ngôn giáo của Phật, đối trị phiền não tập khí sao cho hết sạch mới thôi. Tuy thân trong cảnh tục, chẳng ngại gì đoạn Hoặc chứng Chân, liễu sanh thoát tử tiến đến Phật Quả. Như cư sĩ Duy Ma bên Tây Thiên và các vị Phó Đại Sĩ, Lý Trưởng Giả, Bàng Cư Sĩ v.v... trong cõi này. Nếu tự lực chẳng đủ, đã có pháp cậy nhờ Phật từ lực vãng sanh Tây Phương để nương tựa. Há phải đâu ai nấy đều phải bỏ tục xuất gia mới đúng là đệ tử Phật ư?</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Cư trần học đạo, tu chân ngay trong cõi tục thì bậc đạt nhân danh sĩ hay kẻ ngu phu, ngu phụ đều làm được cả. Gắng sức tu trì, với những thứ hệ lụy của đời tại gia hãy tưởng như bóng gậy, tiếng hét<sup class="ml-0.5 text-xs font-semibold text-brand-accent">57</sup> phải đương đầu, hằng sanh tâm nhàm lìa, luôn sanh chí vui thích<sup class="ml-0.5 text-xs font-semibold text-brand-accent">58</sup> , lấy bệnh làm thuốc, biến tắc thành thông, trên chẳng khiến cao đường<sup class="ml-0.5 text-xs font-semibold text-brand-accent">59</sup> buồn bã, dưới là vợ con chẳng mất nơi nhờ cậy, lại còn khiến cho hết thảy những ai thấy biết nhờ đó sẽ tăng trưởng lòng tin trong sạch, còn gì vui hơn!</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Người sống trong thế gian chẳng thể không làm gì cả, chỉ nên trọn hết bổn phận, chẳng dòm dõi chi đến chuyện ngoài bổn phận. Sĩ, nông, công, thương, ai nấy chăm lo nghề mình làm cái gốc để nuôi thân, nuôi gia đình, tùy phận, tùy lực, quyết chí cầu sanh Tây Phương. Nếu có sức thì với việc lành sẽ bỏ của, hoặc giúp lời nói để tán trợ. Nếu không, phát tâm tùy hỷ cũng thành công đức, dùng đấy để vun bồi ruộng phước làm trợ hạnh vãng sanh. Như thuận nước căng buồm, lại thêm chèo lái đến được bến bờ, chẳng sướng lắm ư?</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Nếu là bậc đại thông gia thì Thiền - Tịnh song tu, nhưng phải lấy Tịnh Độ làm chủ. Nếu là người căn cơ trung bình thì cũng chẳng cần phải xem khắp kinh sâu luận rộng, chỉ cốt sao chẳng làm các điều ác, vâng làm các điều thiện, nhất tâm niệm Phật cầu sanh Tây Phương là được. Người ấy chẳng buông bỏ gia nghiệp mà vẫn kiêm tu pháp xuất thế.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Tuy tựa hồ là cách tu tầm thường không gì lạ lùng cả, nhưng lợi ích chẳng thể nghĩ bàn. Bởi lẽ, ngu phu, ngu phụ cắm cúi niệm Phật là đã ngầm thông Phật trí, thầm hợp diệu đạo. So ra, lợi ích nhiều hơn hẳn bậc đại thông gia suy lường, phỏng đoán, cứ suốt ngày vắt óc phân biệt. Bởi thế, ngu phu, ngu phụ niệm Phật dễ được lợi ích, bậc đại thông gia nếu toàn thân buông xuống được hết sẽ dễ được lợi ích, chứ nếu cứ suy dò nghĩa lý sẽ chẳng được lợi ích; trái lại còn thành bệnh, chưa đắc bảo là đắc, có kẻ trở thành cuồng dại nữa.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Một pháp tham thiền, con người hiện tại chẳng nên học; dù có học cũng chỉ thành văn tự tri kiến<sup class="ml-0.5 text-xs font-semibold text-brand-accent">60</sup> , quyết chẳng thể đốn minh tự tâm, tự thấy tự tánh. Vì sao vậy? Một là thiếu thiện tri thức chỉ dạy, quyết trạch; hai là người học chẳng hiểu căn cội của Thiền. Mang tiếng tham thiền nhưng thật ra là hiểu lầm.</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Đối với việc thọ giới, nếu thiện nam tử xuất gia làm tăng thì phải vào chùa tập tành oai nghi mới biết quy củ chốn tùng lâm. Giữ đúng oai nghi của Tăng thì du phương hành cước<sup class="ml-0.5 text-xs font-semibold text-brand-accent">61</sup> trọn chẳng trở ngại gì. Nếu không, mười phương tùng lâm không trụ nơi nào được cả.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Nếu người nữ tại gia, cửa nhà khá giả, thân có thể tự làm chủ, đến chùa thọ giới cũng chẳng phải là không được. Còn nếu như gia cảnh cùng quẫn, cần gì phải làm vậy. Chỉ cần đối trước Phật, khẩn thiết chí thành sám hối tội nghiệp trong vòng bảy ngày, tự thệ thọ giới. Đến ngày thứ bảy, đối trước Phật xướng rằng: “Đệ tử con tên là... thề thọ năm giới, làm mãn phần ưu-bàdi (ưu-bà-di Hán dịch là Cận Sự Nữ, hàm nghĩa đã thọ năm giới, kham phụng sự Phật. Mãn Phần nghĩa là thọ trì trọn vẹn năm giới). Đến hết cuộc đời chẳng sát sanh, đến hết cuộc đời chẳng trộm cắp, đến hết cuộc đời chẳng dâm dục (nếu là gái có chồng thì nói “chẳng tà dâm”), đến hết cuộc đời chẳng nói dối, đến hết cuộc đời chẳng uống rượu”. Nói như vậy ba lần liền được đắc giới.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Nếu chí tâm thọ trì thì công đức chẳng hơn kém, đừng bảo tự thệ thọ trì là chẳng đúng pháp. Đấy là thánh huấn của đức Như Lai đã dạy trong kinh Phạm Võng.</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Tam Quy - Ngũ Giới là cửa ngõ ban đầu để vào Phật pháp; tu các pháp môn khác đều nương theo đây mà vào, huống hồ là pháp môn Tịnh Độ liễu sanh thoát tử giản dị nhất, chí viên, chí đốn chẳng thể nghĩ bàn ư? Chẳng cảnh tỉnh tam nghiệp, chẳng trì năm giới, còn chẳng có phần lại được thân người, huống chi là muốn được liên hoa hóa sanh, thân đầy đủ quang minh tướng hảo ư?</p>
    </div>
    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Vì hàng tại gia đệ tử lược giảng ý nghĩa của Tam Quy, Ngũ Giới, Thập Thiện:</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Thương thay, từ vô thỉ đến nay chúng sanh luân hồi sáu nẻo, không được cứu, không chỗ về nương, không nơi gởi gắm, như con côi mất cha, dường kẻ cùng quẫn nhà tan cửa nát, toàn là do phiền não ác nghiệp cảm thành quả khổ sanh tử ấy, mù lòa không huệ nhật, chẳng thể tự thoát khỏi. Đại Giác Thế Tôn thương xót, thị hiện sanh trong thế gian, vì chúng sanh thuyết pháp, dạy họ thọ Tam Quy để làm cái gốc bỏ tà về chánh, dạy họ trì Ngũ Giới hòng làm cái gốc đoạn ác tu thiện, dạy họ hành Thập Thiện để làm gốc rễ thanh tịnh ba nghiệp thân - khẩu - ý.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Từ đấy, chẳng làm các điều ác, vâng làm các điều thiện. Tam nghiệp đã được tịnh rồi mới hòng tuân tu đạo phẩm, ngõ hầu trái giác hợp trần, chuyển phàm thành thánh, đoạn gốc tham - sân - si, thành đại đạo Bồ Đề giới - định - huệ. Bởi thế, đức Phật giảng Tứ Đế, Thập Nhị Nhân Duyên, Lục Độ, ba mươi bảy phẩm trợ đạo v.v... vô lượng pháp môn. Lại muốn cho chúng sanh mau thoát sanh tử, chóng thành Phật đạo, đức Phật bèn dạy pháp môn Niệm Phật cầu sanh Tịnh Độ, khiến họ chẳng phí nhiều sức, hoàn tất được ngay trong đời này. Ôi! Ơn đức Thế Tôn thật là cùng cực, dù là cha mẹ hay trời đất cũng chẳng thể sánh ví được.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Bất Huệ (Tổ Ấn Quang tự xưng) thọ ân thật sâu, nhưng không cách nào báo được ân sâu. Nay các vị lầm nghe lời người, chẳng ngại xa xôi ngàn dặm đến đây, toan bái tôi làm thầy, nhưng tôi tự xét mình vô đức, ba bốn lượt khước từ, quý vị vẫn chẳng chịu nghe. Nay bất đắc dĩ, đem ý xuất thế thuyết pháp độ sanh của đức Như Lai bàn đại khái cùng quý vị, cũng như giải thích sơ lược về ý nghĩa của Tam Quy, Ngũ Giới, Thập Thiện và pháp môn Tịnh Độ ngõ hầu tất cả quý vị lãnh hội được, tất cả quý vị tuân thủ được, còn như từ Tứ Đế cho đến Ba Mươi Bảy Phẩm Trợ Đạo v.v... chẳng phải là những điều quý vị có thể hiểu thấu nên tôi lược đi không nhắc đến. Nếu quý vị y giáo phụng hành, chính là thờ Phật làm thầy, sá gì Bất Huệ! Nếu chẳng y giáo phụng hành là đã phụ ân Bất Huệ, huống chi là Phật ân!</p>
      <p class="!mb-0 font-semibold text-brand-accent">Tam Quy là:</p>
      <p class="!mb-0 pl-6 leading-8">- Một là quy y Phật.</p>
      <p class="!mb-0 pl-6 leading-8">- Hai là quy y Pháp.</p>
      <p class="!mb-0 pl-6 leading-8">- Ba là quy y Tăng.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Quy là quay theo, Y là nương tựa. Như người rớt xuống biển, chợt có thuyền đi đến, liền hướng về đó. Đấy là ý nghĩa “quay theo”; ngồi yên ổn trên thuyền là ý nghĩa “nương tựa”. Sanh tử là biển, Tam Bảo là thuyền; chúng sanh quy y liền lên bờ kia.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Đã quy y Phật bèn thờ Phật làm thầy, từ nay trở đi cho đến khi mạng chung, chẳng được quy y thiên ma, ngoại đạo, tà quỷ, tà thần. Đã quy Pháp bèn thờ Pháp làm thầy, từ nay trở đi cho đến khi mạng chung, chẳng được quy y kinh sách ngoại đạo. Đã quy y Tăng bèn thờ Tăng làm thầy, từ nay trở đi cho đến khi mạng chung, chẳng được quy y đồ chúng ngoại đạo.</p>
      <p class="!mb-0 font-semibold text-brand-accent">Ngũ Giới:</p>
      <p class="!mb-0 pl-6 leading-8">- Một là chẳng sát sanh.</p>
      <p class="!mb-0 pl-6 leading-8">- Hai là chẳng trộm cắp.</p>
      <p class="!mb-0 pl-6 leading-8">- Ba là chẳng tà dâm.</p>
      <p class="!mb-0 pl-6 leading-8">- Bốn là chẳng nói dối.</p>
      <p class="!mb-0 pl-6 leading-8">- Năm là chẳng uống rượu.</p>
      <p class="!mb-0 font-semibold text-brand-accent">1) Sát sanh:</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Loài vật cũng giống như ta, ham sống sợ chết. Ta đã ưa sống, há vật lại muốn chết! Do đó hãy nghĩ: Có nên giết hại loài vật chăng? Hết thảy chúng sanh luân hồi sáu nẻo, tùy nghiệp thiện - ác, thăng - giáng, siêu - trầm, ta cùng bọn chúng trong nhiều kiếp lần lượt làm cha mẹ nhau, lần lượt làm con cái nhau, phải nghĩ cách cứu vớt, nỡ nào giết hại? Hết thảy chúng sanh đều có Phật tánh, trong đời tương lai sẽ đều thành Phật. Nếu ta đọa lạc còn mong được cứu vớt.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Thêm nữa, ta đã tạo sát nghiệp, ắt phải đọa ác đạo đền bồi nợ cũ, xoay vần giết hại lẫn nhau chẳng khi nào xong. Suy nghĩ như thế nào còn dám giết? Nhưng nguyên nhân sát sanh là do ăn thịt. Nếu biết được những nhân duyên như trên vừa nói sẽ tự chẳng dám ăn thịt nữa. Kẻ ngu lại cho thịt là ngon, chẳng biết thịt vốn do tinh huyết tạo thành; trong chứa phân tiểu, ngoài lẫn bẩn thỉu, tanh tưởi, hôi thối, ngon lành chỗ nào? Thường quán bất tịnh, ắt ăn vào sẽ ói ra.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Thêm nữa, sanh vật là người, cầm thú, giòi, bọ, cá, tép, muỗi, mòng, rận, rệp, tất cả những loài có sanh mạng; đừng bảo con vật lớn chẳng được giết, con vật nhỏ thì giết được! Trong kinh Phật có rộng nói công đức kiêng giết, phóng sanh. Tục nhân chẳng thể đọc đến thì hãy xem sách Vạn Thiện Tiên Tư của An Sĩ tiên sinh ắt sẽ biết được đại khái!</p>
      <p class="!mb-0 font-semibold text-brand-accent">2) Chẳng trộm cắp:</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Thấy nghĩ được cái gì, chẳng cho bèn chẳng lấy. Người biết liêm sỉ chẳng phạm lỗi này, nhưng nếu luận tỉ mỉ thì chẳng phải là bậc đại thánh đại hiền sẽ rất khó chẳng phạm. Vì sao? Lấy công giúp tư, tổn người lợi mình, cậy thế lấy của, dùng mưu kế đoạt vật, ghen ghét vì người khác phú quý, mong họ bần tiện; làm lành để phô trương; đối với các việc lành tâm chẳng hiểu đúng, chẳng hạn như lập trường miễn phí, chẳng chọn thầy nghiêm, khiến con em người khác bị lầm lạc; thí thuốc chữa bệnh chẳng phân biệt thật giả khiến người dùng bị nguy tánh mạng; thấy người bị tai nạn gấp vẫn xem thường chẳng cứu, lề mề hờ hững đến nỗi lỡ việc; làm tắc trách cho xong việc, mặc kệ tiền tài người khác bị lãng phí, trong lòng không coi đó là chuyện khẩn yếu. Những điều như thế đều gọi là trộm cắp. Vì các vị đều ở chốn tốt lành nên tôi chỉ chọn ra những điều tệ hại nhất để nói đại lược mà thôi!</p>
      <p class="!mb-0 font-semibold text-brand-accent">3) Chẳng tà dâm:</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Tục nhân nam nữ lập gia đình sanh con đẻ cái, trên là liên quan đến phong hóa, dưới là liên quan đến việc cúng giỗ. Dù vợ chồng ăn nằm với nhau chẳng bị cấm, nhưng phải kính nhau như khách, cốt để [có con cháu] giỗ quải tổ tiên, chẳng được lấy đó làm điều khoái lạc, ham dục đến nỗi mất mạng. Dù là vợ mình, tham vui quá cũng là phạm tội, nhưng tội ấy còn nhỏ nhặt. Nếu chẳng phải là vợ mình mà ăn nằm bừa bãi thì gọi là “tà dâm”, tội ấy cực nặng!</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Hành tà dâm là đem thân người làm chuyện súc sanh, khi báo hết mạng tận trước là đọa vào địa ngục, ngạ quỷ, sau là đọa trong đường súc sanh ngàn vạn ức kiếp chẳng thể thoát khỏi. Hết thảy chúng sanh từ dâm dục sanh nên giới này khó giữ, dễ phạm. Dẫu là bậc hiền đạt, cũng có lúc còn vi phạm, huống chi kẻ ngu?</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Nếu lập chí tu trì thì trước hết phải biết rõ lợi - hại (lợi là chẳng phạm giới này sẽ được lợi lạc gì; hại là những họa hại do phạm giới này) cũng như phương pháp đối trị thời sẽ như thấy rắn độc, như gặp oán tặc, kinh sợ, hoảng hốt, dục tâm sẽ tự dứt. Cách đối trị chép rộng trong kinh Phật. Tục nhân không duyên xem đến hãy đọc sách Dục Hải Hồi Cuồng của An Sĩ tiên sinh sẽ biết được đại khái.</p>
      <p class="!mb-0 font-semibold text-brand-accent">4) Chẳng vọng ngữ:</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Lời nói đáng tin, chẳng thốt lời hư dối. Nếu thấy nói chẳng thấy, chẳng thấy nói thấy, lấy hư làm thật, biến có thành không, phàm điều gì tâm chẳng xứng với miệng, toan khinh dối người khác đều là vọng ngữ cả. Lại nếu như chưa đoạn Hoặc bảo là đã đoạn Hoặc, chưa đắc đạo bảo là đắc đạo thì gọi là đại vọng ngữ. Tội ấy rất nặng, sau khi mạng chung nhất định đọa thẳng vào A Tỳ địa ngục, vĩnh viễn không có lúc thoát ra. Nay người tu hành chẳng biết giáo lý Phật pháp, đa phần như thế cả, cho nên phải đau đáu răn đe. Điều này thật thiết yếu.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Bốn điều trên chẳng luận là xuất gia hay tại gia, thọ giới hay không thọ giới hễ phạm liền vướng tội lỗi, bởi thể tánh của chúng là ác. Nhưng người chưa thọ giới thì mắc tội một tầng; người đã thọ giới mắc tội gấp đôi bởi ngoài chuyện làm điều ác ra, còn thêm cái tội phạm giới. Nếu giữ được chẳng phạm thì công đức vô biên; hết thảy phải nên gắng sức.</p>
      <p class="!mb-0 font-semibold text-brand-accent">5) Chẳng uống rượu:</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Rượu làm cho tâm người mê loạn, hoại giống trí huệ. Uống vào sẽ bị điên đảo, hôn cuồng, làm chuyện càn quấy, nên Phật chế định người tu hành trọn chẳng được uống rượu. Lại như hành, hẹ, kiệu, tỏi, nén, năm thứ thực vật nồng gắt, mùi vị hôi hám, bản chất chẳng thanh khiết, ăn chín sanh dâm, ăn sống tăng lòng nóng giận, người tu hành đều chẳng được ăn. Với giới này, người chưa thọ giới ăn uống chúng chẳng bị tội gì; người thọ giới mà dùng hay ăn chúng liền phạm một tầng giới của Phật. Phật đã cấm chế, các vị vẫn phạm nên mắc tội vậy.</p>
      <p class="!mb-0 font-semibold text-brand-accent">Thập Thiện là:</p>
      <p class="!mb-0 pl-6 leading-8">- Một là chẳng sát sanh,</p>
      <p class="!mb-0 pl-6 leading-8">- Hai là chẳng trộm cắp.</p>
      <p class="!mb-0 pl-6 leading-8">- Ba là chẳng tà dâm.</p>
      <p class="!mb-0 pl-6 leading-8">- Bốn là chẳng nói dối.</p>
      <p class="!mb-0 pl-6 leading-8">- Năm là chẳng nói thêu dệt.</p>
      <p class="!mb-0 pl-6 leading-8">- Sáu là chẳng nói đôi chiều.</p>
      <p class="!mb-0 pl-6 leading-8">- Bảy là chẳng ác khẩu.</p>
      <p class="!mb-0 pl-6 leading-8">- Tám là chẳng tham.</p>
      <p class="!mb-0 pl-6 leading-8">- Chín là chẳng sân.</p>
      <p class="!mb-0 pl-6 leading-8">- Mười là chẳng si.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Ba điều đầu gọi là thân nghiệp, bốn điều giữa là khẩu nghiệp, ba điều cuối là ý nghiệp. Nghiệp nghĩa là “sự”. Nếu trì chẳng phạm thì gọi là Thập Thiện, nếu phạm chẳng trì thì gọi là Thập Ác. Thập Ác chia làm thượng, trung, hạ, cảm ba đường ác địa ngục, ngạ quỷ, súc sanh. Thập Thiện chia thành thượng, trung, hạ cảm ba thiện đạo trời, người, a-tu-la. Nhân lành cảm quả lành, nhân ác cảm quả ác, quyết định chẳng nghi, chẳng sai mảy may. Trong phần nói về Ngũ Giới đã giảng giết - trộm - dâm - dối rồi.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Ỷ ngữ (nói thêu dệt) là những lời lẽ phù phiếm, vô ích, chải chuốt, bóng bảy bàn nói chuyện dâm dục khiến người khác nghĩ bậy.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Lưỡng thiệt (nói đôi chiều) là đến người này nói người kia, đến người kia nói người này, đâm thọc thị phi, đòn xóc hai đầu v.v...</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Ác khẩu là ngôn ngữ thô ác như dao, như kiếm, vạch trần lỗi kín của người, chẳng kiêng dè. Nếu lại còn khiến cho cha mẹ người bị xấu lây, thì gọi là “đại ác khẩu”, tương lai mắc phải quả báo súc sanh. Đã thọ giới nhà Phật, chớ nên phạm giới này.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Tham keo là tiền tài của mình chẳng chịu thí cho người thì gọi là “keo”, chỉ mong vơ của cải của người về mình thì gọi là “tham”.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Sân khuể là giận dữ, thấy người được gì bèn sầu lo, phẫn nộ, thấy người bị mất gì bèn mừng rỡ, sung sướng, lại còn cậy thế, cậy oai khinh người rẻ vật.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Tà kiến là chẳng tin làm lành được phước, làm ác mắc tội, nói không nhân quả, chẳng có đời sau, khinh chê thánh ngôn, hủy báng kinh giáo của Phật...</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Mười điều thiện này bao hàm hết thảy. Nếu có thể tuân hành thì không điều ác nào chẳng đoạn, không điều thiện nào chẳng tu. Chỉ sợ quý vị chẳng thể lãnh hội nên tôi nay chỉ nêu đại lược một hai việc: hiếu thuận cha mẹ, chẳng trái, chẳng nghịch, khúc nhôi uyển chuyển khuyên cha mẹ nhập đạo, dứt mặn ăn chay, trì giới niệm Phật, cầu sanh Tây Phương, liễu sanh thoát tử. Nếu cha mẹ tin theo thì chẳng còn gì tốt hơn.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Với anh em liền tận sức nhường nhịn, với vợ chồng thời hết sức kính trọng, với con cái thời tận sức giáo huấn khiến chúng trở thành người tốt, người hiền, chớ để chúng mặc tình quen thói kiêu căng, đến nỗi thành hạng người chẳng ra gì. Với xóm giềng làng nước, phải hòa mục, nhường nhịn, giảng cho họ nghe nhân quả thiện ác, khiến họ sửa lỗi hướng thiện. Với bằng hữu tận lực giữ chữ tín. Với tôi tớ phải từ ái. Với việc công bèn tận tâm kiệt lực như khi làm chuyện tư.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Hễ gặp người quen biết, họ hàng, gặp cha nói Từ, gặp con nói Hiếu. Còn như kinh doanh cố nhiên là để kiếm lời, nhưng chẳng được bán hàng giả, lừa dối người khác. Nếu như đem phong tục này giáo hóa cho cả một ấp, một làng thì sẽ khiến cho họa loạn chưa nảy mầm đã tiêu, các hình phạt trở thành vô dụng; có thể nói là ra ngoài tận trung, trong nhà tận chính vậy!</p>
    </div>
    <div class="my-10 flex items-center justify-center gap-4" aria-hidden="true"><span class="h-px w-20 bg-gradient-to-r from-transparent to-brand-primary"></span><span class="text-xl text-brand-primary">❀</span><span class="h-px w-20 bg-gradient-to-l from-transparent to-brand-primary"></span></div>
    <h3 class="!mt-10 !mb-3">Chú thích:</h3>
    <div class="space-y-2 rounded-xl bg-surface-card px-5 py-4 text-base leading-7 text-text-secondary">
      <p class="!mb-0 text-justify"><sup class="mr-0.5 text-xs font-semibold text-brand-accent">57</sup>. Tông Lâm Tế dùng gậy (bổng) và tiếng hét (hát) để khai ngộ thiền cơ.</p>
      <p class="!mb-0 text-justify"><sup class="mr-0.5 text-xs font-semibold text-brand-accent">58</sup>. Nhàm lìa (yểm ly) cõi Sa Bà, vui thích (hân nhạo) cõi Cực Lạc.</p>
      <p class="!mb-0 text-justify"><sup class="mr-0.5 text-xs font-semibold text-brand-accent">59</sup>. Cao đường: tiếng dùng để tỏ vẻ tôn kính mẹ người khác.</p>
      <p class="!mb-0 text-justify"><sup class="mr-0.5 text-xs font-semibold text-brand-accent">60</sup>. Văn tự tri kiến: sự thấy hiểu dựa theo phân biệt, nhận định ý nghĩa của kinh văn, chứ không lãnh hội trực nhập được huyền nghĩa, yếu chỉ.</p>
      <p class="!mb-0 text-justify"><sup class="mr-0.5 text-xs font-semibold text-brand-accent">61</sup>. Tăng sĩ đi tham học các nơi gọi là du phương hành cước.</p>
    </div>
  </section>
</div>
`

const questions: QuizQuestion[] = [
  {
    question: "Theo Ấn Quang Đại Sư, đối với người cư sĩ trên có cha mẹ, dưới có vợ con, thái độ tu hành và lo liệu bổn phận gia đình như thế nào là đúng pháp?",
    options: {
      a: "Phải gắng sức làm những việc cần làm, nuôi dưỡng cha mẹ vợ con chu toàn, bất tất phải bỏ sạch hết thảy mới là tu hành.",
      b: "Phải lập tức xuất gia và cắt đứt hoàn toàn việc phụng dưỡng cha mẹ để chuyên nhất niệm Phật.",
      c: "Chỉ cần ngồi thiền và đọc kinh ở nơi vắng vẻ, không cần khuyên cha mẹ hay vợ con tu tập.",
      d: "Chỉ lo kiếm tiền làm giàu sướng thân trong thế gian, đợi khi nào thật già mới bắt đầu niệm Phật.",
    },
    answer: "a",
  },
  {
    question: "Trong trường hợp mẹ không bằng lòng cho người con xuất gia, Đại Sư căn cứ vào giới luật nhà Phật khuyên xử sự thế nào?",
    options: {
      a: "Cứ tự ý trốn nhà đến chùa xin xuống tóc vì việc tu hành không cần cha mẹ cho phép.",
      b: "Bỏ đi thật xa để người nhà không tìm thấy và tự mình thọ giới.",
      c: "Đừng nghĩ tới chuyện xuất gia nữa vì giới luật không cho phép xuống tóc khi cha mẹ không thuận; hãy ở nhà học đạo để lợi ích cho mẹ và quyến thuộc.",
      d: "Tranh luận gay gắt với cha mẹ cho đến khi họ miễn cưỡng đồng ý.",
    },
    answer: "c",
  },
  {
    question: "Vì sao Đại Sư nhận định trong hoàn cảnh hiện tại, người phát tâm tu hành ở tại gia thường tốt hơn và ít chướng ngại hơn?",
    options: {
      a: "Vì người xuất gia không được phép nghiên cứu kinh điển Tịnh Độ.",
      b: "Vì người tại gia đối với hết thảy đều vô ngại, còn người xuất gia bị chướng ngại nhiều hơn nếu không phát tâm chân thật.",
      c: "Vì ở tại gia không cần giữ giới luật hay thanh tịnh tam nghiệp.",
      d: "Vì tu tại gia chỉ cần bỏ tiền làm từ thiện mà không cần niệm Phật.",
    },
    answer: "b",
  },
  {
    question: "Khi \"cư trần học đạo, tu chân ngay trong cõi tục\", người tu nên xem những hệ lụy của đời sống tại gia như thế nào?",
    options: {
      a: "Xem đó là lý do chính đáng để buông xuôi, bỏ hẳn việc tu tập Tịnh nghiệp.",
      b: "Tìm cách trốn tránh bổn phận nghề nghiệp để không phải tiếp xúc với gia đình.",
      c: "Tưởng như bóng gậy, tiếng hét của thiền sư phải đương đầu, hằng sanh tâm nhàm lìa Sa Bà, vui thích Cực Lạc, lấy bệnh làm thuốc.",
      d: "Dùng tiền bạc thế gian để mua chuộc người xung quanh thay mình tu hành.",
    },
    answer: "c",
  },
  {
    question: "Đối với việc mưu sinh và các việc lành, người tại gia theo bốn nghề Sĩ, Nông, Công, Thương nên thực hành ra sao?",
    options: {
      a: "Từ bỏ hoàn toàn nghề nghiệp hiện tại vì làm ăn kinh doanh chắc chắn trái với Phật pháp.",
      b: "Chỉ cần lo buôn bán kiếm thật nhiều lời, kể cả bán hàng giả miễn sao có tiền cúng dường.",
      c: "Chăm lo nghề mình làm gốc nuôi thân và gia đình, tùy sức bỏ của, giúp lời hoặc phát tâm tùy hỷ việc lành để làm trợ hạnh vãng sanh.",
      d: "Đứng ngoài mọi bổn phận gia đình và xã hội để chờ đợi phước báu tự nhiên đến.",
    },
    answer: "c",
  },
  {
    question: "Đại Sư so sánh lợi ích niệm Phật giữa \"bậc đại thông gia\" suy dò nghĩa lý và \"ngu phu, ngu phụ\" cắm cúi niệm Phật như thế nào?",
    options: {
      a: "Ngu phu, ngu phụ cắm cúi niệm Phật ngầm thông Phật trí, thầm hợp diệu đạo, dễ được lợi ích hơn người cứ vắt óc suy lường phân biệt.",
      b: "Chỉ bậc đại thông gia suy dò chữ nghĩa sâu xa mới có thể được lợi ích vãng sanh.",
      c: "Ngu phu, ngu phụ không thể tu Tịnh Độ nếu chưa thông suốt tham thiền.",
      d: "Cả hai hạng người đều bắt buộc phải bỏ gia nghiệp mới niệm Phật thành tựu.",
    },
    answer: "a",
  },
  {
    question: "Vì sao Đại Sư khuyên người hiện tại \"chẳng nên học\" pháp tham thiền?",
    options: {
      a: "Vì Thiền tông không phải là một pháp môn do Đức Phật truyền dạy.",
      b: "Vì thiếu thiện tri thức chỉ dạy quyết trạch và người học chẳng hiểu căn cội của Thiền, dễ rơi vào văn tự tri kiến hoặc hiểu lầm.",
      c: "Vì người học tham thiền bị cấm không được giữ Tam Quy và Ngũ Giới.",
      d: "Vì tham thiền chỉ dành riêng cho người nữ tại gia có gia cảnh cùng quẫn.",
    },
    answer: "b",
  },
  {
    question: "Theo thánh huấn trong kinh Phạm Võng được Đại Sư dẫn lại, người nữ tại gia có gia cảnh cùng quẫn muốn thọ Ngũ Giới có thể thực hành nghi thức nào?",
    options: {
      a: "Phải đi bộ ngàn dặm đến tùng lâm lớn mới được xem là đắc giới.",
      b: "Không thể thọ giới được nếu chưa xuất gia vào chùa tập oai nghi.",
      c: "Chỉ cần đọc sách Thập Thiện một lần là tự nhiên thành tựu Ngũ Giới mà không cần phát nguyện.",
      d: "Đối trước Phật khẩn thiết chí thành sám hối bảy ngày, đến ngày thứ bảy tự thệ xướng trọn năm giới ba lần liền được đắc giới.",
    },
    answer: "d",
  },
  {
    question: "Trong năm giới của người Phật tử, giới nào được phân biệt giữa người chưa thọ giới (không phạm tội nếu dùng) và người đã thọ giới (phạm một tầng giới của Phật)?",
    options: {
      a: "Giới sát sanh.",
      b: "Giới trộm cắp.",
      c: "Giới vọng ngữ.",
      d: "Giới uống rượu (và ăn năm thứ thực vật nồng gắt Ngũ Tân).",
    },
    answer: "d",
  },
  {
    question: "Trong Thập Thiện, hành vi \"ngôn ngữ thô ác như dao, như kiếm, vạch trần lỗi kín của người, lại còn khiến cha mẹ người bị xấu lây\" được gọi là gì và cảm quả báo nào?",
    options: {
      a: "Ỷ ngữ (nói thêu dệt), cảm quả báo cõi người.",
      b: "Đại ác khẩu, tương lai mắc phải quả báo súc sanh.",
      c: "Lưỡng thiệt (nói đôi chiều), chỉ là lỗi nhỏ không ảnh hưởng đời sau.",
      d: "Tà kiến, chỉ phạm khi đã xuất gia làm Tăng.",
    },
    answer: "b",
  },
]

const lesson: Lesson = {
  id: 'lesson-an-quang-dai-su-gia-ngon-luc-bai-52-ix-4-khuyen-nen-song-trong-coi-tran-hoc-dao',
  slug: 'bai-52-ix-4-khuyen-nen-song-trong-coi-tran-hoc-dao',
  title: '4. Khuyên nên sống trong cõi trần học đạo',
  type: 'article',
  status: 'published',
  order: 5,
  learningMethods: [
    {
      type: 'reading',
      label: 'Bản đọc',
      icon: 'mdi:book-open-page-variant',
      infographicUrl: lessonMaterialUrl('Tu_Tập_Tịnh_Độ_Tại_Gia.png'),
      readingContent,
    },
    {
      type: 'slide',
      label: 'Slide',
      icon: 'mdi:presentation',
      slideUrl: lessonMaterialUrl('Cư_Trần_Học_Đạo.pdf'),
    },
    {
      type: 'video',
      label: 'Video',
      icon: 'mdi:play-circle-outline',
      videoUrl: 'https://www.youtube.com/embed/7o9QmhB50Ug',
    },
    {
      type: 'audio',
      label: 'Audio',
      icon: 'mdi:headphones',
      audioEmbedUrl: 'https://open.spotify.com/embed/episode/50owa55U9WV2R4kG2exwVO?si=wchTmbAIR2Ss8vq7ZfZRGQ',
    },
  ],
  quiz: {
    title: 'Câu hỏi ôn tập - Khuyên nên sống trong cõi trần học đạo',
    passPercentage: 70,
    questions,
  },
}

export default lesson
