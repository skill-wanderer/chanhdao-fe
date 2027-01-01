import { createReadingBook } from '../reading-book'
import phapHoiPhatThuyetNhonXuThaiThuMuoiBa from './phap-hoi-phat-thuyet-nhon-xu-thai-thu-muoi-ba/phap-hoi-phat-thuyet-nhon-xu-thai-thu-muoi-ba'
import phapHoiPhatThuyetNhapThaiTangThuMuoiBon from './phap-hoi-phat-thuyet-nhap-thai-tang-thu-muoi-bon/phap-hoi-phat-thuyet-nhap-thai-tang-thu-muoi-bon'
import phapHoiVanThuSuLoiThoKyThuMuoiLamPhan1 from './phap-hoi-van-thu-su-loi-tho-ky-thu-muoi-lam/phap-hoi-van-thu-su-loi-tho-ky-thu-muoi-lam-phan-1'
import phapHoiVanThuSuLoiThoKyThuMuoiLamPhan2 from './phap-hoi-van-thu-su-loi-tho-ky-thu-muoi-lam/phap-hoi-van-thu-su-loi-tho-ky-thu-muoi-lam-phan-2'
import phamTuThuNhat from './phap-hoi-bo-tat-kien-that-thu-muoi-sau/pham-tu-thu-nhat'
import phamTinhPhanVuongDenPhatThuHai from './phap-hoi-bo-tat-kien-that-thu-muoi-sau/pham-tinh-phan-vuong-den-phat-thu-hai'
import phamATuLaVuongThoKyThuBa from './phap-hoi-bo-tat-kien-that-thu-muoi-sau/pham-a-tu-la-vuong-tho-ky-thu-ba'
import phamBonSuThuTu from './phap-hoi-bo-tat-kien-that-thu-muoi-sau/pham-bon-su-thu-tu'
import phamCaLauLaVuongThoKyThuNam from './phap-hoi-bo-tat-kien-that-thu-muoi-sau/pham-ca-lau-la-vuong-tho-ky-thu-nam'
import phamLongNuThoKyThuSau from './phap-hoi-bo-tat-kien-that-thu-muoi-sau/pham-long-nu-tho-ky-thu-sau'
import phamLongVuongThoKyThuBay from './phap-hoi-bo-tat-kien-that-thu-muoi-sau/pham-long-vuong-tho-ky-thu-bay'
import phamCuuBanTraThoKyThuTam from './phap-hoi-bo-tat-kien-that-thu-muoi-sau/pham-cuu-ban-tra-tho-ky-thu-tam'
import phamCanThatBaThoKyThuChin from './phap-hoi-bo-tat-kien-that-thu-muoi-sau/pham-can-that-ba-tho-ky-thu-chin'
import phamDaXoaThoKyThuMuoi from './phap-hoi-bo-tat-kien-that-thu-muoi-sau/pham-da-xoa-tho-ky-thu-muoi'
import phamKhanNaLaVuongThoKyThuMuoiMot from './phap-hoi-bo-tat-kien-that-thu-muoi-sau/pham-khan-na-la-vuong-tho-ky-thu-muoi-mot'
import phamHuKhongHanhThienThoKyThuMuoiHai from './phap-hoi-bo-tat-kien-that-thu-muoi-sau/pham-hu-khong-hanh-thien-tho-ky-thu-muoi-hai'
import phamTuThienVuongThoKyThuMuoiBa from './phap-hoi-bo-tat-kien-that-thu-muoi-sau/pham-tu-thien-vuong-tho-ky-thu-muoi-ba'
import phamTamThapTamThienThoKyThuMuoiBon from './phap-hoi-bo-tat-kien-that-thu-muoi-sau/pham-tam-thap-tam-thien-tho-ky-thu-muoi-bon'
import phamDaMaThienThoKyThuMuoiLam from './phap-hoi-bo-tat-kien-that-thu-muoi-sau/pham-da-ma-thien-tho-ky-thu-muoi-lam'
import phamDauSuatDaThienThoKyThuMuoiSau from './phap-hoi-bo-tat-kien-that-thu-muoi-sau/pham-dau-suat-da-thien-tho-ky-thu-muoi-sau'
import phamHoaLacThienThoKyThuMuoiBay from './phap-hoi-bo-tat-kien-that-thu-muoi-sau/pham-hoa-lac-thien-tho-ky-thu-muoi-bay'
import phamThaHoaTuTaiThienThoKyThuMuoiTam from './phap-hoi-bo-tat-kien-that-thu-muoi-sau/pham-tha-hoa-tu-tai-thien-tho-ky-thu-muoi-tam'
import phamChuPhamThienThoKyThuMuoiChin from './phap-hoi-bo-tat-kien-that-thu-muoi-sau/pham-chu-pham-thien-tho-ky-thu-muoi-chin'
import phamQuangAmThienThoKyThuHaiMuoi from './phap-hoi-bo-tat-kien-that-thu-muoi-sau/pham-quang-am-thien-tho-ky-thu-hai-muoi'
import phamBienTinhThienThoKyThuHaiMuoiMot from './phap-hoi-bo-tat-kien-that-thu-muoi-sau/pham-bien-tinh-thien-tho-ky-thu-hai-muoi-mot'
import phamQuangQuaThienThoKyThuHaiMuoiHai from './phap-hoi-bo-tat-kien-that-thu-muoi-sau/pham-quang-qua-thien-tho-ky-thu-hai-muoi-hai'
import phamTinhCuThienTuTanKeThuHaiMuoiBa from './phap-hoi-bo-tat-kien-that-thu-muoi-sau/pham-tinh-cu-thien-tu-tan-ke-thu-hai-muoi-ba'
import phamGiaLaCaBaLoiBaLaXaCaNgoaiDaoThuHaiMuoiBon from './phap-hoi-bo-tat-kien-that-thu-muoi-sau/pham-gia-la-ca-ba-loi-ba-la-xa-ca-ngoai-dao-thu-hai-muoi-bon'
import phamLucGioiSaiBietThuHaiMuoiLamPhan1 from './phap-hoi-bo-tat-kien-that-thu-muoi-sau/pham-luc-gioi-sai-biet-thu-hai-muoi-lam-phan-1'
import phamLucGioiSaiBietThuHaiMuoiLamPhan2 from './phap-hoi-bo-tat-kien-that-thu-muoi-sau/pham-luc-gioi-sai-biet-thu-hai-muoi-lam-phan-2'
import phamTuChuyenLuanVuongThuHaiMuoiSau from './phap-hoi-bo-tat-kien-that-thu-muoi-sau/pham-tu-chuyen-luan-vuong-thu-hai-muoi-sau'

export default createReadingBook(
  {
    slug: 'kinh-dai-buu-tich-quyen-4',
    title: 'Kinh Đại Bửu Tích – Quyển 4',
    excerpt: 'Pháp hội thứ 13 đến thứ 16: Nhơn Xử Thai, Nhập Thai Tạng, Văn Thù Sư Lợi Thọ Ký và Bồ Tát Kiến Thật.',
    description: 'Kinh Đại Bửu Tích, Hòa thượng Thích Trí Tịnh Việt dịch, quyển 4 trong bộ 9 quyển.',
    thumbnail: '/images/courses/kinh-dai-buu-tich.jpg',
    instructor: 'Hòa thượng Thích Trí Tịnh',
    tags: ['kinh-dai-buu-tich', 'thich-tri-tinh'],
    createdAt: '2027-01-01',
  },
  [
    {
      slug: 'phap-hoi-phat-thuyet-nhon-xu-thai-thu-muoi-ba',
      title: 'Pháp Hội Phật Thuyết Nhơn Xử Thai Thứ Mười Ba',
      chapters: [phapHoiPhatThuyetNhonXuThaiThuMuoiBa],
    },
    {
      slug: 'phap-hoi-phat-thuyet-nhap-thai-tang-thu-muoi-bon',
      title: 'Pháp Hội Phật Thuyết Nhập Thai Tạng Thứ Mười Bốn',
      chapters: [phapHoiPhatThuyetNhapThaiTangThuMuoiBon],
    },
    {
      slug: 'phap-hoi-van-thu-su-loi-tho-ky-thu-muoi-lam',
      title: 'Pháp Hội Văn Thù Sư Lợi Thọ Ký Thứ Mười Lăm',
      chapters: [phapHoiVanThuSuLoiThoKyThuMuoiLamPhan1, phapHoiVanThuSuLoiThoKyThuMuoiLamPhan2],
    },
    {
      slug: 'phap-hoi-bo-tat-kien-that-thu-muoi-sau',
      title: 'Pháp Hội Bồ Tát Kiến Thật Thứ Mười Sáu',
      chapters: [phamTuThuNhat, phamTinhPhanVuongDenPhatThuHai, phamATuLaVuongThoKyThuBa, phamBonSuThuTu, phamCaLauLaVuongThoKyThuNam, phamLongNuThoKyThuSau, phamLongVuongThoKyThuBay, phamCuuBanTraThoKyThuTam, phamCanThatBaThoKyThuChin, phamDaXoaThoKyThuMuoi, phamKhanNaLaVuongThoKyThuMuoiMot, phamHuKhongHanhThienThoKyThuMuoiHai, phamTuThienVuongThoKyThuMuoiBa, phamTamThapTamThienThoKyThuMuoiBon, phamDaMaThienThoKyThuMuoiLam, phamDauSuatDaThienThoKyThuMuoiSau, phamHoaLacThienThoKyThuMuoiBay, phamThaHoaTuTaiThienThoKyThuMuoiTam, phamChuPhamThienThoKyThuMuoiChin, phamQuangAmThienThoKyThuHaiMuoi, phamBienTinhThienThoKyThuHaiMuoiMot, phamQuangQuaThienThoKyThuHaiMuoiHai, phamTinhCuThienTuTanKeThuHaiMuoiBa, phamGiaLaCaBaLoiBaLaXaCaNgoaiDaoThuHaiMuoiBon, phamLucGioiSaiBietThuHaiMuoiLamPhan1, phamLucGioiSaiBietThuHaiMuoiLamPhan2, phamTuChuyenLuanVuongThuHaiMuoiSau],
    },
  ],
)
