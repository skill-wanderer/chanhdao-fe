import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section class="space-y-8">
    <header class="mb-2">
      <h2 class="!mt-0">4. Thư phúc đáp cư sĩ Thiệu Huệ Viên</h2>
    </header>
    <div class="space-y-4">
      <p class="!mb-0 text-justify indent-8 leading-8">Hôm qua nhận được thư ông gởi đến, trong xóm ông có ông Phan Trọng Thanh ở Trương Gia Khẩu gởi thơ muốn được quy y. Người này tánh tình chân thành, chất phác, cũng có học vấn. Ông ta đã phát tâm thì Quang tôi cũng chỉ tùy duyên.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Nay tôi đặt pháp danh quy y cho ông ta là Huệ Thuần, bởi hết thảy chúng sanh đều có Phật tánh, tức là đều có Phật huệ; nhưng vì bị tham, sân, si v.v... xen tạp nên Phật huệ bị trở thành tri kiến chúng sanh. Nay đã biết vốn sẵn đủ Phật huệ thì đối với tất cả những điều nghĩ ngợi, móng niệm, xử sự thảy đều kiểm điểm, chẳng cho những tri kiến tham, sân, si... phát sanh. Lại còn phải dùng lòng tín nguyện sâu trì danh hiệu Phật, kiêng giết, phóng sanh, yêu tiếc tánh mạng loài vật, đừng làm các điều ác, vâng làm các điều thiện, tự hành, dạy người cùng tu Tịnh nghiệp thì trí huệ ấy sẽ dần dần thuần. Nếu giữ được như vậy chẳng để mất, vãng sanh Tây Phương thì huệ ấy càng dễ thuần, đến khi phiền não hết sạch, phước huệ viên mãn là huệ đã thuần đến cực điểm bèn viên thành Phật đạo.</p>
      <p class="!mb-0 text-justify indent-8 leading-8">Thế nhân hay lầm tưởng mình có trí huệ, chẳng biết rằng trí huệ đó là vàng còn trong quặng, trọn chẳng sử dụng được, cần phải nung luyện cho tiêu sạch hết mọi tạp chất thì mới có ích. Đại ý như thế, mong hãy dốc chí! Người học Phật tận lực thực hành nhiệm vụ. Nay thế nhân đa phần miệng lưỡi nhanh nhạy, ăn nói hay ho, bóng bảy, trong bụng thối nát, vô ích, thật đáng buồn!</p>
    </div>
    <div class="my-10 flex items-center justify-center gap-4" aria-hidden="true"><span class="h-px w-20 bg-gradient-to-r from-transparent to-brand-primary"></span><span class="text-xl text-brand-primary">❀</span><span class="h-px w-20 bg-gradient-to-l from-transparent to-brand-primary"></span></div>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-an-quang-dai-su-gia-ngon-luc-bai-57-tang-bo-4-thu-phuc-dap-cu-si-thieu-hue-vien',
  slug: 'bai-57-tang-bo-4-thu-phuc-dap-cu-si-thieu-hue-vien',
  title: '4. Thư phúc đáp cư sĩ Thiệu Huệ Viên',
  type: 'article',
  status: 'published',
  order: 4,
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
