import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <h2 id="muc-viii-chi-tinh-dieu-minh-hop-ve-nhu-lai-tang-roi-ca-hai-nghia-phi-kho">Mục VIII: Chỉ tính diệu minh hợp về Như Lai Tạng, rời cả hai nghĩa “phi” (không là) và “tức” (tức là)</h2>
    <h3 id="doan-i-chi-ve-trai-voi-giac-tinh-hop-voi-tran-tuong">Đoạn I — Chỉ về trái với giác tính, hợp với trần tướng</h3>
    <p>“Phú Lâu Na, ông đem cái sắc, cái không mà lấn cướp lẫn nhau nơi Như Lai tạng, thì Như Lai tạng theo ông làm sắc, làm không, cùng khắp pháp giới; vậy nên trong ấy, gió thổi thì động, hư không thì lặng, mặt trời thì sáng, mây mù thì tối: Chúng sinh mê lầm, trái với giác tính, hợp với trần tướng, cho nên phát ra trần lao, có các tướng thế gian”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Chính vì pháp giới duyên khởi theo tâm niệm như thế, nên khi chúng sinh phát ra tâm niệm phân biệt, nào là sắc, nào là không, nào là thân, nào là cảnh, thì pháp giới tính theo tâm niệm ấy, mà hiện ra có sắc, có không, có thân, có cảnh, rồi nhân thân đối với cảnh, cảnh đối với thân, chúng sinh đắm chấp trần tướng, mà phát sinh vô số trần lao phiền não.</em></p>
    </div>
    <h3 id="doan-ii-chi-tinh-dieu-minh-hop-voi-nhu-lai-tang">Đoạn II — Chỉ tính diệu minh hợp với Như Lai Tạng</h3>
    <p>“Tôi lấy tính diệu minh, không diệt không sinh, hợp với Như Lai tạng, thì Như Lai tạng chỉ là tính giác diệu minh, soi khắp pháp giới; vậy nên trong ấy, một là vô lượng, vô lượng là một, trong nhỏ hiện ra lớn, trong lớn hiện ra nhỏ, đạo trường bất động cùng khắp thế giới mười phương, thân trùm cả hư không vô tận mười phương, nơi đầu một mảy lông, hiện ra cõi Bảo vương, ngồi trong vi trần, chuyển bánh xe pháp lớn; diệt trần tướng, hợp giác tính, nên phát ra tính giác chân như nhiệm mầu sáng suốt”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Còn Phật thì dùng diệu giác mà hợp với Như Lai tạng thì Như Lai tạng chỉ là một thể chân như, không có phần lượng, không có đối đãi, không có thời gian, không có không gian; trong tính diệu chân như ấy, một và nhiều, nhỏ và lớn đều bình đẳng, không hai không khác. Vì thế, trên đầu một sợi lông, có thể hiện ra tam thiên đại thiên thế giới; ngồi trong một vi trần, có thể chuyển pháp luân cho vô lượng thánh chúng; đó là vì Phật đã chứng nhập pháp giới tính, diệu dụng pháp giới tính đúng với vật chất của pháp giới tính, nên biến hiện hoàn toàn tự tại vô ngại.</em></p>
    </div>
    <h3 id="doan-iii-chi-nhu-lai-tang-la-phi-tat-ca">Đoạn III — Chỉ Như Lai Tạng là “phi” tất cả</h3>
    <p>“Nhưng Như Lai tạng bản tính diệu viên, không phải là tâm, là không, là địa, là thủy, là phong, là hỏa; không phải là nhãn, là nhĩ, tỷ, thiệt, thân, ý; không phải là sắc, là thanh, hương, vị, xúc, pháp; không phải là nhãn thức giới, cho đến không phải là ý thức giới; không phải là minh, là vô minh, là hết minh, là hết vô minh, cho đến không phải là lão, là tử, là hết lão tử; không phải là khổ, là tập, là diệt, là đạo; không phải là trí, là đắc; không phải là bố thí, là trì giới, là tinh tiến, là nhẫn nhục, là thiền định, là trí tuệ, là Ba la mật đa, cho đến cũng không phải là Như Lai, là Ứng Cúng, là Chính Biến Tri; không phải là Đại Niết Bàn, là đức Thường, đức Lạc, đức Ngã, đức Tịnh, vì cái đó, đều không là các pháp thế gian và xuất thế gian vậy”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Vì áp dụng một cách khác nhau, nên Như Lai tạng biến hiện khác nhau, nhưng bản tính Như Lai tạng, về chân như môn, vẫn là viên dung vô ngại, không hề là tâm, là thất đại, là lục căn, là lục trần, là lục thức và tất cả các pháp thế gian, cũng không hề là thập nhị nhân duyên, là tứ đế, là tu, là chứng, là lục độ, cho đến là thập độ, là thập hiệu Như Lai, là bốn đức Thường, Lạc, Ngã, Tịnh của tự tính thanh tịnh Niết Bàn và tất cả các pháp xuất thế gian.</em></p>
    </div>
    <h3 id="doan-iv-chi-nhu-lai-tang-tuc-la-tat-ca">Đoạn IV — Chỉ Như Lai Tạng “tức” là tất cả</h3>
    <p>“Tức cái bản tính minh diệu Như Lai tạng, cũng tức là tâm, là không, là địa, là thủy, là phong, là hỏa; tức là nhãn, là nhĩ, tỷ, thiệt, thân, ý; tức là sắc, là thanh, hương, vị, xúc, pháp; tức là nhãn thức giới, cho đến là ý thức giới; tức là minh, là vô minh, là hết minh, là hết vô minh, cho đến tức là lão, là tử, là hết lão tử; tức là khổ, là tập, là diệt, là đạo; tức là trí, là đắc; tức là bố thí, là trì giới, là tinh tiến, là nhẫn nhục, là thiền định, là trí tuệ, là Ba la mật đa, cho đến tức là Như Lai, là Ứng Cúng, là Chính Biến Tri; tức là Đại Niết Bàn, là đức Thường, đức Lạc, đức Ngã, đức Tịnh; do cái đó, tức là các pháp thế gian và xuất thế gian vậy”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Song các pháp thế gian và xuất thế gian, đều do Như Lai tạng tính duyên khởi trong sinh diệt môn, nên cũng có thể nói, Như Lai tạng tính tức là các pháp thế gian và xuất thế gian vậy.</em></p>
    </div>
    <h3 id="doan-v-chi-ra-ngoai-cac-nghia-phi-va-tuc-va-phai-nho-den-ngon-tay-hay">Đoạn V — Chỉ ra ngoài các nghĩa “phi” và “tức” và phải nhờ đến ngón tay hay</h3>
    <p>“Tức cái tính giác diệu minh Như Lai tạng, rời cả các nghĩa “tức”, “phi” và cũng là “tức”, là “phi”; làm sao chúng sinh ba cõi thế gian và các hàng Thanh Văn, Duyên Giác xuất thế gian, lấy cái tâm hay biết sự vật, mà đo lường được vô thượng Bồ đề của Như Lai, dùng tiếng nói thế gian, mà vào được tri kiến của Phật. Ví như, những cây đàn cầm, sắt, không hầu, tỳ bà, tuy có tiếng hay, nhưng nếu không có ngón tay hay, thì rốt cuộc cũng không phát ra được. Ông cùng chúng sinh thì cũng như vậy. Tâm tính chân thật, mỗi người đều đầy đủ, nhưng khi tôi ấn ngón tay, thì hải ấn phát ra hào quang, còn các ông tạm móng tâm lên, thì trần lao đã nổi, do vì không siêng năng cầu đạo vô thượng giác, ưa nhớ Tiểu thừa, được một ít đã cho là đủ”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Sự thật thì Như Lai tạng tính, theo duyên mà không thay đổi, không thay đổi mà theo duyên, rời hẳn tất cả các nghĩa “tức” và “phi”, đồng thời cũng đầy đủ các nghĩa “tức” và “phi”, quyết không thể đem tâm phân biệt, trong vòng đối đãi, mà đo lường được thể tính tuyệt đối Như Lai tạng, càng không thể dùng tiếng nói của thế gian, mà chứng nhập được tri kiến của Phật.</em></p>
      <p><em>Thể tính tuyệt đối ấy, chúng ta sẵn có, và Phật đã dùng rất nhiều phương tiện chỉ cho chúng ta trực nhận; chúng ta cần nương theo những phương tiện dạy bảo của Phật, mà trực nhận thể tính ấy, nơi tự tâm mình, nơi cảnh vật hiện tiền của mình, chứ không nên, chỉ biết nghiên cứu những lời Phật dạy, mà bỏ mất tâm tánh. Tâm tính sẵn có của chúng ta sáng suốt vô hạn, diệu dụng rất to lớn, nhưng nếu chúng ta không thoát khỏi mê lầm, thì không thể có diệu dụng ấy được. Cũng như một cây đàn tốt, trong tay người không biết đàn, thì rốt cuộc cũng không thể phát ra những tiếng hay được. Đã có cây đàn tốt, lại cần phải có ngón tay hay; đã có tâm tính nhiệm mầu, lại cần phải có trí tuệ sáng suốt, phát khởi diệu dụng của tâm tính ấy, thì mới thoát khỏi trần lao phiền não, phá trừ ngã chấp, pháp chấp và chứng được vô thượng Bồ đề của chư Phật.</em></p>
    </div>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-kinh-thu-lang-nghiem-luoc-giang-bai-17-tinh-dieu-minh-hop-nhu-lai-tang',
  slug: 'bai-17-tinh-dieu-minh-hop-nhu-lai-tang',
  title: 'Mục VIII: Tính diệu minh hợp về Như Lai Tạng',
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
        { id: 'muc-viii-chi-tinh-dieu-minh-hop-ve-nhu-lai-tang-roi-ca-hai-nghia-phi-kho', label: 'Mục VIII: Chỉ tính diệu minh hợp về Như Lai Tạng, rời cả hai nghĩa “phi” (không là) và “tức” (tức là)' },
        { id: 'doan-i-chi-ve-trai-voi-giac-tinh-hop-voi-tran-tuong', label: 'Đoạn I — Chỉ về trái với giác tính, hợp với trần tướng', indent: 1 },
        { id: 'doan-ii-chi-tinh-dieu-minh-hop-voi-nhu-lai-tang', label: 'Đoạn II — Chỉ tính diệu minh hợp với Như Lai Tạng', indent: 1 },
        { id: 'doan-iii-chi-nhu-lai-tang-la-phi-tat-ca', label: 'Đoạn III — Chỉ Như Lai Tạng là “phi” tất cả', indent: 1 },
        { id: 'doan-iv-chi-nhu-lai-tang-tuc-la-tat-ca', label: 'Đoạn IV — Chỉ Như Lai Tạng “tức” là tất cả', indent: 1 },
        { id: 'doan-v-chi-ra-ngoai-cac-nghia-phi-va-tuc-va-phai-nho-den-ngon-tay-hay', label: 'Đoạn V — Chỉ ra ngoài các nghĩa “phi” và “tức” và phải nhờ đến ngón tay hay', indent: 1 },
      ],
    },
  ],
}

export default lesson
