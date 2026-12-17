import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <div class="rounded-xl border border-brand-primary/20 bg-brand-primary/5 p-5 mb-6">
      <p class="mb-1 font-semibold">Lược Giảng Kinh Thủ Lăng Nghiêm (Trọn Bộ)</p>
      <p class="mb-1">Hán dịch: Sa môn Bát Lạt Mật Đế</p>
      <p class="mb-0">Biên dịch &amp; lược giảng: Cư sĩ Tâm Minh Lê Đình Thám</p>
    </div>
    <figure class="my-6 text-center">
      <img src="/images/authors/tam-minh-le-dinh-tham.jpg" alt="Cư sĩ Tâm Minh Lê Đình Thám (1897 – 1969)" />
      <figcaption>Cư sĩ Tâm Minh Lê Đình Thám (1897 – 1969)</figcaption>
    </figure>
    <p>- Đạo hữu LÊ ĐÌNH THÁM pháp danh Tâm Minh. Tự Châu Hải, chánh quán làng Đông Mỹ (Phú Mỹ), tổng Phú Khương, phủ Điện Bàn, Tỉnh Quảng Nam, là thứ nam của Cụ Đông các điện đại học sĩ, sung chức Binh bộ Thượng thư LÊ ĐỈNH (Triều Tự Đức), và cụ kế thất PHAN THỊ HIỆU, sanh năm 1897 (Đinh Dậu) tại Quảng Nam;</p>
    <p>- Lúc nhỏ theo Nho học, thụ huấn trực tiếp với cụ Thượng thân sinh ở nhà, cùng với bào huynh là Đông Dương y sĩ LÊ ĐÌNH DƯƠNG<sup>1</sup>, tuy tuổi còn non, song cả hai đều thông đạt kinh sách, văn bài thi phú đều làm được, nhất là Đạo hữu có biệt tài ứng đối nhanh, nổi tiếng thần đồng và là một danh kỳ hữu hạng tại quê nhà;</p>
    <p>- Lớn lên theo tân học, thông minh xuất chúng, được thầy yêu bạn mến, luôn luôn dẫn đầu lớp và chiếm đoạt khôi thủ trong tất cả các kỳ thi từ cấp tiểu học đến đại học. Đạo hữu tốt nghiệp Thủ khoa Đông dương Y sĩ khóa năm 1916 tại trường Cao đẳng Y khoa Đông dương Hà Nội, và Y khoa Bác sĩ ngạch Pháp quốc khóa năm 1930 tại Y khoa Đại học đường Hà Nội;</p>
    <p>- Ra trường nhằm lúc phong trào Vua DUY TÂN khởi nghĩa thất bại, bào huynh là Đông dương Y sĩ LÊ ĐÌNH DƯƠNG bị bắt đày lên Ban Mê Thuột, Đạo hữu bị nhà cầm quyền thực dân Pháp tình nghi theo dõi, nên trong suốt thời gian phục vụ tại các Bệnh viện Bình Thuận, Sông Cầu, Qui Nhơn, Tuy Hòa (1916 - 1923), ngoài công tác chuyên môn, Đạo hữu chỉ lo học hỏi và nghiên cứu thêm về Nho, Y, Lý, Số;</p>
    <p>- Năm 1926, phụ trách Y sĩ điều trị tại Bệnh viện Hội An, trong một dịp viếng chùa TAM THAI (Ngũ Hành Sơn), được đọc bài kệ sau đây, ghi trên vách chùa, mà Đạo hữu chú ý đến Phật giáo:</p>
    <blockquote>
      <p><strong>“Bồ Đề bổn vô thọ<br />
Minh cảnh diệc phi đài,<br />
Bổn lai vô nhất vật,<br />
Hà xứ nhã trần ai.”<sup>2</sup></strong></p>
    </blockquote>
    <p>- Tiếp đó, được tin nhà cách mạng PHAN CHÂU TRINH từ trần tại Saigon, Đạo hữu cùng một số thân hào nhân sĩ và công chức tri thức Quảng Nam tổ chức lễ truy điệu trọng thể và cùng thọ tang cụ PHAN. Một tháng sau Đạo hữu được khẩn lệnh đổi đi Hà Tĩnh;</p>
    <p>- Năm 1928, được thuyên chuyển về Huế, làm Y sĩ trưởng tại Viện Bào chế và Vi trùng học PASTEUR, cộng tác với Bác sĩ NORMET, Giám đốc Y tế Trung phần, phát minh ra SÉRUM NORMET, được y giới Pháp Việt đường thời rất trọng vọng.</p>
    <p>Cùng năm ấy, Đạo hữu lên chùa TRÚC LÂM thỉnh giáo Hòa thượng GIÁC TIÊN về thâm nghĩa bài kệ chùa TAM THAI rồi phát tâm cùng Thượng tọa THÍCH MẬT KHẾ nghiên cứu giáo lý, học hỏi kinh điển, tụng kinh niệm Phật và phát nguyện trường trai, làm lễ quy y, thọ Ưu Bà Tắc giới, có pháp danh TÂM MINH từ đó.</p>
    <p>Năm 1929 - 1932, sau khi hai năm liền thọ giáo với Hòa thượng PHƯỚC HUỆ (Hòa thượng chùa THẬP THÁP, Bình Định), đồng thời chịu ảnh hưởng cuộc trùng hưng Phật giáo Trung Hoa của Ngài THÁI HƯ PHÁP SƯ qua sách báo HẢI TRIỀU ÂM, Đạo hữu vâng lời chư Đại lão Hòa thượng PHƯỚC HUỆ, GIÁC TIÊN, GIÁC NHIÊN, TỊNH HẠNH, TỊNH KHIẾT, đứng ra triệu tập 18 vị đồng lữ thảo điều lệ xin thành lập HỘI AN NAM PHẬT HỌC, đặt trụ sở đầu tiên tại chùa TRÚC LÂM, do Đạo hữu làm Hội trưởng, dưới sự chứng minh sáng lập của quý vị Hòa thượng nói trên và Đạo hữu bắt đầu thuyết pháp tại chùa TỪ QUANG, giảng giải Kinh Luận tại tư thất cho một số tín hữu nhiệt tâm cầu đạo (quý Hòa thượng GIẢI NGẠN, Sư bà DIỆU KHÔNG, Thượng tọa MINH CHÂU, lúc chưa xuất gia, đều được nối tiếp đào tạo trong những khóa giảng này);</p>
    <p>Năm 1933, phụ trách Y sĩ Giám đốc Bệnh viện Bài Lao Huế, Đạo hữu là một danh y uy tín nhất tại Đế đô.</p>
    <p>- Về Phật sự, Đạo hữu:</p>
    <p>1. Khởi công trùng tu Tổ đình TỪ ĐÀM làm Trụ sở Trung ương của Hội.</p>
    <p>2. Cử hành Đại lễ Phật Đản (Mùng Tám tháng Tư âm lịch) đầu tiên vô cùng trọng thể tại chùa DIỆU ĐẾ gây ảnh hưởng lớn lao trong mọi giới.</p>
    <p>3. Chủ trương xuất bản NGUYỆT SAN VIÊN ÂM, cơ quan ngôn luận và truyền bá giáo lý của Hội do Đạo hữu làm Chủ nhiệm kiêm Chủ bút.</p>
    <p>Thuyết lập cơ sở đào tạo tăng tài: Cấp Trung Tiểu học tại chùa BÁO QUỐC do Hòa thượng THÍCH TRÍ ĐỘ làm Đốc Giáo (quý Hòa Thượng THIỆN HÒA, THIỆN HOA, Thượng tọa THIỆN SIÊU, TRÍ QUANG, THIỆN MINH, TRÍ TỊNH, NHẬT LIÊN,...) đều xuất thân tại Trường này), cấp Đại học tại chùa TÂY THIÊN do chính Đạo hữu phụ trách giảng diễn về Luận học và Triết lý Đông, Tây (quý Hòa thượng ĐÔN HẬU, TRÍ THỦ, MẬT HIỂN, MẬT NGUYỆN, MẬT THỂ,... đều xuất thân tại Trường này).</p>
    <p>4. Xúc tiến thành lập các Tỉnh hội, Chi hội, Khuôn hội khắp nơi tại Trung phần, mở đầu là Tỉnh hội THỪA THIÊN, ĐÀ NẴNG, QUẢNG NAM,...;</p>
    <p>- Năm 1934 tuy việc chuyên môn, việc Hội, việc báo chí, việc Phật học viện rất bề bộn, nhưng Đạo hữu không lúc nào xao lãng sự học, sự tu và sở trường của Đạo hữu là giảng diễn Phật pháp; Chính nhờ lối giải thích, trình bày Phật pháp một cách sáng sủa, hợp cơ mà Đạo hữu đã áp dụng, một số đông đồng học, cựu học cũng như tân học, bình dân cũng như trí thức, đã hiểu đạo Phật rất mau chóng và đúng đắn. Đạo hữu thật xứng đáng là một vị Pháp sư Cư sĩ vừa Tông thông vừa Thuyết thông, khéo đưa Phật pháp ra giữa ánh sáng như đưa viên ngọc quý ra khỏi những thế lực vô minh vùi lấp.</p>
    <p>Mùa Đông 1934, Hòa thượng GIÁC TIÊN viên tịch, ý thức được trách nhiệm hoằng dương chánh pháp và duy trì sinh hoạt Giáo hội, nên trong lời ai điếu Hòa thượng Bổn sư, Đạo hữu đã phát nguyện dõng mãnh như sau:</p>
    <p>“Kiến tướng nguyên vọng, kiến tánh nguyên chơn, viên giác diệu tâm ninh hữu ngã;</p>
    <p>Chúc pháp linh truyền, chúc sanh linh độ, thừa đương di huấn khởi vô nhân”.</p>
    <p><strong>Tạm dịch:</strong></p>
    <p><em>“Tướng các pháp tuy vọng, tánh các pháp vốn chơn. Hòa Thượng đâu có mất, còn; Chánh pháp cần phải truyền, chúng sanh cần phải độ, lời di huấn đó, con nguyện xin gánh vác”.</em></p>
    <p>- Năm 1935, để thích ứng với nhu cầu tiến triển của Hội, bản Điều lệ của Hội được tu chỉnh qua quyết nghị của Đại hội đồng: Một Ban Tổng Trị sự được thiết lập tại Huế trực tiếp điều hành các Tỉnh hội và năm nào Đạo hữu cũng được Đại hội tín nhiệm công cử vào chức vụ Hội trưởng hoặc Cố vấn để điều hành Phật sự chung.</p>
    <p>Mùa Thu năm này, Đạo hữu dời nhà từ Bệnh viện lên ở số 31 đường Nguyễn Hoàng (dốc Bến Ngự), tiếp tục giảng Kinh, viết báo, quy tụ một số thanh niên Phật tử trí thức thành lập ĐOÀN THANH NIÊN PHẬT HỌC ĐỨC DỤC, sáng lập GIA ĐÌNH PHẬT HÓA PHỔ (tiền thân của GIA ĐÌNH PHẬT TỬ VIỆT NAM ngày nay) nhằm duy trì đạo đức, xây dựng chánh tín cho đàn hậu thế;</p>
    <p>- Ngoài ra, theo gương Phật giáo Trung Hoa, qua nhiều năm nghiên cứu kế hoạch và vận động phương tiện, quyết tâm xây dựng nền móng vĩnh cửu cho cơ sở đào tạo tăng tài, năm 1944, Đạo hữu sắp xếp di chuyển các Phật học viện lên thiết trí tại Kim Sơn, thành lập TÒNG LÂM KIM SƠN (Huế), nhưng thời cuộc không cho phép, công tác đành phải tạm ngưng, sau hai năm hoạt động;</p>
    <p>Nhờ công đức của Đạo hữu, vừa tài thí vừa pháp thí, chủ trương và duy trì mà HỘI AN NAM PHẬT HỌC, NGUYỆT SAN VIÊN VIÊN ÂM<sup>3</sup> và PHẬT HỌC VIỆN đã vượt khỏi mọi thăng trầm vất vả, mọi chướng ngại thế gian, gây được một thanh thế lớn giữa trào lưu PHỤC HƯNG ĐẠO PHÁP, PHỤC HƯNG DÂN TỘC, kích động PHẬT GIÁO NAM, BẮC đưa PHẬT GIÁO nước nhà từ chỗ quên lãng đến địa vị như ngày nay;</p>
    <p>- Năm 1945, Sau cuộc đảo chánh Nhật, được Chánh phủ TRẦN TRỌNG KIM mời giữ chức vụ Giám đốc Y tế Trung phần kiêm Giám đốc Bệnh viện Huế;</p>
    <p>Mùa Đông 1946, chiến cuộc bùng nổ, dân chúng Huế tản cư. Đạo hữu cùng gia đình cũng tản cư về nguyên quán Quảng Nam, tham gia kháng chiến chống Pháp;</p>
    <p>- Năm 1947 - 1949, làm Chủ tịch Ủy ban Hành chánh Kháng chiến Miền Nam Trung bộ tại Liên khu V và tập hợp một số cựu Đoàn viên Thanh niên Phật học Đức Dục, cựu Huynh trưởng Gia đình Phật tử, cựu Hội viên Hội Phật học cùng những phần tử trí thức kháng chiến thành lập PHONG TRÀO PHẬT GIÁO VÀ DÂN CHỦ MỚI do chính Đạo hữu chủ trì và hướng dẫn nghiên cứu và so sánh giữa giáo lý nhà Phật và chủ thuyết Mác Lê, tại Bồng Sơn (Bình Định);</p>
    <p>- Mùa Hạ 1949, được điện mời ra Bắc, đề bạt làm Chủ tịch Phong trào Vận động Hòa bình Thế giới, mặc dù thời cuộc, hoàn cảnh khó khăn, nhưng Đạo hữu vẫn an nhiên diễn giảng, phiên dịch Phật pháp. Cuối cùng trọn bộ KINH THỦ LĂNG NGHIÊM được dịch và xuất bản vào mùa Xuân năm Tân Sửu (1961) tại chùa QUÁN SỨ (Hà Nội) và từ trần ngày 23-04-1969 (tức ngày mùng Bảy tháng Ba năm Kỷ Dậu) tại Hà Nội, thọ 73 tuổi.</p>
    <p class="text-right font-semibold">Saigon, Mùa Vu Lan năm Quý Sửu.</p>
    <hr />
    <p><small><sup>1</sup> Y sĩ Lê Đình Dương tốt nghiệp Á khôi Đông Dương Y sĩ khóa đầu tiên năm 1915 tại trường Cao đẳng Y khoa Đông Dương, Hà Nội, và được bổ nhiệm Y sĩ điều trị tại Bệnh viện Hội An (Quảng Nam), tham gia VIỆT NAM QUANG PHỤC HỘI, cùng với cụ TRẦN CAO VÂN, THÁI PHIÊN, PHAN THÀNH TÀI,... phụ tá lãnh đạo phong trào Vua DUY TÂN KHỞI NGHĨA tại Nam Ngãi và bị thực dân Pháp bắt đày lên Ban Mê Thuột năm 1916, cuối cùng không chịu nổi sự tủi nhục và đày ải khắc nghiệt của viên Công sứ thực dân SABATIER nên Y sĩ đã uống Cyanure de Mercure để tự sát năm 1919, hưởng dương 26 tuổi.</small></p>
    <p><small><sup>2</sup> Tác giả là Ngài LỤC TỔ HUỆ NĂNG.</small></p>
    <p><small><sup>3</sup> Sau này, một loại sách nữa do thanh niên Phật tử trí thức được Đạo hữu hướng dẫn biên tập, đó là PHẬT HỌC TÙNG THƯ.</small></p>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-kinh-thu-lang-nghiem-luoc-giang-bai-1-tieu-su',
  slug: 'bai-1-tieu-su',
  title: 'Tiểu sử Đạo hữu Tâm Minh Lê Đình Thám',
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
