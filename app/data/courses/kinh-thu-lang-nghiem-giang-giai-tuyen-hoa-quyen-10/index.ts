import { createReadingBook } from '../reading-book'
import khaiKinh from './mo-dau/khai-kinh'
import loiGioiThieu from './mo-dau/loi-gioi-thieu'
import hanhAmHaiLoaiTaKienVoNhan from './hanh-am/hanh-am-hai-loai-ta-kien-vo-nhan'
import chapThuongChapDoanVaChapCo from './hanh-am/chap-thuong-chap-doan-va-chap-co'
import bonLuanDienDaoVaChapHuuTuong from './hanh-am/bon-luan-dien-dao-va-chap-huu-tuong'
import voTuongDoanDietNietBanVaLoiKhuyen from './hanh-am/vo-tuong-doan-diet-niet-ban-va-loi-khuyen'
import thucAmCanhGioi14 from './thuc-am/thuc-am-canh-gioi-1-4'
import thucAmCanhGioi510 from './thuc-am/thuc-am-canh-gioi-5-10'
import khiThucAmTieuDung from './thuc-am/khi-thuc-am-tieu-dung'
import namAmDeuTuVongTuong from './thuc-am/nam-am-deu-tu-vong-tuong'
import congDucCuaNguoiHoangTruyenKinh from './thuc-am/cong-duc-cua-nguoi-hoang-truyen-kinh'
import khaiThiVaThamVanBai114 from './khai-thi/khai-thi-va-tham-van-bai-1-14'
import khaiThiVaThamVanBai1529 from './khai-thi/khai-thi-va-tham-van-bai-15-29'
import khaiThiVaThamVanBai3042 from './khai-thi/khai-thi-va-tham-van-bai-30-42'

export default createReadingBook(
  {
    slug: 'kinh-thu-lang-nghiem-giang-giai-tuyen-hoa-quyen-10',
    title: 'Kinh Thủ Lăng Nghiêm Giảng Giải – Quyển 10',
    excerpt: 'Ma sự trong hành ấm và thức ấm, lời kết của kinh, và các bài khai thị, tham vấn của Hòa thượng Tuyên Hóa.',
    description: 'Hòa thượng Tuyên Hóa giảng giải Kinh Thủ Lăng Nghiêm, quyển 10 trong bộ 10 quyển, Thích Nhuận Châu Việt dịch.',
    thumbnail: '/images/courses/kinh-thu-lang-nghiem-giang-giai-tuyen-hoa-quyen-10.jpg',
    instructor: 'Hòa thượng Tuyên Hóa',
    tags: ['kinh-lang-nghiem', 'tuyen-hoa'],
    createdAt: '2026-12-24',
  },
  [
    {
      slug: 'mo-dau',
      title: 'Mở đầu',
      chapters: [khaiKinh, loiGioiThieu],
    },
    {
      slug: 'hanh-am',
      title: 'Hành ấm',
      chapters: [hanhAmHaiLoaiTaKienVoNhan, chapThuongChapDoanVaChapCo, bonLuanDienDaoVaChapHuuTuong, voTuongDoanDietNietBanVaLoiKhuyen],
    },
    {
      slug: 'thuc-am',
      title: 'Thức ấm và lời kết',
      chapters: [thucAmCanhGioi14, thucAmCanhGioi510, khiThucAmTieuDung, namAmDeuTuVongTuong, congDucCuaNguoiHoangTruyenKinh],
    },
    {
      slug: 'khai-thi',
      title: 'Khai thị và tham vấn',
      chapters: [khaiThiVaThamVanBai114, khaiThiVaThamVanBai1529, khaiThiVaThamVanBai3042],
    },
  ],
)
