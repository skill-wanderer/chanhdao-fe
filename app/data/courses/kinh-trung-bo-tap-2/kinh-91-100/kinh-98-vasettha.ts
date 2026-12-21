import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <p class="text-center italic text-text-muted">(Vàsettha Sutta)</p>
    <p>Như vầy tôi nghe.</p>
    <p>Một thời Thế Tôn trú ở Icchanankala (Y-xa-năng -gia-la), tại khu rừng Icchanankala.</p>
    <p>Lúc bấy giờ có rất nhiều Bà-la-môn danh tiếng và giàu có trú tại Icchanankala như Bà-la-môn Canki, Bà-la-môn Tarukkha, Bà-la-môn Pokkharasati, Bà-la-môn Janussoni, Bà-la-môn Todeyya cùng rất nhiều Bà-la-môn danh tiếng và giàu có khác. Rồi trong khi các thanh niên Bà-la-môn Vasettha và Bharadvaja đang tản bộ du hành, câu chuyện sau đây được khởi lên: "Thế nào là một vị Bà-la-môn?"</p>
    <p>Thanh niên Bharadvaja nói như sau:</p>
    <p>-- Nếu ai thiện sanh từ mẫu hệ và phụ hệ, huyết thống thanh tịnh cho đến bảy đời tổ phụ, không bị một vết nhơ nào, không bị một dèm pha nào về vấn đề huyết thống thọ sanh, như vậy là làm một vị Bà-la-môn.</p>
    <p>Thanh niên Vasettha nói như sau:</p>
    <p>-- Nếu ai có giới hạnh và thành tựu các cấm giới, như vậy là một vị Bà-la-môn.</p>
    <p>Thanh niên Bà-la-môn Bharadvaja không thể thuyết phục thanh niên Bà-la-môn Vasettha, và thanh niên Bà-la-môn Vasettha không thể thuyết phục thanh niên Bharadvaja. Rồi thanh niên Bà-la-môn Vasettha nói với thanh niên Bà-la-môn Bharadvaja:</p>
    <p>-- Này Bharadvaja, Sa-môn Gotama này là Thích tử, xuất gia từ dòng họ Thích-ca, nay đang trú ở Icchanankala, tại khu rừng Icchanankala. Tiếng đồn tốt đẹp sau đây được truyền đi về Tôn giả Gotama: "Đây là Thế Tôn... Phật, Thế Tôn". Này Tôn giả Bharadvaja, chúng ta hãy đến Sa-môn Gotama, sau khi đến hãy hỏi Tôn giả Gotama về nghĩa lý này, và Sa-môn Gotama trả lời như thế nào, chúng ta sẽ như vậy thọ trì.</p>
    <p>-- Thưa vâng.</p>
    <p>Thanh niên Bà-la-môn Bharadvaja vâng đáp thanh niên Vasettha. Rồi thanh niên Bà-la-môn Vasettha và Bharadvaja cùng đi đến Thế Tôn, sau khi đến, nói lên với Thế Tôn những lời chào đón hỏi thăm, sau khi nói lên những lời chào đón hỏi thăm thân hữu, rồi ngồi xuống một bên. Ngồi xuống một bên, thanh niên Bà-la-môn Vasettha dùng những bài kệ bạch Thế Tôn:</p>
    <blockquote>
      <p><em>Chúng con cả hai người,<br />
      Được tôn xưng, tự nhận,<br />
      Là những bậc thông thái<br />
      Cả ba tập Vệ-đà.</em></p>
      <p><em>Con là đệ tử Ngài,<br />
      Pokkharasati,<br />
      Còn vị thanh niên này,<br />
      Đệ tử Tarukkha.</em></p>
      <p><em>Ba Vệ-đà nói gì,<br />
      Chúng con đều thông đạt,<br />
      Văn cú và văn phạm,<br />
      Chúng con đều thấu hiểu,<br />
      Thuyết giảng và giải thích,<br />
      Thật giống bậc Đạo sư.</em></p>
      <p><em>Tôn giả Gotama,<br />
      Giữa hai người chúng con<br />
      Có sự tranh luận này,<br />
      Về huyết thống thọ sanh.</em></p>
      <p><em>Bharadvaja nói:<br />
      "Chính do sự thọ sanh".<br />
      Con nói: "Do hành động,<br />
      Mới thành Bà-la-môn".</em></p>
      <p><em>Mong bậc có Pháp nhãn,<br />
      Hiểu cho là như vậy.<br />
      Cả hai người chúng con,<br />
      Không thể thuyết phục nhau.<br />
      Chúng con đến hỏi Ngài,<br />
      Bậc Chánh Giác tôn xưng.</em></p>
      <p><em>Như trăng được tròn đầy,<br />
      Quần chúng đến chấp tay,<br />
      Đảnh lễ và chiêm ngưỡng.<br />
      Cũng vậy, ở trong đời,<br />
      Quần chúng đến đảnh lễ,<br />
      Gotama Tôn giả.</em></p>
      <p><em>Chúng con đến hỏi Ngài,<br />
      Bậc Pháp nhãn thế gian,<br />
      Bà-la-môn do sanh,<br />
      Hay chính do hành động?<br />
      Chúng con không được biết,<br />
      Hãy nói chúng con biết.</em></p>
    </blockquote>
    <p>Đức Thế Tôn bèn nói:</p>
    <blockquote>
      <p><em>Này Ông Vasettha,<br />
      Ta trả lời cho Ông,<br />
      Thuận thứ và như thật,<br />
      Sự phân loại do sanh,<br />
      Của các loại hữu tình,<br />
      Chính do sự sanh đẻ,<br />
      Do sanh, có dị loại.</em></p>
      <p><em>Hãy xem cỏ và cây,<br />
      Dầu chúng không nhận thức,<br />
      Chúng có tướng thọ sanh,<br />
      Do sanh, có dị loại.</em></p>
      <p><em>Hãy xem loại côn trùng,<br />
      Bướm đêm, các loại kiến,<br />
      Chúng có tướng thọ sanh,<br />
      Do sanh, có dị loại.</em></p>
      <p><em>Hãy xem loại bốn chân,<br />
      Loại nhỏ và loại lớn,<br />
      Chúng có tướng thọ sanh,<br />
      Do sanh, có dị loại.</em></p>
      <p><em>Hãy xem loài bò sát,<br />
      Loại rắn, loại lưng dài,<br />
      Chúng có tướng thọ sanh,<br />
      Do sanh, có dị loại.</em></p>
      <p><em>Hãy xem các loại cá,<br />
      Loại sinh sống trong nước,<br />
      Chúng có tướng thọ sanh,<br />
      Da sanh, có dị loại.</em></p>
      <p><em>Hãy xem các loại chim,<br />
      Loại có cánh trên trời,<br />
      Chúng có tướng thọ sanh,<br />
      Do sanh, có dị loại.</em></p>
      <p><em>Tùy theo sự thọ sanh,<br />
      Chúng có tướng tùy sanh.<br />
      Trong thế giới loài Người,<br />
      Tướng sanh không có nhiều.</em></p>
      <p><em>Không ở đầu mái tóc,<br />
      Không ở tai, ở mắt,<br />
      Không ở miệng, ở mũi,<br />
      Không ở môi, ở mày,<br />
      Không ở cổ, ở nách,<br />
      Không ở bụng, ở lưng,<br />
      Không ở ngực, ở vú,<br />
      Không âm hộ, hành dâm.</em></p>
      <p><em>Không ở tay, ở chân,<br />
      Không ở ngón, ở móng,<br />
      Không ở cổ chân, vế,<br />
      Không ở sắc, ở tiếng.</em></p>
      <p><em>Không tướng, do tùy sanh,<br />
      Tùy sanh, loại sai khác.<br />
      Trên tự thân con người,<br />
      Không có gì đặc biệt.</em></p>
      <p><em>Chỉ tùy theo danh xưng,<br />
      Loài Người được kêu gọi.</em></p>
      <p><em>Đối người tự sinh sống.<br />
      Chăn bò, lo ruộng đất,<br />
      Vasettha hãy biết,<br />
      Kẻ ấy là nông phu,<br />
      Không phải Bà-la-môn.</em></p>
      <p><em>Ai sống theo nghề nghiệp,<br />
      Vasettha hãy biết,<br />
      Kẻ ấy là công thợ,<br />
      Không phải Bà-la-môn.</em></p>
      <p><em>Ai sống nghề buôn bán,<br />
      Vasettha hãy biết,<br />
      Kẻ ấy là thương nhân,<br />
      Không phải Bà-la-môn.</em></p>
      <p><em>Ai sống hầu hạ người,<br />
      Vasettha hãy biết,<br />
      Kẻ ấy là nô bộc,<br />
      Không phải Bà-la-môn.</em></p>
      <p><em>Ai sống lấy của người,<br />
      Vasettha hãy biết,<br />
      Kẻ ấy là kẻ trộm,<br />
      Không phải Bà-la-môn.</em></p>
      <p><em>Ai sống nghề cung tên,<br />
      Vasettha hãy biết,<br />
      Kẻ ấy là nhà binh,<br />
      Không phải Bà-la-môn.</em></p>
      <p><em>Ai sống nghề tế tự,<br />
      Vasettha hãy biết,<br />
      Kẻ ấy là tế quan,<br />
      Không phải Bà-la-môn.</em></p>
      <p><em>Ai sống giữa loài Người,<br />
      Thọ hưởng làng, quốc độ,<br />
      Vasettha hãy biết,<br />
      Kẻ ấy là vua chúa,<br />
      Không phải Bà-la-môn.</em></p>
      <p><em>Và Ta không có gọi,<br />
      Kẻ ấy Bà-la-môn.<br />
      Chỉ vì do thọ sanh,<br />
      Dầu vị ấy cao sang,<br />
      Dầu vị ấy giàu có,<br />
      Nhưng còn ham thế lợi.</em></p>
      <p><em>Không tham lam thế lợi,<br />
      Không chấp thủ sở hữu,<br />
      Kẻ ấy Ta mới gọi,<br />
      Chánh danh Bà-la-môn.</em></p>
      <p><em>Vị đoạn tận kiết sử,<br />
      Không ai không sợ hãi,<br />
      Siêu việt mọi chấp trước,<br />
      Thoát ly các hệ phược,<br />
      Kẻ ấy Ta mới gọi,<br />
      Chánh danh Bà-la-môn.</em></p>
      <p><em>Cắt dây thừng, dây ách,<br />
      Dây cương, cùng dây trói,<br />
      Quăng đi cây chắn ngang,<br />
      Kẻ ấy Ta mới gọi,<br />
      Bậc sáng suốt, giác ngộ,<br />
      Chánh danh Bà-la-môn.</em></p>
      <p><em>Ai không lỗi, chịu đựng,<br />
      Nhiếc mắng cùng đánh trói,<br />
      Trang bị với nhẫn lực,<br />
      Kẻ ấy Ta mới gọi,<br />
      Chánh danh Bà-la-môn.</em></p>
      <p><em>Không phẫn nộ, giữ luật,<br />
      Có giới hạnh không kiêu,<br />
      Nhiếp phục, thân tối hậu,<br />
      Kẻ ấy Ta mới gọi,<br />
      Chánh danh Bà-la-môn.</em></p>
      <p><em>Như nước trên lá sen,<br />
      Hột cải trên đỉnh nhọn,<br />
      Không tham luyến dục vọng,<br />
      Kẻ ấy Ta mới gọi,<br />
      Chánh danh Bà-la-môn.</em></p>
      <p><em>Ai biết ngay đời này<br />
      Khổ vì ngã đoạn tận,<br />
      Gánh nặng được đặt xuống,<br />
      Xa lìa các hệ phược,<br />
      Kẻ ấy Ta mới gọi,<br />
      Chánh danh Bà-la-môn.</em></p>
      <p><em>Tuệ thâm sâu, có trí<br />
      Thiện xảo đạo phi đạo,<br />
      Đích tối thượng đạt được,<br />
      Kẻ ấy Ta mới gọi,<br />
      Chánh danh Bà-la-môn.</em></p>
      <p><em>Ai không còn liên hệ,<br />
      Cả tại gia, xuất gia,<br />
      Không nhà trú, thiểu dục,<br />
      Kẻ ấy Ta mới gọi,<br />
      Chánh danh Bà-la-môn.</em></p>
      <p><em>Bỏ gậy đối chúng sanh,<br />
      Kẻ yếu cùng kẻ mạnh,<br />
      Không giết, không hại ai,<br />
      Kẻ ấy Ta mới gọi,<br />
      Chánh danh Bà-la-môn.</em></p>
      <p><em>Giữa kẻ thù, không thù,<br />
      Giữa hung bạo, an tịnh,<br />
      Giữa chấp thủ, không chấp,<br />
      Kẻ ấy Ta mới gọi,<br />
      Chánh danh Bà-la-môn.</em></p>
      <p><em>Dối, tham, sân, mạn, phú,<br />
      Ai bỏ rơi được chúng,<br />
      Như hột cải rơi khỏi.<br />
      Đầu nhọn của mũi kim,<br />
      Kẻ ấy Ta mới gọi,<br />
      Chánh danh Bà-la-môn.</em></p>
      <p><em>Ai dạy thật nhỏ nhẹ,<br />
      Nói lên lời chơn thực,<br />
      Không xúc chạm một ai,<br />
      Kẻ ấy Ta mới gọi,<br />
      Chánh danh Bà-la-môn.</em></p>
      <p><em>Dài ngắn hay lớn nhỏ,<br />
      Thanh tịnh hay bất tịnh,<br />
      Ở đời vật dài ngắn,<br />
      Lớn, nhỏ, tịnh, bất tịnh,<br />
      Không lấy vật không cho,<br />
      Kẻ ấy Ta mới gọi,<br />
      Chánh danh Bà-la-môn.</em></p>
      <p><em>Với ai không tham cầu,<br />
      Đời này và đời sau,<br />
      Từ bỏ mọi tham cầu,<br />
      Đoạn rời mọi hệ phược,<br />
      Kẻ ấy Ta mới gọi,<br />
      Chánh danh Bà-la-môn.</em></p>
      <p><em>Ai không có chấp tàng,<br />
      Với trí đoạn nghi hoặc,<br />
      Đạt nhập đáy bất tử.<br />
      Kẻ ấy Ta mới gọi,<br />
      Chánh danh Bà-la-môn.</em></p>
      <p><em>Ở đời ai vượt khỏi,<br />
      Mọi buộc ràng thiện ác,<br />
      Không sầu, không bụi uế,<br />
      Kẻ ấy Ta mới gọi,<br />
      Chánh danh Bà-la-môn.</em></p>
      <p><em>Ai không uế, thanh tịnh,<br />
      Không gợn, sáng như trăng,<br />
      Hỷ, hữu được đoạn trừ,<br />
      Kẻ ấy Ta mới gọi,<br />
      Chánh danh Bà-la-môn.</em></p>
      <p><em>Ai vượt qua hiểm lộ,<br />
      Ác lộ, luân hồi, si,<br />
      Vượt khỏi, đến bờ kia,<br />
      Thiền tư, không dao động,<br />
      Đoạn trừ mọi nghi hoặc,<br />
      An tịnh, không chấp trước,<br />
      Kẻ ấy Ta mới gọi,<br />
      Chánh danh Bà-la-môn.</em></p>
      <p><em>Ở đời, bỏ dục vọng,<br />
      Không nhà, sống xuất gia,<br />
      Đoạn trừ dục và hữu,<br />
      Kẻ ấy Ta mới gọi,<br />
      Chanh danh Bà-la-môn.</em></p>
      <p><em>Ở đời, bỏ tham ác,<br />
      Không nhà, sống xuất gia,<br />
      Đoạn trừ ác và hữu,<br />
      Kẻ ấy Ta mới gọi,<br />
      Chánh danh Bà-la-môn.</em></p>
      <p><em>Ai từ bỏ nhân ách,<br />
      Vượt qua cả thiên ách,<br />
      Đoạn trừ mọi ách nạn,<br />
      Thoát ly mọi hệ phược,<br />
      Kẻ ấy Ta mới gọi,<br />
      Chánh danh Bà-la-môn.</em></p>
      <p><em>Từ bỏ lạc, bất lạc,<br />
      Thanh lương, không y trú,<br />
      Chiến thắng mọi thế giới,<br />
      Bậc anh hùng dũng mãnh,<br />
      Kẻ ấy Ta mới gọi,<br />
      Chánh danh Bà-la-môn.</em></p>
      <p><em>Ai biết thật hoàn toàn,<br />
      Sự sanh diệt chúng sanh,<br />
      Không tham trước, Thiện Thệ,<br />
      Giác ngộ, đạt chánh giác,<br />
      Kẻ ấy Ta mới gọi,<br />
      Chánh danh Bà-la-môn.</em></p>
      <p><em>Không biết chỗ sở thủ,<br />
      Thiên, Nhân, Càn-thát-bà,<br />
      Lậu hoặc được đoạn trừ,<br />
      Bậc ng Cúng, La-Hán,<br />
      Kẻ ấy Ta mới gọi,<br />
      Chánh danh Bà-la-môn.</em></p>
      <p><em>Ai không có chấp trước,<br />
      Đời trước, sau, đời này,<br />
      Không chấp, không sở hữu,<br />
      Kẻ ấy Ta mới gọi,<br />
      Chánh danh Bà-la-môn.</em></p>
      <p><em>Ngưu vương, bậc Tối thắng,<br />
      Anh hùng, bậc Đại sĩ,<br />
      Bậc Chinh phục, Bất động,<br />
      Tắm sạch, bậc Giác Ngộ,<br />
      Kẻ ấy Ta mới gọi,<br />
      Chánh danh Bà-la-môn.</em></p>
      <p><em>Ai biết được đời trước,<br />
      Thấy được thiện, ác thú,<br />
      Đạt được sanh diệt đoạn,<br />
      Kẻ ấy Ta mới gọi,<br />
      Chánh danh Bà-la-môn.</em></p>
      <p><em>Điều thế giới cho gọi,<br />
      Là "tên" và "gia tộc",<br />
      Chỉ tục danh, thông danh,<br />
      Danh từ khởi nhiều chỗ.</em></p>
      <p><em>Đã lâu đời chấp trước,<br />
      Tà kiến của kẻ ngu,<br />
      Kẻ ngu tự tuyên bố,<br />
      Bà-la-môn do sanh.</em></p>
      <p><em>Không phải do sanh đẻ,<br />
      Được gọi Bà-la-môn,<br />
      Không phải do sanh đẻ,<br />
      Gọi phi Bà-la-môn.</em></p>
      <p><em>Chính do sự hành động<br />
      Được gọi Bà-la-môn,<br />
      Chính do sự hành động<br />
      Gọi phi Bà-la-môn.</em></p>
      <p><em>Hành động làm nông phu,<br />
      Hành động làm công thợ,<br />
      Hành động làm lái buôn,<br />
      Hành động làm nô bộc.</em></p>
      <p><em>Hành động làm ăn trộm,<br />
      Hành động làm nhà binh.<br />
      Hành động làm tế quan,<br />
      Hành động làm vua chúa.</em></p>
      <p><em>Kẻ trí thấy hành động,<br />
      Như thật là như vậy.<br />
      Thấy rõ lý duyên khởi,<br />
      Biết rõ nghiệp dị thục.</em></p>
      <p><em>Do nghiệp, đời luân chuyển<br />
      Do nghiệp, người luân hồi.<br />
      Nghiệp trói buộc chúng sanh,<br />
      Như trục xe quay bánh.</em></p>
      <p><em>Do khổ hạnh, Phạm hạnh,<br />
      Tiết chế và chế ngự,<br />
      Tác thành Bà-la-môn.<br />
      Bà-la-môn như vậy,<br />
      Mới thật là tối thượng,</em></p>
      <p><em>Ba Vệ-đà thành tựu,<br />
      An tịnh, tái sanh đoạn,<br />
      Vesettha nên biết,<br />
      Kẻ ấy được Phạm thiên,<br />
      Được Thiên chủ Sakka,<br />
      Biết đến thật tường tận.</em></p>
    </blockquote>
    <p>Khi được nghe nói vậy, hai thanh niên Bà-la-môn Vasettha và Bharadvaja bạch Thế Tôn:</p>
    <p>-- Thật vi diệu thay, tôn giả Gotama ! Thật vi diệu thay, Tôn giả Gotama ! Như người dựng đứng lại những gì bị quăng ngã xuống, phơi bày ra những gì bị che kín, chỉ đường cho người bị lạc hướng, đem đèn sáng vào trong bóng tối để những ai có mắt có thể thấy sắc; cũng vậy, Chánh pháp đã được Thế Tôn dùng nhiều phương tiện trình bày, giải thích. Thưa Tôn giả Gotama, nay con xin quy y Tôn giả Gotama, quy y Pháp và quy y chúng Tỷ-kheo. Mong Tôn giả Gotama nhận chúng con làm cư sĩ, từ nay cho đến mạng chung, chúng con trọn đời quy ngưỡng.</p>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-kinh-trung-bo-tap-2-kinh-98-vasettha',
  slug: 'kinh-98-vasettha',
  title: '98. Kinh Vàsettha',
  type: 'article',
  status: 'published',
  order: 8,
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
