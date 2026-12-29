import { createReadingBook } from '../reading-book'
import thichDanhPhan1 from './huyen-nghia/thich-danh-phan-1'
import thichDanhPhan2 from './huyen-nghia/thich-danh-phan-2'
import hienThe from './huyen-nghia/hien-the'
import minhTongLuanDungPhanGiao from './huyen-nghia/minh-tong-luan-dung-phan-giao'
import dichGiaVaBoCucBoKinh from './huyen-nghia/dich-gia-va-bo-cuc-bo-kinh'
import nhuVayToiNghePhan1 from './giang-kinh-van/nhu-vay-toi-nghe-phan-1'
import nhuVayToiNghePhan2 from './giang-kinh-van/nhu-vay-toi-nghe-phan-2'
import daiChungNgheKinhPhan1 from './giang-kinh-van/dai-chung-nghe-kinh-phan-1'
import daiChungNgheKinhPhan2 from './giang-kinh-van/dai-chung-nghe-kinh-phan-2'
import daiChungNgheKinhPhan3 from './giang-kinh-van/dai-chung-nghe-kinh-phan-3'
import coiNuocCucLac from './giang-kinh-van/coi-nuoc-cuc-lac'
import hoaSenNhacTroiVaChimThuyetPhap from './giang-kinh-van/hoa-sen-nhac-troi-va-chim-thuyet-phap'
import danhHieuVaTriDanh from './giang-kinh-van/danh-hieu-va-tri-danh'
import sauPhuongChuPhat from './giang-kinh-van/sau-phuong-chu-phat'
import phatNguyenVangSanhVaLoiKet from './giang-kinh-van/phat-nguyen-vang-sanh-va-loi-ket'

export default createReadingBook(
  {
    slug: 'kinh-a-di-da-giang-giai-tuyen-hoa',
    title: 'Kinh A Di Đà Giảng Giải',
    excerpt: 'Hòa thượng Tuyên Hóa giảng Kinh A Di Đà theo năm lớp huyền nghĩa rồi giảng từng đoạn kinh văn.',
    description: 'Hòa thượng Tuyên Hóa giảng giải Phật Thuyết A Di Đà Kinh tại Vạn Phật Thánh Thành: thích danh, hiển thể, minh tông, luận dụng, phán giáo, rồi từng đoạn kinh văn chữ Hán Việt kèm bản Việt dịch và lời giảng.',
    thumbnail: '/images/courses/kinh-a-di-da-giang-giai-tuyen-hoa.jpg',
    instructor: 'Hòa thượng Tuyên Hóa',
    tags: ['kinh-a-di-da', 'tinh-do', 'tuyen-hoa'],
    createdAt: '2026-12-28',
  },
  [
    {
      slug: 'huyen-nghia',
      title: 'Năm lớp huyền nghĩa',
      chapters: [thichDanhPhan1, thichDanhPhan2, hienThe, minhTongLuanDungPhanGiao, dichGiaVaBoCucBoKinh],
    },
    {
      slug: 'giang-kinh-van',
      title: 'Giảng giải kinh văn',
      chapters: [nhuVayToiNghePhan1, nhuVayToiNghePhan2, daiChungNgheKinhPhan1, daiChungNgheKinhPhan2, daiChungNgheKinhPhan3, coiNuocCucLac, hoaSenNhacTroiVaChimThuyetPhap, danhHieuVaTriDanh, sauPhuongChuPhat, phatNguyenVangSanhVaLoiKet],
    },
  ],
)
