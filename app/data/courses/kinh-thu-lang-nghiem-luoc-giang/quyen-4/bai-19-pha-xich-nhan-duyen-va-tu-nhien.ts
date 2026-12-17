import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <h2 id="muc-x-lai-pha-xich-nhan-duyen-tu-nhien-va-trach-chi-biet-nghe-nhieu">Mục X: Lại phá xích nhân duyên, tự nhiên và trách chỉ biết nghe nhiều</h2>
    <h3 id="doan-i-phat-nghi-ma-hoi">Đoạn I — Phát nghi mà hỏi</h3>
    <p>Khi bấy giờ ông A Nan, ở trong đại chúng, đảnh lễ chân Phật, đứng dậy bạch Phật: “Đức Thế Tôn hiện nói về các nghiệp sát, đạo, dâm. Về ba duyên đoạn rồi, thì ba nhân không sinh và tính điên anh Diễn Nhã Đạt Đa trong tâm tự hết; hết, tức là Bồ đề, không do người khác đưa tới; như thế, rõ ràng là nhân duyên rồi, làm sao đức Như lai lại bỏ nghĩa nhân duyên? Chính tôi, do nhân duyên, mà tâm được khai ngộ.</p>
    <p>Bạch Thế Tôn, nghĩa ấy đâu chỉ đối với hàng Thanh Văn hữu học ít tuổi như chúng tôi, mà hiện nay, trong Hội này, ông Đại Mục Kiền Liên, ông Xá Lỵ Phất, ông Tu Bồ Đề v.v... cũng từ ông Lão Phạm Chí nghe lý nhân duyên của Phật, mà phát tâm khai ngộ, được thành quả vô lậu. Nay Phật dạy rằng Bồ đề không do nhân duyên, thì các thuyết tự nhiên của bọn Câu Xá Lỵ, thành Vương Xá, lại thành Đệ nhất nghĩa. Xin Phật rủ lòng đại bi, khai phá chỗ mê lầm cho chúng tôi”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Trong đoạn này, sau khi nghe Phật dạy, hễ đoạn được ba cái duyên đi theo phân biệt rồi, thì ba cái nhân không sinh ra thế giới, chúng sinh, nghiệp quả và nhận thức mê lầm của tự tâm tự diệt; diệt rồi, tức là bản tính Bồ đề, không do người khác đưa tới, thì ông A Nan lại nghi rằng đó rõ ràng là nhân duyên và chẳng hiểu tại sao Phật lại bác nghĩa nhân duyên. Ông A Nan còn dẫn chứng nhiều vị đệ tử Phật và chính ông nữa, cũng do nhân duyên mà được giác ngộ. Huống nữa, nếu giác ngộ không do nhân duyên, thì không lẽ giác ngộ lại do tự nhiên; và đã là tự nhiên, thì nào khác gì những thuyết tự nhiên của các ngoại đạo.</em></p>
      <p><em>Câu hỏi của ông A Nan chứng tỏ ông chưa thật viên ngộ Như Lai tạng tính. Chưa viên ngộ thì không thể viên tu; do đó, trong những đoạn kinh về sau, Phật dạy ông A Nan về những phương pháp tiệm thứ tu hành, đồng thời, trách ông nhớ nhiều đạo lý của Phật, nhưng vẫn chưa rõ chỗ Phật muốn chỉ.</em></p>
    </div>
    <h3 id="doan-ii-gan-cung-cho-nghi">Đoạn II — Gạn cùng chỗ nghi</h3>
    <p>Phật bảo ông A Nan: “Tức như anh Diễn Nhã Đạt Đa trong thành, nếu diệt trừ được nhân duyên tính điên, thì tính không điên tự nhiên hiện ra; các lý nhân duyên, tự nhiên, cuối cùng chỉ như vậy”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Đáp lại câu hỏi của ông A Nan, Phật đã dạy: “Tức như anh Diễn Nhã Đạt Đa trong thành, nếu diệt trừ được nhân duyên tính điên, thì tính không điên tự nhiên hiện ra; các lý nhân duyên tự nhiên cuối cùng chỉ như vậy”. Lời Phật dạy tuy vắn tắt, nhưng ý nghĩa rất sâu xa. Nhân duyên và tự nhiên đối đãi với nhau mà thành, hễ là nhân duyên, thì không tự nhiên, hễ là tự nhiên, thì không nhân duyên; nếu nhân duyên tính điên được diệt trừ, thì tính không điên tự nhiên hiện ra; nếu nhân duyên tính không điên bị diệt trừ, thì tính điên tự nhiên hiện ra; nhân duyên và tự nhiên chỉ là những danh từ đối đãi, không có gì là thật thể.</em></p>
    </div>
    <h3 id="doan-iii-lay-vi-du-cai-dau-khong-mat-de-chi-cai-dien-la-hu-vong">Đoạn III — Lấy ví dụ cái đầu không mất để chỉ cái điên là hư vọng</h3>
    <p>“A Nan, như cái đầu anh Diễn Nhã Đạt Đa vốn là tự nhiên, nó đã tự nhiên như thế, thì có lúc nào lại không tự nhiên, vậy vì nhân duyên gì, mà sợ cái đầu, phát điên bỏ chạy? Nếu cái đầu tự nhiên, vì nhân duyên mà điên, thì sao không tự nhiên, vì nhân duyên mà mất đi? Cái đầu vốn không mất, điên sợ giả dối phát ra, chứ nào có thay đổi gì, mà phải nhờ đến nhân duyên. Nếu tính điên vốn là tự nhiên và vốn có sẵn tính điên sợ, thì khi chưa điên, cái điên núp vào chỗ nào? Nếu tính không điên là tự nhiên, thì cái đầu vẫn không việc gì, sao lại phát điên bỏ chạy? Nếu ngộ được cái đầu sẵn có, biết mình vì phát điên mà bỏ chạy, thì nhân duyên và tự nhiên đều là hý luận”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Rồi Phật lấy cái đầu của anh Diễn Nhã Đạt Đa mà làm ví dụ. Nếu cái đầu là tự nhiên, thì nó phải tự nhiên mãi như thế, vì sao lại phát điên bỏ chạy; nhưng dầu phát điên bỏ chạy, cái đầu vẫn còn nguyên vẹn, nào có thay đổi gì, mà cần đến nhân duyên. Nếu tính điên là tự nhiên, thì sao trước kia lại không điên; nếu tính không điên là tự nhiên, thì cái đầu vẫn không việc gì, sao lại phát điên bỏ chạy. Đến khi ngộ được cái đầu vẫn như cũ, biết vì phát điên mà bỏ chạy, thì nhân duyên và tự nhiên đều là những lời nói nhảm, không có giá trị gì cả.</em></p>
      <p><em>Tâm tính của chúng sinh thường trụ, không thay đổi, chỉ vì bệnh bất giác giả dối lầm nhận có sinh có diệt, nên mới nhận có nhân duyên hòa hợp mà sinh, có nhân duyên tan rã mà diệt; trót nhận cái sinh diệt là nhân duyên, thì nhận cái không sinh diệt là tự nhiên. Do những nhận thức sai lầm như vậy, mới sinh ra những danh từ nhân duyên và tự nhiên. Nếu trực nhận bản tính bất sinh bất diệt, thì chính nơi sinh, không có gì đáng gọi là sinh, chính nơi diệt, không có gì đáng gọi là diệt, thiết thực ra ngoài các danh từ đối đãi giả dối, ra ngoài những cái sinh diệt và không sinh diệt, không thấy gì đáng gọi là nhân duyên và tự nhiên cả. Ngược lại, nếu đem những danh từ nhân duyên, tự nhiên, sinh diệt, bất sinh diệt mà tìm hiểu tâm tính, thì rốt cuộc cũng chỉ lẩn quẩn trong vòng vọng tưởng mà thôi.</em></p>
    </div>
    <h3 id="doan-iv-pha-xich-nhan-duyen-va-tu-nhien-dan-vao-bo-de">Đoạn IV — Phá xích nhân duyên và tự nhiên, dẫn vào Bồ Đề</h3>
    <p>“Vậy nên tôi nói: Ba duyên đoạn trừ rồi, tức là tâm Bồ đề. Tâm Bồ đề sinh, tâm sinh diệt diệt, đó chỉ là sinh diệt. Diệt và sinh đều hết, thì gọi là vô công dụng đạo. Nếu có tự nhiên, như vậy là phát minh tâm tự nhiên sinh, tâm sinh diệt diệt, thế cũng là sinh diệt và lấy cái không sinh diệt, gọi là tự nhiên. Cũng như, trong thế gian các tướng hòa lẫn thành ra một thể, gọi là tính hòa hợp; cái không phải hòa hợp, thì gọi là tính bản nhiên. Bản nhiên không phải bản nhiên, hòa hợp không phải hòa hợp, hòa hợp và bản nhiên đều rời bỏ, rời bỏ và không rời bỏ đều “phi”, câu nói này, mới gọi là pháp không hý luận.</p>
    <p>Bồ đề Niết Bàn còn ở xa xôi, nếu ông không trải qua nhiều kiếp siêng năng tu chứng, thì tuy ghi nhớ diệu lý thanh tịnh mười hai bộ kinh của thập phương Như Lai, như cát sông Hằng, cũng chỉ càng thêm hý luận.</p>
    <p>Ông tuy nói lý nhân duyên, tự nhiên chắc chắn rõ ràng, người đời gọi ông là đa văn bậc nhất. Với cái huân tập đa văn nhiều kiếp đó, ông không thoát khỏi được nạn Ma Đăng Già, phải đợi thần chú Phật đỉnh của tôi, làm cho lửa dâm trong tâm nàng Ma Đăng Già hết đi và nàng được quả A Na Hàm, ở trong Phật pháp thành rừng tinh tiến, sông ái khô cạn, mới khiến cho ông được giải thoát. Vậy nên ông A Nan, tuy ông nhiều kiếp ghi nhớ những pháp bí mật diệu nghiêm của Như Lai, cũng không bằng một ngày tu nghiệp vô lậu, xa rời hai khổ ưa ghét thế gian. Như nàng Ma Đăng Già, trước kia là dâm nữ, do sức thần chú, tiêu diệt lòng ưa muốn, nay ở trong Phật pháp, gọi tên là Tính Tỷ Khưu Ni, cùng với mẹ La Hầu La là Gia Du Đà La, đồng ngộ nhân trước, biết đã trải qua nhiều đời, nhân vì tham ái mà khổ, một niệm huân tu pháp vô lậu thiện, thì người đã ra khỏi ràng buộc, người thì được Phật thụ ký, làm sao, ông còn tự dối mình, mắc míu mãi trong vòng nghe thấy”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Vì vậy nên Phật dạy: Đoạn trừ ba duyên đi theo phân biệt, tức là tâm Bồ đề. Nếu chấp có tâm Bồ đề sinh, có tâm sinh diệt diệt, thì còn mắc míu trong sinh diệt. Sinh và diệt đối đãi với nhau, không sinh tức là diệt, không diệt tức là sinh, chỉ khi nào giác ngộ diệt và sinh đều như huyễn như hóa, không có tự tính, thì mới đi đến “vô công dụng đạo”. Chúng sinh quanh lộn trong vòng danh từ đối đãi, không nhận có sinh thì nhận có diệt, không nhận có nhân duyên thì nhận có tự nhiên, không nhận có hòa hợp thì nhận có bản nhiên, nên không ra khỏi vòng danh tướng. Cần phải rời bỏ các danh tướng, cho đến rời bỏ cả cái rời bỏ và cái không rời bỏ nữa, thì mới thật chứng pháp giới tính tuyệt đối, ra ngoài các danh tướng. Pháp giới tính tuyệt đối phải chính mình trực nhận, chứ không phải do danh từ mà biết được. Nếu chỉ theo danh từ, giảng nghĩa kinh điển rất rành mạch đi nữa, thì cũng chỉ là nói chuyện trong chiêm bao mà thôi. Làm như thế, trở lại không bằng những người, chỉ nghe được vài câu Phật pháp, mà thiết thật tu hành đoạn trừ phiền não, lần lượt chứng những quả vị trong Phật giáo.</em></p>
    </div>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-kinh-thu-lang-nghiem-luoc-giang-bai-19-pha-xich-nhan-duyen-va-tu-nhien',
  slug: 'bai-19-pha-xich-nhan-duyen-va-tu-nhien',
  title: 'Mục X: Phá xích nhân duyên, tự nhiên và dẫn vào Bồ Đề',
  type: 'article',
  status: 'published',
  order: 4,
  createdAt: '2026-12-17',
  updatedAt: '2026-12-17',
  learningMethods: [
    {
      type: 'reading',
      label: 'Bản đọc',
      icon: 'mdi:book-open-page-variant',
      readingContent,
      tableOfContents: [
        { id: 'muc-x-lai-pha-xich-nhan-duyen-tu-nhien-va-trach-chi-biet-nghe-nhieu', label: 'Mục X: Lại phá xích nhân duyên, tự nhiên và trách chỉ biết nghe nhiều' },
        { id: 'doan-i-phat-nghi-ma-hoi', label: 'Đoạn I — Phát nghi mà hỏi', indent: 1 },
        { id: 'doan-ii-gan-cung-cho-nghi', label: 'Đoạn II — Gạn cùng chỗ nghi', indent: 1 },
        { id: 'doan-iii-lay-vi-du-cai-dau-khong-mat-de-chi-cai-dien-la-hu-vong', label: 'Đoạn III — Lấy ví dụ cái đầu không mất để chỉ cái điên là hư vọng', indent: 1 },
        { id: 'doan-iv-pha-xich-nhan-duyen-va-tu-nhien-dan-vao-bo-de', label: 'Đoạn IV — Phá xích nhân duyên và tự nhiên, dẫn vào Bồ Đề', indent: 1 },
      ],
    },
  ],
}

export default lesson
