import { createReadingBook } from '../reading-book'
import c1ViSaoCanPhaiNiemPhat from './khai-thi/1-vi-sao-can-phai-niem-phat'
import c2ChanThatNiemPhat from './khai-thi/2-chan-that-niem-phat'
import c3NiemPhatGiongNhuDienThoai from './khai-thi/3-niem-phat-giong-nhu-dien-thoai'
import c4DiDanDenTheGioiCucLac from './khai-thi/4-di-dan-den-the-gioi-cuc-lac'
import c5PhatADiDaLaDaiPhapVuong from './khai-thi/5-phat-a-di-da-la-dai-phap-vuong'
import c6BonPhuongPhapNiemPhat from './khai-thi/6-bon-phuong-phap-niem-phat'
import c7BaMonTuLuongTinNguyenHanh from './khai-thi/7-ba-mon-tu-luong-tin-nguyen-hanh'
import c8TheGioiCucLacLaThanhTuuChoChinhMinh from './khai-thi/8-the-gioi-cuc-lac-la-thanh-tuu-cho-chinh-minh'
import c9NiemPhatTamMuoi from './khai-thi/9-niem-phat-tam-muoi'
import c10BoTatDaiTheChiNiemPhatVienThong from './khai-thi/10-bo-tat-dai-the-chi-niem-phat-vien-thong'
import c11HoaKhaiKienPhatNgoVoSanh from './khai-thi/11-hoa-khai-kien-phat-ngo-vo-sanh'
import c12NguoiNiemPhatChinhLaPhat from './khai-thi/12-nguoi-niem-phat-chinh-la-phat'
import c13BinhThuongNiemPhatDuocDuyenLanh from './khai-thi/13-binh-thuong-niem-phat-duoc-duyen-lanh'

export default createReadingBook(
  {
    slug: 'que-huong-cuc-lac',
    title: 'Quê Hương Cực Lạc',
    excerpt: 'Mười ba bài khai thị của Hòa thượng Tuyên Hóa về pháp môn niệm Phật cầu sanh Cực Lạc.',
    description: 'Hòa thượng Tuyên Hóa khai thị về pháp môn Tịnh Độ: vì sao phải niệm Phật, tín nguyện hạnh, niệm Phật tam muội và thế giới Cực Lạc. Tỳ kheo Thích Nhuận Nghi dịch.',
    thumbnail: '/images/courses/que-huong-cuc-lac.jpg',
    instructor: 'Hòa thượng Tuyên Hóa',
    tags: ['tinh-do', 'tuyen-hoa'],
    createdAt: '2026-12-28',
  },
  [
    {
      slug: 'khai-thi',
      title: 'Các bài khai thị',
      chapters: [c1ViSaoCanPhaiNiemPhat, c2ChanThatNiemPhat, c3NiemPhatGiongNhuDienThoai, c4DiDanDenTheGioiCucLac, c5PhatADiDaLaDaiPhapVuong, c6BonPhuongPhapNiemPhat, c7BaMonTuLuongTinNguyenHanh, c8TheGioiCucLacLaThanhTuuChoChinhMinh, c9NiemPhatTamMuoi, c10BoTatDaiTheChiNiemPhatVienThong, c11HoaKhaiKienPhatNgoVoSanh, c12NguoiNiemPhatChinhLaPhat, c13BinhThuongNiemPhatDuocDuyenLanh],
    },
  ],
)
