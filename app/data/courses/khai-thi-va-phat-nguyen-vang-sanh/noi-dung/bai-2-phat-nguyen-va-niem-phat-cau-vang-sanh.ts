import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <div class="rounded-xl border border-brand-primary/20 bg-brand-primary/5 p-5 mb-6">
      <p class="mb-1 font-semibold">Phát Nguyện &amp; Niệm Phật Cầu Vãng Sanh Tây Phương Cực Lạc</p>
      <p class="mb-0">Tác giả: Cố Hòa thượng Thích Giác Khang</p>
    </div>

    <blockquote class="text-center">
      <p>
        Quy mạng lễ A Di Đà Phật,<br />
        Ở phương Tây thế giới an lành,<br />
        Con nay xin phát nguyện vãng sanh,<br />
        Cúi xin Đức từ bi tế độ.
      </p>
    </blockquote>

    <p class="text-center font-semibold">Nam mô Tây phương Cực lạc Thế giới đại từ đại bi tiếp dẫn Đạo Sư A Di Đà Phật.</p>

    <ul>
      <li>Nam mô A Di Đà Phật (10 lần,... 108 lần,...)</li>
      <li>Nam mô Quán Thế Âm Bồ Tát (3 lần)</li>
      <li>Nam mô Đại Thế Chí Bồ Tát (3 lần)</li>
      <li>Nam mô Địa Tạng Vương Bồ Tát (3 lần)</li>
      <li>Nam mô Thanh Tịnh Đại Hải Chúng Bồ Tát (3 lần)</li>
    </ul>

    <h2 id="nguyen" class="text-center">NGUYỆN</h2>
    <blockquote class="text-center">
      <p>
        Nguyện con sắp đến lúc lâm chung,<br />
        Trừ hết tất cả các chướng ngại,<br />
        Tận mặt thấy Phật A Di Đà,<br />
        Liền được sanh về cõi Cực lạc.
      </p>
    </blockquote>

    <h2 id="hoi-huong" class="text-center">HỒI HƯỚNG</h2>
    <blockquote class="text-center">
      <p>
        Xin đem công đức niệm Phật này,<br />
        Hồi hướng bốn ân và ba cõi,<br />
        Nguyện khắp pháp giới các chúng sanh,<br />
        Đều sanh Cực lạc thành Phật đạo.
      </p>
    </blockquote>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-khai-thi-va-phat-nguyen-vang-sanh-bai-2-phat-nguyen',
  slug: 'bai-2-phat-nguyen-va-niem-phat-cau-vang-sanh',
  title: 'II. Phát Nguyện & Niệm Phật Cầu Vãng Sanh',
  type: 'article',
  status: 'published',
  order: 2,
  createdAt: '2026-12-20',
  updatedAt: '2026-12-20',
  learningMethods: [
    {
      type: 'reading',
      label: 'Bản đọc',
      icon: 'mdi:book-open-page-variant',
      readingContent,
      tableOfContents: [
        { id: 'nguyen', label: 'Nguyện' },
        { id: 'hoi-huong', label: 'Hồi Hướng' },
      ],
    },
  ],
}

export default lesson
