import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <h2 id="muc-vii-khai-thi-cho-hu-vong-cua-bay-loai-de-khuyen-khich-tu-hanh-chinh">Mục VII: Khai thị chỗ hư vọng của bảy loài để khuyến khích tu hành chính pháp</h2>
    <h3 id="doan-i-khai-thi-cho-hu-vong">Đoạn I — Khai thị chỗ hư vọng</h3>
    <p>“A Nan, xét rõ bảy loài địa ngục, ngạ quỷ, súc sinh, người và thần tiên, trời và A tu la như thế, đều là những tướng hữu vi tối tăm, giả dối tưởng tượng thụ sinh, giả dối tưởng tượng theo nghiệp; đối với tâm tính Diệu viên minh, bản lai không năng tác, sở tác, thì đều như hoa đốm giữa hư không, vốn không dính dáng; chỉ một cái hư vọng, chứ không có cỗi gốc manh mối gì”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Bản lai tự tính không có năng sở, không có sinh diệt. Do chúng sinh không nhận được bản lai tự tính, theo vọng tưởng phân biệt mới có ba cõi, mới có thụ sinh, mới có theo nghiệp mà chịu quả báo, cũng như, do tâm chiêm bao mà có thân, có cảnh trong chiêm bao, chứ sự thật, thì không có gì. Vọng tưởng là vọng, chỉ là sự nhận thức sai lầm, như nhận trong gương thật có người, nên không có cỗi gốc mối manh gì.</em></p>
      <hr />
    </div>
    <h3 id="doan-ii-khai-thi-ve-nghiep-nhan">Đoạn II — Khai thị về nghiệp nhân</h3>
    <p>“A Nan, những chúng sinh đó, không nhận được tâm tính bản lai, chịu cái luân hồi như thế trong vô lượng kiếp, mà không chứng được chân tính thanh tịnh, đó đều do chúng thuận theo những sát, đạo, dâm, hoặc ngược lại ba cái đó, thì lại sinh ra không sát, không đạo, không dâm; có, thì gọi là loài quỷ, không, thì gọi là loài trời; có và không thay nhau, phát khởi ra tính luân hồi”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Chúng sinh đã theo vọng tưởng phân biệt, thì không ra ngoài cái có và cái không. Dục Giới có sắc, có dục, Sắc Giới có sắc, không dục, Vô Sắc Giới không sắc, không dục, đều không thoát khỏi cái có và cái không.</em></p>
      <p><em>Bản lai tự tính vốn không sinh diệt, nhưng lại có khả năng theo duyên, mà biến hiện theo nhân quả, vì thế, nên có gây nghiệp sát, đạo, dâm, thì thụ sinh trong tam ác đạo, không gây nghiệp sát, đạo, dâm, thì thụ sinh lên các cõi trời. Chúng sinh mãi mãi xoay vần trong vòng cái có và cái không, nên phải chìm đắm trong đường luân hồi.</em></p>
    </div>
    <h3 id="doan-iii-chi-to-su-tu-hanh-chan-chinh">Đoạn III — Chỉ tỏ sự tu hành chân chính</h3>
    <p>“Nếu khéo tu tập phát huy phép Tam ma đề, thì trong bản tính thường diệu, thường tịch, cả hai cái có, cái không đều không và cái không có, không không cũng diệt, còn không có gì là bất sát, bất đạo, bất dâm, làm sao lại còn thuận theo được những việc sát, đạo, dâm”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Nếu giác ngộ được bản lai tự tính ra ngoài các sự phân biệt, thì cái có, cái không đều tiêu trừ và cả cái trung đạo ra ngoài “có không” cũng dứt sạch; như thế, thì bản tính thanh tịnh hiện tiền, chẳng những không thể gây những nghiệp sát, đạo, dâm, mà cũng không còn cái gì là không sát, không đạo, không dâm nữa.</em></p>
    </div>
    <h3 id="doan-iv-tong-ket-ve-qua-bao-dong-phan">Đoạn IV — Tổng kết về quả báo đồng phận</h3>
    <p>“A Nan, không đoạn được ba nghiệp, thì mỗi mỗi chúng sinh đều có phần riêng, nhân những cái riêng ấy, mà quả báo đồng phận chung của các cái riêng, không phải là không chỗ nhất định; đó là do vọng kiến của tự mình phát sinh ra; hư vọng phát sinh vốn không có nhân, không thể tìm xét nguồn gốc được”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Nói tóm lại, chúng sinh chưa dứt sạch tham, sân, si, thì mỗi mỗi đều có cái “ngã” riêng biệt, những cái ngã riêng biệt gây nghiệp giống nhau, thì chịu báo giống nhau, nên vẫn có cảnh giới đồng phận nhất định. Nếu ngộ được bản lai tự tính, nhận biết chỉ do vọng tưởng sinh ra, thì tìm được cái mê, cũng không phải là dễ.</em></p>
    </div>
    <h3 id="doan-v-khuyen-doan-tru">Đoạn V — Khuyên đoạn trừ</h3>
    <p>“Ông khuyên người tu hành, muốn được đạo Bồ đề, cốt yếu phải trừ tam hoặc; tam hoặc không hết, thì dầu được thần thông, cũng đều là những công dụng hữu vi của thế gian; tập khí mê lầm đã không diệt, thì lạc vào đường ma; tuy muốn trừ cái vọng, nhưng lại càng thêm giả dối; Như Lai bảo là rất đáng thương xót. Như thế, đều do vọng kiến tự mình tạo ra, không phải là lỗi của tính Bồ đề.</p>
    <p>Nói như thế ấy, tức là lời nói chân chính; nếu nói khác thế, tức là lời nói của Ma Vương”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Vì thế, nên những người tu hành, muốn được giác ngộ, cốt yếu phải diệt trừ tham, sân, si; còn tham, sân, si, thì dầu được thần thông, dầu được những cái định cao, như định Phi phi tưởng, cũng không thoát khỏi luân hồi. Nếu đem cái tâm sinh diệt, làm cái nhân tu hành, thì rốt cuộc cũng chỉ được cái quả sinh diệt. Đức Như Lai thương xót chúng sinh, chỉ dạy con đường tu hành chân chính, chúng sinh không biết theo đó mà tu tập, lại theo các vọng tưởng, thì chỉ tạo lấy cái khổ cho mình; nhưng chúng sinh dầu mê đến đâu, bản lai tự tính vẫn là thanh tịnh, vẫn không sinh diệt. Lời dạy của Phật rất là tha thiết, nếu có người bảo có thể không đoạn trừ tham, sân, si mà thành chính quả thì người đó quả thật là Ma Vương.</em></p>
    </div>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-kinh-thu-lang-nghiem-luoc-giang-bai-41-cho-hu-vong-cua-bay-loai',
  slug: 'bai-41-cho-hu-vong-cua-bay-loai',
  title: 'Mục VII: Chỗ hư vọng của bảy loài và khuyên đoạn trừ',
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
        { id: 'muc-vii-khai-thi-cho-hu-vong-cua-bay-loai-de-khuyen-khich-tu-hanh-chinh', label: 'Mục VII: Khai thị chỗ hư vọng của bảy loài để khuyến khích tu hành chính pháp' },
        { id: 'doan-i-khai-thi-cho-hu-vong', label: 'Đoạn I — Khai thị chỗ hư vọng', indent: 1 },
        { id: 'doan-ii-khai-thi-ve-nghiep-nhan', label: 'Đoạn II — Khai thị về nghiệp nhân', indent: 1 },
        { id: 'doan-iii-chi-to-su-tu-hanh-chan-chinh', label: 'Đoạn III — Chỉ tỏ sự tu hành chân chính', indent: 1 },
        { id: 'doan-iv-tong-ket-ve-qua-bao-dong-phan', label: 'Đoạn IV — Tổng kết về quả báo đồng phận', indent: 1 },
        { id: 'doan-v-khuyen-doan-tru', label: 'Đoạn V — Khuyên đoạn trừ', indent: 1 },
      ],
    },
  ],
}

export default lesson
