import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <h2 id="phan-thu-ba-phan-luu-thong">Phần thứ ba - Phần Lưu Thông</h2>
    <h2 id="chuong-i-luu-thong-cua-kinh-nay">Chương I: Lưu thông của kinh nầy</h2>
    <h2 id="muc-i-duoc-phuc-hon-ca">Mục I: Được phúc hơn cả</h2>
    <p>“A Nan, ví như có người đem các thứ thất bảo đầy nhẫy hư không cùng khắp mười phương, dâng lên chư Phật như số vi trần, vâng thờ cúng dường, tâm không lúc nào xao lãng; ý ông nghĩ thế nào, người đó, do nhân duyên cúng dường Phật như thế, được phúc có nhiều chăng?’.</p>
    <p>Ông A Nan đáp rằng: “Hư không không hết, trân bảo không cùng; ngày xưa, có chúng sanh cúng Phật bảy đồng tiền, đến khi xả thân, còn được vị Chuyển Luân Vương; huống nữa, hiện tiền hư không đã cùng hết, cõi Phật đã đầy khắp và đều cúng đồ trân bảo, thì dầu suy nghĩ cùng tột các kiếp, cũng không thể thấu được; phúc ấy, làm sao còn có bờ bến”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Muốn so sánh được phúc nhiều ít, trong lúc bố thí, thì thường thường so sánh của nhiều ít, người được bố thí là ai và cái tâm bố thí như thế nào. Trong đoạn nầy, Phật ví dụ có người bố thí trân bảo cùng khắp hư không, như thế, là của rất nhiều, không thể kể xiết, lại cúng dường vi trần chư Phật là phúc điền vô thượng và tâm thì luôn nghĩ việc cúng dường thừa sự, không hề xao lãng rất là quý hóa. Bố thí như thế, thì quả phúc thật là vô lượng.</em></p>
    </div>
    <h2 id="muc-ii-tieu-toi-hon-ca">Mục II: Tiêu tội hơn cả</h2>
    <p>Phật bảo ông A nan: “Chư Phật Như Lai, lời nói không hư vọng. Ví như có người gây đủ các tội tứ trọng, thập ba la di, giây lát phải trải qua địa ngục A Tỳ phương nầy phương khác, cho đến cùng tột các địa ngục Vô Gián thập phương, không nơi nào, không phải trải qua; nếu người đó, dùng một niệm đem pháp môn nầy, khai thị cho người chưa học trong đời mạt pháp thì tội chướng người đó liền được tiêu diệt, biến cái nhân phải chịu khổ địa ngục, thành cái nhân sinh về An Lạc Quốc, được phúc vượt hơn người thí cúng trước kia, trăm lần, ngàn lần, ngàn vạn ức lần, như thế, cho đến toán số thí dụ không thể nói hết được”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Nhưng, nếu có người nếu có người làm đủ các tội nặng, sắp phải đọa vào nhiều địa ngục A Tỳ và địa ngục Vô Gián, lại biết, chỉ trong một niệm, đem pháp môn Thủ Lăng Nghiêm truyền dạy cho người chưa học, trong đời mạt pháp, thì chẳng những người đó, liền hết sạch các tội, mà còn được sinh về cõi Phật, được phúc nhiều hơn người bố thí trước kia, không biết bao nhiêu lần mà kể.</em></p>
    </div>
    <h2 id="muc-iii-tru-ma-hon-ca">Mục III: Trừ ma hơn cả</h2>
    <p>“A Nan, nếu có chúng sinh, biết tụng kinh nầy, biết trì chú nầy, như tôi nói rộng ra, thì cùng tột các kiếp cũng không hết; nếu nương theo lời dạy của tôi, y như lời dạy mà tu hành, thì thẳng đến đạo Bồ đề, không còn có các ma sự”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Kinh nầy chỉ rõ đường lối tu hành chân chính, phân tích ma sự rõ ràng, nên người nào biết tụng kinh nầy, biết trì chú nầy, thì đã gieo cho mình hạt giống của tự giác thánh trí, phúc quả không thể hết được Nếu biết nương theo kinh này mà tu hành, thì đi thẳng đến đạo Bồ đề, không còn có các ma sự.</em></p>
      <p><em>Giảng dạy kinh nầy, đọc tụng kinh nầy, tu hành theo kinh nầy, được phúc lớn như thế, là vì kinh nầy, chỉ cho chúng sinh biết được Phật tính của mình, dạy cho chúng sinh con đường tu hành thành Phật, nhập vào then chốt của nhân quả, nên những tội phúc trong vòng nhân quả, quyết không thể ảnh hưởng và so sánh được.</em></p>
    </div>
    <h2 id="chuong-ii-luu-thong-chung">Chương II: Lưu thông chung</h2>
    <p>Phật nói kinh nầy rồi, các vị Tỷ Khưu, Tỷ Khưu Ni, Ưu bà tắc, Ưu bà di, tất cả loài trời, loài người, loài a tu la thế gian, các vị Bồ Tát, Nhị thừa, Thánh tiên, Đồng tử cõi khác và các Đại lực quỷ thần mới phát tâm, đều rất vui mừng, làm lễ mà lui.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Phật nói kinh nầy xong, tất cả các tứ chúng đều rất vui mừng, làm lễ mà lui, chứng tỏ thính chúng đều lĩnh hội được lời Phật dạy, vui mừng tuân theo lời Phật dạy, mà tự lợi lợi tha.</em></p>
    </div>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-kinh-thu-lang-nghiem-luoc-giang-bai-47-phan-luu-thong',
  slug: 'bai-47-phan-luu-thong',
  title: 'Phần Thứ Ba – Phần Lưu Thông',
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
        { id: 'phan-thu-ba-phan-luu-thong', label: 'Phần thứ ba - Phần Lưu Thông' },
        { id: 'chuong-i-luu-thong-cua-kinh-nay', label: 'Chương I: Lưu thông của kinh nầy' },
        { id: 'muc-i-duoc-phuc-hon-ca', label: 'Mục I: Được phúc hơn cả' },
        { id: 'muc-ii-tieu-toi-hon-ca', label: 'Mục II: Tiêu tội hơn cả' },
        { id: 'muc-iii-tru-ma-hon-ca', label: 'Mục III: Trừ ma hơn cả' },
        { id: 'chuong-ii-luu-thong-chung', label: 'Chương II: Lưu thông chung' },
      ],
    },
  ],
}

export default lesson
