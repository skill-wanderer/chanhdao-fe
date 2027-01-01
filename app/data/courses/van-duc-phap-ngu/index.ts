import { createReadingBook } from '../reading-book'
import loiDauSach from './van-duc-phap-ngu/loi-dau-sach'
import khaiThiPhapMonNiemPhat from './van-duc-phap-ngu/khai-thi-phap-mon-niem-phat'
import khaNangDoiTriCuaPhapMonNiemPhat from './van-duc-phap-ngu/kha-nang-doi-tri-cua-phap-mon-niem-phat'
import tinNguyenVaCongHanhTuHanh from './van-duc-phap-ngu/tin-nguyen-va-cong-hanh-tu-hanh'
import haThuCongPhuNiemPhat from './van-duc-phap-ngu/ha-thu-cong-phu-niem-phat'
import loiIchCuaViecVangSanhCucLac from './van-duc-phap-ngu/loi-ich-cua-viec-vang-sanh-cuc-lac'
import giaiTruNghiNgo from './van-duc-phap-ngu/giai-tru-nghi-ngo'
import khuyenKhapTranhViecAnThitChungSanh from './van-duc-phap-ngu/khuyen-khap-tranh-viec-an-thit-chung-sanh'
import vanKhuyenPhongSanh from './van-duc-phap-ngu/van-khuyen-phong-sanh'

export default createReadingBook(
  {
    slug: 'van-duc-phap-ngu',
    title: 'Vạn Đức Pháp Ngữ',
    excerpt: 'Lời dạy về pháp môn niệm Phật: tín, nguyện, hạnh, cách hạ thủ công phu, khuyên ăn chay và phóng sanh.',
    description: 'Những lời dạy của Hòa thượng Thích Trí Tịnh về pháp môn niệm Phật, do chùa Vạn Đức ghi lại. Trích từ Trí Tịnh Toàn Tập.',
    thumbnail: '/images/courses/van-duc-phap-ngu.jpg',
    instructor: 'Hòa thượng Thích Trí Tịnh',
    tags: ['tinh-do', 'khai-thi', 'thich-tri-tinh', 'tri-tinh-toan-tap'],
    createdAt: '2027-01-01',
  },
  [
    {
      slug: 'van-duc-phap-ngu',
      title: 'Vạn Đức pháp ngữ',
      chapters: [loiDauSach, khaiThiPhapMonNiemPhat, khaNangDoiTriCuaPhapMonNiemPhat, tinNguyenVaCongHanhTuHanh, haThuCongPhuNiemPhat, loiIchCuaViecVangSanhCucLac, giaiTruNghiNgo, khuyenKhapTranhViecAnThitChungSanh, vanKhuyenPhongSanh],
    },
  ],
)
