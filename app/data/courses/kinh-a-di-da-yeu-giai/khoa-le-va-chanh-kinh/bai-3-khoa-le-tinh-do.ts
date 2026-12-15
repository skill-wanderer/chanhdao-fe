import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <h2 id="tan-phat">Tán Phật</h2>
    <p>
Đấng pháp vương Vô-thượng,<br />
Ba cõi chẳng ai bằng.<br />
Đạo sư khắp trời người,<br />
Cha lành chung bốn loài.<br />
Quy y tròn một niệm,<br />
Dứt sạch nghiệp tăng kỳ.<br />
Xưng dương cùng tán thán,<br />
Ức kiếp không cùng tận.<br />
Phật, chúng sanh tánh thường không tịch.<br />
Đạo cảm thông không thể nghĩ bàn,<br />
Lưới đế châu ví đạo tràng,<br />
Mười phương Phật bảo hào quang sáng ngời.<br />
Trước Phật đài thân con ảnh hiện,<br />
Cúi đầu xin đảnh lễ quy y.
    </p>
    <h2 id="chi-tam-danh-le">Chí tâm đảnh lễ</h2>
    <p>— Nam mô tận hư không biến pháp giới, quá hiện vị lai. Mười phương chư Phật, Tôn Pháp, Hiền Thánh Tăng, thường trụ Tam-bảo. <em>(1 lễ)</em></p>
    <p>— Nam mô Sa Bà giáo chủ Bổn Sư Thích Ca Mâu Ni Phật, Long Hoa giáo chủ Di Lặc tôn Phật, đại trí Văn Thù Sư Lợi Bồ-tát, đại hạnh Phổ Hiền Bồ-tát, Hộ Pháp chư tôn Bồ-tát, Đạo tràng hội thượng Phật Bồ-tát, nhất thiết chư Hiền Thánh Tăng. <em>(1 lễ)</em></p>
    <p>— Nam mô Tây phương An Lạc thế giới đại từ đại bi tiếp dẫn đạo sư A Di Đà Phật, đại bi Quán Thế Âm Bồ-tát, Đại Thế Chí Bồ-tát, đại nguyện Địa Tạng Vương Bồ-tát, Thanh Tịnh đại hải chúng Bồ-tát. <em>(1 lễ)</em></p>
    <h2 id="sam-hoi">Sám hối</h2>
    <p>Con nay khắp vì bốn ân ba cõi pháp giới chúng sanh tất nguyện đoạn trừ ba chướng quy mạng sám hối <em>(1 lễ)</em>.</p>
    <p>
<em>Chí tâm sám hối</em>
    </p>
    <p>
Con xưa đã tạo bao nghiệp ác<br />
Đều vì ba độc tham, sân, si<br />
Từ thân miệng ý phát sanh ra<br />
Hết thảy con nay cầu sám hối.<br />
Bao nhiêu nghiệp chướng sâu nhường ấy<br />
Nguyện đều tiêu diệt không còn dư.<br />
Niệm niệm trí soi khắp pháp giới,<br />
Rộng độ chúng sanh thề không thoái.
    </p>
    <p>Sám hối phát nguyện rồi, chí tâm đảnh lễ A Di Đà Phật biến pháp giới thường trụ Tam-bảo <em>(1 lễ)</em>.</p>
    <h2 id="tan-huong">Tán hương</h2>
    <p>
Lư trầm vừa đốt, pháp giới thơm lừng.<br />
Xa đưa hải hội Phật đều mừng.<br />
Đâu đâu cũng thấy cát tường vân.<br />
Thành ý ân cần, chư Phật hiện toàn thân.
    </p>
    <p>Nam mô Hương Vân Cái Bồ-tát ma-ha-tát <em>(3 lần)</em>.</p>
    <h2 id="chu-sach-khau-nghiep">Chú sạch khẩu nghiệp</h2>
    <p>Tu lị, tu lị, ma ha tu lị, tu tu lị, sa bà ha <em>(3 lần)</em>.</p>
    <h2 id="chu-sach-than-nghiep">Chú sạch thân nghiệp</h2>
    <p>Tu đa lị, tu đa lị, tu ma lị, sa bà ha <em>(3 lần)</em>.</p>
    <h2 id="chu-sach-ba-nghiep">Chú sạch ba nghiệp</h2>
    <p>Ám sa phạ bà phạ, truật đà sa phạ, đạt ma sa phạ, bà phạ truật độ hám <em>(3 lần)</em>.</p>
    <h2 id="chu-an-tho-dia">Chú an thổ địa</h2>
    <p>Nam mô tam mãn đá một đà nẫm, ám độ rô độ rô địa vĩ sa bà ha <em>(3 lần)</em>.</p>
    <h2 id="chu-pho-cung-duong">Chú phổ cúng dường</h2>
    <p>Ám nga nga nẵng tam bà phạ phạt nhật la hộc <em>(3 lần)</em>.</p>
    <h2 id="ke-khai-kinh">Kệ khai kinh</h2>
    <p>
Pháp Phật cao sâu rất nhiệm mầu,<br />
Ngàn muôn ức kiếp dễ hay đâu.<br />
Con nay nghe thấy xin vâng giữ,<br />
Chân nghĩa Như Lai hiểu thật sâu.
    </p>
    <p>Nam mô Liên Trì hải hội Phật Bồ-tát ma-ha-tát <em>(3 lần)</em>.</p>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-kinh-a-di-da-yeu-giai-bai-3-khoa-le-tinh-do',
  slug: 'bai-3-khoa-le-tinh-do',
  title: 'Khóa lễ Tịnh độ',
  type: 'article',
  status: 'published',
  order: 3,
  createdAt: '2026-12-15',
  updatedAt: '2026-12-15',
  learningMethods: [
    {
      type: 'reading',
      label: 'Bản đọc',
      icon: 'mdi:book-open-page-variant',
      readingContent,
      tableOfContents: [
        { id: 'tan-phat', label: 'Tán Phật' },
        { id: 'chi-tam-danh-le', label: 'Chí tâm đảnh lễ' },
        { id: 'sam-hoi', label: 'Sám hối' },
        { id: 'tan-huong', label: 'Tán hương' },
        { id: 'chu-sach-khau-nghiep', label: 'Chú sạch khẩu nghiệp' },
        { id: 'chu-sach-than-nghiep', label: 'Chú sạch thân nghiệp' },
        { id: 'chu-sach-ba-nghiep', label: 'Chú sạch ba nghiệp' },
        { id: 'chu-an-tho-dia', label: 'Chú an thổ địa' },
        { id: 'chu-pho-cung-duong', label: 'Chú phổ cúng dường' },
        { id: 'ke-khai-kinh', label: 'Kệ khai kinh' },
      ],
    },
  ],
}

export default lesson
