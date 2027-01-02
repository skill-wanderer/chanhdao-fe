import { createReadingBook } from '../reading-book'
import chuong1XuatPhapDiemCuaDaoPhat from './thien-thu-ba/chuong-1-xuat-phap-diem-cua-dao-phat'
import chuong2PhatGiaoVoiGiaDinh from './thien-thu-ba/chuong-2-phat-giao-voi-gia-dinh'
import chuong3PhatGiaoVoiXaHoi from './thien-thu-ba/chuong-3-phat-giao-voi-xa-hoi'
import chuong4KhaiYeuVeTamQuy from './thien-thu-ba/chuong-4-khai-yeu-ve-tam-quy'
import chuong5KhaiYeuVeNguGioi from './thien-thu-ba/chuong-5-khai-yeu-ve-ngu-gioi'
import chuong6YeuNghiaVeThapThien from './thien-thu-ba/chuong-6-yeu-nghia-ve-thap-thien'
import chuong7AnChay from './thien-thu-ba/chuong-7-an-chay'
import chuong8LuanHoiVaNhanQua from './thien-thu-ba/chuong-8-luan-hoi-va-nhan-qua'

export default createReadingBook(
  {
    slug: 'phat-hoc-tinh-yeu-quyen-3',
    title: 'Phật Học Tinh Yếu – Thiên Thứ Ba',
    excerpt: 'Thiên thứ ba của bộ Phật Học Tinh Yếu do Hòa thượng Thích Thiền Tâm biên soạn.',
    description: 'Điểm xuất phát của đạo Phật, đạo Phật với gia đình và xã hội, Tam quy, Ngũ giới, Thập thiện, ăn chay, luân hồi và nhân quả.',
    thumbnail: '/images/courses/phat-hoc-tinh-yeu.jpg',
    instructor: 'Hòa thượng Thích Thiền Tâm',
    tags: ['phat-hoc', 'can-ban', 'thich-thien-tam'],
    createdAt: '2027-01-03',
  },
  [
    {
      slug: 'thien-thu-ba',
      title: 'Thiên Thứ Ba',
      chapters: [chuong1XuatPhapDiemCuaDaoPhat, chuong2PhatGiaoVoiGiaDinh, chuong3PhatGiaoVoiXaHoi, chuong4KhaiYeuVeTamQuy, chuong5KhaiYeuVeNguGioi, chuong6YeuNghiaVeThapThien, chuong7AnChay, chuong8LuanHoiVaNhanQua],
    },
  ],
)
