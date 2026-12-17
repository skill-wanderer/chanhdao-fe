import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <h3 id="doan-i-thuat-cho-to-ngo">Đoạn I — Thuật chỗ tỏ ngộ</h3>
    <p>Lúc ấy, ông A Nan và cả đại chúng nghe lời từ bi dạy bảo của Phật, kệ tụng tinh túy, diệu lý trong suốt, tâm được khai ngộ, đồng tán thán là pháp chưa từng có.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Ông A Nan và cả đại chúng được nghe bài kệ nhiệm mầu của Phật, nhận rõ căn, trần không hai, thánh, phàm không khác. Mê lầm đem tâm tính mà phân biệt tâm tính, thì tức là vô minh; giác ngộ mọi sự, mọi vật đồng một tâm tính, không có sai khác, thì được giải thoát. Đối với tâm tính thì chân hay phi chân, đều không có thật nghĩa, chỉ khác nhau ở chỗ nhận thức đúng đắn, nhận thức sai lầm mà thôi.</em></p>
      <p><em>Cũng như bóng trong gương, theo nhân duyên mà hiện, thấy bóng trong gương mà chấp là thật, thì có sai lầm, thấy bóng trong gương mà biết không thật, thì có nhận đúng; cái đúng này, đối với cái sai trước kia mà có, chứ bóng trong gương chưa hề thật có, thật không, có gì làm cơ sở cho cái mê và cái ngộ.</em></p>
      <p><em>Ông A Nan đã nhận được tâm tính, đã nhận được chủ yếu của đường tu thành Phật, trong ấy, cũng không có gì đáng gọi là tu, cũng không có gì đáng gọi là chứng; tuy về lý, đã hoàn toàn giác ngộ, nhưng về sự, thì cũng cần phải tu hành để gột rửa những thói quen mê lầm từ trước.</em></p>
      <hr />
    </div>
    <h3 id="doan-ii-cau-khai-thi-thu-lop-coi-nut">Đoạn II — Cầu khai thị thứ lớp cởi nút</h3>
    <p>Ông A Nan chắp tay đảnh lễ bạch Phật: “Nay tôi nghe Phật mở lòng vô giá đại từ dạy cho những câu pháp chân thật thanh tịnh diệu thường, nhưng tâm còn chưa rõ thứ lớp cởi nút, đi đến cởi cả sáu, thì một cũng không còn, xin Phật rủ lòng đại bi thương xót trong Hội này và những kẻ tương lai, bố thí cho pháp âm, rửa sạch những cấu nhiễm trầm trọng của chúng tôi”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Vì vậy, ông A Nan cầu Phật từ bi, vì trong Hội và những người tương lai, dạy vẽ phương pháp tu tiến, đi đến chỗ sáu đã cởi và một cũng không còn, chỉ rõ phương pháp lần lượt đoạn trừ những phiền não mê lầm.</em></p>
    </div>
    <h3 id="doan-iii-cot-nut-cho-xem-va-gan-hoi-dau-nut">Đoạn III — Cột nút cho xem và gạn hỏi đầu nút</h3>
    <p>Liền khi ấy đức Như Lai, nơi sư tử tọa, sửa áo Niết Bàn tăng, vén áo Tăng già lê, dựa ghế thất bảo, đưa tay nơi ghế, lấy cái khăn hoa của cõi trời Kiếp Ba La đã cúng cho Ngài, rồi ở trước đại chúng, cột thành một nút, đưa cho ông A Nan xem và bảo rằng: “Cái này gọi là gì?”. Ông A Nan và đại chúng đều bạch Phật rằng: “Cái này gọi là nút”. Lúc ấy đức Như Lai lại cột khăn hoa thành một nút nữa và hỏi ông A Nan: “Cái này gọi là gì?”. Ông A Nan và đại chúng lại bạch Phật rằng: “Cái ấy cũng gọi là nút”. Phật tuần tự cột khăn hoa như vậy, tổng cộng thành sáu nút, mỗi khi cột xong một nút, đều lấy cái nút vừa cột xong trong tay, đưa hỏi ông A Nan: “Cái này gọi là gì?”. Ông A Nan và đại chúng cũng tuần tự đáp lại Phật: “Cái ấy gọi là nút”. Phật bảo ông A Nan: “Khi tôi mới cột khăn thì ông gọi là nút, cái khăn hoa này, trước kia chỉ có một cái, cớ sao lần thứ hai, lần thứ ba, các ông cũng gọi là nút?’’.</p>
    <p>Ông A Nan bạch Phật rằng: “Thưa Thế Tôn, cái khăn hoa thêu dệt quý báu này vốn chỉ là một thể, song theo ý tôi suy nghĩ, Như Lai cột một lần, thì được gọi là một nút, nếu cột một trăm lần, thì rốt cuộc phải gọi là trăm nút, huống chi, khăn này chỉ có sáu nút, không lên đến bảy, cũng không đứng ở số năm, sao đức Như Lai chỉ cho cái đầu là nút, còn cái thứ hai, thứ ba, thì không gọi là nút?’’.</p>
    <p>Phật bảo ông A Nan: “Cái khăn hoa báu này, ông biết nó vốn chỉ có một cái, đến khi tôi cột sáu lần, thì ông gọi là sáu nút; ông hãy xem xét bản thể cái khăn này là đồng, nhân vì các nút mà hóa ra khác. Ý ông nghĩ sao, khi mới cột nút ban đầu, thì gọi là nút thứ nhất, như thế, cho đến cột lần thứ sáu, thì gọi là nút thứ sáu. Nay, tôi muốn gọi nút thứ sáu là nút thứ nhất, có được không?’’.</p>
    <p>- Bạch Thế Tôn, không; nếu còn sáu nút, thì cái gọi là thứ sáu, rốt cuộc không phải là cái thứ nhất; dầu cho tôi cố gắng biện bạch suốt đời, cũng không thể làm cho sáu nút đổi tên được’’.</p>
    <p>Phật dạy: “Đúng thế, sáu nút không đồng nhau; tuy xét về bản nhân, vẫn do một cái khăn tạo ra, nhưng rốt cuộc không thể làm cho sáu nút xáo lộn lẫn nhau. Sáu căn của ông thì cũng như vậy; trong thể rốt ráo đồng nhau, sinh ra rốt ráo khác nhau”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Phật liền lấy cái khăn dài, cột thành một nút, rồi đưa hỏi ông A Nan, thì ông A Nan đáp Phật: Đó là cái nút. Phật cột luôn sáu lần như vậy, mỗi lần đều hỏi và trong đại chúng đều đáp rằng đó là cái nút. Phật dạy rằng cái khăn này vốn là một, lẽ ra lúc nào cũng chỉ là một, sao mỗi lần Phật cột khăn, thì bọn ông A Nan đều gọi là một nút. Sau khi được nghe ông A Nan biện bạch: Khăn vốn là một, chỉ vì cột sáu lần, nên thành ra sáu nút, thì Phật kết hợp để chỉ rõ sự mê lầm của chúng sinh. Cái khăn vốn là một thể, cũng như tâm tính vốn là một thể, không có phân biệt. Nơi một cái khăn, lại chia làm hai đầu, cũng như nơi một tâm tính, lại chia ra có năng, có sở. Hai đầu khăn cột lại với nhau, thì thành cái nút, cũng như năng và sở duyên với nhau, thì sinh ra ràng buộc; rồi cột ở nơi nào, thì thành cái nút ở nơi đó, căn và trần gắn bó với nhau nơi nào, thì thành mê chấp nơi ấy, do đó, không nhận được căn, trần đồng là tâm tính. Đến khi đã bị cột rồi, thì mỗi nút mỗi khác, không thể gọi cái nút này là cái nút kia được; cũng như khi căn, trần đã gắn bó với nhau, thì mỗi mỗi căn thu nạp mỗi mỗi trần, không thể gọi căn này là căn kia được. Thế thì biết, trong lúc nơi tâm tính duy nhất đã biến ra thành khác, thì cái khác ấy vẫn là khác; chứ không phải là đồng. Tuy cái khác là khác; nhưng đứng về cái đồng mà nhận, thì tất cả cái khác kia, lúc nào cũng đồng; ngược lại, nếu đứng về cái khác mà nhận, thì cái này vẫn khác với cái kia, không thể là đồng được.</em></p>
      <p><em>Căn và trần hiện ra, không phải không có nguyên nhân; nhưng đến khi nhận rõ nguyên nhân ấy chỉ là vô minh, thì căn và trần đều là những tướng giả dối và dầu nghìn khác, vạn khác cũng vẫn là đồng, đồng cho đến nỗi không còn gì đáng gọi là đồng, vì cũng không còn gì, đáng gọi là khác.</em></p>
      <p><em>Chúng ta nhận thấy thật có thân, có cảnh, có năng, có sở, có luân hồi, có Niết Bàn, đều là những quan niệm sai lầm. Các quan niệm đó đều là những cái nút; nơi cái khăn Như Lai tạng tính, vậy nên cần phải mở hết các nút; mở hết rồi, thì mới rõ tất cả sự sự vật vật đều là tâm tính, đều là pháp giới tính, không có gì đáng gọi mình, là người, là tâm, là cảnh, là chân, là vọng.</em></p>
    </div>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-kinh-thu-lang-nghiem-luoc-giang-bai-23-cot-khan-de-chi-dau-nut',
  slug: 'bai-23-cot-khan-de-chi-dau-nut',
  title: 'Mục II: Cột khăn để chỉ đầu nút',
  type: 'article',
  status: 'published',
  order: 2,
  createdAt: '2026-12-17',
  updatedAt: '2026-12-17',
  learningMethods: [
    {
      type: 'reading',
      label: 'Bản đọc',
      icon: 'mdi:book-open-page-variant',
      readingContent,
      tableOfContents: [
        { id: 'doan-i-thuat-cho-to-ngo', label: 'Đoạn I — Thuật chỗ tỏ ngộ', indent: 1 },
        { id: 'doan-ii-cau-khai-thi-thu-lop-coi-nut', label: 'Đoạn II — Cầu khai thị thứ lớp cởi nút', indent: 1 },
        { id: 'doan-iii-cot-nut-cho-xem-va-gan-hoi-dau-nut', label: 'Đoạn III — Cột nút cho xem và gạn hỏi đầu nút', indent: 1 },
      ],
    },
  ],
}

export default lesson
