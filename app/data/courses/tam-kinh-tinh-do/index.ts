import { createReadingBook } from '../reading-book'
import nghiThucKhaiKinh from './nghi-thuc-khai-kinh/nghi-thuc-khai-kinh'
import phatNoiKinhADiDa from './kinh-a-di-da/phat-noi-kinh-a-di-da'
import tamKinhVaNghiThucHoiHuong from './kinh-a-di-da/tam-kinh-va-nghi-thuc-hoi-huong'
import kinhVoLuongThoPhatPhan1 from './kinh-vo-luong-tho/kinh-vo-luong-tho-phat-phan-1'
import kinhVoLuongThoPhatPhan2 from './kinh-vo-luong-tho/kinh-vo-luong-tho-phat-phan-2'
import kinhQuanVoLuongThoPhat from './kinh-quan-vo-luong-tho/kinh-quan-vo-luong-tho-phat'
import phuNghiThucHoiHuong from './phu-nghi-thuc-hoi-huong/phu-nghi-thuc-hoi-huong'

export default createReadingBook(
  {
    slug: 'tam-kinh-tinh-do',
    title: 'Tam Kinh Tịnh Độ',
    excerpt: 'Ba kinh căn bản của tông Tịnh độ: A Di Đà, Vô Lượng Thọ và Quán Vô Lượng Thọ, kèm nghi thức trì tụng.',
    description: 'Tam Kinh Tịnh Độ: Kinh A Di Đà, Kinh Vô Lượng Thọ Phật và Kinh Quán Vô Lượng Thọ Phật, Hòa thượng Thích Trí Tịnh Việt dịch.',
    thumbnail: '/images/courses/tam-kinh-tinh-do.jpg',
    instructor: 'Hòa thượng Thích Trí Tịnh',
    tags: ['tinh-do', 'thich-tri-tinh'],
    createdAt: '2027-01-01',
  },
  [
    {
      slug: 'nghi-thuc-khai-kinh',
      title: 'Nghi thức khai kinh',
      chapters: [nghiThucKhaiKinh],
    },
    {
      slug: 'kinh-a-di-da',
      title: 'Kinh A Di Đà',
      chapters: [phatNoiKinhADiDa, tamKinhVaNghiThucHoiHuong],
    },
    {
      slug: 'kinh-vo-luong-tho',
      title: 'Kinh Vô Lượng Thọ',
      chapters: [kinhVoLuongThoPhatPhan1, kinhVoLuongThoPhatPhan2],
    },
    {
      slug: 'kinh-quan-vo-luong-tho',
      title: 'Kinh Quán Vô Lượng Thọ',
      chapters: [kinhQuanVoLuongThoPhat],
    },
    {
      slug: 'phu-nghi-thuc-hoi-huong',
      title: 'Phụ nghi thức hồi hướng',
      chapters: [phuNghiThucHoiHuong],
    },
  ],
)
