import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <h2 id="i-ten-kinh">I. Tên kinh</h2>
    <p>Phật nói Kinh A Di Đà</p>
    <p><em>Phật:</em> Đức Thích Ca Mâu Ni, đã giác ngộ, không một pháp nào ngài không biết rõ thật tướng. Vì bi nguyện giáng sanh cõi Sa Bà làm giáo chủ.</p>
    <p><em>A Di Đà:</em> Vô Lượng Quang, Vô Lượng Thọ, Vô Lượng Công Đức. Đây là danh hiệu đức giáo chủ cõi An Lạc ở phương Tây.</p>
    <h2 id="ii-the-chat-cua-kinh">II. Thể chất của kinh</h2>
    <p>Kinh đại thừa nào cũng lấy thật tướng làm cốt tủy. Thật tướng là cái tướng chân thật của vạn pháp. Chúng ta đã biết thân người, thân vật, cây cối núi sông đều do bảy đại hợp thành. Theo kinh Lăng Nghiêm cả 7 đại đều là Như Lai Tạng diệu chân như tánh, chân tâm bản tánh của chúng ta. Hoa Nghiêm cũng tuyên bố: Nhất thiết duy tâm tạo. Vậy tất cả những gì nói ở trong kinh A Di Đà, đều là tâm tánh Bồ-đề của Phật, Bồ-tát và chúng sanh tạo ra. Tâm tánh này thường trụ ở khắp mười phương. Thánh phàm ai ai cũng sẵn đủ.</p>
    <p>Tâm tánh này là thể chất của đời sống nhưng chúng ta quên hẳn vì mải mê với vọng tưởng lăng xăng. Hễ trở về sống với bản tánh tức là thành Phật, là người giác tỉnh. Then chốt tu hành là nhận rõ được tâm tánh chân thật của mình.</p>
    <h2 id="iii-ton-chi-cua-kinh">III. Tôn chỉ của kinh</h2>
    <p>Tôn chỉ là đường lối thiết yếu. Đây là cương lĩnh của tất cả công hạnh tu trì kinh A Di Đà.</p>
    <p>A/. <em>Tin:</em> 1) <em>Tin mình:</em> Thế giới An Lạc vốn sẵn đang ở ngay trong tâm tánh mình. Chỉ cần tận lực tỉnh ra, đừng để kiến-hoặc tư-hoặc rối loạn bưng bít, không thể trở về với tâm chân thật của mình. 2) <em>Tin người:</em> Tin Phật Thích Ca không nói dối, tin Phật A Di Đà không nguyện suông, tin sáu phương Phật tướng lưỡi rộng dài quyết không hai lời. 3) <em>Tin nhân:</em> Tin mỗi tiếng niệm Phật chính là cái nhân để vãng sanh cõi Phật. 4) <em>Tin quả:</em> Các thượng thiện nhân đang tụ hội ở cõi An Lạc đều do niệm Phật mà đã kết quả. 5) <em>Tin sự:</em> Cõi An Lạc là một cảnh giới có thật ở phương Tây. Phật A Di Đà đang phóng hào quang thật sự đi khắp mười phương để tiếp dẫn chúng sanh niệm Phật. 6) <em>Tin lý:</em> Bao nhiêu hoa đốm xanh đỏ quay cuồng đều do thần kinh mỏi nhọc mà tự thấy ra. Cảnh giới Sa Bà đã do sáu căn tuần nghiệp xấu ác mà phát hiện thì nay sáu căn thanh tịnh làm nhân, theo duyên thanh tịnh tiếp dẫn là đức Phật, hẳn về Tịnh-độ trang nghiêm còn nghi ngờ gì nữa.</p>
    <p>B/. <em>Nguyện:</em> Đã tin chắc cõi Sa Bà nhơ uế là do cộng nghiệp những tâm tánh nhơ uế hiện ra, đúng lý ta nên chán bỏ. Cõi An Lạc thanh tịnh là do cộng nghiệp những người thanh tịnh tạo ra, đúng lý mình nên vui cầu. Do trạch pháp đã thấy đáng bỏ thì quyết định chán bỏ. Đã thấy nên cầu thì nhất định vui cầu.</p>
    <p>Sách Diệu Tông nói: Bỏ hết rồi thì không còn gì phải bỏ nữa. Lấy hết rồi thì không còn gì phải lấy nữa. Ai chưa trọn vẹn thủ xả, đã tuyên bố tôi không thủ xả, là người chấp lý bỏ sự. Ngược lại, sự đã bỏ chẳng xong thì lý hẳn chưa thấu triệt.</p>
    <p>Ở đây chỉ là chuyển phiền não thành Bồ-đề, chuyển pháp giới phàm mê thành pháp giới thanh lương.</p>
    <p>Chí nguyện này phải minh bạch rõ ràng.</p>
    <p>C/. <em>Hạnh:</em> Chấp trì danh hiệu Phật A Di Đà, lấy nhất tâm bất loạn làm hẹn kỳ, lấy vãng sanh làm mục đích. Tu Tịnh-độ có nhiều phương pháp, đức Phổ Hiền nói 10 nguyện vương, kinh Vô Lượng Thọ nói trăm ngàn công hạnh, Quán Vô Lượng Thọ dạy nhiếp niệm quán tưởng. Kinh này chỉ duy một pháp trì danh. Đây là pháp môn liễu nghĩa vô thượng, tối cực viên đốn.</p>
    <hr />
    <p>Khác với các pháp tu nhị thừa, tam thừa, tiểu thừa, đại thừa, tôn chỉ Tín Nguyện Hạnh của kinh này là cái mầm nhân chân thật của đạo nhất thừa, chỉ có duy nhất một hướng phương là quả Vô-thượng Bồ-đề.</p>
    <p>Đây chính là tông chỉ của kinh Pháp Hoa.</p>
    <h2 id="iv-luc-dung-cua-kinh">IV. Lực dụng của kinh</h2>
    <p>Sanh sang Tịnh-độ, lên ngôi bất thoái là lực dụng của kinh.</p>
    <p>Tịnh-độ có 4 cõi, mỗi cõi đều có 9 phẩm.</p>
    <p>1) Niệm Phật chưa đoạn trừ được kiến-hoặc tư-hoặc, tùy theo tâm tán loạn hay yên định, sẽ sang 9 phẩm ở Đồng Cư (phàm thánh ở chung).</p>
    <p>2) Niệm Phật đến sự nhất tâm bất loạn, kiến-hoặc tư-hoặc tiêu hết, sẽ được sanh sang cõi Phương Tiện Hữu Dư (riêng cho các vị Thanh-văn, Duyên-giác).</p>
    <p>3) Niệm Phật đến lý nhất tâm bất loạn, phá được từ 1 đến 41 phẩm vô minh, sẽ được sanh sang cõi Thật Báo Trang Nghiêm (cõi này riêng cho Báo-thân Phật và các đại Bồ-tát), có khi chứng được một phần ở cõi Thường Tịch Quang.</p>
    <p>4) Niệm Phật phá hết 42 phẩm vô minh, thời được sanh lên thượng thượng phẩm ở cõi Thật Báo Trang Nghiêm, hay là ở cõi rốt ráo Thường Tịch Quang (cõi này riêng của Báo-thân Phật và Pháp-thân Phật).</p>
    <p>Cõi An Lạc nói trong kinh là Đồng Cư Tịnh-độ mà 3 Tịnh-độ trên cũng có đủ cả ở ngang ngay đấy.</p>
    <p>Bất thoái có 4 nghĩa:</p>
    <p>1- Niệm bất thoái.</p>
    <p>2- Hạnh bất thoái.</p>
    <p>3- Vị bất thoái.</p>
    <p>4- Tất cánh bất thoái.</p>
    <p>1) <em>Niệm bất thoái:</em> Phá hết vô minh, hiểu rõ Phật tánh, sanh cõi Thật Báo, hay cõi phần chứng Thường Tịch Quang.</p>
    <p>2) <em>Hạnh bất thoái</em>: Đoạn hết kiến-hoặc, tư-hoặc, trần sa hoặc, sanh cõi Phương Tiện.</p>
    <p>3) <em>Vị bất thoái</em>: Mang cả ác nghiệp sanh cõi Đồng Cư, gửi thể chất vào hoa sen, vĩnh viễn dứt hết mọi ác duyên thoái chuyển.</p>
    <p>4) <em>Tất cánh bất thoái</em>: Niệm Phật bất luận nhất tâm hay tán loạn, hiểu hay chẳng hiểu, đều là nhân duyên giải thoát một ngày mai. Danh hiệu Phật A Di Đà, danh hiệu kinh này, danh hiệu chư Phật sáu phương, 3 thứ này khi đã lọt vào tai rồi không bao giờ luống uổng.</p>
    <p>Đặc biệt kinh có lực dụng lạ lùng là có thể khiến người tu đới nghiệp vãng sanh về cõi Đồng Cư chứng Vị bất thoái cùng Bồ-tát bổ xứ ở chung.</p>
    <h2 id="v-giao-tuong">V. Giáo tướng</h2>
    <p>Kinh A Di Đà thuộc về Đại thừa Bồ-tát tạng, loại “không ai hỏi mà Phật tự nói”. Bí áo của Hoa Nghiêm, cốt tủy của Pháp Hoa, tâm yếu của chư Phật, chỉ nam của Bồ-tát hạnh, đều có ở bộ kinh này. Tán thán bao nhiêu cũng chưa đủ, thỉnh các bậc trí tuệ để ý.</p>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-kinh-a-di-da-yeu-giai-bai-6-ngu-trung-huyen-nghia',
  slug: 'bai-6-ngu-trung-huyen-nghia',
  title: 'Ngũ trùng huyền nghĩa',
  type: 'article',
  status: 'published',
  order: 6,
  createdAt: '2026-12-15',
  updatedAt: '2026-12-15',
  learningMethods: [
    {
      type: 'reading',
      label: 'Bản đọc',
      icon: 'mdi:book-open-page-variant',
      readingContent,
      tableOfContents: [
        { id: 'i-ten-kinh', label: 'I. Tên kinh' },
        { id: 'ii-the-chat-cua-kinh', label: 'II. Thể chất của kinh' },
        { id: 'iii-ton-chi-cua-kinh', label: 'III. Tôn chỉ của kinh' },
        { id: 'iv-luc-dung-cua-kinh', label: 'IV. Lực dụng của kinh' },
        { id: 'v-giao-tuong', label: 'V. Giáo tướng' },
      ],
    },
  ],
}

export default lesson
