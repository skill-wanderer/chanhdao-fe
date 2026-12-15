import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <div class="rounded-xl border border-brand-primary/20 bg-brand-primary/5 p-5 mb-6">
      <p class="mb-1 font-semibold">Kinh A-Di-Đà — Ngẫu Ích Đại Sư Yếu Giải</p>
      <p class="mb-1">Hán dịch: Cưu Ma La Thập</p>
      <p class="mb-0">Việt dịch: Thích Tuệ Nhuận</p>
    </div>
    <p>Sư cụ Tuệ Nhuận thế danh Văn Quang Thùy, sanh năm 1887 (17-3-Đinh Hợi) tại tỉnh Hải Dương. Chuyên Nho học suốt thời niên thiếu. Ngài chăm học đến nỗi nhà cháy, ai nấy lo cứu hỏa, riêng ngài vẫn ngồi yên chuyên chú học. Mãi sau lớn mới chuyển qua học chữ Pháp, thi đỗ làm Thông phán tại nha quan thuế Hà Nội. Năm 1928, cụ thân sinh Văn Đức Khiêm thất lộc, ngài suy tư về kiếp sống vô thường, bắt đầu tụng kinh, nghiên cứu đạo Phật. Bẩm tánh thông minh lại sẵn Hán học, ngài vào giáo lý thâm sâu rất dễ dàng.</p>
    <p>Thời ấy người đời xô nhau theo nếp sống mới, quên lãng đạo Phật. Nhưng ở các chùa thì Bồ-đề vẫn rộ nở hoa. Tổ Vĩnh Nghiêm, Tổ Bằng, Tổ Sở, Tổ Cồn v.v... pháp tràng phất phới khắp nơi. Nhưng giáo pháp vô thượng thậm thâm hoàn toàn được tuyên dương bằng chữ Hán ở các chùa trên các đồi quê, gần như không quan hệ gì đến xã hội quần chúng. Các quan chức như Tổng đốc Nguyễn Năng Quốc, Bùi Thiện Căn v.v... ý thức được sự lợi ích của Phật giáo đối với nền văn hóa Việt Nam, hô hào thành lập hội Phật giáo. Ngài nhiệt liệt tham gia. Từ đó một mặt giúp các Sư học đạo, một mặt giảng kinh ở các chùa Quán Sứ, Hòe Nhai và các chùa nhỏ ở quanh vùng Hà Nội. Mở các lớp học Phật Pháp cho các cư sĩ tinh tấn. Các tỉnh Nam Định, Thái Bình, Hải Phòng, thường thỉnh ngài giảng pháp, ngài đều vui vẻ đáp ứng.</p>
    <p>Mùa xuân Canh Thìn, một phái đoàn Tăng sĩ Trung Hoa sang thăm Việt Nam, trong đó có 2 ngài Đế Nhàn và Thái Hư. Chùa Quán Sứ hồi ấy chưa đủ phòng xá tiếp đón khách Tăng, các ngài phải nghỉ ở khách sạn của người Hoa. Cụ Văn Quang Thùy mon men đến xin học thiền. Ngài Thái Hư đáp: “Tôi thấy Việt Nam toàn tu Tịnh-độ, cư sĩ nên vâng theo”. Rồi ngay tại khách sạn, ngài Thái Hư ngồi trên bàn, cụ quỳ dưới đất. Ngài trao Bồ-tát Giới và cho một mảnh thiếp để kỷ niệm:</p>
    <blockquote>
      <p>
“Nhập Như Lai Tạng.<br />
Văn tự quang minh thùy vũ trụ.<br />
Phật môn tuệ trạch nhuận sinh linh.<br />
Thời tại Canh Thìn niên xuân,<br />
Tam nguyệt nhị thập lục nhật.<br />
Thái Hư lữ Hà Nội”.
      </p>
    </blockquote>
    <p>Năm 1935 cụ xin nghỉ việc, dành trọn thời giờ để phục vụ Tam-bảo. Cụ đã dịch rất nhiều kinh tiếng Việt. Kinh Di Đà, Dược Sư, Hoa Nghiêm phẩm Phổ Hiền v.v... cho tới nay vẫn đang lưu hành trong toàn quốc. Giảng kinh Lăng Nghiêm ở Quán Sứ năm 1945, được học chúng nhiệt liệt hoan nghênh. Chùa Hòe Nhai thành lập hội Phật tử, mở lớp học Lăng Nghiêm. Cụ vừa dạy vừa phiên âm sang tiếng Việt Nam. Năm 1949, lần đầu tiên Việt Nam in chữ quốc ngữ bộ kinh Lăng Nghiêm và Từ Bi Đạo Tràng Sám Pháp (Lương Hoàng). Thấy tình hình quần chúng các thành phố toàn quốc đã rạng tỏ, cụ xuất bản tờ Bồ Đề Nguyệt San, thân làm giám đốc. Những bài của cụ đăng trong báo được coi như những hạt châu ngọc để lại cho hậu lai. Trên tờ báo này, những ngọn bút danh tiếng khắp Bắc, Trung, Nam đã cùng nhau thi đua trình bày tư tưởng cao thâm.</p>
    <p>Năm 1954 cụ xuất gia theo Hòa-thượng Thích Thiện Hòa và từ đó lấy việc chuyên tu làm chính vụ. Cụ thị tịch năm 1964 trong tiếng niệm Phật và chí nguyện vãng sanh.</p>
    <p class="text-right font-semibold">
Pháp tử Cát Tường Lan<br />
Dâng phiến tâm hương đền ơn pháp nhũ
    </p>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-kinh-a-di-da-yeu-giai-bai-1-tieu-su',
  slug: 'bai-1-tieu-su',
  title: 'Tiểu sử Sư cụ Thích Tuệ Nhuận',
  type: 'article',
  status: 'published',
  order: 1,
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
