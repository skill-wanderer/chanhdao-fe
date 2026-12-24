import { createReadingBook } from '../reading-book'
import khaiKinh from './mo-dau/khai-kinh'
import baiTua from './mo-dau/bai-tua'
import ducPhatThuyetKinhPhapDietTan from './mo-dau/duc-phat-thuyet-kinh-phap-diet-tan'
import tenKinhDaiPhatDanh from './giang-de-kinh/ten-kinh-dai-phat-danh'
import tenKinhNhuLaiMatNhanTuChungLieuNghia from './giang-de-kinh/ten-kinh-nhu-lai-mat-nhan-tu-chung-lieu-nghia'
import tenKinhThuLangNghiem from './giang-de-kinh/ten-kinh-thu-lang-nghiem'
import nhanDuyenPhatKhoiKinhPhan1 from './giang-de-kinh/nhan-duyen-phat-khoi-kinh-phan-1'
import nhanDuyenPhatKhoiKinhPhan2 from './giang-de-kinh/nhan-duyen-phat-khoi-kinh-phan-2'
import tangThuaGiaoTheTongThuVaTruyenDich from './giang-de-kinh/tang-thua-giao-the-tong-thu-va-truyen-dich'
import nguoiDichKinhSaMonBatThichMatDe from './giang-de-kinh/nguoi-dich-kinh-sa-mon-bat-thich-mat-de'
import nhuThatToiNgheSauMonThanhTuu from './giang-giai/nhu-that-toi-nghe-sau-mon-thanh-tuu'
import daiChungMotNganHaiTramNamMuoiViTyKhuu from './giang-giai/dai-chung-mot-ngan-hai-tram-nam-muoi-vi-ty-khuu'
import cacBacThuongThuVaBoTatVanTap from './giang-giai/cac-bac-thuong-thu-va-bo-tat-van-tap'
import vuaBaTuNacThietTraiANanGapMaDangGia from './giang-giai/vua-ba-tu-nac-thiet-trai-a-nan-gap-ma-dang-gia'
import vanThuDemThanChuCuuANan from './giang-giai/van-thu-dem-than-chu-cuu-a-nan'
import aNanDoDauMaPhatTam from './giang-giai/a-nan-do-dau-ma-phat-tam'
import dungTrucTamTamCoOTrongThan from './giang-giai/dung-truc-tam-tam-co-o-trong-than'
import tamONgoaiThanHayAnTrongConMat from './giang-giai/tam-o-ngoai-than-hay-an-trong-con-mat'
import tamTheoChoHoaHopHayOChinhGiua from './giang-giai/tam-theo-cho-hoa-hop-hay-o-chinh-giua'
import khongDinhMacANanCauPhapTuDinh from './giang-giai/khong-dinh-mac-a-nan-cau-phap-tu-dinh'
import haiMonCanBan from './giang-giai/hai-mon-can-ban'
import tamPhanBietKhongPhaiLaChanTam from './giang-giai/tam-phan-biet-khong-phai-la-chan-tam'
import roiTienTranTanhPhanBietConKhong from './giang-giai/roi-tien-tran-tanh-phan-biet-con-khong'
import nguoiMuCoThayHayKhong from './giang-giai/nguoi-mu-co-thay-hay-khong'
import tayPhatXoeNamCaiGiDongCaiGiKhong from './giang-giai/tay-phat-xoe-nam-cai-gi-dong-cai-gi-khong'

export default createReadingBook(
  {
    slug: 'kinh-thu-lang-nghiem-giang-giai-tuyen-hoa-quyen-1',
    title: 'Kinh Thủ Lăng Nghiêm Giảng Giải – Quyển 1',
    excerpt: 'Hai bài tựa, phần giảng đề kinh, duyên khởi A-nan gặp nạn Ma-đăng-già, bảy chỗ tìm tâm, hai món căn bản và cái thấy không lay động.',
    description: 'Hòa thượng Tuyên Hóa giảng giải Kinh Thủ Lăng Nghiêm, quyển 1 trong bộ 10 quyển, Thích Nhuận Châu Việt dịch.',
    thumbnail: '/images/courses/kinh-thu-lang-nghiem-giang-giai-tuyen-hoa-quyen-1.jpg',
    instructor: 'Hòa thượng Tuyên Hóa',
    tags: ['kinh-lang-nghiem', 'tuyen-hoa'],
    createdAt: '2026-12-24',
  },
  [
    {
      slug: 'mo-dau',
      title: 'Mở đầu',
      chapters: [khaiKinh, baiTua, ducPhatThuyetKinhPhapDietTan],
    },
    {
      slug: 'giang-de-kinh',
      title: 'Giảng đề kinh',
      chapters: [tenKinhDaiPhatDanh, tenKinhNhuLaiMatNhanTuChungLieuNghia, tenKinhThuLangNghiem, nhanDuyenPhatKhoiKinhPhan1, nhanDuyenPhatKhoiKinhPhan2, tangThuaGiaoTheTongThuVaTruyenDich, nguoiDichKinhSaMonBatThichMatDe],
    },
    {
      slug: 'giang-giai',
      title: 'Giảng giải kinh văn',
      chapters: [nhuThatToiNgheSauMonThanhTuu, daiChungMotNganHaiTramNamMuoiViTyKhuu, cacBacThuongThuVaBoTatVanTap, vuaBaTuNacThietTraiANanGapMaDangGia, vanThuDemThanChuCuuANan, aNanDoDauMaPhatTam, dungTrucTamTamCoOTrongThan, tamONgoaiThanHayAnTrongConMat, tamTheoChoHoaHopHayOChinhGiua, khongDinhMacANanCauPhapTuDinh, haiMonCanBan, tamPhanBietKhongPhaiLaChanTam, roiTienTranTanhPhanBietConKhong, nguoiMuCoThayHayKhong, tayPhatXoeNamCaiGiDongCaiGiKhong],
    },
  ],
)
