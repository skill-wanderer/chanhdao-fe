import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <p class="text-center italic text-text-muted">(Cùlaràhulovàda Sutta)</p>
    <p>Như vầy tôi nghe:</p>
    <p>Một thời Thế Tôn ở Savatthi (Xá-vệ), Jetavana (Kỳ-đà lâm) tại tinh xá ông Anathapindika.</p>
    <p>Rồi Thế Tôn trong khi nhàn tịnh độc cư, khởi lên tư niệm sau đây: "Đã thuần thục là những pháp đã đưa đến giải thoát cho Rahula. Vậy Ta hãy huấn luyện Rahula hơn nữa trong sự đoạn tận các lậu hoặc". Rồi Thế Tôn vào buổi sáng đắp y, cầm y bát, đi vào Savatthi để khất thực. Sau khi đi khất thực ở Savatthi, sau buổi ăn, trên con đường đi khất thực trở về, Thế Tôn cho gọi Tôn giả Rahula và nói:</p>
    <p>-- Này Rahula, hãy cầm tọa cụ, chúng ta sẽ đi đến Andhavana để nghỉ ban ngày.</p>
    <p>-- Thưa vâng, bạch Thế Tôn.</p>
    <p>Tôn giả Rahula vâng đáp Thế Tôn, cầm lấy tọa cụ và đi theo sau lưng Thế Tôn.</p>
    <p>Lúc bấy giờ hàng ngàn chư Thiên đi theo Thế Tôn và nghĩ rằng: "Hôm nay, Thế Tôn sẽ huấn luyện cho Tôn giả Rahula hơn nữa trong sự đoạn tận các lậu hoặc".</p>
    <p>Rồi Thế Tôn đi sâu vào rừng Andhavana và ngồi xuống trên chỗ đã soạn sẵn dưới một gốc cây. Tôn giả Rahula đảnh lễ Thế Tôn, rồi ngồi xuống một bên. Thế Tôn nói với Tôn giả Rahula đang ngồi một bên:</p>
    <p>-- Này Rahula, Ông nghĩ thế nào? Con mắt là thường hay vô thường?</p>
    <p>-- Bạch Thế Tôn, là vô thường.</p>
    <p>-- Cái gì vô thường là khổ hay lạc?</p>
    <p>-- Bạch Thế Tôn, là khổ</p>
    <p>-- Cái gì vô thường, khổ, chịu sự biến hoại, thời có hợp lý chăng khi quán cái ấy: "Cái này là của tôi, cái này là tôi, cái này là tự ngã của tôi?"</p>
    <p>-- Thưa không vậy, bạch Thế Tôn</p>
    <p>Này Rahula. Ông nghĩ thế nào? Sắc là thường hay vô thường?... Nhãn thức là thường hay vô thường?... Nhãn xúc là thường hay vô thường?... ? Do duyên nhãn xúc này, được khởi lên thọ, tưởng, hành, thức; pháp được khởi lên ấy là thường hay vô thường?</p>
    <p>-- Bạch Thế Tôn, là vô thường</p>
    <p>-- Cái gì vô thường là khổ hay lạc?</p>
    <p>-- Bạch Thế Tôn, là khổ.</p>
    <p>-- Cái gì vô thường, khổ, chịu sự biến hoại, thời có hợp lý chăng khi quán cái ấy: "Cái này là của tôi, cái này là tôi, cái này là tự ngã của tôi?"</p>
    <p>-- Thưa không vậy, bạch Thế Tôn</p>
    <p>-- Này Rahula, Ông nghĩ thế nào? Tai là thường hay vô thường? ... Mũi là thường hay vô thường?... Lưỡi là thường hay vô thường?... Thân là thường hay vô thường... Ý là thường hay vô thường?... Pháp là thường hay vô thường?... Ý thức là thường hay vô thường?... Ý xúc là thường hay vô thường?... Do duyên ý xúc này, được khởi lên thọ, tưởng, hành, thức các pháp (được khởi lên) ấy là thường hay vô thường?</p>
    <p>-- Bạch Thế Tôn, là vô thường</p>
    <p>-- Cái gì vô thường là khổ hay lạc?</p>
    <p>-- Bạch Thế Tôn, là khổ.</p>
    <p>-- Cái gì vô thường, khổ, chịu sự biến hoại, thời có hợp lý chăng khi quán cái ấy: "Cái này là của tôi, cái này là tôi, cái này là tự ngã của tôi?"</p>
    <p>-- Thưa không vậy, bạch Thế Tôn</p>
    <p>-- Này Rahula, do thấy vậy, vị Đa văn Thánh đệ tử yếm ly con mắt, yếm ly các sắc, yếm ly nhãn thức, yếm ly nhãn xúc, do duyên nhãn xúc này, được khởi lên thọ, tưởng, hành, thức. Vị ấy yếm ly pháp (được khởi lên) ấy. Vị ấy yếm ly tai, yếm ly các tiếng... yếm ly mũi, yếm ly các hương... yếm ly các hương... yếm ly lưỡi, yếm ly các vị... yếm ly thân, yếm ly các xúc,... yếm ly ý, yếm ly các pháp, yếm ly ý thức, yếm ly ý xúc. Do duyên ý xúc này, được khởi lên thọ, tưởng, hành, thức. Vị ấy yếm ly các pháp (được khởi lên) ấy. Do yếm ly, vị ấy ly tham. Do ly tham, vị ấy giải thoát. Trong sự giải thoát là sự hiểu biết: "Ta đã được giải thoát ". Và vị ấy biết: "Sanh đã tận, Phạm hạnh đã thành, các việc nên làm đã làm, không còn trở lui trạng thái này nữa".</p>
    <p>Thế Tôn thuyết giảng như vậy. Tôn giả Rahula, hoan hỷ tín thọ lời Thế Tôn dạy. Trong khi sự thuyết giảng này được nói lên, tâm của Tôn giả Rahula được giải thoát khỏi các lậu hoặc, không có chấp thủ. Và đối với hàng ngàn chư Thiên ấy, được khởi lên pháp nhãn ly trần, vô cấu: "Phàm cái gì được khởi lên, tất cả đều bị diệt tận".</p>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-kinh-trung-bo-tap-3-kinh-147-tieu-kinh-giao-gioi-la-hau-la',
  slug: 'kinh-147-tieu-kinh-giao-gioi-la-hau-la',
  title: '147. Tiểu Kinh Giáo Giới La-hầu-la',
  type: 'article',
  status: 'published',
  order: 7,
  createdAt: '2026-12-21',
  updatedAt: '2026-12-21',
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
