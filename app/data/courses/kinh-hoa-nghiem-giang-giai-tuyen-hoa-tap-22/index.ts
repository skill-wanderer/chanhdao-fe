import { createReadingBook } from '../reading-book'
import loiTua from './mo-dau/loi-tua'
import thienTriThuc10DongNuTuHanh from './quyen-65/thien-tri-thuc-10-dong-nu-tu-hanh'
import thienTriThuc11TyKheoThienKien from './quyen-65/thien-tri-thuc-11-ty-kheo-thien-kien'
import thienTriThuc12DongTuTuTaiChu from './quyen-65/thien-tri-thuc-12-dong-tu-tu-tai-chu'
import thienTriThuc13UuBaDiCuTuc from './quyen-65/thien-tri-thuc-13-uu-ba-di-cu-tuc'
import thienTriThuc14CuSiMinhTri from './quyen-65/thien-tri-thuc-14-cu-si-minh-tri'
import thienTriThuc15TruongGiaPhapBaoKe from './quyen-66/thien-tri-thuc-15-truong-gia-phap-bao-ke'
import thienTriThuc16TruongGiaPhoNhan from './quyen-66/thien-tri-thuc-16-truong-gia-pho-nhan'
import thienTriThuc17VuaVoYemTuc from './quyen-66/thien-tri-thuc-17-vua-vo-yem-tuc'
import thienTriThuc18VuaDaiQuangPhan1 from './quyen-66/thien-tri-thuc-18-vua-dai-quang-phan-1'
import thienTriThuc18VuaDaiQuangPhan2 from './quyen-66/thien-tri-thuc-18-vua-dai-quang-phan-2'
import thienTriThuc19UuBaDiBatDongPhan1 from './quyen-66/thien-tri-thuc-19-uu-ba-di-bat-dong-phan-1'
import thienTriThuc19UuBaDiBatDongPhan2 from './quyen-66/thien-tri-thuc-19-uu-ba-di-bat-dong-phan-2'
import thienTriThuc20NgoaiDaoBienHanh from './quyen-67/thien-tri-thuc-20-ngoai-dao-bien-hanh'
import thienTriThuc21TruongGiaUuBatLaHoa from './quyen-67/thien-tri-thuc-21-truong-gia-uu-bat-la-hoa'
import thienTriThuc22ThuyenSuBaThiLa from './quyen-67/thien-tri-thuc-22-thuyen-su-ba-thi-la'
import thienTriThuc23TruongGiaVoThuongThang from './quyen-67/thien-tri-thuc-23-truong-gia-vo-thuong-thang'
import thienTriThuc24TyKheoNiSuTuTanThanPhan1 from './quyen-67/thien-tri-thuc-24-ty-kheo-ni-su-tu-tan-than-phan-1'
import thienTriThuc24TyKheoNiSuTuTanThanPhan2 from './quyen-67/thien-tri-thuc-24-ty-kheo-ni-su-tu-tan-than-phan-2'
import thienTriThuc25NguoiNuBaTuMatDa from './quyen-68/thien-tri-thuc-25-nguoi-nu-ba-tu-mat-da'
import thienTriThuc26CuSiTySacChiLa from './quyen-68/thien-tri-thuc-26-cu-si-ty-sac-chi-la'
import thienTriThuc27BoTatQuanTuTai from './quyen-68/thien-tri-thuc-27-bo-tat-quan-tu-tai'
import thienTriThuc28BoTatChanhThu from './quyen-68/thien-tri-thuc-28-bo-tat-chanh-thu'
import thienTriThuc29ThanDaiThien from './quyen-68/thien-tri-thuc-29-than-dai-thien'
import thienTriThuc30DiaThanAnTru from './quyen-68/thien-tri-thuc-30-dia-than-an-tru'
import thienTriThuc31DaThanBaSanBaDienDePhan1 from './quyen-68/thien-tri-thuc-31-da-than-ba-san-ba-dien-de-phan-1'
import thienTriThuc31DaThanBaSanBaDienDePhan2 from './quyen-68/thien-tri-thuc-31-da-than-ba-san-ba-dien-de-phan-2'
import thienTriThuc32DaThanPhoDucTinhQuang from './quyen-69/thien-tri-thuc-32-da-than-pho-duc-tinh-quang'
import thienTriThuc33DaThanHyMucQuanSatChungSinhPhan1 from './quyen-69/thien-tri-thuc-33-da-than-hy-muc-quan-sat-chung-sinh-phan-1'
import thienTriThuc33DaThanHyMucQuanSatChungSinhPhan2 from './quyen-69/thien-tri-thuc-33-da-than-hy-muc-quan-sat-chung-sinh-phan-2'
import thienTriThuc33DaThanHyMucQuanSatChungSinhPhan3 from './quyen-69/thien-tri-thuc-33-da-than-hy-muc-quan-sat-chung-sinh-phan-3'
import hoiHuongCongDuc from './quyen-69/hoi-huong-cong-duc'

export default createReadingBook(
  {
    slug: 'kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-22',
    title: 'Kinh Hoa Nghiêm Giảng Giải – Tập 22',
    excerpt: 'Thiện Tài đồng tử tham vấn các thiện tri thức từ vị thứ mười đến vị thứ ba mươi ba.',
    description: 'Hòa thượng Tuyên Hóa giảng giải Kinh Đại Phương Quảng Phật Hoa Nghiêm, tập 22 trong bộ 25 tập, Tỳ kheo Thích Minh Định Việt dịch.',
    thumbnail: '/images/courses/kinh-hoa-nghiem-giang-giai-tuyen-hoa-tap-22.jpg',
    instructor: 'Hòa thượng Tuyên Hóa',
    tags: ['kinh-hoa-nghiem', 'tuyen-hoa'],
    createdAt: '2026-12-27',
  },
  [
    {
      slug: 'mo-dau',
      title: 'Mở đầu',
      chapters: [loiTua],
    },
    {
      slug: 'quyen-65',
      title: 'Quyển 65',
      chapters: [thienTriThuc10DongNuTuHanh, thienTriThuc11TyKheoThienKien, thienTriThuc12DongTuTuTaiChu, thienTriThuc13UuBaDiCuTuc, thienTriThuc14CuSiMinhTri],
    },
    {
      slug: 'quyen-66',
      title: 'Quyển 66',
      chapters: [thienTriThuc15TruongGiaPhapBaoKe, thienTriThuc16TruongGiaPhoNhan, thienTriThuc17VuaVoYemTuc, thienTriThuc18VuaDaiQuangPhan1, thienTriThuc18VuaDaiQuangPhan2, thienTriThuc19UuBaDiBatDongPhan1, thienTriThuc19UuBaDiBatDongPhan2],
    },
    {
      slug: 'quyen-67',
      title: 'Quyển 67',
      chapters: [thienTriThuc20NgoaiDaoBienHanh, thienTriThuc21TruongGiaUuBatLaHoa, thienTriThuc22ThuyenSuBaThiLa, thienTriThuc23TruongGiaVoThuongThang, thienTriThuc24TyKheoNiSuTuTanThanPhan1, thienTriThuc24TyKheoNiSuTuTanThanPhan2],
    },
    {
      slug: 'quyen-68',
      title: 'Quyển 68',
      chapters: [thienTriThuc25NguoiNuBaTuMatDa, thienTriThuc26CuSiTySacChiLa, thienTriThuc27BoTatQuanTuTai, thienTriThuc28BoTatChanhThu, thienTriThuc29ThanDaiThien, thienTriThuc30DiaThanAnTru, thienTriThuc31DaThanBaSanBaDienDePhan1, thienTriThuc31DaThanBaSanBaDienDePhan2],
    },
    {
      slug: 'quyen-69',
      title: 'Quyển 69',
      chapters: [thienTriThuc32DaThanPhoDucTinhQuang, thienTriThuc33DaThanHyMucQuanSatChungSinhPhan1, thienTriThuc33DaThanHyMucQuanSatChungSinhPhan2, thienTriThuc33DaThanHyMucQuanSatChungSinhPhan3, hoiHuongCongDuc],
    },
  ],
)
