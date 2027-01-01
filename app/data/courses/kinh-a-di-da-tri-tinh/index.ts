import { createReadingBook } from '../reading-book'
import nghiThucKhaiKinh from './nghi-thuc-khai-kinh/nghi-thuc-khai-kinh'
import phatNoiKinhADiDa from './kinh-van/phat-noi-kinh-a-di-da'
import tamKinhVangSanhChonNgonVaNiemPhat from './nghi-thuc-hoi-huong/tam-kinh-vang-sanh-chon-ngon-va-niem-phat'
import hoiHuongVaTamQuyY from './nghi-thuc-hoi-huong/hoi-huong-va-tam-quy-y'
import congDucAnTongPhongSanhVaNiemPhat from './phan-phu/cong-duc-an-tong-phong-sanh-va-niem-phat'

export default createReadingBook(
  {
    slug: 'kinh-a-di-da-tri-tinh',
    title: 'Kinh A Di Đà',
    excerpt: 'Kinh A Di Đà kèm nghi thức trì tụng: khai kinh, chánh kinh, Tâm Kinh, vãng sanh chơn ngôn, niệm Phật và hồi hướng.',
    description: 'Kinh Phật Thuyết A Di Đà, Hòa thượng Thích Trí Tịnh Việt dịch, bản dùng để trì tụng.',
    thumbnail: '/images/courses/kinh-a-di-da-tri-tinh.jpg',
    instructor: 'Hòa thượng Thích Trí Tịnh',
    tags: ['kinh-a-di-da', 'tinh-do', 'thich-tri-tinh'],
    createdAt: '2027-01-01',
  },
  [
    {
      slug: 'nghi-thuc-khai-kinh',
      title: 'Nghi thức khai kinh',
      chapters: [nghiThucKhaiKinh],
    },
    {
      slug: 'kinh-van',
      title: 'Kinh văn',
      chapters: [phatNoiKinhADiDa],
    },
    {
      slug: 'nghi-thuc-hoi-huong',
      title: 'Nghi thức hồi hướng',
      chapters: [tamKinhVangSanhChonNgonVaNiemPhat, hoiHuongVaTamQuyY],
    },
    {
      slug: 'phan-phu',
      title: 'Phần phụ',
      chapters: [congDucAnTongPhongSanhVaNiemPhat],
    },
  ],
)
