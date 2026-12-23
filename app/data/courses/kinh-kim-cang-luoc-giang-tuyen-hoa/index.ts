import { createReadingBook } from '../reading-book'
import keKhaiKinh from './mo-dau/ke-khai-kinh'
import kinhKimCangToanVan from './mo-dau/kinh-kim-cang-toan-van'
import phanGioiThieu from './gioi-thieu/phan-gioi-thieu'
import chuong1TenKinh from './gioi-thieu/chuong-1-ten-kinh'
import chuong2DichGia from './gioi-thieu/chuong-2-dich-gia'
import phan1NguyenDoCuaPhapHoi from './biet-giang/phan-1-nguyen-do-cua-phap-hoi'
import phan2ThienHienKhaiThinh from './biet-giang/phan-2-thien-hien-khai-thinh'
import phan3DaiThuaChanhTong from './biet-giang/phan-3-dai-thua-chanh-tong'
import phan4DieuHanhVoTru from './biet-giang/phan-4-dieu-hanh-vo-tru'
import phan5NhuLyThucKien from './biet-giang/phan-5-nhu-ly-thuc-kien'
import phan6ChanhTinHyHuu from './biet-giang/phan-6-chanh-tin-hy-huu'
import phan7VoDacVoThuyet from './biet-giang/phan-7-vo-dac-vo-thuyet'
import phan8YPhapXuatSanh from './biet-giang/phan-8-y-phap-xuat-sanh'
import phan9NhatTuongVoTuong from './biet-giang/phan-9-nhat-tuong-vo-tuong'
import phan10TrangNghiemTinhDo from './biet-giang/phan-10-trang-nghiem-tinh-do'
import phan11VoViPhuocThang from './biet-giang/phan-11-vo-vi-phuoc-thang'
import phan12TonTrongChanhGiao from './biet-giang/phan-12-ton-trong-chanh-giao'
import phan13NhuPhapThoTri from './biet-giang/phan-13-nhu-phap-tho-tri'
import phan14LyTuongTichDiet from './biet-giang/phan-14-ly-tuong-tich-diet'
import phan15TriKinhCongDuc from './biet-giang/phan-15-tri-kinh-cong-duc'
import phan16NangTinhNghiepChuong from './biet-giang/phan-16-nang-tinh-nghiep-chuong'
import phan17CuuCanhVoNga from './biet-giang/phan-17-cuu-canh-vo-nga'
import phan18NhatTheDongQuan from './biet-giang/phan-18-nhat-the-dong-quan'
import phan19PhapGioiThongHoa from './biet-giang/phan-19-phap-gioi-thong-hoa'
import phan20LySacLyTuong from './biet-giang/phan-20-ly-sac-ly-tuong'
import phan21PhiThuyetSoThuyet from './biet-giang/phan-21-phi-thuyet-so-thuyet'
import phan22VoPhapKhaDac from './biet-giang/phan-22-vo-phap-kha-dac'
import phan23TinhTamHanhThien from './biet-giang/phan-23-tinh-tam-hanh-thien'
import phan24PhuocTriVoTy from './biet-giang/phan-24-phuoc-tri-vo-ty'
import phan25HoaVoSoHoa from './biet-giang/phan-25-hoa-vo-so-hoa'
import phan26PhapThanPhiTuong from './biet-giang/phan-26-phap-than-phi-tuong'
import phan27VoDoanDiet from './biet-giang/phan-27-vo-doan-diet'
import phan28BatThoBatTham from './biet-giang/phan-28-bat-tho-bat-tham'
import phan29UyNghiTichTinh from './biet-giang/phan-29-uy-nghi-tich-tinh'
import phan30BatHopLyTuong from './biet-giang/phan-30-bat-hop-ly-tuong'
import phan31TriKienBatSinh from './biet-giang/phan-31-tri-kien-bat-sinh'
import phan32UngHoaPhiChan from './biet-giang/phan-32-ung-hoa-phi-chan'
import vaiNetVeVanPhatThanhThanh from './phu-luc/vai-net-ve-van-phat-thanh-thanh'
import soLuocVeHoaThuongTuyenHoa from './phu-luc/so-luoc-ve-hoa-thuong-tuyen-hoa'
import muoiTamDaiNguyen from './phu-luc/muoi-tam-dai-nguyen'
import keHoiHuong from './phu-luc/ke-hoi-huong'

export default createReadingBook(
  {
    slug: 'kinh-kim-cang-luoc-giang-tuyen-hoa',
    title: 'Kinh Kim Cang Lược Giảng',
    excerpt: 'Toàn văn Kinh Kim Cang và lời lược giảng của Hòa thượng Tuyên Hóa: giải thích tên kinh, dịch giả và 32 phần chánh kinh, kèm phần phụ lục về Ngài và Vạn Phật Thánh Thành.',
    description: 'Toàn văn Kinh Kim Cang và lời lược giảng của Hòa thượng Tuyên Hóa: giải thích tên kinh, dịch giả và 32 phần chánh kinh, kèm phần phụ lục về Ngài và Vạn Phật Thánh Thành.',
    thumbnail: '/images/courses/kinh-kim-cang-luoc-giang-tuyen-hoa.jpg',
    instructor: 'Hòa thượng Tuyên Hóa',
    tags: ['kinh-kim-cang', 'bat-nha'],
  },
  [
    {
      slug: 'mo-dau',
      title: 'Mở đầu',
      chapters: [
        keKhaiKinh,
        kinhKimCangToanVan,
      ],
    },
    {
      slug: 'gioi-thieu',
      title: 'Giới thiệu',
      chapters: [
        phanGioiThieu,
        chuong1TenKinh,
        chuong2DichGia,
      ],
    },
    {
      slug: 'biet-giang',
      title: 'Chương 3: Biệt giảng văn nghĩa',
      chapters: [
        phan1NguyenDoCuaPhapHoi,
        phan2ThienHienKhaiThinh,
        phan3DaiThuaChanhTong,
        phan4DieuHanhVoTru,
        phan5NhuLyThucKien,
        phan6ChanhTinHyHuu,
        phan7VoDacVoThuyet,
        phan8YPhapXuatSanh,
        phan9NhatTuongVoTuong,
        phan10TrangNghiemTinhDo,
        phan11VoViPhuocThang,
        phan12TonTrongChanhGiao,
        phan13NhuPhapThoTri,
        phan14LyTuongTichDiet,
        phan15TriKinhCongDuc,
        phan16NangTinhNghiepChuong,
        phan17CuuCanhVoNga,
        phan18NhatTheDongQuan,
        phan19PhapGioiThongHoa,
        phan20LySacLyTuong,
        phan21PhiThuyetSoThuyet,
        phan22VoPhapKhaDac,
        phan23TinhTamHanhThien,
        phan24PhuocTriVoTy,
        phan25HoaVoSoHoa,
        phan26PhapThanPhiTuong,
        phan27VoDoanDiet,
        phan28BatThoBatTham,
        phan29UyNghiTichTinh,
        phan30BatHopLyTuong,
        phan31TriKienBatSinh,
        phan32UngHoaPhiChan,
      ],
    },
    {
      slug: 'phu-luc',
      title: 'Phụ lục',
      chapters: [
        vaiNetVeVanPhatThanhThanh,
        soLuocVeHoaThuongTuyenHoa,
        muoiTamDaiNguyen,
        keHoiHuong,
      ],
    },
  ],
)
