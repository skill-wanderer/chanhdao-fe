import { createReadingBook } from '../reading-book'
import loiNoiDau from './mo-dau/loi-noi-dau'
import kinhPhatNoiNhanQuaBaDoi from './phan-i-kinh-phat-noi-nhan-qua-ba-doi/kinh-phat-noi-nhan-qua-ba-doi'
import loiDan from './phan-ii-mot-so-cau-chuyen-ve-nhan-qua/loi-dan'
import c1ManhPhuNhan from './phan-ii-mot-so-cau-chuyen-ve-nhan-qua/1-manh-phu-nhan'
import c2LaiTinhHai from './phan-ii-mot-so-cau-chuyen-ve-nhan-qua/2-lai-tinh-hai'
import c3HaPhungThanh from './phan-ii-mot-so-cau-chuyen-ve-nhan-qua/3-ha-phung-thanh'
import c4ChuyenViLaoTang from './phan-ii-mot-so-cau-chuyen-ve-nhan-qua/4-chuyen-vi-lao-tang'
import c5ThaiThuHoNguu from './phan-ii-mot-so-cau-chuyen-ve-nhan-qua/5-thai-thu-ho-nguu'
import c6GietDeHaiVo from './phan-ii-mot-so-cau-chuyen-ve-nhan-qua/6-giet-de-hai-vo'
import c7PhamDamTraQua from './phan-ii-mot-so-cau-chuyen-ve-nhan-qua/7-pham-dam-tra-qua'
import c8BatHieuDoaLamHeo from './phan-ii-mot-so-cau-chuyen-ve-nhan-qua/8-bat-hieu-doa-lam-heo'
import c9VuiTrongBepLua from './phan-ii-mot-so-cau-chuyen-ve-nhan-qua/9-vui-trong-bep-lua'

export default createReadingBook(
  {
    slug: 'kinh-nhan-qua-ba-doi',
    title: 'Kinh Nhân Quả Ba Đời',
    excerpt: 'Lời Phật dạy ngài A Nan về nhân quả ba đời, kèm những câu chuyện luân hồi có thật.',
    description: 'Bản dịch của Hòa thượng Thích Thiền Tâm: kinh Phật nói Nhân Quả Ba Đời bằng lời hỏi đáp dễ nhớ, và chín câu chuyện về nhân quả, luân hồi do Hòa thượng chọn dịch.',
    thumbnail: '/images/courses/kinh-nhan-qua-ba-doi.jpg',
    instructor: 'Hòa thượng Thích Thiền Tâm',
    tags: ['kinh-dien', 'nhan-qua', 'thich-thien-tam'],
    createdAt: '2027-01-03',
  },
  [
    {
      slug: 'mo-dau',
      title: 'Mở đầu',
      chapters: [loiNoiDau],
    },
    {
      slug: 'phan-i-kinh-phat-noi-nhan-qua-ba-doi',
      title: 'Phần I: Kinh Phật Nói Nhân Quả Ba Đời',
      chapters: [kinhPhatNoiNhanQuaBaDoi],
    },
    {
      slug: 'phan-ii-mot-so-cau-chuyen-ve-nhan-qua',
      title: 'Phần II: Một Số Câu Chuyện Về Nhân Quả',
      chapters: [loiDan, c1ManhPhuNhan, c2LaiTinhHai, c3HaPhungThanh, c4ChuyenViLaoTang, c5ThaiThuHoNguu, c6GietDeHaiVo, c7PhamDamTraQua, c8BatHieuDoaLamHeo, c9VuiTrongBepLua],
    },
  ],
)
