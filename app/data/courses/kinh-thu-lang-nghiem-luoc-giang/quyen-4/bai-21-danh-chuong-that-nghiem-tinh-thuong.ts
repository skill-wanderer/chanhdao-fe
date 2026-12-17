import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <h2 id="muc-xii-danh-chuong-that-nghiem-tinh-thuong">Mục XII: Đánh chuông thật nghiệm tính thường</h2>
    <h3 id="doan-i-nghi-can-tinh-khong-co-tu-the">Đoạn I — Nghi căn tính không có tự thể</h3>
    <p>Ông A Nan bạch Phật rằng: “Bạch Thế Tôn, như lời Phật dạy, chỗ phát tâm cầu được thường trụ trong lúc tu nhân, cốt yếu cần phải cân xứng với những đức tính trong lúc chứng quả. Bạch Thế Tôn, như trong quả vị, nào là Bồ đề, Niết Bàn, Chân như, Phật tính, Am ma la thức, Không Như Lai tạng, Đại viên kính trí; bảy thứ danh hiệu tuy có khác nhau, nhưng thể tính đều thanh tịnh viên mãn, vững chắc như Kim Cương vương, thường trụ, không hư nát.</p>
    <p>Nếu cái thấy nghe, ngoài những tướng sáng tối, động tĩnh, thông bịt, rốt ráo không có tự thể cũng như cái tâm niệm, rời tiền trần ra, vốn không có gì, thì làm sao lại đem cái rốt ráo đoạn diệt ấy làm cái nhân tu hành, để được bảy quả thường trụ của Như Lai. Bạch Thế Tôn, nếu rời sáng tối, thì cái thấy rốt ráo là không; nếu không có tiền trần, thì tự tính tâm niệm diệt mất, lui tới vần xoay, suy xét chín chắn, vốn không có tâm tôi và tâm sở của tôi; vậy đem cái gì làm nhân, để cầu được vô thượng giác. Đức Như Lai trước kia nói cái tính hay biết yên lặng là viên mãn thường trụ, nhưng đã trái với lẽ thường, thì rốt cuộc chỉ thành hý luận, làm sao nhận được lời nói Như Lai là chân thật. Xin Phật rủ lòng đại từ, mở chỗ mê chấp cho tôi”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Ông A Nan nghe Phật dạy về nghĩa quyết định thứ nhất rằng chỗ phát tâm lúc tu nhân, cần phải phù hợp với bản tính thường trụ, mặt khác, về nghĩa thứ hai, thì Phật lại dạy tính viên trạm bị dính ở nơi sáu căn, cần phải mở cái nút ấy ra, mới được giác ngộ, như thế, thì không thể đem sáu căn trong phạm vi mê lầm, mà tu chứng thành quả thường trụ được, nhưng Phật lại dạy phải lựa một căn mà đi sâu vào để chứng minh không sinh diệt. Do đó, ông A Nan nghi rằng nếu bản tính của lục căn là mê lầm, thì nó phải là sinh diệt và sự thật, thì cái thấy rời các sắc, trần ra, rốt ráo không có tự thể, làm sao lại đem bản tính của cái căn mê lầm ấy, làm cái nhân tu hành để thành được vô thượng giác? Mặc dầu, trước kia Phật cũng đã có dạy chỗ bất sinh diệt của tính thấy, nhưng tính bất sinh diệt ấy, đối với cái thấy hiện tại của chúng sinh, không dính dáng gì; chúng sinh chỉ có cái thấy sinh diệt, làm sao nương theo nó tu hành, lại thành được cái quả bất sinh diệt?</em></p>
    </div>
    <h3 id="doan-ii-chi-ra-tinh-nghe-la-thuong-tru">Đoạn II — Chỉ ra tính nghe là thường trụ</h3>
    <p>Phật bảo ông A Nan rằng: “Ông học về mặt nghe nhiều, chưa hết các điều lậu lạc, trong tâm chỉ biết suông cái nhân điên đảo mà cái điên đảo hiện thật trước đó thì chưa biết được, e ông thành thật còn chưa tin phục. Nay tôi thử đem những việc trần tục để trừ cái nghi của ông”. Khi bấy giờ, đức Như Lai bảo ông La Hầu La đánh một tiếng chuông, rồi hỏi ông A Nan rằng: “Nay ông có nghe chăng?”.</p>
    <p>Ông A Nan và đại chúng đều nói: “Có nghe”.</p>
    <p>Chuông hết kêu, không tiếng, Phật lại hỏi rằng: “Nay ông có nghe chăng?”.</p>
    <p>Ông A Nan và đại chúng đều đáp: “Không nghe”.</p>
    <p>Khi đó, ông La Hầu La lại đánh một tiếng, Phật lại hỏi rằng: “Nay ông có nghe chăng?”.</p>
    <p>Ông A Nan và đại chúng đều đáp: “Có nghe”.</p>
    <p>Phật hỏi ông A Nan: “Thế nào thì ông có nghe, còn thế nào thì ông không nghe?”.</p>
    <p>Ông A Nan và đại chúng đều bạch Phật rằng: “Tiếng chuông nếu đánh lên, thì chúng tôi được nghe; đánh lâu tiếng hết, tăm vang đều không còn, thì gọi là không nghe”.</p>
    <p>Như Lai lại bảo ông La Hầu La đánh chuông, rồi hỏi ông A Nan rằng: “Theo ông, nay có tiếng không?”.</p>
    <p>Ông A Nan và đại chúng đều nói: “Có tiếng”.</p>
    <p>Ít lâu tiếng dứt, Phật lại hỏi rằng: “Theo ông, nay có tiếng không?”.</p>
    <p>Ông A Nan và đại chúng đều đáp: “Không tiếng.”</p>
    <p>Lát sau, ông La Hầu La lại đánh chuông, Phật lại hỏi rằng: “Theo ông, nay có tiếng không?”.</p>
    <p>Ông A Nan và đại chúng đều nói: “Có tiếng”.</p>
    <p>Phật hỏi ông A Nan: “Thế nào ông gọi là có tiếng, còn thế nào thì gọi là không tiếng?”.</p>
    <p>Ông A Nan và đại chúng đều bạch Phật rằng: “Tiếng chuông, nếu đánh lên, thì gọi là có tiếng, đánh lâu tiếng hết, tăm vang đều không còn, thì gọi là không tiếng”.</p>
    <p>Phật bảo ông A Nan và đại chúng rằng: “Hôm nay các ông sao nói trái ngược, lộn xộn như thế?”.</p>
    <p>Đại chúng và ông A Nan đồng thời bạch Phật: “Làm sao Phật bảo chúng tôi trái ngược lộn xộn?”.</p>
    <p>Phật dạy: “Tôi hỏi ông về nghe, thì ông nói là nghe, tôi hỏi về tiếng, thì ông nói là tiếng, chỉ cái nghe và cái tiếng mà trả lời không nhất định như thế, sao lại không gọi là trái ngược lộn xộn? A Nan, tiếng tiêu mất, không tăm vang, thì ông gọi là không nghe; nếu thật không nghe, thì tính nghe đã diệt rồi, đồng như cây khô, khi tiếng chuông lại đánh lên, làm sao ông còn biết được. Biết có, biết không là tự cái tiếng hoặc không, hoặc có, đâu phải tính nghe kia vì đó mà có, mà không; nếu tính nghe thật là không, thì còn cái gì biết là không nữa.</p>
    <p>Vậy nên A Nan, cái tiếng ở trong cái nghe tự có sinh, có diệt, không phải vì ông nghe cái tiếng sinh diệt, mà làm cho tính nghe của ông thành có, thành không. Ông còn lộn lạo, lầm cái tiếng làm cái nghe, lạ gì chẳng mê mờ, lấy cái thường làm cái đoạn. Tóm lại, ông không nên nói rằng rời các thứ động tĩnh, đóng mở, thông bịt, thì cái nghe không có tính.</p>
    <p>Như người ngủ mê, nằm trên giường gối; trong nhà có người, trong lúc người kia ngủ, giã một cối gạo; người ấy trong chiêm bao nghe tiếng giã gạo, lầm thành vật khác, hoặc cho là đánh trống hoặc cho là đánh chuông. Tức trong chiêm bao người ấy cũng lấy làm lạ rằng sao tiếng chuông lại vang lên như cây, như đá. Khi chợt tỉnh dậy, liền nghe tiếng chày, thì người ấy tự bảo người nhà rằng chính trong lúc chiêm bao, tôi đã lầm tiếng chày này là tiếng trống. A Nan, người đó, trong chiêm bao, đâu nhớ những chuyện động tĩnh, đóng mở, thông bịt; hình người kia tuy ngủ nhưng tính nghe không mờ, dẫu cho hình ông tiêu tan, thân mạng dời đổi diệt mất, làm sao tính nghe ấy lại vì ông mà tiêu diệt được.</p>
    <p>Do các chúng sinh, từ vô thỉ đến nay, đi theo sắc thanh, theo niệm mà lưu chuyển, không hề khai ngộ bản tính thanh tịnh diệu thường; không theo cái thường, chỉ theo các thứ sinh diệt, do đó, đời đời bị tạp nhiễm mà phải lưu chuyển.</p>
    <p>Nếu bỏ cái sinh diệt, giữ tính chân thường; cái sáng suốt chân thường hiện tiền, thì các tâm niệm căn, trần, thức, ngay đó đều tiêu mất; tướng vọng tưởng là trần, tính phân biệt là cấu, hai cái đó đã xa rời, thì pháp nhãn của ông liền được trong suốt, làm sao lại không thành bậc vô thượng tri giác?”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Phật thấy ông A Nan, tuy đã được nghe nhiều, biết các sự mê lầm nơi lý thuyết, nhưng chưa trực nhận cái mê lầm nơi thực tế; nên Phật đem những việc thông thường trong thế gian, chỉ dạy cho ông trực nhận. Phật bảo ông La Hầu La đánh chuông, rồi hỏi ông A Nan có nghe không, thì ông A Nan và đại chúng đều đáp rằng có nghe; đến khi tiếng chuông dứt, Phật hỏi có nghe không, thì ông A Nan và đại chúng đều đáp rằng không nghe. Sau đó, Phật bảo ông La Hầu La đánh chuông lần nữa, rồi hỏi ông A Nan có tiếng không, thì ông A Nan và trong đại chúng đều đáp rằng có tiếng; đến khi tiếng dứt, Phật lại hỏi có tiếng không, thì ông A Nan và đại chúng đều đáp rằng không tiếng. Thế là khi Phật hỏi có nghe, không nghe, thì ông A Nan cũng đáp có nghe, không nghe; đến khi Phật hỏi có tiếng, không tiếng, thì ông A Nan cũng đáp có tiếng, không tiếng.</em></p>
      <p><em>Nơi một sự việc đánh chuông, ông A Nan và cả đại chúng đều lầm lẫn cái nghe với cái tiếng, rõ ràng là đã mắc cái sai lầm hiện tiền của chúng sinh, lầm cái tiếng làm cái nghe, lầm trần cảnh làm căn tính. Ông A Nan khi không nghe tiếng, thì gọi là không nghe; nếu thật không nghe, thì lấy gì mà biết tiếng chuông đã dứt; lại nếu tính nghe đã diệt rồi, thì khi tiếng chuông đánh lại, làm sao còn nghe được. Vậy thì biết: Nghe có tiếng, nghe không tiếng là do thanh trần khi có, khi không, chứ đâu phải tính nghe vì thanh trần mà hóa không, hóa có.</em></p>
      <p><em>Chẳng những vậy, chính trong lúc đang ngủ, không hề nghĩ đến trần cảnh thế nào, tính nghe vẫn nguyên vẹn. Vì thế, nên những người trong lúc ngủ, nghe tiếng giã gạo, có thể chiêm bao nghe ra tiếng trống, tiếng chuông; nhưng chính trong chiêm bao cũng lấy làm lạ rằng tiếng trống, tiếng chuông lại vang lên như tiếng cây đá; đến khi tỉnh dậy, thì người ấy liền biết đó chỉ là tiếng chày giã gạo. Người ấy, trong lúc ngủ, ý thức không khởi lên mà vẫn nghe tiếng. Vậy thì biết, cái tính nghe luôn luôn hiện tiền, không phải vì tiếng hay không có tiếng, vì có phân biệt hay không phân biệt mà có thay đổi.</em></p>
      <p><em>Vô thỉ, vô thỉ, tâm chúng sinh mảng rong ruổi theo sắc thanh, nên không ngộ được bản tính viên thường; do chúng sinh mãi mãi theo cái sinh diệt, bỏ mất tính viên thường, nên mới xoay vần trong vòng ô nhiễm chấp trước. Nếu biết ngược lại thói cũ, thoát ly trần cảnh, bỏ cái phân biệt sinh diệt, giữ tính chân thường yên lặng sáng suốt, thì cái vọng tưởng tạo thành trần cảnh, cái phân biệt tạo thành mê chấp đều tiêu trừ và tâm tính thường trụ sáng suốt liền hiện ra, làm cái nhân địa tu hành đi đến đạo quả thường trụ của Phật.</em></p>
    </div>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-kinh-thu-lang-nghiem-luoc-giang-bai-21-danh-chuong-that-nghiem-tinh-thuong',
  slug: 'bai-21-danh-chuong-that-nghiem-tinh-thuong',
  title: 'Mục XII: Đánh chuông thật nghiệm tính thường trụ',
  type: 'article',
  status: 'published',
  order: 6,
  createdAt: '2026-12-17',
  updatedAt: '2026-12-17',
  learningMethods: [
    {
      type: 'reading',
      label: 'Bản đọc',
      icon: 'mdi:book-open-page-variant',
      readingContent,
      tableOfContents: [
        { id: 'muc-xii-danh-chuong-that-nghiem-tinh-thuong', label: 'Mục XII: Đánh chuông thật nghiệm tính thường' },
        { id: 'doan-i-nghi-can-tinh-khong-co-tu-the', label: 'Đoạn I — Nghi căn tính không có tự thể', indent: 1 },
        { id: 'doan-ii-chi-ra-tinh-nghe-la-thuong-tru', label: 'Đoạn II — Chỉ ra tính nghe là thường trụ', indent: 1 },
      ],
    },
  ],
}

export default lesson
