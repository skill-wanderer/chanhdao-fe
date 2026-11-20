import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section class="space-y-8">
    <header class="mb-2">
      <h2 class="!mt-0">17. Luận về bí truyền</h2>
    </header>

    <div class="space-y-4 border-t border-brand-primary/20 pt-8 first-of-type:border-t-0 first-of-type:pt-0">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Nay các ngoại đạo, không đạo nào chẳng dùng cách bí truyền để dẫn dụ, khêu gợi kẻ vô tri theo đạo họ. Lúc nguyện gia nhập, ắt phải phát thệ: Từ rày về sau, nếu phản lại đạo ắt sẽ mắc ác báo như thế này, như thế nọ. Thật sự ra, đa phần là những pháp dối người. Do trót phát thệ, dù có biết những sai trái trong đạo cũng chẳng dám trái nghịch hoặc phơi bày ra. Cách phát thệ bí truyền của ngoại đạo ràng buộc, làm con người lầm lạc quá đáng vậy.</p>
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">Đức Phật ta chẳng có pháp bí truyền; đối với một người Ngài cũng nói thế, với vạn người Phật cũng dạy như thế. Cửa đóng, then cài, bên ngoài đặt người tuần hành canh gác, chỉ cho một người vào, thì thầm chẳng cho người ngoài nghe được, những đạo như thế chẳng có chuyện quang minh, chánh đại gì đâu! Mong các vị hiểu được tệ nạn ấy nên tôi mới lược thuật vậy!</p>
    </div>

    <div class="space-y-4 border-t border-brand-primary/20 pt-8">
      <p class="!mb-0 border-l-4 border-brand-primary pl-4 font-serif text-xl font-semibold leading-9 text-text-primary">* Nếu có bí quyết mầu nhiệm chỉ khẩu truyền ở chỗ kín đáo thì chính là tà ma ngoại đạo, chẳng phải là Phật pháp.</p>
    </div>

    <div class="my-10 flex items-center justify-center gap-4" aria-hidden="true"><span class="h-px w-20 bg-gradient-to-r from-transparent to-brand-primary"></span><span class="text-xl text-brand-primary">❀</span><span class="h-px w-20 bg-gradient-to-l from-transparent to-brand-primary"></span></div>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-an-quang-dai-su-gia-ngon-luc-bai-42-viii-17-luan-ve-bi-truyen',
  slug: 'bai-42-viii-17-luan-ve-bi-truyen',
  title: '17. Luận về bí truyền',
  type: 'article',
  status: 'published',
  order: 19,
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

