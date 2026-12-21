import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <p class="text-center italic text-text-muted">(Anandabhaddekaratta Sutta)</p>
    <p>Như vầy tôi nghe:</p>
    <p>Một thời Thế Tôn ở Savatthi (Xá-vệ), Jetavana (Kỳ-đà lâm), tại tinh xá ông Anathapindika (Cấp Cô Độc).</p>
    <p>Lúc bấy giờ Tôn giả Ananda (A-nan) tại hội trường thuyết thị, khích lệ, làm cho phấn khởi, làm cho hoan hỷ các Tỷ-kheo với bài thuyết pháp. (Tôn giả) giảng Nhứt Dạ Hiền Giả, tổng thuyết và biệt thuyết. Rồi Thế Tôn vào buổi chiều, từ Thiền tịnh độc cư đứng dậy đi đến hội trường, sau khi đến, ngồi trên chỗ đã soạn sẵn. Sau khi ngồi, Thế Tôn gọi các Tỷ-kheo:</p>
    <p>-- Này các Tỷ-kheo, ai tại hội trường đã thuyết thị, khích lệ, làm cho phấn khởi, làm cho hoan hỷ các Tỷ-kheo với bài thuyết pháp. Ai đã giảng Nhứt Dạ Hiền Giả, tổng thuyết và biệt thuyết?</p>
    <p>-- Bạch Thế Tôn, Tôn giả Ananda tại hội trường đã thuyết thị, khích lệ, làm cho thích thú, làm cho hoan hỷ các Tỷ-kheo với bài thuyết pháp. (Tôn giả) đã giảng Nhứt Dạ Hiền Giả, tổng thuyết và biệt thuyết.</p>
    <p>Rồi Thế Tôn bảo Tôn giả Ananda:</p>
    <p>-- Nhưng như thế nào, này Ananda, Ông đã thuyết thị, khích lệ, làm cho phấn khởi, làm cho hoan hỷ các Tỷ-kheo với bài thuyết pháp? Ông có phải đã giảng Nhứt Dạ Hiền Giả, tổng thuyết và biệt thuyết?</p>
    <p>-- Đúng vậy, bạch Thế Tôn, con đã thuyết thị, khích lệ, làm cho phấn khởi, làm cho hoan hỷ các Tỷ-kheo với bài thuyết pháp. Con đã giảng Nhứt Dạ Hiền Giả, tổng thuyết và biệt thuyết:</p>
    <blockquote>
      <p><em>Quá khứ không truy tìm<br />
      Tương lai không ước vọng.<br />
      Quá khứ đã đoạn tận,<br />
      Tương lai lại chưa đến,<br />
      Chỉ có pháp hiện tại<br />
      Tuệ quán chính ở đây.<br />
      Không động, không rung chuyển<br />
      Biết vậy, nên tu tập,<br />
      Hôm nay nhiệt tâm làm,<br />
      Ai biết chết ngày mai?<br />
      Không ai điều đình được,<br />
      Với đại quân thần chết,<br />
      Trú như vậy nhiệt tâm,<br />
      Đêm ngày không mệt mỏi,<br />
      Xứng gọi Nhứt dạ Hiền,<br />
      Bậc an tịnh, trầm lặng.</em></p>
    </blockquote>
    <p>Và này các Hiền giả, thế nào là truy tìm quá khứ? Vị ấy nghĩ: "Như vậy là sắc của tôi trong quá khứ", và truy tìm sự hân hoan trong ấy; "Như vậy là thọ của tôi trong quá khứ", và truy tìm sự hân hoan trong ấy; "Như vậy là tưởng của tôi trong quá khứ", và truy tìm sự hân hoan trong ấy; "Như vậy là hành của tôi trong quá khứ", và truy tìm sự hân hoan trong ấy, "Như vậy, là thức của tôi trong quá khứ", và truy tìm sự hân hoan trong ấy. Như vậy, này các Hiền giả, là truy tìm quá khứ.</p>
    <p>Và này các Hiền giả, thế nào là không truy tìm quá khứ? Vị ấy nghĩ: "Như vậy là sắc của tôi trong quá khứ", và không truy tìm sự hân hoan trong ấy; "Như vậy là thọ của tôi trong quá khứ", và không truy tìm sự hân hoan trong ấy; "Như vậy là tưởng của tôi... Như vậy là hành của tôi... Như vậy là thức của tôi trong quá khứ"; và không truy tìm sự hân hoan trong ấy. Như vậy, này các Hiền giả, là không truy tìm quá khứ.</p>
    <p>Và này các Hiền giả, thế nào ước vọng tương lai? Vị ấy nghĩ: "Mong rằng như vậy sẽ là sắc của tôi trong tương lai", và truy tìm sự hân hoan trong ấy; "Mong rằng như vậy sẽ là thọ của tôi trong tương lai", và truy tìm sự hân hoan trong ấy; "Mong rằng như vậy là tưởng của tôi... là hành của tôi... Như vậy là thức của tôi trong tương lai", và truy tìm sự hân hoan trong ấy. Như vậy, này các Hiền giả, là ước vọng trong tương lai.</p>
    <p>Và này các Hiền giả, thế nào là không ước vọng trong tương lai? Vị ấy nghĩ: "Mong rằng như vậy sẽ là sắc của tôi trong tương lai", và không truy tìm hân hoan trong ấy; "Mong rằng như vậy sẽ là thọ của tôi trong tương lai", và không truy tìm hân hoan trong ấy; "Mong rằng như vậy sẽ là tưởng... sẽ là hành... sẽ là thức của tôi trong tương lai, "và không truy tìm hân hoan trong ấy. Như vậy, này các Hiền giả, là ước vọng trong tương lai.</p>
    <p>Và này các Hiền giả, như thế nào là bị lôi cuốn trong các pháp hiện tại? Ở đây, này các Hiền giả, có kẻ vô văn phàm phu không đi đến các bậc Thánh, không thuần thục pháp các bậc Thánh, không tu tập pháp các bậc Thánh; không đi đến các bậc Chân nhân, không thuần thục pháp các bậc Chân nhân, không tu tập pháp các bậc Chân nhân; quán sắc là tự ngã, hay quán tự ngã là có sắc, hay quán sắc là trong tự ngã, hay quán tự ngã là trong sắc, hay vị ấy quán thọ là tự ngã, hay quán tự ngã là có thọ; hay quán thọ là trong tự ngã, hay quán tự ngã là trong thọ, hay vị ấy quán tưởng là trong tự ngã, hay quán tự ngã là có tưởng, hay vị ấy quán tưởng là tự ngã, hay quán tự ngã là có tưởng, hay vị ấy quán hành là tự ngã, hay vị ấy quán tự ngã là có hành, hay vị ấy quán hành là trong tự ngã, hay vị ấy quán tự ngã là trong hành; hay vị ấy quán thức là tự ngã, hay quán tự ngã là có thức, hay quán thức là trong tự ngã, hay quán tự ngã là trong thức. Như vậy, này các Hiền giả, là bị lôi cuốn trong các pháp hiện tại.</p>
    <p>Và này các Hiền giả, thế nào là không bị lôi cuốn trong các pháp hiện tại? Ở đây, này các Hiền giả, có vị Đa văn Thánh đệ tử đi đến các bậc Thánh, thuần thục pháp các bậc Thánh, tu tập pháp các bậc Thánh, đi đến các bậc Chân nhân, thuần thục pháp các bậc Chân nhân, tu tập pháp các bậc Chân nhân. Vị này không quán sắc là tự ngã, không quán tự ngã là có sắc, không quán sắc là trong tự ngã, không quán tự ngã trong sắc; không quán thọ... không quán tưởng... không quán hành... không quán thức là tự ngã, không quán tự ngã là có thức, không quán thức trong tự ngã, không quán tự ngã trong thức. Như vậy, này các Hiền giả, là không bị lôi cuốn trong các pháp hiện tại.</p>
    <blockquote>
      <p><em>Quá khứ không truy tìm<br />
      Tương lai không ước vọng.<br />
      Quá khứ đã đoạn tận,<br />
      Tương lai lại chưa đến,<br />
      Chỉ có pháp hiện tại<br />
      Tuệ quán chính ở đây.<br />
      Không động, không rung chuyển<br />
      Biết vậy, nên tu tập,<br />
      Hôm nay nhiệt tâm làm,<br />
      Ai biết chết ngày mai?<br />
      Không ai điều đình được,<br />
      Với đại quân thần chết,<br />
      Trú như vậy nhiệt tâm,<br />
      Đêm ngày không mệt mỏi,<br />
      Xứng gọi Nhứt dạ Hiền,<br />
      Bậc an tịnh, trầm lặng.</em></p>
    </blockquote>
    <p>Như vậy, bạch Thế Tôn, con đã thuyết thị, khích lệ, làm cho phấn khởi, làm cho hoan hỷ các Tỷ-kheo. Con đã giảng Nhứt Dạ Hiền Giả, tổng thuyết và biệt thuyết.</p>
    <p>-- Lành thay, lành thay, này Ananda! Lành thay, này Ananda! Ông đã thuyết thị, khích lệ, làm cho phấn khởi, làm cho hoan hỷ các Tỷ-kheo với bài thuyết pháp. Ông đã giảng Nhứt Dạ Hiền Giả, tổng thuyết và biệt thuyết.</p>
    <blockquote>
      <p><em>Quá khứ không truy tìm<br />
      Tương lai không ước vọng.<br />
      Quá khứ đã đoạn tận,<br />
      Tương lai lại chưa đến,<br />
      Chỉ có pháp hiện tại<br />
      Tuệ quán chính ở đây.<br />
      Không động, không rung chuyển<br />
      Biết vậy, nên tu tập,<br />
      Hôm nay nhiệt tâm làm,<br />
      Ai biết chết ngày mai?<br />
      Không ai điều đình được,<br />
      Với đại quân thần chết,<br />
      Trú như vậy nhiệt tâm,<br />
      Đêm ngày không mệt mỏi,<br />
      Xứng gọi Nhứt dạ Hiền,<br />
      Bậc an tịnh, trầm lặng.</em></p>
    </blockquote>
    <p>-- Và thế nào, này Ananda, thế nào là truy tìm quá khứ? Vị ấy nghĩ: "Như vậy là sắc của tôi trong quá khứ", và truy tìm sự hân hoan trong ấy; "Như vậy là thọ của tôi trong quá khứ", và truy tìm sự hân hoan trong ấy; "Như vậy là tưởng của tôi trong quá khứ", và truy tìm sự hân hoan trong ấy; "Như vậy là hành của tôi trong quá khứ", và truy tìm sự hân hoan trong ấy, "Như vậy, là thức của tôi trong quá khứ", và truy tìm sự hân hoan trong ấy. Như vậy, này Ananda, là truy tìm quá khứ.</p>
    <p>Và này Ananda, thế nào là không truy tìm quá khứ? Vị ấy nghĩ: "Như vậy là sắc của tôi trong quá khứ", và không truy tìm sự hân hoan trong ấy; "Như vậy là thọ của tôi trong quá khứ", và không truy tìm sự hân hoan trong ấy; "Như vậy là tưởng của tôi... Như vậy là hành của tôi... Như vậy là thức của tôi trong quá khứ"; và không truy tìm sự hân hoan trong ấy. Như vậy, này Ananda, là không truy tìm quá khứ.</p>
    <p>Và này Ananda, thế nào ước vọng tương lai? Vị ấy nghĩ: "Mong rằng như vậy sẽ là sắc của tôi trong tương lai", và truy tìm sự hân hoan trong ấy; "Mong rằng như vậy sẽ là thọ của tôi trong tương lai", và truy tìm sự hân hoan trong ấy; "Mong rằng như vậy là tưởng của tôi... là hành của tôi... Như vậy là thức của tôi trong tương lai", và truy tìm sự hân hoan trong ấy. Như vậy, này Ananda, là ước vọng trong tương lai.</p>
    <p>Và này Ananda, thế nào là không ước vọng trong tương lai? Vị ấy nghĩ: "Mong rằng như vậy sẽ là sắc của tôi trong tương lai", và không truy tìm hân hoan trong ấy; "Mong rằng như vậy sẽ là thọ của tôi trong tương lai", và không truy tìm hân hoan trong ấy; "Mong rằng như vậy sẽ là tưởng... sẽ là hành... sẽ là thức của tôi trong tương lai, "và không truy tìm hân hoan trong ấy. Như vậy, này Ananda, là ước vọng trong tương lai.</p>
    <p>Và này Ananda, như thế nào là bị lôi cuốn trong các pháp hiện tại? Ở đây, này Ananda, có kẻ vô văn phàm phu không đi đến các bậc Thánh, không thuần thục pháp các bậc Thánh, không tu tập pháp các bậc Thánh; không đi đến các bậc Chân nhân, không thuần thục pháp các bậc Chân nhân, không tu tập pháp các bậc Chân nhân; quán sắc là tự ngã, hay quán tự ngã là có sắc, hay quán sắc là trong tự ngã, hay quán tự ngã là trong sắc, hay vị ấy quán thọ là tự ngã, hay quán tự ngã là có thọ; hay quán thọ là trong tự ngã, hay quán tự ngã là trong thọ, hay vị ấy quán tưởng là trong tự ngã, hay quán tự ngã là có tưởng, hay vị ấy quán tưởng là tự ngã, hay quán tự ngã là có tưởng, hay vị ấy quán hành là tự ngã, hay vị ấy quán tự ngã là có hành, hay vị ấy quán hành là trong tự ngã, hay vị ấy quán tự ngã là trong hành; hay vị ấy quán thức là tự ngã, hay quán tự ngã là có thức, hay quán thức là trong tự ngã, hay quán tự ngã là trong thức. Như vậy, này Ananda, là bị lôi cuốn trong các pháp hiện tại.</p>
    <p>Và này Ananda, thế nào là không bị lôi cuốn trong các pháp hiện tại? Ở đây, này Ananda, có vị Đa văn Thánh đệ tử đi đến các bậc Thánh, thuần thục pháp các bậc Thánh, tu tập pháp các bậc Thánh, đi đến các bậc Chân nhân, thuần thục pháp các bậc Chân nhân, tu tập pháp các bậc Chân nhân. Vị này không quán sắc là tự ngã, không quán tự ngã là có sắc, không quán sắc là trong tự ngã, không quán tự ngã trong sắc; không quán thọ... không quán tưởng... không quán hành... không quán thức là tự ngã, không quán tự ngã là có thức, không quán thức trong tự ngã, không quán tự ngã trong thức. Như vậy, này Ananda, là không bị lôi cuốn trong các pháp hiện tại.</p>
    <blockquote>
      <p><em>Quá khứ không truy tìm<br />
      Tương lai không ước vọng.<br />
      Quá khứ đã đoạn tận,<br />
      Tương lai lại chưa đến,<br />
      Chỉ có pháp hiện tại<br />
      Tuệ quán chính ở đây.<br />
      Không động, không rung chuyển<br />
      Biết vậy, nên tu tập,<br />
      Hôm nay nhiệt tâm làm,<br />
      Ai biết chết ngày mai?<br />
      Không ai điều đình được,<br />
      Với đại quân thần chết,<br />
      Trú như vậy nhiệt tâm,<br />
      Đêm ngày không mệt mỏi,<br />
      Xứng gọi Nhứt dạ Hiền,<br />
      Bậc an tịnh, trầm lặng.</em></p>
    </blockquote>
    <p>Thế Tôn thuyết giảng như vậy. Tôn giả Ananda hoan hỷ tín thọ lời Thế Tôn dạy.</p>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-kinh-trung-bo-tap-3-kinh-132-a-nan-nhat-da-hien-gia',
  slug: 'kinh-132-a-nan-nhat-da-hien-gia',
  title: '132. Kinh A-nan Nhất Dạ Hiền Giả',
  type: 'article',
  status: 'published',
  order: 2,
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
