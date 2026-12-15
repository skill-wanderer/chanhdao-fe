import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <h2 id="i-thong-tua">I. Thông tựa</h2>
    <p>Trong Tịnh-độ hội đại chúng gồm 3:</p>
    <p>1/. Thanh-văn chúng đứng đầu vì: a) Hình tướng xuất thế gian. b) Thường theo Phật. c) Phật và Pháp nhờ Tăng được lưu truyền.</p>
    <p>2/. Bồ-tát hình tướng bất định (có vị xuất gia, có vị tại tục) tiêu biểu nghĩa trung đạo.</p>
    <p>3/. Trời, người, tám bộ hình tướng thế gian, có cả phàm thánh, đứng địa vị ngoại hộ.</p>
    <p>1- <em>Thanh-văn chúng</em>. <em>Tỳ-kheo:</em> Hàm 3 nghĩa: a) Khất sĩ (bậc sĩ xin ăn và xin đạo). b) Phá ác (dùng trí tuệ đoạn phiền não vô minh). c) Phố ma (đã thọ đại giới nên ma sợ hãi).</p>
    <p><em>A-la-hán:</em> Hàm 3 nghĩa: a) Ứng cúng (hưởng cúng dường — quả khất sĩ). b) Sát tặc (giết hết giặc phiền não — quả phá ác). c) Vô sanh (không sanh tử — quả phố ma).</p>
    <p><em>Xá Lợi Phất trí tuệ đệ nhất.</em></p>
    <p><em>Mục Kiền Liên thần thông đệ nhất.</em></p>
    <p><em>Ma-ha Ca Diếp đầu đà đệ nhất.</em></p>
    <p><em>Ma-ha Ca Chiên Diên nghị luận đệ nhất.</em></p>
    <p><em>Ma-ha Câu Si La khéo đáp đệ nhất.</em></p>
    <p><em>Ly Bà Đa thiền định đệ nhất.</em></p>
    <p><em>Châu Lợi Bàn Đà Già nhớ nghĩa đệ nhất.</em></p>
    <p><em>Nan Đà nghiêm hộ sáu căn đệ nhất.</em></p>
    <p><em>A Nan Đà học giỏi đệ nhất.</em></p>
    <p><em>La Hầu La mật hạnh đệ nhất.</em></p>
    <p><em>Kiều Phạm Ba Đề phước điền cõi trời đệ nhất.</em></p>
    <p><em>Tân Đầu Lư Phả La Đọa phước điền cõi người đệ nhất.</em></p>
    <p><em>Ca Lưu Đà Di giáo hóa đệ nhất.</em></p>
    <p><em>Ma-ha Kiếp Tân Na thiên văn đệ nhất.</em></p>
    <p><em>Bạc Câu La thọ mạng đệ nhất.</em></p>
    <p><em>A Nâu Lâu Đà thiên nhãn đệ nhất.</em></p>
    <p><em>Các ngài là chúng đương cơ, kham thọ Phật giáo, kham làm Phật sự</em>.</p>
    <p>2- <em>Bồ-tát chúng</em>. <em>Văn Thù Sư Lợi:</em> Diệu Cát Tường, trí tuệ đệ nhất. <em>A Dật Đa:</em> Vô Năng Thắng, tên riêng của đức Di Lặc. <em>Càn Đà Ha Đề:</em> Tu hành không ngừng nghỉ. <em>Thường Tinh Tấn:</em> Lợi mình lợi người không mỏi mệt.</p>
    <p>3- <em>Thiên nhân chúng</em>. <em>Thích Đề Hoàn Nhơn</em>, ta gọi là Ngọc hoàng Thượng đế hay Đế Thích là vua cõi trời Đao Lợi.</p>
    <h2 id="ii-biet-tua">II. Biệt tựa</h2>
    <p>Nguyên âm Ấn Độ là Sumati, Hán dịch là An Lạc, Cực Lạc, Diệu Ý, An Dưỡng, Thanh Thái v.v... nghĩa là an ổn vui vẻ.</p>
    <p>Kinh nhấn mạnh có thế giới gọi là An Lạc, có Phật hiệu A Di Đà hiện đang thuyết pháp, khiến chúng ta chuyên chú nhất tâm hướng về cảnh giới hiện đang có thật. Cõi Sa Bà, đức Phật Thích Ca đã nhập Niết-bàn, đức Di Lặc chưa giáng sanh, chúng sanh không nơi nương tựa nên phát nguyện cầu vãng sanh để được gần Phật, nghe pháp.</p>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-kinh-a-di-da-yeu-giai-bai-7-yeu-giai-phan-tua',
  slug: 'bai-7-yeu-giai-phan-tua',
  title: 'A. Phần Tựa',
  type: 'article',
  status: 'published',
  order: 7,
  createdAt: '2026-12-15',
  updatedAt: '2026-12-15',
  learningMethods: [
    {
      type: 'reading',
      label: 'Bản đọc',
      icon: 'mdi:book-open-page-variant',
      readingContent,
      tableOfContents: [
        { id: 'i-thong-tua', label: 'I. Thông tựa' },
        { id: 'ii-biet-tua', label: 'II. Biệt tựa' },
      ],
    },
  ],
}

export default lesson
