import { createReadingBook } from '../reading-book'
import loiNoiDau from './cuong-yeu/loi-noi-dau'
import chuongThuNhutTongTu from './cuong-yeu/chuong-thu-nhut-tong-tu'
import chuongThuHaiDeKinh from './cuong-yeu/chuong-thu-hai-de-kinh'
import chuongThuBaTongPhanPhamMuc from './cuong-yeu/chuong-thu-ba-tong-phan-pham-muc'
import phanTongHienTuPham from './chuong-thu-tu-dai-y-moi-pham/phan-tong-hien-tu-pham'
import phanKhaiPhatTriKien from './chuong-thu-tu-dai-y-moi-pham/phan-khai-phat-tri-kien'
import phanThiPhatTriKien from './chuong-thu-tu-dai-y-moi-pham/phan-thi-phat-tri-kien'
import phanNgoPhatTriKien from './chuong-thu-tu-dai-y-moi-pham/phan-ngo-phat-tri-kien'
import phanNhapPhatTriKien from './chuong-thu-tu-dai-y-moi-pham/phan-nhap-phat-tri-kien'

export default createReadingBook(
  {
    slug: 'phap-hoa-cuong-yeu',
    title: 'Pháp Hoa Cương Yếu',
    excerpt: 'Toát yếu kinh Pháp Hoa: tổng tự, đề kinh, phán phẩm mục và đại ý từng phẩm.',
    description: 'Cương yếu kinh Pháp Hoa do Hòa thượng Thích Trí Tịnh viết năm 1948 tại Liên Hải Phật Học Đường. Trích từ Trí Tịnh Toàn Tập.',
    thumbnail: '/images/courses/phap-hoa-cuong-yeu.jpg',
    instructor: 'Hòa thượng Thích Trí Tịnh',
    tags: ['kinh-phap-hoa', 'thich-tri-tinh', 'tri-tinh-toan-tap'],
    createdAt: '2027-01-01',
  },
  [
    {
      slug: 'cuong-yeu',
      title: 'Cương yếu',
      chapters: [loiNoiDau, chuongThuNhutTongTu, chuongThuHaiDeKinh, chuongThuBaTongPhanPhamMuc],
    },
    {
      slug: 'chuong-thu-tu-dai-y-moi-pham',
      title: 'Chương thứ tư: Đại ý mỗi phẩm',
      chapters: [phanTongHienTuPham, phanKhaiPhatTriKien, phanThiPhatTriKien, phanNgoPhatTriKien, phanNhapPhatTriKien],
    },
  ],
)
