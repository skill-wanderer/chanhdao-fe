import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <h2 id="muc-v-tu-nhan-rieng-biet-thanh-qua-hu-vong">Mục V: Tu nhân riêng biệt, thành quả hư vọng</h2>
    <h3 id="doan-i-neu-chung">Đoạn I — Nêu chung</h3>
    <p>“A Nan, lại có chúng sinh từ loài người, không nương theo chính giác tu phép Tam ma đề, lại riêng tu theo vọng niệm, để tâm củng cố hình hài, vào trong rừng núi, những chỗ người ta không đến được, thành mười thứ Tiên”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Từ loài người, nếu không tu theo chính pháp, để tự giải thoát ra khỏi sự sống chết, lại riêng tu theo vọng niệm, mong muốn thân thể sống mãi không chết, thì có thể thành mười thứ tiên, ở những nơi vắng vẻ không người. Mười thứ tiên nầy, có thể sống lâu đến ngàn vạn tuổi, nhưng cuối cùng cũng phải chết, vì không thể tránh được quy luật, hễ có sống, thì có chết. Nhưng ở đây, ta cũng thấy sức mạnh của tư tưởng, khi biết chuyên chú vào mục đích nhất định; sức mạnh đó đã thay đổi lối sống bình thường của con người, kéo dài sự sống đến một thời gian rất lâu.</em></p>
    </div>
    <h3 id="doan-ii-rieng-thanh-muoi-thu-tien">Đoạn II — Riêng thành mười thứ tiên</h3>
    <p>“A Nan, các chúng sinh kia, kiên cố dùng đồ bổ mà không dừng nghỉ, khi đạo ăn được thành tựu, thì gọi là Địa hành tiên.</p>
    <p>Kiên cố dùng cỏ cây mà không dừng nghỉ, khi đạo thuốc được thành tựu, thì gọi là Phi hành tiên.</p>
    <p>Kiên cố dùng kim thạch mà không dừng nghỉ, khi đạo hóa chất được thành tựu, thì gọi là Du hành tiên.</p>
    <p>Kiên cố làm những động tác mà không dừng nghỉ, khi khí tinh được thành tựu, thì gọi là Không hành tiên.</p>
    <p>Kiên cố luyện nước bọt mà không dừng nghỉ, khi nhuận đức được thành tựu, thì gọi là Thiên hành tiên.</p>
    <p>Kiên cố hấp thụ tinh hoa mà không dừng nghỉ, khi hấp thụ được thành tựu, thì gọi là Thông hành tiên.</p>
    <p>Kiên cố làm thuật phù chú mà không ngừng nghỉ, khi thuật pháp được thành tựu, thì gọi là Đạo hành tiên.</p>
    <p>Kiên cố chuyên chú tâm niệm mà không dừng nghỉ, khi chuyên niệm được thành tựu, thì gọi là Chiếu hành tiên.</p>
    <p>Kiên cố về thủy hỏa giao cấu mà không dừng nghỉ, khi cảm ứng được thành tựu, thì gọi là Tinh hành tiên.</p>
    <p>Kiên cố tập luyện biến hóa mà không dừng nghỉ, khi giác ngộ được thành tựu, thì gọi là Tuyệt hành tiên”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Đạo tiên thật khó, phải chuyên tâm trì chí tu hành lâu ngày, không hề dừng nghỉ, thì mới thành được.</em></p>
      <p><em>Có người chuyên dùng những đồ bổ, thì thành Địa hành tiên.</em></p>
      <p><em>Có người chuyên dùng những cỏ cây, thì thành Phi hành tiên.</em></p>
      <p><em>Có người chuyên luyện đồ kim thạch, làm thuốc trường sinh, thì thành Du hành tiên.</em></p>
      <p><em>Có người chuyên tập những động tác đặc biệt, thì thành Không hành tiên.</em></p>
      <p><em>Có người chuyên luyện nước bọt, thì thành Thiên hành tiên.</em></p>
      <p><em>Có người chuyên hấp thụ tinh hoa trời đất, thì thành Thông hành tiên.</em></p>
      <p><em>Có người chuyên tập những phù chú, chữa bệnh cho đời, lại giúp mình thêm sức khỏe, thì thành Đạo hành tiên.</em></p>
      <p><em>Có người chuyên chú tư tưởng về một nơi, làm cho tâm được yên lặng, thì thành Chiếu hành tiên.</em></p>
      <p><em>Có người chuyên vận dụng khí huyết từ đơn điền thấu qua hạ quan, trung quan, thượng quan, rồi đi khắp toàn thân, làm cho thủy hỏa tương tế, khí huyết xoay vần không bị ngăn trở, thì thành Tinh hành tiên.</em></p>
      <p><em>Có người chuyên về biến hóa, thức thần ra khỏi thân thể, khi ẩn, khi hiện tùy ý, thì thành Tuyệt hành tiên.</em></p>
    </div>
    <h3 id="doan-iii-tong-ket-ve-dao-tien">Đoạn III — Tổng kết về đạo tiên</h3>
    <p>“A Nan, bọn ấy đều ở trong loài người mà luyện tâm, tuy không tu chính giác, nhưng riêng được lẽ sống, thọ ngàn vạn tuổi, nghỉ ở trong núi sâu hoặc trên đảo giữa bể cả, cách tuyệt chỗ người ở; đó cũng là vọng tưởng luân hồi lưu chuyển. Nếu không tu phép Tam muội, thì khi quả báo hết rồi, trở lại tản vào trong lục đạo”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Những người tu hành như thế, tuy có công luyện tập, nhưng không biết chính pháp, nên mặc dầu riêng được lẽ sống, thọ ngàn vạn tuổi, cuối cùng cũng phải chết và xoay vần trong lục đạo.</em></p>
    </div>
    <h2 id="muc-vi-cac-coi-troi-sai-khac">Mục VI: Các cõi trời sai khác</h2>
    <h3 id="doan-i-duc-gioi">Đoạn I — Dục Giới</h3>
    <p>“A Nan, các người thế gian, không cầu đạo thường trụ, chưa có thể rời bỏ được sự ân ái với vợ mình, nhưng tâm không buông lung trong việc tà dâm, do tâm đứng lặng sinh ra sáng suốt, sau khi mệnh chung ở gần với mặt trời, mặt trăng; một loài như thế, gọi là Tứ Thiên Vương Thiên.</p>
    <p>Đối với vợ mình, dâm ái ít ỏi, trong lúc tịnh cư, không được toàn vị, thì sau khi mệnh chung, vượt ánh sáng mặt trời, mặt trăng, ở trên chóp nhân gian; một loài như thế, gọi là Đao Lợi Thiên.</p>
    <p>Gặp cảnh dục tạm theo, bỏ đi không nhớ nghĩ, ở trong nhân gian, động ít, tĩnh nhiều, thì sau khi mệnh chung, sáng rỡ ở yên trong cõi hư không, ánh sáng mặt trời, mặt trăng không soi đến được; và những người ấy tự mình có ánh sáng; một loài như thế, gọi là Tu Diệm Ma Thiên.</p>
    <p>Lúc nào cũng tĩnh, nhưng khi có cảm xúc đến bên mình, chưa chống đối được, thì sau khi mệnh chung, lên trên chỗ tinh vi, không tiếp với những cảnh nhân thiên cõi dưới, cho đến gặp hoại kiếp, tam tai cũng không đến nơi; một loài như thế, gọi là Đâu Suất Đà Thiên.</p>
    <p>Chính mình không có tâm dâm dục, chỉ đáp ứng với người khác mà làm, trong lúc phô bày, vô vị như ăn sáp, thì sau khi mệnh chung, vượt lên sinh vào cảnh biến hóa; một loài như thế, gọi là Lạc Biến Hóa Thiên.</p>
    <p>Không có tâm thế gian, chỉ đồng với thế gian mà làm việc ngũ dục; trong lúc làm việc ấy, rõ ràng là siêu thoát, thì sau khi mệnh chung, vượt trên tất cả những cảnh biến hóa và không biến hóa; một loài như thế, gọi là Tha Hóa Tự Tại Thiên.</p>
    <p>A Nan, sáu cõi trời như thế, hình thức tuy khỏi động, nhưng tâm tính còn dính dấp; từ các cõi ấy trở xuống, gọi là Dục Giới”.</p>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p class="font-semibold uppercase">Giảng nghĩa</p>
      <p><em>Những chúng sinh hưởng thụ cảnh giới tốt hơn loài người, thì gọi là loài trời.</em></p>
      <p><em>Có những loài trời còn nghĩ ít nhiều đến sự dâm dục, thì gọi là loài trời Dục Giới.</em></p>
      <p><em>Có những loài trời thoát ly được ngũ dục, nhưng còn có sắc thân, thì gọi là loài trời Sắc Giới.</em></p>
      <p><em>Có những loài trời không còn sắc thân nữa, thì gọi là loài trời Vô Sắc Giới.</em></p>
      <p><em>Loài trời Dục Giới có 6 cõi gọi là Lục Dục Thiên.</em></p>
      <p><em>Muốn được lên các cõi trời đó thì phải tu mười điều lành, gọi là Thập thiện; tu đủ mười điều lành thì lên bậc cao, tu chưa đủ thì ở bậc thấp; hoặc tu mười điều lành đến nơi đến chốn, thì ở bậc cao, tu chưa đến nơi đến chốn, thì ở bậc thấp. Vì duyên khởi của kinh là dâm ái, nên trong đoạn này chỉ cử ra việc đoạn trừ lòng dâm, để so sánh với các điều lành khác, chứ không chỉ riêng tu một điều lành ấy mà thôi.</em></p>
      <p><em>Riêng về việc đoạn trừ lòng dâm, nếu tâm không buông lung trong việc tà dâm, thì được lên cõi Tứ Thiên Vương Thiên.</em></p>
      <p><em>Nếu lòng dâm ái với vợ mình cũng ít ỏi, thì lên cõi Đao Lợi Thiên.</em></p>
      <p><em>Nếu gặp cảnh dâm dục, thì tạm hưởng ứng, nhưng qua rồi thì không nghĩ ngợi gì tới, trong tâm động ít, tĩnh nhiều, thì được lên cõi Tu Diệm Ma Thiên.</em></p>
      <p><em>Nếu tâm thường thanh tịnh, nhưng đến khi xúc cảnh, chưa trái hẳn được, thì lên cõi Đâu Suất Đà Thiên.</em></p>
      <p><em>Nếu chính mình không lòng dâm dục, chỉ ứng phó với người khác, cả trong lúc ứng phó cũng cảm thấy là vô vị thì lên cõi Lạc Biến Hóa Thiên.</em></p>
      <p><em>Đến khi không còn tâm thế gian, chỉ miễn cưỡng làm theo thế gian, mà tâm vẫn thường siêu thoát, thì lên cõi Tha Hóa Tự Tại Thiên.</em></p>
      <p><em>Trong sáu cõi Lục Dục Thiên nầy, về hình thức tuy đã được thanh tịnh, nhưng về tâm niệm còn dính líu đôi phần với ngũ dục; vì thế nên phải cùng các loài người, loài súc, loài quỷ, loài địa ngục v.v... ở trong Dục Giới.</em></p>
      <p class="text-right font-semibold">TÂM MINH</p>
    </div>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-kinh-thu-lang-nghiem-luoc-giang-bai-39-muoi-thu-tien-va-coi-troi-duc-gioi',
  slug: 'bai-39-muoi-thu-tien-va-coi-troi-duc-gioi',
  title: 'Mục V & Mục VI (Đoạn I): Mười thứ tiên và cõi trời Dục giới',
  type: 'article',
  status: 'published',
  order: 5,
  createdAt: '2026-12-17',
  updatedAt: '2026-12-17',
  learningMethods: [
    {
      type: 'reading',
      label: 'Bản đọc',
      icon: 'mdi:book-open-page-variant',
      readingContent,
      tableOfContents: [
        { id: 'muc-v-tu-nhan-rieng-biet-thanh-qua-hu-vong', label: 'Mục V: Tu nhân riêng biệt, thành quả hư vọng' },
        { id: 'doan-i-neu-chung', label: 'Đoạn I — Nêu chung', indent: 1 },
        { id: 'doan-ii-rieng-thanh-muoi-thu-tien', label: 'Đoạn II — Riêng thành mười thứ tiên', indent: 1 },
        { id: 'doan-iii-tong-ket-ve-dao-tien', label: 'Đoạn III — Tổng kết về đạo tiên', indent: 1 },
        { id: 'muc-vi-cac-coi-troi-sai-khac', label: 'Mục VI: Các cõi trời sai khác' },
        { id: 'doan-i-duc-gioi', label: 'Đoạn I — Dục Giới', indent: 1 },
      ],
    },
  ],
}

export default lesson
