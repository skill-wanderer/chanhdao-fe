import { createReadingBook } from '../reading-book'
import nghiThucTriTung from './phan-khai-kinh/nghi-thuc-tri-tung'
import baiTuaVanPhatNguyenVaKeKhaiKinh from './phan-khai-kinh/bai-tua-van-phat-nguyen-va-ke-khai-kinh'
import phamThuNhatThanThongTrenCungTroiDaoLoi from './quyen-thuong/pham-thu-nhat-than-thong-tren-cung-troi-dao-loi'
import phamThuHaiPhanThanTapHoi from './quyen-thuong/pham-thu-hai-phan-than-tap-hoi'
import phamThuBaQuanChungSanhNghiepDuyen from './quyen-thuong/pham-thu-ba-quan-chung-sanh-nghiep-duyen'
import phamThuTuNghiepCamCuaChungSanh from './quyen-thuong/pham-thu-tu-nghiep-cam-cua-chung-sanh'
import phamThuNamDanhHieuCuaDiaNguc from './quyen-trung/pham-thu-nam-danh-hieu-cua-dia-nguc'
import phamThuSauNhuLaiTanThan from './quyen-trung/pham-thu-sau-nhu-lai-tan-than'
import phamThuBayLoiIchCaKeConNguoiMat from './quyen-trung/pham-thu-bay-loi-ich-ca-ke-con-nguoi-mat'
import phamThuTamCacVuaDiemLaKhenNgoi from './quyen-trung/pham-thu-tam-cac-vua-diem-la-khen-ngoi'
import phamThuChinXungDanhHieuChuPhat from './quyen-trung/pham-thu-chin-xung-danh-hieu-chu-phat'
import phamThuMuoiSoSanhNhanDuyenCongDucCuaSuBoThi from './quyen-ha/pham-thu-muoi-so-sanh-nhan-duyen-cong-duc-cua-su-bo-thi'
import phamThuMuoiMotDiaThanHoPhap from './quyen-ha/pham-thu-muoi-mot-dia-than-ho-phap'
import phamThuMuoiHaiThayNgheDuocLoiIch from './quyen-ha/pham-thu-muoi-hai-thay-nghe-duoc-loi-ich'
import phamThuMuoiBaDanDoCuuDoNhanThien from './quyen-ha/pham-thu-muoi-ba-dan-do-cuu-do-nhan-thien'
import batNhaTamKinhSamNguyenVaHoiHuong from './phan-kinh-van-hoi-huong/bat-nha-tam-kinh-sam-nguyen-va-hoi-huong'
import baiTuaVeVanMuoiPhuong from './phan-phu/bai-tua-ve-van-muoi-phuong'
import thichNghia from './phan-phu/thich-nghia'
import phuDinhKhaiThiCuaHtTinhKhong from './phan-phu/phu-dinh-khai-thi-cua-ht-tinh-khong'

export default createReadingBook(
  {
    slug: 'kinh-dia-tang-bo-tat-bon-nguyen-tri-tinh',
    title: 'Kinh Địa Tạng Bồ Tát Bổn Nguyện',
    excerpt: 'Trọn ba quyển, mười ba phẩm Kinh Địa Tạng, kèm nghi thức trì tụng, sám nguyện, hồi hướng và phần thích nghĩa.',
    description: 'Kinh Địa Tạng Bồ Tát Bổn Nguyện, Hòa thượng Thích Trí Tịnh Việt dịch, kèm nghi thức trì tụng và phần phụ.',
    thumbnail: '/images/courses/kinh-dia-tang-bo-tat-bon-nguyen-tri-tinh.jpg',
    instructor: 'Hòa thượng Thích Trí Tịnh',
    tags: ['kinh-dia-tang', 'thich-tri-tinh'],
    createdAt: '2027-01-01',
  },
  [
    {
      slug: 'phan-khai-kinh',
      title: 'Phần khai kinh',
      chapters: [nghiThucTriTung, baiTuaVanPhatNguyenVaKeKhaiKinh],
    },
    {
      slug: 'quyen-thuong',
      title: 'Quyển Thượng',
      chapters: [phamThuNhatThanThongTrenCungTroiDaoLoi, phamThuHaiPhanThanTapHoi, phamThuBaQuanChungSanhNghiepDuyen, phamThuTuNghiepCamCuaChungSanh],
    },
    {
      slug: 'quyen-trung',
      title: 'Quyển Trung',
      chapters: [phamThuNamDanhHieuCuaDiaNguc, phamThuSauNhuLaiTanThan, phamThuBayLoiIchCaKeConNguoiMat, phamThuTamCacVuaDiemLaKhenNgoi, phamThuChinXungDanhHieuChuPhat],
    },
    {
      slug: 'quyen-ha',
      title: 'Quyển Hạ',
      chapters: [phamThuMuoiSoSanhNhanDuyenCongDucCuaSuBoThi, phamThuMuoiMotDiaThanHoPhap, phamThuMuoiHaiThayNgheDuocLoiIch, phamThuMuoiBaDanDoCuuDoNhanThien],
    },
    {
      slug: 'phan-kinh-van-hoi-huong',
      title: 'Phần kinh văn hồi hướng',
      chapters: [batNhaTamKinhSamNguyenVaHoiHuong],
    },
    {
      slug: 'phan-phu',
      title: 'Phần phụ',
      chapters: [baiTuaVeVanMuoiPhuong, thichNghia, phuDinhKhaiThiCuaHtTinhKhong],
    },
  ],
)
