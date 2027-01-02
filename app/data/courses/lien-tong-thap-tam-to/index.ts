import { createReadingBook } from '../reading-book'
import c1HueVienDaiSuLienTongSoTo from './lien-tong-thap-tam-to/1-hue-vien-dai-su-lien-tong-so-to'
import c2ThienDaoDaiSuLienTongNhiTo from './lien-tong-thap-tam-to/2-thien-dao-dai-su-lien-tong-nhi-to'
import c3ThuaVienDaiSuLienTongTamTo from './lien-tong-thap-tam-to/3-thua-vien-dai-su-lien-tong-tam-to'
import c4PhapChieuDaiSuLienTongTuTo from './lien-tong-thap-tam-to/4-phap-chieu-dai-su-lien-tong-tu-to'
import c5ThieuKhangDaiSuLienTongNguTo from './lien-tong-thap-tam-to/5-thieu-khang-dai-su-lien-tong-ngu-to'
import c6DienThoDaiSuLienTongLucTo from './lien-tong-thap-tam-to/6-dien-tho-dai-su-lien-tong-luc-to'
import c7TinhThuongDaiSuLienTongThatTo from './lien-tong-thap-tam-to/7-tinh-thuong-dai-su-lien-tong-that-to'
import c8LienTriDaiSuLienTongBatTo from './lien-tong-thap-tam-to/8-lien-tri-dai-su-lien-tong-bat-to'
import c9NgauIchDaiSuLienTongCuuTo from './lien-tong-thap-tam-to/9-ngau-ich-dai-su-lien-tong-cuu-to'
import c10HanhSachDaiSuLienTongThapTo from './lien-tong-thap-tam-to/10-hanh-sach-dai-su-lien-tong-thap-to'
import c11ThatHienDaiSuLienTongThapNhatTo from './lien-tong-thap-tam-to/11-that-hien-dai-su-lien-tong-thap-nhat-to'
import c12TrietNgoDaiSuLienTongThapNhiTo from './lien-tong-thap-tam-to/12-triet-ngo-dai-su-lien-tong-thap-nhi-to'
import c13AnQuangDaiSuLienTongThapTamTo from './lien-tong-thap-tam-to/13-an-quang-dai-su-lien-tong-thap-tam-to'

export default createReadingBook(
  {
    slug: 'lien-tong-thap-tam-to',
    title: 'Liên Tông Thập Tam Tổ',
    excerpt: 'Hành trạng mười ba vị Tổ của tông Tịnh độ, từ ngài Huệ Viễn đến ngài Ấn Quang.',
    description: 'Cuộc đời và lời dạy của mười ba vị Tổ sư tông Tịnh độ: Huệ Viễn, Thiện Đạo, Thừa Viễn, Pháp Chiếu, Thiếu Khang, Diên Thọ, Tỉnh Thường, Liên Trì, Ngẫu Ích, Hành Sách, Thật Hiền, Triệt Ngộ và Ấn Quang.',
    thumbnail: '/images/courses/lien-tong-thap-tam-to.jpg',
    instructor: 'Hòa thượng Thích Thiền Tâm',
    tags: ['tinh-do', 'tieu-su', 'thich-thien-tam'],
    createdAt: '2027-01-03',
  },
  [
    {
      slug: 'lien-tong-thap-tam-to',
      title: 'Liên Tông Thập Tam Tổ',
      chapters: [c1HueVienDaiSuLienTongSoTo, c2ThienDaoDaiSuLienTongNhiTo, c3ThuaVienDaiSuLienTongTamTo, c4PhapChieuDaiSuLienTongTuTo, c5ThieuKhangDaiSuLienTongNguTo, c6DienThoDaiSuLienTongLucTo, c7TinhThuongDaiSuLienTongThatTo, c8LienTriDaiSuLienTongBatTo, c9NgauIchDaiSuLienTongCuuTo, c10HanhSachDaiSuLienTongThapTo, c11ThatHienDaiSuLienTongThapNhatTo, c12TrietNgoDaiSuLienTongThapNhiTo, c13AnQuangDaiSuLienTongThapTamTo],
    },
  ],
)
