import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <div class="rounded-xl border border-brand-primary/20 bg-brand-primary/5 p-5 mb-6">
      <p class="mb-1 font-semibold">Khai Thị &amp; Phát Nguyện Vãng Sanh</p>
      <p class="mb-0">Tác giả: Cố Hòa thượng Thích Giác Khang</p>
    </div>

    <h2 id="nguoi-sap-lam-chung">1. Đối với người sắp lâm chung: (có 4 điều cần hiểu để hành)</h2>
    <ol>
      <li>Xác thân chết nhưng linh hồn còn chuyển biến liên tục mãi mãi.</li>
      <li>Lúc hấp hối hiện ra những việc thiện, ác hay vô ký (không thiện không ác) đã làm trong cuộc sống. Nếu tắt thở hiện ra việc thiện thì tái sanh về cõi thiện (người, trời); hiện ra việc ác thì tái sanh về cõi ác (địa ngục, ngạ quỷ, a-tu-la). Tốt nhất, chúng ta niệm Phật niệm Phật được nhất niệm và phát nguyện vãng sanh sẽ được Phật tiếp dẫn về Tây phương Cực lạc, vĩnh viễn thoát luân hồi sinh tử khổ.</li>
      <li>Phương cách niệm lục tự A Di Đà được nhất niệm thông qua 6 căn:
        <ul>
          <li>Mắt nhìn hình Phật A Di Đà đặt ở hướng Tây tức hướng mặt trời lặn.</li>
          <li>Tai nghe tiếng niệm Phật.</li>
          <li>Mũi ngửi mùi thơm của nhang.</li>
          <li>Miệng niệm “Nam mô A Di Đà Phật”.</li>
          <li>Thân ngồi kiết già, mặt quay về hướng Tây. Nếu nằm thì đầu quay về hướng Bắc, chân hướng Nam, nằm nghiêng qua bên phải để lưng quay về hướng Đông, mặt quay về hướng Tây nhìn hình Phật.</li>
          <li>Ý luôn nghĩ, tưởng nhớ đến Phật A Di Đà.</li>
        </ul>
      </li>
    </ol>
    <div class="border-l-4 border-brand-primary/40 pl-4 my-5">
      <p>Lúc lâm chung thấy người hoặc cảnh giới: màu đen là quỷ, màu đỏ là a-tu-la, màu xanh là tiên, màu trắng là trời thì chúng ta từ chối khéo léo không đi theo, đợi khi màu vàng và Phật A Di Đà hiện ra tay cầm hoa sen thì linh hồn nhập vào hoa sen đó.</p>
    </div>

    <h2 id="nguoi-than-trong-gia-dinh">2. Đối với người thân trong gia đình: (có 7 điều cần hiểu để hành)</h2>
    <ol>
      <li>Người sắp lâm chung hay bị hôn mê nên rất cần người nhắc nhở niệm Phật thường xuyên, có thể vị Chân sư khai thị hoặc Ban hộ niệm, tốt nhất là người thân cận nhưng phải khéo léo, dịu dàng,... để khi nhắc người bệnh vui vẻ chấp nhận niệm Phật.</li>
      <li>Nếu bị bệnh nan y, thân mình đau nhức, khó tập trung niệm Phật. Người nhà nấu nước gạo lức để ấm 37 độ cho uống (không uống lạnh hoặc nóng) rồi xem nước tiểu nếu màu vàng lợt thì bệnh nhân hết nhức và còn nhức khi nước tiểu màu vàng đậm là do nhiệt (không rang gạo lức) hoặc màu trắng là do hàn (rang gạo lức ngả màu vàng sậm).</li>
      <li>Người thân của người sắp lâm chung nên niệm Phật, tụng kinh, ăn chay rồi hồi hướng cho người bệnh và cứ tiếp tục cho đến 49 ngày sau khi mất.</li>
      <li>Trước và sau khi chết, cả người thân cũng như người đến thăm không đến hỏi han hoặc khóc. Vì nếu khóc hoặc hỏi han thì người sắp lâm chung niệm Phật không nhất niệm sẽ khó ra đi hoặc linh hồn lưu luyến khó siêu thoát.</li>
      <li>Sau khi chết không đụng vào tử thi, phải chờ sau 8 tiếng đồng hồ mới thay đồ và liệm, cũng không bỏ vàng, nếp,... vào miệng người chết. Bởi vì các dây thần kinh cảm giác còn dính liền với linh hồn, khi va chạm dễ bị đau mà bị đọa vào súc sanh.</li>
      <li>Khi đã chết rồi không rước ban kèn trống làm mất thanh tịnh. Người thân, Ban hộ niệm hoặc mở băng niệm Phật mà thôi.</li>
      <li>Không đốt, không rải giấy tiền vàng bạc địa phủ. Không cúng và đãi khách đồ ăn mặn trong thời gian tổ chức đám tang.</li>
    </ol>

    <h2 id="an-chung-vang-sanh">3. Ấn chứng vãng sanh (có niệm Phật và phát nguyện vãng sanh)</h2>
    <ol>
      <li>Tỉnh táo niệm Phật trước khi tắt thở. Khi nhắc niệm mà người sắp lâm chung:
        <ul>
          <li>Mỉm cười: có 3/4 hào quang của Đức A Di Đà chiếu vào thân thể.</li>
          <li>Gật đầu: có 2/4 hào quang của Đức A Di Đà chiếu vào thân thể.</li>
          <li>Chớp mắt: có 1/4 hào quang của Đức A Di Đà chiếu vào thân thể.</li>
        </ul>
      </li>
      <li>Chết sau 8 tiếng đồng hồ mà thân thể mềm mại, mặt tươi tỉnh như lúc còn sống.</li>
      <li>Sau 8 tiếng đồng hồ, trước khi liệm, nhờ người nào có định lực, tu hành, tốt nhất là các vị Sư chân chánh khéo léo, nhẹ nhàng rà soát châu thân xác định điểm nóng, ấm chỗ nào, nếu ở:
        <ul>
          <li>Đỉnh đầu: đây là hiện tượng của 4 bậc Thánh, vãng sanh về cõi Trung phẩm.</li>
          <li>Trán: sanh về Hạ phẩm Thượng sanh. Nếu không phát nguyện sanh về cõi trời Vô sắc giới.</li>
          <li>Mặt: sanh về Hạ phẩm Trung sanh. Nếu không phát nguyện sanh về cõi trời Sắc giới.</li>
          <li>Ngực: sanh về Hạ phẩm Hạ sanh. Nếu không phát nguyện sanh về cõi người, trời Dục giới.</li>
        </ul>
      </li>
    </ol>
    <p>Ngoài ra, nếu còn nóng, ấm ở: bụng sẽ sanh vào ngạ quỷ, đầu gối sẽ sanh vào súc sanh, bàn chân sẽ sanh vào địa ngục.</p>
    <p>Sau khi hỏa táng (thiêu), trường hợp 1, 2, 3 trên sẽ có xá lợi nhiều hay ít là do Phật lực chiếu vào. Người thân nên thờ xá lợi này sẽ giúp cho gia đình được yên ấm.</p>

    <h2 id="can-kieng-an">4. Cần kiêng ăn</h2>
    <ul>
      <li>Kiêng ăn: hành, hẹ, tỏi, nén, ngò, kiệu,... để niệm Phật được trong sạch và linh nghiệm.</li>
      <li>Để tránh bệnh nan y như: ung thư, tiểu đường, bại liệt,... Cần tránh ăn: bột ngọt, dầu chiên, ớt, đồ nóng,... giá, măng, cà nâu, các loại nấm trồng bằng meo (nấm rơm, nấm đông cô,...). Nên ăn: bí rợ (bí đỏ), xà lách song, ngó sen, hạt sen, dưa gan muối, dưa leo muối,... các thứ đậu (đen, đỏ,...). Nấu nước gạo rang để ấm 37 độ thay nước uống trong ngày.</li>
    </ul>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-khai-thi-va-phat-nguyen-vang-sanh-bai-1-khai-thi',
  slug: 'bai-1-khai-thi',
  title: 'I. Khai Thị',
  type: 'article',
  status: 'published',
  order: 1,
  createdAt: '2026-12-20',
  updatedAt: '2026-12-20',
  learningMethods: [
    {
      type: 'reading',
      label: 'Bản đọc',
      icon: 'mdi:book-open-page-variant',
      readingContent,
      tableOfContents: [
        { id: 'nguoi-sap-lam-chung', label: '1. Đối với người sắp lâm chung' },
        { id: 'nguoi-than-trong-gia-dinh', label: '2. Đối với người thân trong gia đình' },
        { id: 'an-chung-vang-sanh', label: '3. Ấn chứng vãng sanh' },
        { id: 'can-kieng-an', label: '4. Cần kiêng ăn' },
      ],
    },
  ],
}

export default lesson
