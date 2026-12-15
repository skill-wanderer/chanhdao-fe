import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <p>Tu Thiền chắc chắn thành Phật. Tu Tịnh mau chóng thành Phật. Tu môn nào cũng phải thấy rõ Phật tánh rồi mới thành Phật. Mỗi niệm Phật danh là một nhớ đến Phật tánh. Thấy rõ Phật tánh là thành Phật quả. Thành Phật là khôi phục lại tự do hạnh phúc.</p>
    <p>Tìm hiểu tánh Phật của mình của người là sự nghiệp Tịnh-độ hóa thế gian năm ấm ngũ trược của bảy thú. Sự nghiệp này Phật tử phải làm ngay.</p>
    <p>Phật dạy: Tất cả chúng sanh ai cũng có tánh Phật. Bồ Tát Giới nói: Ngươi là Phật sẽ thành, ta là Phật đã thành, thường khởi tin như vậy, giới phẩm đã đầy đủ.</p>
    <p>Áp dụng lời dạy trên vào đời sống, ta có 2 thực hiện: 1) Vâng giới luật, không dám áp bức một loài nào dù là con sâu cái kiến. 2) Khai trí tuệ bình đẳng, tôn trọng muôn loài hàm thức, tận tình cứu giúp lẫn nhau.</p>
    <p>Có tâm Phật, mắt Phật như vậy là siêu phàm thoát tục.</p>
    <p>Kinh Niết Bàn, Sư Tử Hống Bồ-tát hỏi: Tất cả chúng sanh cùng có chung một Phật tánh hay mỗi người riêng biệt một Phật tánh?</p>
    <p>Phật đáp: Phật tánh chẳng phải một, chẳng phải hai, bình đẳng như hư không.</p>
    <p>Nói bình đẳng tất nhiên phải có nhiều cái so sánh với nhau, thấy đều như hư không. Nghĩa là không hình không tướng nhưng bát ngát mông mênh không bờ bến.</p>
    <p>Hôm nay ta mới đến phương Đông nhưng Phật tánh của ta đã ở đấy từ vô thủy rồi. Mai ta rời Đông đi Tây, Phật tánh của ta như hư không vẫn mãi ở Đông mà cũng đã ở Tây từ vô thủy rồi. Thân nghiệp báo theo duyên đổi dời vòng quanh luân chuyển khắp bảy thú. Phật tánh như hư không vẫn thường trụ ở khắp mười phương. Vậy đương khi ta ngồi ở Việt Nam, niệm Phật cầu sanh Tây phương, thì Phật tánh của ta như hư không vẫn ở Việt Nam và cũng đang ở An Lạc thế giới cách đây mười vạn cõi Phật. Mỗi tiếng niệm Phật là Phật tánh của ta ở khắp mười phương đều rung cảm. Duyên Sa Bà hết, duyên Tịnh-độ thành, nghiệp trần lụy hết, nghiệp Tịnh-độ thành, thì thân đất nước gió lửa ở Sa Bà tan rã mà thân hào quang rực rỡ sẽ hóa sanh. Tùy ý ta muốn hiện sanh phương nào, Phật tánh của ta sẽ hiện thân ở phương ấy một khi nhân duyên đầy đủ.</p>
    <p>Bản Như Lai Tạng diệu chân như tánh của người, của ta, của chúng sanh, của Phật, bao giờ cũng thường hằng linh thông cảm ứng với nhau vô lượng, vô biên, vô cùng, vô tận.</p>
    <p>
Nam mô Pháp Giới Tạng Thân A Di Đà Phật.<br />
Nam mô Vô Biên Thân Bồ-tát ma-ha-tát.<br />
Nam mô Hư Không Tạng Bồ-tát ma-ha-tát.
    </p>
    <p>
Không Thiền tông, không Tịnh-độ<br />
Địa ngục đêm ngày đau khổ<br />
Muôn đời ngàn kiếp còn lâu<br />
Nhờ cậy ai, ai tế độ?
    </p>
    <p>
Có Thiền tông, có Tịnh-độ<br />
Như thêm sừng cho mãnh hổ<br />
Hiện tại làm thầy trời người<br />
Đời vị lai làm Phật Tổ.
    </p>
    <p class="text-right font-semibold">
Hà Nội, ngày 7-10-Tân Mão<br />
(5-11-1951)<br />
Tuệ Nhuận cẩn tự
    </p>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-kinh-a-di-da-yeu-giai-bai-2-loi-nguoi-dich',
  slug: 'bai-2-loi-nguoi-dich',
  title: 'Lời người dịch',
  type: 'article',
  status: 'published',
  order: 2,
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
