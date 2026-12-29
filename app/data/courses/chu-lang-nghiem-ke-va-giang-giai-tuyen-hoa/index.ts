import { createReadingBook } from '../reading-book'
import loiTua from './mo-dau/loi-tua'
import danNhap from './mo-dau/dan-nhap'
import keTongQuat from './mo-dau/ke-tong-quat'
import phuongTienTriChu from './mo-dau/phuong-tien-tri-chu'
import langNghiemHoiThuong from './mo-dau/lang-nghiem-hoi-thuong'
import luocThichDanhNghia from './mo-dau/luoc-thich-danh-nghia'
import tonChiDichChuPhan1 from './mo-dau/ton-chi-dich-chu-phan-1'
import tonChiDichChuPhan2 from './mo-dau/ton-chi-dich-chu-phan-2'
import cau115 from './de-nhat-hoi/cau-1-15'
import cau1624 from './de-nhat-hoi/cau-16-24'
import cau2533 from './de-nhat-hoi/cau-25-33'
import cau3438 from './de-nhat-hoi/cau-34-38'
import cau3950 from './de-nhat-hoi/cau-39-50'
import cau5166 from './de-nhat-hoi/cau-51-66'
import cau6779 from './de-nhat-hoi/cau-67-79'
import cau8086 from './de-nhat-hoi/cau-80-86'
import cau8798 from './de-nhat-hoi/cau-87-98'
import cau99109 from './de-nhat-hoi/cau-99-109'
import cau110117 from './de-nhat-hoi/cau-110-117'
import cau118133 from './de-nhat-hoi/cau-118-133'
import cau134147 from './de-nhat-hoi/cau-134-147'
import cau148158 from './de-nhat-hoi/cau-148-158'
import cau159169 from './de-nhat-hoi/cau-159-169'
import cau170187 from './de-nhat-hoi/cau-170-187'
import cau188198 from './de-nhi-hoi/cau-188-198'
import cau199209 from './de-nhi-hoi/cau-199-209'
import cau210216 from './de-nhi-hoi/cau-210-216'
import cau217232 from './de-nhi-hoi/cau-217-232'
import hoiHuongCongDuc from './hoi-huong/hoi-huong-cong-duc'

export default createReadingBook(
  {
    slug: 'chu-lang-nghiem-ke-va-giang-giai-tuyen-hoa',
    title: 'Chú Lăng Nghiêm Kệ và Giảng Giải',
    excerpt: 'Hòa thượng Tuyên Hóa giảng Chú Lăng Nghiêm từng câu, mỗi câu một bài kệ, qua hai hội đầu từ câu 1 đến câu 232.',
    description: 'Hòa thượng Tuyên Hóa giảng giải Chú Lăng Nghiêm từng câu kèm kệ chữ Hán Việt và bản tạm dịch: phần dẫn nhập, phương tiện trì chú, tôn chỉ dịch chú, rồi hội thứ nhất và hội thứ hai. Thầy Thích Minh Định Việt dịch.',
    thumbnail: '/images/courses/chu-lang-nghiem-ke-va-giang-giai-tuyen-hoa.jpg',
    instructor: 'Hòa thượng Tuyên Hóa',
    tags: ['chu-lang-nghiem', 'tuyen-hoa'],
    createdAt: '2026-12-28',
  },
  [
    {
      slug: 'mo-dau',
      title: 'Mở đầu',
      chapters: [loiTua, danNhap, keTongQuat, phuongTienTriChu, langNghiemHoiThuong, luocThichDanhNghia, tonChiDichChuPhan1, tonChiDichChuPhan2],
    },
    {
      slug: 'de-nhat-hoi',
      title: 'Hội thứ nhất (câu 1–187)',
      chapters: [cau115, cau1624, cau2533, cau3438, cau3950, cau5166, cau6779, cau8086, cau8798, cau99109, cau110117, cau118133, cau134147, cau148158, cau159169, cau170187],
    },
    {
      slug: 'de-nhi-hoi',
      title: 'Hội thứ hai (câu 188–232)',
      chapters: [cau188198, cau199209, cau210216, cau217232],
    },
    {
      slug: 'hoi-huong',
      title: 'Hồi hướng',
      chapters: [hoiHuongCongDuc],
    },
  ],
)
