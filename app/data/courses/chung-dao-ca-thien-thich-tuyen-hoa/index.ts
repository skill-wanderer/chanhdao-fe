import { createReadingBook } from '../reading-book'
import chungDaoCaHanViet from './bai-ca/chung-dao-ca-han-viet'
import songOfEnlightenment from './bai-ca/song-of-enlightenment'
import chungDaoCaBanDichTrucThien from './bai-ca/chung-dao-ca-ban-dich-truc-thien'
import loiTua from './thien-thich/loi-tua'
import daiSuVinhGiaVaDeBaiChungDaoCa from './thien-thich/dai-su-vinh-gia-va-de-bai-chung-dao-ca'
import thienThichQuanBatKien from './thien-thich/thien-thich-quan-bat-kien'
import thienThichVoToiPhuocVoTonIch from './thien-thich/thien-thich-vo-toi-phuoc-vo-ton-ich'
import thienThichThuongDocHanhThuongDocBo from './thien-thich/thien-thich-thuong-doc-hanh-thuong-doc-bo'
import thienThichSuTuHongVoUyThuyet from './thien-thich/thien-thich-su-tu-hong-vo-uy-thuyet'
import thienThichKyHoiSanhKyHoiTu from './thien-thich/thien-thich-ky-hoi-sanh-ky-hoi-tu'
import thienThichHangLongBatGiaiHoTich from './thien-thich/thien-thich-hang-long-bat-giai-ho-tich'
import thienThichChanPhapLoiKichPhapCo from './thien-thich/thien-thich-chan-phap-loi-kich-phap-co'
import thienThichChanBatLapVongBonKhong from './thien-thich/thien-thich-chan-bat-lap-vong-bon-khong'
import thienThichPhiBatPhiThiBatThi from './thien-thich/thien-thich-phi-bat-phi-thi-bat-thi'

export default createReadingBook(
  {
    slug: 'chung-dao-ca-thien-thich-tuyen-hoa',
    title: 'Chứng Đạo Ca Thiển Thích',
    excerpt: 'Bài Chứng Đạo Ca của Đại sư Vĩnh Gia Huyền Giác và lời giảng từng câu của Hòa thượng Tuyên Hóa.',
    description: 'Chứng Đạo Ca của Đại sư Vĩnh Gia Huyền Giác: nguyên văn Hán Việt, bản dịch tiếng Anh và bản dịch thơ của Cư sĩ Trúc Thiên, cùng lời thiển thích Hòa thượng Tuyên Hóa giảng tại Kim Luân Thánh Tự, Los Angeles, năm 1985.',
    thumbnail: '/images/courses/chung-dao-ca-thien-thich-tuyen-hoa.jpg',
    instructor: 'Hòa thượng Tuyên Hóa',
    tags: ['chung-dao-ca', 'tuyen-hoa'],
    createdAt: '2026-12-28',
  },
  [
    {
      slug: 'bai-ca',
      title: 'Bài Chứng Đạo Ca',
      chapters: [chungDaoCaHanViet, songOfEnlightenment, chungDaoCaBanDichTrucThien],
    },
    {
      slug: 'thien-thich',
      title: 'Thiển thích',
      chapters: [loiTua, daiSuVinhGiaVaDeBaiChungDaoCa, thienThichQuanBatKien, thienThichVoToiPhuocVoTonIch, thienThichThuongDocHanhThuongDocBo, thienThichSuTuHongVoUyThuyet, thienThichKyHoiSanhKyHoiTu, thienThichHangLongBatGiaiHoTich, thienThichChanPhapLoiKichPhapCo, thienThichChanBatLapVongBonKhong, thienThichPhiBatPhiThiBatThi],
    },
  ],
)
