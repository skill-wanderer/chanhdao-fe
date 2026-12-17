import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <h3 id="doan-i-gan-hoi-de-chi-ro-dau-nut">Đoạn I — Gạn hỏi để chỉ rõ đầu nút</h3>
    <p>Phật bảo ông A Nan: “Chắc hẳn ông không muốn thành ra sáu nút và trông mong chỉ thành một thể, thì ông phải làm thế nào?’’.</p>
    <p>Ông A Nan bạch: “Nếu còn những nút đó, thì thị phi sôi nổi, trong đó, tự sinh ra nút này không phải nút kia, nút kia không phải nút này. Nếu ngày nay, đức Như Lai cởi bỏ tất cả, không sinh nút nữa thì không có bỉ thử, còn không gọi là một, làm sao mà thành sáu được”.</p>
    <p>Phật dạy: “Cái nghĩa cởi cả sáu, một cũng không còn, thì cũng như thế. Do từ vô thỉ, tâm ông điên loạn, tri kiến vọng phát ra, vọng phát mãi không thôi, làm cho tri kiến sinh bệnh, phát ra trần tướng; như trông con mắt mỏi mệt, thì có hoa đốm lăng xăng; tất cả những tướng thế gian, núi sông, đất liền, sống chết, Niết Bàn, không nhân gì rối rít khởi lên, trong tính sáng suốt yên lặng, đều là những tướng hoa đốm điên đảo do bệnh mê lầm phát ra”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Trong đoạn này, Phật dạy cần phải cởi hết các nút, không còn sự đối đãi bên này, bên kia, thì mới cởi được cả sáu và một cũng không còn; cần phải diệt tất cả những quan niệm đồng nhau, khác nhau, không thấy có gì đáng gọi là năng, là sở, thì mới rõ được mê lầm và giác ngộ chỉ là một giấc chiêm bao và bản lai tâm tính vẫn thường yên lặng sáng suốt, không có sai khác.</em></p>
    </div>
    <h3 id="doan-ii-hoi-cach-coi-nut">Đoạn II — Hỏi cách cởi nút</h3>
    <p>Ông A Nan bạch: “Cái bệnh mê lầm giống như cái nút kia, làm sao cởi bỏ cho được?”.</p>
    <p>Đức Như Lai, lấy tay cầm cái khăn có nút, kéo riêng mối bên trái, rồi hỏi ông A Nan rằng: “Thế này có cởi được chăng?”.</p>
    <p>- Thưa Thế Tôn, không.</p>
    <p>Phật liền lấy tay kéo riêng mối bên phải rồi lại hỏi ông A Nan: “Thế này có cởi được chăng?”.</p>
    <p>- Thưa Thế Tôn, không.</p>
    <p>Phật bảo ông A Nan: “Nay tôi lấy tay kéo mối bên phải, bên trái mà rốt cuộc không cởi được, vậy ông dùng phương tiện thế nào mà cởi cho được”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Ông A Nan hỏi cách cởi nút, thì Phật lấy tay kéo đầu khăn bên phải, kéo đầu khăn bên trái và hỏi ông A Nan, như thế có cởi được chăng? Ông A Nan bạch Phật rằng làm như thế, thì không cởi được, thì Phật hỏi ông, nên làm cách nào mới cởi được?</em></p>
    </div>
    <h3 id="doan-iii-xet-nhan-tru-bo-trung-tam-cai-nut-thi-tieu-duoc-vong-tro-ve-cha">Đoạn III — Xét nhận trừ bỏ trung tâm cái nút, thì tiêu được vọng, trở về chân</h3>
    <p>Ông A Nan bạch Phật rằng: “Thưa Thế Tôn, nên mở nơi trung tâm cái nút thì tan rã ngay”.</p>
    <p>Phật bảo ông A Nan: “Đúng thế, đúng thế, muốn trừ cái nút thì phải cởi nơi trung tâm.</p>
    <p>A Nan, tôi nói Phật pháp do nhân duyên sinh, không phải lấy những tướng hòa hợp thô phù của thế gian. Như Lai phát minh các pháp thế gian và xuất thế gian, đều biết rõ bản nhân của nó theo những duyên gì mà phát ra, cho đến một giọt mưa ở ngoài hằng sa thế giới cũng biết số mục, hiện tiền các thứ cây tùng thẳng, cây gai cong, chim hộc trắng, chim quạ đen, đều rõ nguyên do. Vậy nên A Nan, tùy tâm ông lựa chọn nơi sáu căn; nếu trừ được cái nút nơi căn ấy rồi, thì trần tướng tự tiêu diệt; các vọng đã tiêu mất, thì chả phải chân là gì”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Ông A Nan bạch Phật rằng phải ở nơi trung tâm cái nút mà cởi, thì mới cởi được, thì Phật dạy như thế là đúng, muốn cởi cái nút, thì cởi ở nơi trung tâm. Trung tâm của tất cả các sự mê lầm, là do không nhận rõ tâm tính vẫn thường diệu, thường minh, chỉ theo cái tính minh, không biết cái tính diệu, nên thành ra có năng, có sở, đối đãi với nhau, giả dối phân biệt, không thấy các pháp theo duyên mà hiện ra như có, chứ không phải thật có, theo duyên mà hiện ra như không, chứ không phải thật không, thật tính vốn là tính diệu chân như, không có sai khác. Do chúng sinh chấp trước có năng, có sở, có tướng phần, có kiến phần, mà phát hiện ra có sáu căn; nhưng xét cho kỹ, thì căn nào cũng theo duyên, biến hiện không có thật tính và chỉ là tính diệu chân như của Như Lai tạng. Tính ấy viên mãn thông suốt, ở nơi thánh cũng không thêm, ở nơi phàm cũng không bớt. Người tu hành, tùy theo căn cơ của mình, đi sâu vào một sự, một vật, để nhận rõ diệu chân như tính, rồi mới biết tất cả vật chỉ là diệu chân như tính; lúc đó, sáu căn phân biệt, sáu trần đối đãi hiện ra, đều chỉ là tính diệu chân như; không sinh ra mê lầm phiền não. Trong kinh này, Phật giảng dạy nhiều về căn tính, nên Phật dạy ông A Nan lựa trong sáu căn, căn nào thích hợp nhứt, thì đi sâu vào để nhận rõ căn tính, cởi hết cái nút mê lầm nơi căn đó, thì các mê lầm đều tiêu mất và tính diệu chân như xuất hiện.</em></p>
    </div>
    <h3 id="doan-iv-chi-ve-cot-lai-co-thu-lop-thi-coi-ra-cung-phai-co-truoc-sau">Đoạn IV — Chỉ về cột lại có thứ lớp, thì cởi ra cũng phải có trước sau</h3>
    <p>“A Nan, nay tôi lại hỏi ông: “Cái khăn hoa nầy hiện có sáu nút, nếu đồng một thời cởi ra, thì có thể đồng một thời trừ hết được chăng?”.</p>
    <p>- Thưa Thế Tôn, không. Những cái nút này, khi cột lại, vốn có thứ lớp, thì ngày nay cũng theo thứ lớp mà cởi; sáu cái nút tuy đồng một thể, nhưng cột lại không đồng một thời, thì khi cởi nút, làm sao đồng một thời, mà trừ hết được?”.</p>
    <p>Phật dạy: “Việc cởi trừ cái nút nơi sáu căn cũng giống như vậy. Căn ấy khi bắt đầu cởi ra, thì trước hết được nhân không, đến khi tính không viên mãn sáng suốt, thì giải thoát pháp chấp. Pháp chấp được giải thoát rồi, cả cái nhân không và pháp không cũng không còn; thế thì gọi là Bồ Tát do Tam ma đề mà chứng được vô sinh nhẫn”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Trong đoạn này, Phật dạy, tuy cái khăn là một, nhưng đã cột thành sáu nút thì đến khi cởi, cũng phải cởi từ nút này đến nút khác. Muốn diệt trừ các thói mê lầm cũng vậy, về lý, tuy có thể giác ngộ rất nhanh, nhưng về sự, thì phải lần lượt diệt trừ, từ những mê lầm nông cạn, đến những mê lầm thầm kín nhỏ nhiệm nhất. Thói quen mê lầm chấp ngã nông cạn hơn, thì được giải trừ trước, rồi về sau mới giải trừ được pháp chấp, dứt trừ trần sa hoặc cho đến không còn gì phải diệt trừ nữa, thì mới chứng được tính chân không và an trụ nơi vô sinh pháp nhẫn. An trụ nơi vô sinh pháp nhẫn là đương lúc tất cả các sự vật duyên khởi sinh ra, trực nhận không có gì đáng gọi là sinh, do đó, dầu hiện ra vô lượng thân, vô lượng cảnh, cũng vẫn an trụ mãi mãi nơi pháp giới tính bất sinh bất diệt.</em></p>
    </div>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-kinh-thu-lang-nghiem-luoc-giang-bai-24-chi-coi-nut-truoc-sau',
  slug: 'bai-24-chi-coi-nut-truoc-sau',
  title: 'Mục III: Chỉ cởi nút trước sau',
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
        { id: 'doan-i-gan-hoi-de-chi-ro-dau-nut', label: 'Đoạn I — Gạn hỏi để chỉ rõ đầu nút', indent: 1 },
        { id: 'doan-ii-hoi-cach-coi-nut', label: 'Đoạn II — Hỏi cách cởi nút', indent: 1 },
        { id: 'doan-iii-xet-nhan-tru-bo-trung-tam-cai-nut-thi-tieu-duoc-vong-tro-ve-cha', label: 'Đoạn III — Xét nhận trừ bỏ trung tâm cái nút, thì tiêu được vọng, trở về chân', indent: 1 },
        { id: 'doan-iv-chi-ve-cot-lai-co-thu-lop-thi-coi-ra-cung-phai-co-truoc-sau', label: 'Đoạn IV — Chỉ về cột lại có thứ lớp, thì cởi ra cũng phải có trước sau', indent: 1 },
      ],
    },
  ],
}

export default lesson
