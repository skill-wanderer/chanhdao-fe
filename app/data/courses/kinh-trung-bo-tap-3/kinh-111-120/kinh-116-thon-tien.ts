import type { Lesson } from '~/types/course'

const readingContent = `
<div class="prose-content">
  <section>
    <p class="text-center italic text-text-muted">(Isigili Sutta)</p>
    <p>Như vầy tôi nghe:</p>
    <p>Một thời Thế Tôn trú tại Rajagaha (Vương Xá), trên núi Isigili (Thôn tiên). Ở đấy Thế Tôn gọi các Tỷ-kheo: "Này các Tỷ-kheo" -- "Bạch Thế Tôn". Các Tỷ-kheo ấy vâng đáp Thế Tôn. Thế Tôn nói như sau:</p>
    <p>-- Này các Tỷ-kheo, các Ông có thấy núi Vebhara (Phụ Trọng) này không?.</p>
    <p>-- Thưa có thấy, bạch Thế Tôn.</p>
    <p>-- Này các Tỷ-kheo, đây chỉ là một danh xưng khác cho núi Vebhara này, một tên gọi khác. Này các Tỷ-kheo, các Ông có thấy núi Pandava (Bạch Thiện) này không?</p>
    <p>-- Thưa có thấy, bạch Thế Tôn.</p>
    <p>-- Này các Tỷ-kheo, đây chỉ là một danh xưng khác cho núi Pandava này, một tên gọi khác. Này các Tỷ-kheo, các Ông có thấy núi Vepulla (Quảng Phổ) này không?</p>
    <p>-- Thưa có thấy, bạch Thế Tôn.</p>
    <p>-- Này các Tỷ-kheo, đây chỉ là một danh xưng khác cho núi Vepulla này, một tên gọi khác. Này các Tỷ-kheo, các Ông có thấy núi Gijjhakuta (Linh Thứu) này không?</p>
    <p>-- Thưa có thấy, bạch Thế Tôn.</p>
    <p>-- Này các Tỷ-kheo, đây chỉ là một danh xưng khác cho núi Gijjhakuta này, một tên gọi khác. Này các Tỷ-kheo, các Ông có thấy núi Isigili (Thôn tiên) này không?</p>
    <p>-- Thưa có thấy, bạch Thế Tôn</p>
    <p>-- Này các Tỷ-kheo, đây chỉ là một danh xưng của núi Isigili, một tên gọi khác.</p>
    <p>Thuở xưa, này các Tỷ-kheo, có năm trăm vị Độc Giác Phật sống trong một thời gian khá dài, trong núi Isigili này. Những vị ấy được thấy đi vào trong ngọn núi này (nhưng) khi đi vào rồi thời không được thấy nữa. Quần chúng thấy vậy nói như sau: "Ngọn núi này nuốt những ẩn sĩ ấy (Ime Isi gilatiti) nên được danh xưng là Isigili. Này các Tỷ-kheo, Ta sẽ kể tên các vị Độc Giác Phật; này các Tỷ-kheo, Ta sẽ thuyết giảng tên các vị Độc Giác Phật. Hãy lắng nghe và suy nghiệm kỹ, Ta sẽ nói .</p>
    <p>-- Thưa vâng, bạch Thế Tôn</p>
    <p>-- Các vị Tỷ-kheo ấy vâng đáp Thế Tôn, Thế Tôn nói như sau:</p>
    <p>-- Arittha (A-lợi-sá), này các Tỷ-kheo, là tên vị Độc Giác Phật đã trú lâu ngày trong núi Isigili này. Uparittha (Bà-lợi-sá) này các Tỷ-kheo, là tên vị Độc Giác Phật đã trú lâu ngày trong núi Isigili này Tagarasikhi, này các Tỷ-kheo, là tên vị Độc Giác Phật đã trú lâu ngày trong núi Isigili này. Yasassi, này các Tỷ-kheo, là tên vị Độc Giác Phật đã trú lâu ngày trong núi Isigili này. Sudassana (Thiện Kiến), này các Tỷ-kheo, là tên vị Độc Giác Phật đã trú lâu ngày trong núi Isigili này. Piyadassi, này các Tỷ-kheo, là tên vị Độc Giác Phật đã trú lâu ngày trong núi Isigili này. Gandhara, này các Tỷ-kheo, là tên vị Độc Giác Phật đã trú lâu ngày trong núi Isigili này. Pindola, này các Tỷ-kheo, là tên vị Độc Giác Phật đã trú lâu ngày trong núi Isigili này. Upasabha, này các Tỷ-kheo, là tên vị Độc Giác Phật đã trú lâu ngày trong núi Isigili này. Nitha, này các Tỷ-kheo, là tên vị Độc Giác Phật đã trú lâu ngày trong núi Isigili này. Tatha, này các Tỷ-kheo, là tên vị Độc Giác Phật đã trú lâu ngày trong núi Isigili này. Sutava, này các Tỷ-kheo, là tên vị Độc Giác Phật đã trú lâu ngày trong núi Isigili này. Bhavitatta, này các Tỷ-kheo là tên vị Độc Giác Phật đã trú lâu ngày trong núi Isigili này.</p>
    <blockquote>
      <p><em>Chư hữu tình tinh hoa,<br />
      Không khổ, không tham ái,<br />
      Riêng tự mình chứng đắc,<br />
      Chánh Đẳng Giác (vô thượng)<br />
      Chư vị thượng thắng nhân,<br />
      Vượt ngoài mũi tên bắn,<br />
      Hãy lóng tai nghe kỹ,<br />
      Ta sẽ xướng danh hiệu:</em></p>
      <p><em>Arittha, Uparittha, Tagarasikhi, Yasassi<br />
      Sudassan, Phật Piyadassi<br />
      Gandhara, Pindola,<br />
      Upasabha, Nitha, Tatha, Sutava, Bhavitatta.</em></p>
      <p><em>Sumbha, Subha, Methula,<br />
      Atthama, Athassumegha,<br />
      Anigha, Sudatha<br />
      Chư vị Độc Giác Phật,<br />
      Đoạn trừ nguồn tái sanh.</em></p>
      <p><em>Hingu và Hinga<br />
      Chư vị Đại Uy lực,<br />
      Hai ẩn sĩ Jali<br />
      Rồi đến Atthaka,<br />
      Đức Phật Kosala,<br />
      Tiếp đến Subahu.</em></p>
      <p><em>Ngài Upanemi, cả Ngài Nemi này,<br />
      Ngài Santacitta, các Ngài bậc Chân thực,<br />
      Sống như chân, ly trần,<br />
      Cũng là bậc Hiền triết.</em></p>
      <p><em>Kala, Upakala, Vijita, Jita<br />
      Anga, Panga và Gutijjita<br />
      Passi bỏ chấp thủ<br />
      Căn rễ của khổ đau.</em></p>
      <p><em>Aparajita, đánh bại ma quân lực,<br />
      Satthà, Pavatta, Sarabhanga, Lomahansa,<br />
      Uccangamaya, Asita, Anasava,<br />
      Manomaya đoạn trừ được nạn,<br />
      Và Bandhuma,<br />
      Tadadhimutta vô cấu uế,<br />
      Và Ketuma.</em></p>
      <p><em>Ketumbaraga và Matanga Ariya,<br />
      Accuta, Accutagama, Byamaka,<br />
      Sumangala, Dabbila, Supatitthita<br />
      Asayha, Khemabhirata và Sorata,<br />
      Durannaya, Sangha, rồi đến Ujjaya,<br />
      Rồi đến ẩn sĩ Sayha,<br />
      Với can đảm phi thường<br />
      Ananda, Nanda, Upananda,<br />
      Tất cả là mười hai.</em></p>
      <p><em>Bharadvaja thọ trì thân cuối cùng,<br />
      Bodhi, Mahanama, kể cả Bharadvaja<br />
      Thượng thắng, có chóp tóc và đẹp trai,<br />
      Tissa, Upatissa, Upasidari<br />
      Đã đoạn hữu kiết sữ,<br />
      Và Sidari, đã đoạn trừ tham ái.</em></p>
      <p><em>Đức Phật tên Mangala,<br />
      Với tham được đoạn trừ,<br />
      Usabha đã cắt lưới khổ căn<br />
      Upanita, vị chứng an tịnh đạo.</em></p>
      <p><em>Uposatha, Sundara, Saccanama,<br />
      Jeta, Jayanta, Paduma, Uppala và<br />
      Padumuttara,<br />
      Rakkhita và Pabbata,<br />
      Manatthaddha, Sobhita, Vitaraga,<br />
      Và Đức Phật Kanha<br />
      Với tâm được giải thoát.</em></p>
      <p><em>Những vị này, vị khác<br />
      Là những bậc Độc Giác,<br />
      Những bậc Đại Uy Lực,<br />
      Đã đoạn nguồn tái sanh.</em></p>
      <p><em>Hãy đảnh lễ chư vị,<br />
      Đại Ẩn sĩ vô lượng,<br />
      Đã thắng mọi chiến trận,<br />
      Đã đạt bát Niết-bàn.</em></p>
    </blockquote>
  </section>
</div>
`

const lesson: Lesson = {
  id: 'lesson-kinh-trung-bo-tap-3-kinh-116-thon-tien',
  slug: 'kinh-116-thon-tien',
  title: '116. Kinh Thôn Tiên',
  type: 'article',
  status: 'published',
  order: 6,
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
