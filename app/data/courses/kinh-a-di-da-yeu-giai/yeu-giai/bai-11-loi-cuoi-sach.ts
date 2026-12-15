import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <p>Kinh nói: “Đời mạt pháp ức vạn người tu, ít ai đắc đạo, chỉ nhờ niệm Phật mà được độ thoát”.</p>
    <p>Than ôi! Bây giờ chính là đời mạt pháp. Bỏ pháp môn niệm Phật bất khả tư nghị này, còn cách nào ra khỏi biển trầm luân?</p>
    <p>Húc tôi đây, khi mới xuất gia, tự phụ là một nhà thiền, khinh thường các giáo điển, dám nói bậy rằng: “Niệm Phật chỉ là một phương tiện riêng cho trung căn và hạ căn”.</p>
    <p>Về sau, nhân vì đau nặng tôi mới chịu cầu sanh Tây phương. Nghiên cứu các bộ Diệu Tông, Viên Trung, Di Đà Sớ Sao và nhiều sách khác, tôi mới biết niệm Phật tam muội, thật là một viên ngọc châu quý giá vô ngần. Từ đây, tôi trì danh hiệu Phật với một sức mạnh vạn con trâu không kìm lại được.</p>
    <p>Ông Khứ Bệnh, bạn thân của tôi, tu Tịnh-độ đã lâu năm, muốn cho tôn chỉ rất lớn của bộ kinh Phật Thuyết A Di Đà này được thật rõ rệt mà lời nói đừng phiền phức. Ông thỉnh tôi làm yếu giải. Tôi cũng muốn cùng tất cả hữu tình trong pháp giới đồng vãng sanh Cực Lạc. Tôi cầm bút viết vào ngày 27 tháng 9 năm Đinh Hợi đến mồng 5 tháng 10 là xong. Tôi cầu nguyện mỗi câu, mỗi chữ sẽ là tư lương, để người ăn đường về An Lạc. Ai thấy nghe cũng đều lên ngôi Bồ-tát bất thoái.</p>
    <p>Người tin người nghi cùng gieo mầm đạo, tán thán hay phỉ báng cùng được giải thoát cùng về Tịnh-độ.</p>
    <p>Ngưỡng mong chư Phật, Bồ-tát nhiếp thọ chứng minh. Và các bạn đồng học tùy hỷ gia bị.</p>
    <p class="text-right font-semibold">
Tây Hữu Đạo Nhân, Ngẫu Ích Trí Húc<br />
gác bút viết lời bạt này, năm 49 tuổi.
    </p>
    <p><em>Tỳ-kheo ni Tịnh Chân làm toát yếu. Đảnh lễ xin góp một lời: Chữ Tín là then chốt của Liên Tông. Có người tin Phật, Pháp, Tăng, một lòng niệm Phật thẳng đường về Tịnh-độ. Số này rất hiếm. Phần đông kém tinh tấn, đức Tin không mạnh vì chỗ hiểu biết thiếu căn bản. Với những vị này phải có một chương trình tu học. Cũng như phi công du hành quanh trái đất được là vì từ bé đã tập lẫy, tập bò, tập đi, lớn lên tập lái xe hơi, lái máy bay.</em></p>
    <p><em>Phàm phu thời mạt pháp có duyên với pháp môn Tịnh-độ cần: 1) Giới luật nghiêm trì. 2) Quán Tứ Niệm Xứ, thân bất tịnh, tâm vô thường, thọ là khổ, pháp vô ngã, để phát tâm xuất thế. 3) Học kinh Lăng Nghiêm để biết vạn pháp quy về tánh Vô Lượng Thọ Quang. 4) Đọc các kinh sách nói về Tịnh-độ. Phải trước vun bồi ngũ căn mới có ngày thành ngũ lực.</em></p>
    <hr />
    <p class="text-center italic font-semibold">Nguyện cầu âm siêu dương thái, pháp giới chúng sanh đồng thành Phật đạo.</p>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-kinh-a-di-da-yeu-giai-bai-11-loi-cuoi-sach',
  slug: 'bai-11-loi-cuoi-sach',
  title: 'Lời cuối sách',
  type: 'article',
  status: 'published',
  order: 11,
  createdAt: '2026-12-15',
  updatedAt: '2026-12-15',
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
