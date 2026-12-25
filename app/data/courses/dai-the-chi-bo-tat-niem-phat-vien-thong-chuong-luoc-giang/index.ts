import { createReadingBook } from '../reading-book'
import loiGioiThieu from './de-muc/loi-gioi-thieu'
import deMucKinh from './de-muc/de-muc-kinh'
import deMucChuong from './de-muc/de-muc-chuong'
import daiTheChiPhapVuongTu from './kinh-van/dai-the-chi-phap-vuong-tu'
import ngaUcVangTich from './kinh-van/nga-uc-vang-tich'
import biPhatGiaoNga from './kinh-van/bi-phat-giao-nga'
import thiNhuHuuNhan from './kinh-van/thi-nhu-huu-nhan'
import nhuocChungSanhTam from './kinh-van/nhuoc-chung-sanh-tam'
import khuPhatBatVien from './kinh-van/khu-phat-bat-vien'
import ngaBonNhanDia from './kinh-van/nga-bon-nhan-dia'
import kimUThuGioi from './kinh-van/kim-u-thu-gioi'
import phatVanVienThong from './kinh-van/phat-van-vien-thong'

export default createReadingBook(
  {
    slug: 'dai-the-chi-bo-tat-niem-phat-vien-thong-chuong-luoc-giang',
    title: 'Đại Thế Chí Bồ Tát Niệm Phật Viên Thông Chương Lược Giảng',
    excerpt: 'Bản lược giảng chương Đại Thế Chí Bồ Tát Niệm Phật Viên Thông của pháp sư Tịnh Không, cư sĩ Lưu Thừa Phù bút ký, Như Hòa chuyển ngữ.',
    description: 'Đại Thế Chí Bồ Tát Niệm Phật Viên Thông Chương Lược Giảng (nguyên tác Thân Văn Ký): giải thích đề mục kinh, đề mục chương và giảng từng đoạn kinh văn. Pháp sư Tịnh Không chủ giảng, cư sĩ Lưu Thừa Phù bút ký, Bửu Quang Tự đệ tử Như Hòa chuyển ngữ.',
    thumbnail: '/images/courses/dai-the-chi-bo-tat-niem-phat-vien-thong-chuong-luoc-giang.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['kinh-lang-nghiem', 'tinh-do', 'niem-phat', 'phap-su-tinh-khong'],
    createdAt: '2026-12-25',
  },
  [
    {
      slug: 'de-muc',
      title: 'Đề mục kinh và đề mục chương',
      chapters: [loiGioiThieu, deMucKinh, deMucChuong],
    },
    {
      slug: 'kinh-van',
      title: 'Giải thích kinh văn',
      chapters: [daiTheChiPhapVuongTu, ngaUcVangTich, biPhatGiaoNga, thiNhuHuuNhan, nhuocChungSanhTam, khuPhatBatVien, ngaBonNhanDia, kimUThuGioi, phatVanVienThong],
    },
  ],
)
