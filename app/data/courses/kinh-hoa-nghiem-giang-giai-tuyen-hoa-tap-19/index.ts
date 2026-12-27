import { createReadingBook } from '../reading-book'
import pham37NhuLaiXuatHienPhan1 from './quyen-50/pham-37-nhu-lai-xuat-hien-phan-1'
import pham37NhuLaiXuatHienPhan2 from './quyen-50/pham-37-nhu-lai-xuat-hien-phan-2'
import pham37NhuLaiXuatHienPhan3 from './quyen-50/pham-37-nhu-lai-xuat-hien-phan-3'
import pham37NhuLaiXuatHienPhan4 from './quyen-50/pham-37-nhu-lai-xuat-hien-phan-4'
import pham37NhuLaiXuatHienPhan5 from './quyen-50/pham-37-nhu-lai-xuat-hien-phan-5'
import pham37TuongAmThanhCuaNhuLaiXuatHienPhan1 from './quyen-51/pham-37-tuong-am-thanh-cua-nhu-lai-xuat-hien-phan-1'
import pham37TuongAmThanhCuaNhuLaiXuatHienPhan2 from './quyen-51/pham-37-tuong-am-thanh-cua-nhu-lai-xuat-hien-phan-2'
import pham37TuongAmThanhCuaNhuLaiXuatHienPhan3 from './quyen-51/pham-37-tuong-am-thanh-cua-nhu-lai-xuat-hien-phan-3'
import pham37TuongAmThanhCuaNhuLaiXuatHienPhan4 from './quyen-51/pham-37-tuong-am-thanh-cua-nhu-lai-xuat-hien-phan-4'
import pham37CanhGioiCuaNhuLaiXuatHienPhan1 from './quyen-52/pham-37-canh-gioi-cua-nhu-lai-xuat-hien-phan-1'
import pham37CanhGioiCuaNhuLaiXuatHienPhan2 from './quyen-52/pham-37-canh-gioi-cua-nhu-lai-xuat-hien-phan-2'
import pham37CanhGioiCuaNhuLaiXuatHienPhan3 from './quyen-52/pham-37-canh-gioi-cua-nhu-lai-xuat-hien-phan-3'
import pham37CanhGioiCuaNhuLaiXuatHienPhan4 from './quyen-52/pham-37-canh-gioi-cua-nhu-lai-xuat-hien-phan-4'
import pham38LiaTheGian from './quyen-53/pham-38-lia-the-gian'
import traLoiPhapThapTinPhan1 from './quyen-53/tra-loi-phap-thap-tin-phan-1'
import traLoiPhapThapTinPhan2 from './quyen-53/tra-loi-phap-thap-tin-phan-2'
import traLoiPhapThapTruPhan1 from './quyen-53/tra-loi-phap-thap-tru-phan-1'
import traLoiPhapThapTruPhan2 from './quyen-53/tra-loi-phap-thap-tru-phan-2'
import traLoiPhapThapHanhPhan1 from './quyen-54/tra-loi-phap-thap-hanh-phan-1'
import traLoiPhapThapHanhPhan2 from './quyen-54/tra-loi-phap-thap-hanh-phan-2'
import traLoiPhapThapHanhPhan3 from './quyen-54/tra-loi-phap-thap-hanh-phan-3'
import traLoiPhapThapHanhPhan4 from './quyen-54/tra-loi-phap-thap-hanh-phan-4'
import hoiHuongCongDuc from './quyen-54/hoi-huong-cong-duc'

export default createReadingBook(
  {
    slug: 'kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-19',
    title: 'Kinh Hoa Nghiêm Giảng Giải – Tập 19',
    excerpt: 'Phẩm Như Lai Xuất Hiện và phần đầu phẩm Lìa Thế Gian.',
    description: 'Hòa thượng Tuyên Hóa giảng giải Kinh Đại Phương Quảng Phật Hoa Nghiêm, tập 19 trong bộ 25 tập, Tỳ kheo Thích Minh Định Việt dịch.',
    thumbnail: '/images/courses/kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-19.jpg',
    instructor: 'Hòa thượng Tuyên Hóa',
    tags: ['kinh-hoa-nghiem', 'tuyen-hoa'],
    createdAt: '2026-12-27',
  },
  [
    {
      slug: 'quyen-50',
      title: 'Quyển 50',
      chapters: [pham37NhuLaiXuatHienPhan1, pham37NhuLaiXuatHienPhan2, pham37NhuLaiXuatHienPhan3, pham37NhuLaiXuatHienPhan4, pham37NhuLaiXuatHienPhan5],
    },
    {
      slug: 'quyen-51',
      title: 'Quyển 51',
      chapters: [pham37TuongAmThanhCuaNhuLaiXuatHienPhan1, pham37TuongAmThanhCuaNhuLaiXuatHienPhan2, pham37TuongAmThanhCuaNhuLaiXuatHienPhan3, pham37TuongAmThanhCuaNhuLaiXuatHienPhan4],
    },
    {
      slug: 'quyen-52',
      title: 'Quyển 52',
      chapters: [pham37CanhGioiCuaNhuLaiXuatHienPhan1, pham37CanhGioiCuaNhuLaiXuatHienPhan2, pham37CanhGioiCuaNhuLaiXuatHienPhan3, pham37CanhGioiCuaNhuLaiXuatHienPhan4],
    },
    {
      slug: 'quyen-53',
      title: 'Quyển 53',
      chapters: [pham38LiaTheGian, traLoiPhapThapTinPhan1, traLoiPhapThapTinPhan2, traLoiPhapThapTruPhan1, traLoiPhapThapTruPhan2],
    },
    {
      slug: 'quyen-54',
      title: 'Quyển 54',
      chapters: [traLoiPhapThapHanhPhan1, traLoiPhapThapHanhPhan2, traLoiPhapThapHanhPhan3, traLoiPhapThapHanhPhan4, hoiHuongCongDuc],
    },
  ],
)
