import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <p><em>Kinh có câu: “Phật dùng một tiếng mà thuyết pháp, chúng sinh mỗi loại đều hiểu được”. Câu ấy, chẳng những có nghĩa là, do trong pháp giới tính, một tiếng tức là tất cả các tiếng, nên trong một thời Phật thuyết pháp, mỗi người trong thính chúng đều nghe Phật nói bằng thứ tiếng mà mình hiểu được và tùy căn cơ của mỗi người, thuộc về năm chủng tính khác nhau, lại còn có thể, nghe Phật thuyết pháp khác nhau. Câu đó, còn có nghĩa là; đồng một câu kinh, câu kệ, mỗi người tùy sức mình, có thể hiểu không giống nhau; vì thế, mà khi đọc kinh Phật, chúng ta cần suy xét nghĩa lý đến nơi, đến chốn, suy xét mỗi ngày mỗi sâu thêm, thì mới nhận được ý chỉ của lời Phật dạy.</em></p>
    <p><em>Bộ Thủ Lăng Nghiêm, là một bộ kinh rất quý. Ngài Thiên Thai Trí Giả hàng ngày lễ bái, cầu kinh này được truyền sang Trung Quốc. Ngài Bát Lặt Mật Đế đã phải đã phải chép bộ kinh nầy, trên những tấm lụa mỏng, xẻ thịt giấu trong mình, để có thể đưa sang truyền dạy ở Trung Quốc, tránh được sự ngăn cấm của một nhà vua giấu kinh nầy trong cung, không cho truyền bá ra ngoài. Ngày nay, chúng ta được học kinh Lăng Nghiêm, là nhờ công đức cao dày của các vị Tổ sư, đã hy sinh tất cả cho việc truyền bá Phật pháp.</em></p>
    <p><em>Chư Tổ quý trọng kinh Thủ Lăng Nghiêm như thế, không phải là không có duyên cớ. Trong kinh Thủ Lăng Nghiêm, Phật đã chính nơi tâm chúng sinh, mà chỉ thẳng tính diệu chân như của Như Lai tạng, đồng thời, lại cũng vì những căn cơ thấp kém, không thể hiểu được đạo lý, chỉ dạy con đường tu hành chắc chắn, tránh khỏi các ma sự; như thế, kinh Thủ Lăng Nghiêm đáp ứng được với tất cả các căn cơ và phản ảnh được đầy đủ lòng đại từ bi phổ độ chúng sinh của chư Phật.</em></p>
    <p><em>Trong bản dịch, cũng như trong đại ý, chúng tôi theo khoa mục của bộ sớ Trực chỉ Ngài Đơn Hà, để tiện cho các vị học giả.</em></p>
    <p><em>Theo thiển kiến của chúng tôi, thì từ quyển nhất đến hết quyển ba kinh Thủ lăng Nghiêm, Phật nương theo căn tính, mà chỉ thẳng Như Lai tạng tính. Những căn cơ thuần thục, sau khi quy ngũ ấm, lục nhập, thập nhị xứ, thập bát giới và thất đại về Như Lai tạng, có thể giải ngộ được diệu chân như tính, trong đó, muốn tìm cái gì là mê, là ngộ, là sống, là chết, là thời gian, là không gian, rốt ráo không thể được. Các vị viên ngộ được như thế, thì không thấy phiền não cần phải trừ, không thấy chân như cần phải chứng, tuy hiện thân là phàm phu, nhưng vẫn đồng một pháp giới tính với chư Phật, xem cái thân huyễn hóa, cũng như một hóa thân của các Đức Như Lai, nhận được sự đồng thể và phát được những thệ nguyện rộng lớn, đem cái thâm tâm đó mà phụng sự trần sát, rồi theo duyên mà trừ hết những vi tế pháp chấp, đi đến nhập một với pháp giới tính.</em></p>
    <p><em>Đối với những vị, tuy cũng hiểu được chân lý, nhưng chưa thoát khỏi những thói quen phân biệt, nào sinh, nào diệt, nào có, nào không, nào mê, nào ngộ v.v…, thì từ đầu quyển Bốn đến nửa quyển Năm, Phật lần lược chỉ ra những hư vọng duyên khởi, để phá trừ các pháp chấp ấy và cuối cùng đã kết luận, bằng một bài kệ, chỉ dạy phép “Như huyễn Tam ma đề”, tức nơi tướng mà rời cái tướng, tức nơi niệm mà rời cái niệm, làm cho cũng được viên ngộ như các vị trước.</em></p>
    <p><em>Tuy đã được viên ngộ như vậy, nhưng việc tu thẳng theo Viên giáo, là một điều rất khó, ít ai gánh vác được; vì thế; từ nửa quyển Năm đến gần hết quyển Sáu, Phật chỉ dạy những phép tu trực tiếp, để cho người đời tu hành theo và được giải thoát khỏi các sự ràng buộc. Phật đã dạy: “Chúng sinh mê lầm, là do những phân biệt giả dối”; vậy cần phải đi sâu vào một căn, một giới hay một đại, giải trừ tất cả những thành kiến phân biệt mê lầm, thì mới chứng được diệu chân như tính. Hai mươi lăm vị Đại Bồ Tát và Đại A La Hán đã lần lượt trình bày con đường tu tập và chỗ giác ngộ của mình, để cho mọi người thấy rõ: Phương tiện tuy nhiều, nhưng đồng một mục đích; chỗ tu các vị tuy có khác nhau, có vị tiệm tu, có vị đốn tu, có vị viên tu, nhưng cuối cùng, đều chứng được diệu chân như tính. Bài kệ lựa căn của Ngài Văn Thù chỉ rõ thêm đường tu, vì đã nêu ra những mắc míu cần phải tránh, những khó khăn cần phải vượt, để đi đến viên ngộ. Đến khi, chọn được nhĩ căn, Ngài Văn Thù còn phân tích thêm đường lối tu tập, làm cho đại chúng rõ thêm con đường trở về bản lai tự tính. Đối với những căn cơ thuần thục, thì đến đây đã thấu suốt con đường tu hành, đi đến nhập một với pháp giới tính, không còn nghi hoặc gì nữa.</em></p>
    <p><em>Lòng từ bi của Phật và của ông A Nan vô lượng vô biên, nên từ cuối quyển Sáu, Phật chỉ dạy thêm con đường tu hành cho những người chưa ngộ chân lý.</em></p>
    <p><em>Đạo Phật không bỏ sót một ai, có những chúng sinh ngộ, rồi mới tu, và cũng có những chúng sinh tu rồi mới ngộ. Những chúng sinh ngộ, rồi mới tu, thì theo chánh Pháp mà tu hành, gọi là Tùy pháp hành; còn những chúng sinh tu, rồi mới ngộ, thì theo chánh tín mà tu hành, gọi là Tùy tín hành.</em></p>
    <p><em>Việc kiên trì cấm giới, kiến lập đạo trường, tụng trì tâm chú, là những phương tiện để cho những người chưa ngộ chân lý, có thể tu tập, đi đến thành đạo chứng quả. Những khó khăn trong việc kiến lập đạo trường, cốt để củng cố lòng tin của những người tu trì và tác dụng to lớn của tâm chú, chính là những tác dụng to lớn của lòng tin chân chính và bền chặt.</em></p>
    <p><em>Từ nửa quyển Bảy đến nửa quyển Tám, Phật chỉ dạy thêm về những hy vọng duyên khởi, sinh ra thế giới, chúng sinh và nghiệp quả, đồng thời, chỉ dạy đường lối tiệm tu, tiệm ngộ, từ Tam tiệm thứ lên Càn tuệ địa, cho đến Đẳng giác Bồ Tát.</em></p>
    <p><em>Từ nửa quyển Tám cho đến nửa quyển Chín, Phật chỉ dạy về nhân quả thế gian, để phân biệt với nhân quả xuất thế gian.</em></p>
    <p><em>Từ nửa quyển Chín cho đến hết quyển Mười, vì e những người chưa ngộ đầy đủ chân lý, lạc vào các đường trẽ, Phật đã từ bi phân tích các ấm ma, làm cho những người tiệm tu, tiệm ngộ, trong lúc gặp ma cảnh, có thể tự giác, khỏi lạc vào ngoại đạo.</em></p>
    <p><em>Nói tóm lại, từ nửa quyển Bảy đến hết quyển Mười, Phật đã chỉ dạy tỉ mỉ về các nhân quả thế gian và xuất thế gian, chỉ rõ đường lối tu trì về mặt phải, cũng như về mặt trái, để cho mọi người kịp thời tự giác, đi thẳng đến đạo Bồ đề, về chỗ Vô sở đắc.</em></p>
    <p><em>Chúng sinh không giác ngộ nhất chân Pháp giới, nên có rất nhiều sở đắc gây ra phiền não chướng và sở tri chướng. Tu tiến trên con đường Bồ đề, chúng sinh lần lượt vứt bỏ những sở đắc ấy, từ những sở đắc thô nặng đến những sở đắc nhỏ nhiệm, đi đến không còn một sở đắc nào, thì nhập một với nhất chân pháp giới sẵn có và thành chính giác, thế gọi là về chỗ Vô sở đắc.</em></p>
    <p><em>Phương tiện của Phật thật là rộng lớn, thiển kiến của chúng tôi không thể nào thấu hết được; nay có một số nghi nghĩa, xin trình bày để các độc giả tham khảo:</em></p>
    <p><em>1.- Trong quyển Bốn, đoạn 6 mục 7, chúng tôi thấy 3 câu về dục tham, sát tham và đạo tham có những chỗ đáng nghi:</em></p>
    <p><em>a) Mạch kinh đoạn nầy, chú trọng về những thân nghiệp sát, đạo, dâm, có thể gây ra cho chúng sinh những quả báo đối đãi, trả vay vay trả cho nhau, thì 3 câu này lại nhấn mạnh về tham tâm sở là một ý nghiệp và lại gán ghép thành những danh từ dục tham, sát tham, đạo tham, rất mới lạ.</em></p>
    <p><em>b) Nếu nói quan hệ giữa các tâm sở với sát, đạo, dâm, mà chỉ nói tham tâm sở thì chưa đủ, cần phải nói đến các căn bản phiền não khác, một số tùy phiền não và cả một số bất định tâm sở, biệt cảnh tâm sở nữa.</em></p>
    <p><em>c) Lời lẽ trong 3 câu nầy, có phần thiếu chính xác, khác với văn kinh ở trước và ở sau.</em></p>
    <p><em>d) Ba câu nầy, không cần thiết, vì hai câu tiếp sau đó, đã nói rõ về nghiệp quả tương tục do sát, đạo, dâm gây ra.</em></p>
    <p><em>Vì những lẽ ấy, chúng tôi nghi ba câu nầy là những câu chú thích của người sau, đã bị đưa lầm vào văn kinh.</em></p>
    <p><em>2.- Trong quyển Sáu, đoạn 1, 2, 3 và 4, mục 6, bốn lời chỉ dạy quyết định của Phật, là cái tâm không dâm, cái tâm không sát, cái tâm không đạo, cái tâm không vọng, thật rất thích hợp với đường lối tu hành của Đại thừa, nhưng trong chính văn có những chỗ công kích Tiểu thừa, hoặc cấm cả sữa mà Phật thường dùng, hoặc nói rằng giữ được như thế là giải thoát, lời lẽ có phần quá đáng.</em></p>
    <p><em>Nếu luận lý như vậy, thì trái với sự thật là nhiều vị tu theo Tiểu thừa, đã chứng thánh quả và ngược lại, những ngoại đạo tu khổ hạnh, thì không được giải thoát.</em></p>
    <p><em>Theo đạo Phật, khổ hạnh chỉ là ngoại đạo. Trì giới, cốt nắm giữ thân tâm cho được thanh tịnh, mà còn giải thoát là kết quả của trí tuệ. Đành rằng, do giới mà sinh định, do định mà phát tuệ, song định, tuệ tuy có quan hệ với giới, nhưng không phải tức là giới. Vì thế, khi chỉ giữ thân giới, mà không giữ tâm giới, thì kết quả không được nhiều lắm. Nếu nói, không có mức, thì cũng như tra muối nhiều quá, tác dụng lại hóa ra không tốt. Vì thế, nên chúng tôi nghi rằng, một vài câu trong đoạn nầy, do người sau thêm vào, nhất là trong lúc Đại thừa và Tiểu thừa đương công kích lẫn nhau.</em></p>
    <p><em>3.- Đầu quyển Tám, mục 6, đoạn 5, Phật chỉ dạy về ba Tiệm thứ tu hành, là tu tập trừ các trợ nhân, chân tu nạo hết chính tính và tăng tiến trái lại hiện nghiệp. Ba đề mục ấy rất rõ ràng. Nếu đối chiếu với những lời Phật dạy từ trước, thì muốn trừ các trợ nhân, phải chấp trì giới luật, bỏ điều ác, để khỏi thêm nghiệp dữ và làm cho thân tâm được thanh tịnh. Còn muốn nạo hết chính tính của mê lầm, thì cần phải tu theo chính pháp của Phật, dùng những phép chính quán mà diệt trừ các hư vọng phân biệt đã ràng buộc chúng sinh trong vòng luân hồi từ vô lượng vô số kiếp. Đến như, muốn trái lại hiện nghiệp, thì phải tinh tiến hơn nữa, phát huy trí tuệ, diệt trừ những ngã chấp, pháp chấp, đi đến chuyển cái nghiệp thức của chúng sinh, thành trí tuệ của chư Phật.</em></p>
    <p><em>Chúng tôi, không hiểu vì sao trong văn giải thích về ba Tiệm thứ nầy, phần đầu, thì chỉ nói đến việc đoạn ngũ tân, là một giá giới rất nhỏ, không ảnh hưởng bao nhiêu đến sự tu tập; còn, về nạo hết chính tính của mê lầm, thì chỉ nói đến việc trì giới, làm cho người ta hiểu lầm rằng chính tính đây, chỉ là những ác nghiệp mà thôi.</em></p>
    <p><em>Vì thế, nên chúng tôi nghi, những lời giải thích ấy, là do người sau đưa vào, hoặc có những văn giải thích khác, bị bỏ sót và bị đảo lộn.</em></p>
    <p><em>4.- Trong những đoạn, nói về nhân quả thế gian, vì đây là những sự tướng, nên phần lớn, Phật theo học thức hiện thời ở Ấn Độ mà diễn giải, để tránh cái lỗi “thế gian tương vi”. Chúng tôi trộm nghĩ rằng: người học đạo, không nên câu chấp các danh từ, các phân loại v.v… mà chỉ nên nghiên cứu về quan hệ nhân quả. Ví dụ, như chúng ta cần biết tu phép Thập thiện, thì sinh lên các loài trời, sung sướng hơn loài người, hoặc cần biết ly dục, thì lên Sắc giới, ly thân, thì lên Vô Sắc Giới, chớ không câu chấp, nhất định có bao nhiêu cõi trời, với các tên gọi của nó.</em></p>
    <p><em>Về các loài khác cũng vậy, học thức Ấn Độ thời ấy, khoa học thời ấy, không cho phép phân loại một cách đích xác được, nên chúng ta chỉ cần hiểu chung chung mà thôi.</em></p>
    <p><em>Điều cốt yếu, là phải phân biệt rõ ràng, thế nào là nhân quả thế gian, thế nào là nhân quả xuất thế gian, nhất là phân biệt được những nhân quả loài trời với những nhân quả giải thoát.</em></p>
    <p><em>Phương tiện của Phật rất nhiệm mầu, thật không thể đem tâm phân biệt mà luận bàn được. Do sức từ bi của Phật, mỗi chúng sinh nên nghe pháp nào, thì nghe được pháp ấy. Vì thế nên tuy Phật không nói một chữ, mà vẫn có rất nhiều kinh điển.</em></p>
    <p><em>Song vì nghĩ rằng, người học đạo cũng như con ngỗng uống sữa, chỉ thâu thái những điều tinh túy, thích hợp với nhu cầu của mình, nên chúng tôi mới dám trình bày những điều nghi như trên, để các vị học giả tham khảo.</em></p>
    <p><em>Chúng tôi rất vui mừng, được nhờ ơn Tam Bảo, đã dịch và giải thích trọn bộ kinh Thủ Lăng Nghiêm quý báu này.</em></p>
    <p><em>Đạo lý của Phật rất sâu xa, tri thức của chúng tôi có hạn, chúng tôi rất mong những ý kiến giúp đỡ của các vị đại thiện tri thức.</em></p>
    <blockquote>
      <p><strong>Nguyện đem công đức nầy,<br />
Chung cho khắp tất cả,<br />
Đệ tử và chúng sanh,<br />
Đều cùng thành Phật đạo.</strong></p>
    </blockquote>
    <p class="text-right font-semibold">Viết tại chùa Quán sứ, Hà Nội<br />
Mùa Xuân năm Tân Sửu (1961)<br />
Tâm Minh LÊ ĐÌNH THÁM</p>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-kinh-thu-lang-nghiem-luoc-giang-bai-48-loi-sau-cung',
  slug: 'bai-48-loi-sau-cung',
  title: 'Lời sau cùng',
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
    },
  ],
}

export default lesson
