import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section class="space-y-8">
    <header class="mb-2">
      <h2 class="!mt-0">8. Luận về đạo thầy trò</h2>
    </header>

    <div class="space-y-4 border-t border-brand-primary/20 pt-8 first-of-type:border-t-0 first-of-type:pt-0">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Những mối quan hệ lớn (ngũ luân) trong đời người tính ra chỉ có năm, tức là vua - tôi, cha - con, anh - em, vợ - chồng, bạn bè. Cha sanh, thầy dạy, vua nuôi, ba mối quan hệ này tương đương nhau, sao trong Ngũ Luân chẳng kể đến thầy; chẳng biết rằng thầy có đức tánh giáo huấn ta thành người nên thầy cũng như cha. Kế đến, có công khuyên dụ, khen thưởng, khuyến khích để ta được thành tài nên thầy cũng như anh. Vì thế, Mạnh Tử nói: “Thầy là cha anh”. Tiếp đó, thầy khiến ta mở mang, đôi bên cùng được lợi ích như hai vầng trăng chiếu lẫn nhau, hai tay vịn vào nhau nên thầy cũng như bạn (Trong chữ Bằng Hữu, Bằng gồm hai chữ Nguyệt ghép lại; chữ Hữu giống như hai tay vịn vào nhau). Bởi thế nhà Phật hay nói: “Tầm sư phỏng hữu” (tìm thầy kiếm bạn).</p>
    </div>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-an-quang-dai-su-gia-ngon-luc-bai-33-viii-8-luan-ve-dao-thay-tro',
  slug: 'bai-33-viii-8-luan-ve-dao-thay-tro',
  title: '8. Luận về đạo thầy trò',
  type: 'article',
  status: 'published',
  order: 10,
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