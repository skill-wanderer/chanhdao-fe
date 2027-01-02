import { createReadingBook } from '../reading-book'
import danhLe from './mo-dau/danh-le'
import phamThuNhatNiemPhatPhaiViThoatSanhTuLuanHoi from './quyen-thuong/pham-thu-nhat-niem-phat-phai-vi-thoat-sanh-tu-luan-hoi'
import phamThuHaiNiemPhatPhaiPhatTamVoThuongBoDe from './quyen-thuong/pham-thu-hai-niem-phat-phai-phat-tam-vo-thuong-bo-de'
import phamThuBaNiemPhatPhaiDatTronLongTinVaoLoiPhatDay from './quyen-thuong/pham-thu-ba-niem-phat-phai-dat-tron-long-tin-vao-loi-phat-day'
import phamThuTuNiemPhatPhaiPhatNguyenVangSanhCucLac from './quyen-thuong/pham-thu-tu-niem-phat-phai-phat-nguyen-vang-sanh-cuc-lac'
import phamThuNamNiemPhatPhaiHanhTriChoThietThuc from './quyen-thuong/pham-thu-nam-niem-phat-phai-hanh-tri-cho-thiet-thuc'
import phamThuSauNiemPhatPhaiDutTruPhienNao from './quyen-ha/pham-thu-sau-niem-phat-phai-dut-tru-phien-nao'
import phamThuBayNiemPhatPhaiThucChungBangKinhNghiemCuaBanThan from './quyen-ha/pham-thu-bay-niem-phat-phai-thuc-chung-bang-kinh-nghiem-cua-ban-than'
import phamThuTamNiemPhatPhaiBenLauKhongGianDoan from './quyen-ha/pham-thu-tam-niem-phat-phai-ben-lau-khong-gian-doan'
import phamThuChinNiemPhatPhaiAnNhanCacChuongDuyen from './quyen-ha/pham-thu-chin-niem-phat-phai-an-nhan-cac-chuong-duyen'
import phamThuMuoiNiemPhatPhaiDuBiLucLamChung from './quyen-ha/pham-thu-muoi-niem-phat-phai-du-bi-luc-lam-chung'

export default createReadingBook(
  {
    slug: 'niem-phat-sam-phap',
    title: 'Niệm Phật Sám Pháp',
    excerpt: 'Nghi thức sám hối kết hợp niệm Phật, gồm mười phẩm khuyên tu thiết thực.',
    description: 'Hòa thượng Thích Thiền Tâm soạn pháp sám hối niệm Phật gồm hai quyển, mười phẩm: phát tâm, lòng tin, phát nguyện, hành trì, dứt phiền não, vượt chướng duyên và chuẩn bị lúc lâm chung.',
    thumbnail: '/images/courses/niem-phat-sam-phap.jpg',
    instructor: 'Hòa thượng Thích Thiền Tâm',
    tags: ['sam-hoi', 'tinh-do', 'thich-thien-tam'],
    createdAt: '2027-01-03',
  },
  [
    {
      slug: 'mo-dau',
      title: 'Mở đầu',
      chapters: [danhLe],
    },
    {
      slug: 'quyen-thuong',
      title: 'Quyển Thượng',
      chapters: [phamThuNhatNiemPhatPhaiViThoatSanhTuLuanHoi, phamThuHaiNiemPhatPhaiPhatTamVoThuongBoDe, phamThuBaNiemPhatPhaiDatTronLongTinVaoLoiPhatDay, phamThuTuNiemPhatPhaiPhatNguyenVangSanhCucLac, phamThuNamNiemPhatPhaiHanhTriChoThietThuc],
    },
    {
      slug: 'quyen-ha',
      title: 'Quyển Hạ',
      chapters: [phamThuSauNiemPhatPhaiDutTruPhienNao, phamThuBayNiemPhatPhaiThucChungBangKinhNghiemCuaBanThan, phamThuTamNiemPhatPhaiBenLauKhongGianDoan, phamThuChinNiemPhatPhaiAnNhanCacChuongDuyen, phamThuMuoiNiemPhatPhaiDuBiLucLamChung],
    },
  ],
)
