import { createReadingBook } from '../reading-book'
import tamNguyenCuaDichGia from './mo-dau/tam-nguyen-cua-dich-gia'
import thayLoiTua from './mo-dau/thay-loi-tua'
import nghiThucSamHoiTruocKhiTungKinh from './nghi-thuc/nghi-thuc-sam-hoi-truoc-khi-tung-kinh'
import nghiThucTriTung from './nghi-thuc/nghi-thuc-tri-tung'
import pham01Tua from './quyen-1/pham-01-tua'
import pham02PhuongTien from './quyen-1/pham-02-phuong-tien'
import thichNghiaQuyen1 from './quyen-1/thich-nghia-quyen-1'
import suTichTaKinhPhapHoa from './quyen-1/su-tich-ta-kinh-phap-hoa'
import pham03ThiDu from './quyen-2/pham-03-thi-du'
import pham04TinGiai from './quyen-2/pham-04-tin-giai'
import thichNghiaQuyen2 from './quyen-2/thich-nghia-quyen-2'
import suTichTaKinhThoatKho from './quyen-2/su-tich-ta-kinh-thoat-kho'
import pham05DuocThaoDu from './quyen-3/pham-05-duoc-thao-du'
import pham06ThoKy from './quyen-3/pham-06-tho-ky'
import pham07HoaThanhDu from './quyen-3/pham-07-hoa-thanh-du'
import thichNghiaQuyen3 from './quyen-3/thich-nghia-quyen-3'
import suTichDocKinhThoatKho from './quyen-3/su-tich-doc-kinh-thoat-kho'
import pham08NguBaDeTuThoKy from './quyen-4/pham-08-ngu-ba-de-tu-tho-ky'
import pham09ThoHocVoHocNhonKy from './quyen-4/pham-09-tho-hoc-vo-hoc-nhon-ky'
import pham10PhapSu from './quyen-4/pham-10-phap-su'
import pham11HienBaoThap from './quyen-4/pham-11-hien-bao-thap'
import pham12DeBaDatDa from './quyen-4/pham-12-de-ba-dat-da'
import pham13Tri from './quyen-4/pham-13-tri'
import thichNghiaQuyen4 from './quyen-4/thich-nghia-quyen-4'
import suTichTungDeKinhMinhVaNguoiDeuThoatKho from './quyen-4/su-tich-tung-de-kinh-minh-va-nguoi-deu-thoat-kho'
import pham14AnLacHanh from './quyen-5/pham-14-an-lac-hanh'
import pham15TungDiaDongXuat from './quyen-5/pham-15-tung-dia-dong-xuat'
import pham16NhuLaiThoLuong from './quyen-5/pham-16-nhu-lai-tho-luong'
import pham17PhanBietCongDuc from './quyen-5/pham-17-phan-biet-cong-duc'
import thichNghiaQuyen5 from './quyen-5/thich-nghia-quyen-5'
import suTichTaKinhCuuBanDongHoc from './quyen-5/su-tich-ta-kinh-cuu-ban-dong-hoc'
import pham18TuyHyCongDuc from './quyen-6/pham-18-tuy-hy-cong-duc'
import pham19PhapSuCongDuc from './quyen-6/pham-19-phap-su-cong-duc'
import pham20ThuongBatKhinhBoTat from './quyen-6/pham-20-thuong-bat-khinh-bo-tat'
import pham21NhuLaiThanLuc from './quyen-6/pham-21-nhu-lai-than-luc'
import pham22ChucLuy from './quyen-6/pham-22-chuc-luy'
import pham23DuocVuongBoTatBonSu from './quyen-6/pham-23-duoc-vuong-bo-tat-bon-su'
import thichNghiaQuyen6 from './quyen-6/thich-nghia-quyen-6'
import suTichTungKinhThoatNuThan from './quyen-6/su-tich-tung-kinh-thoat-nu-than'
import pham24DieuAmBoTat from './quyen-7/pham-24-dieu-am-bo-tat'
import pham25QuanTheAmBoTatPhoMon from './quyen-7/pham-25-quan-the-am-bo-tat-pho-mon'
import pham26DaLaNi from './quyen-7/pham-26-da-la-ni'
import pham27DieuTrangNghiemVuongBonSu from './quyen-7/pham-27-dieu-trang-nghiem-vuong-bon-su'
import pham28PhoHienBoTatKhuyenPhat from './quyen-7/pham-28-pho-hien-bo-tat-khuyen-phat'
import thichNghiaQuyen7 from './quyen-7/thich-nghia-quyen-7'
import suTichNgheKinhKhoiThanChim from './quyen-7/su-tich-nghe-kinh-khoi-than-chim'
import suTichTungKinhCuuToanThanh from './quyen-7/su-tich-tung-kinh-cuu-toan-thanh'
import boKhuyetTamKinhVaHoiHuong from './quyen-7/bo-khuyet-tam-kinh-va-hoi-huong'
import suTichTriTungKinhPhapHoaDuocLinhNghiem from './phu-luc/su-tich-tri-tung-kinh-phap-hoa-duoc-linh-nghiem'
import muoiCongDucAnTongKinh from './phu-luc/muoi-cong-duc-an-tong-kinh'

export default createReadingBook(
  {
    slug: 'kinh-phap-hoa-tri-tinh',
    title: 'Kinh Diệu Pháp Liên Hoa',
    excerpt: 'Trọn bộ Kinh Pháp Hoa bảy quyển, 28 phẩm, do Hòa thượng Thích Trí Tịnh Việt dịch, kèm nghi thức sám hối và trì tụng, phần thích nghĩa cuối mỗi quyển và các sự tích linh nghiệm.',
    description: 'Trọn bộ Kinh Pháp Hoa bảy quyển, 28 phẩm, do Hòa thượng Thích Trí Tịnh Việt dịch, kèm nghi thức sám hối và trì tụng, phần thích nghĩa cuối mỗi quyển và các sự tích linh nghiệm.',
    thumbnail: '/images/courses/kinh-phap-hoa-tri-tinh.jpg',
    instructor: 'Hòa thượng Thích Trí Tịnh',
    tags: ['kinh-phap-hoa'],
  },
  [
    {
      slug: 'mo-dau',
      title: 'Mở đầu',
      chapters: [
        tamNguyenCuaDichGia,
        thayLoiTua,
      ],
    },
    {
      slug: 'nghi-thuc',
      title: 'Nghi thức',
      chapters: [
        nghiThucSamHoiTruocKhiTungKinh,
        nghiThucTriTung,
      ],
    },
    {
      slug: 'quyen-1',
      title: 'Quyển thứ nhất',
      chapters: [
        pham01Tua,
        pham02PhuongTien,
        thichNghiaQuyen1,
        suTichTaKinhPhapHoa,
      ],
    },
    {
      slug: 'quyen-2',
      title: 'Quyển thứ hai',
      chapters: [
        pham03ThiDu,
        pham04TinGiai,
        thichNghiaQuyen2,
        suTichTaKinhThoatKho,
      ],
    },
    {
      slug: 'quyen-3',
      title: 'Quyển thứ ba',
      chapters: [
        pham05DuocThaoDu,
        pham06ThoKy,
        pham07HoaThanhDu,
        thichNghiaQuyen3,
        suTichDocKinhThoatKho,
      ],
    },
    {
      slug: 'quyen-4',
      title: 'Quyển thứ tư',
      chapters: [
        pham08NguBaDeTuThoKy,
        pham09ThoHocVoHocNhonKy,
        pham10PhapSu,
        pham11HienBaoThap,
        pham12DeBaDatDa,
        pham13Tri,
        thichNghiaQuyen4,
        suTichTungDeKinhMinhVaNguoiDeuThoatKho,
      ],
    },
    {
      slug: 'quyen-5',
      title: 'Quyển thứ năm',
      chapters: [
        pham14AnLacHanh,
        pham15TungDiaDongXuat,
        pham16NhuLaiThoLuong,
        pham17PhanBietCongDuc,
        thichNghiaQuyen5,
        suTichTaKinhCuuBanDongHoc,
      ],
    },
    {
      slug: 'quyen-6',
      title: 'Quyển thứ sáu',
      chapters: [
        pham18TuyHyCongDuc,
        pham19PhapSuCongDuc,
        pham20ThuongBatKhinhBoTat,
        pham21NhuLaiThanLuc,
        pham22ChucLuy,
        pham23DuocVuongBoTatBonSu,
        thichNghiaQuyen6,
        suTichTungKinhThoatNuThan,
      ],
    },
    {
      slug: 'quyen-7',
      title: 'Quyển thứ bảy',
      chapters: [
        pham24DieuAmBoTat,
        pham25QuanTheAmBoTatPhoMon,
        pham26DaLaNi,
        pham27DieuTrangNghiemVuongBonSu,
        pham28PhoHienBoTatKhuyenPhat,
        thichNghiaQuyen7,
        suTichNgheKinhKhoiThanChim,
        suTichTungKinhCuuToanThanh,
        boKhuyetTamKinhVaHoiHuong,
      ],
    },
    {
      slug: 'phu-luc',
      title: 'Phụ lục',
      chapters: [
        suTichTriTungKinhPhapHoaDuocLinhNghiem,
        muoiCongDucAnTongKinh,
      ],
    },
  ],
)
