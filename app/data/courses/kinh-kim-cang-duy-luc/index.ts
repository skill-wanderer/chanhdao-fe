import { createReadingBook } from '../reading-book'
import loiDichGia from './mo-dau/loi-dich-gia'
import c01PhapHoiNhanDo from './chanh-kinh/01-phap-hoi-nhan-do'
import c02ThienHienKhoiThinh from './chanh-kinh/02-thien-hien-khoi-thinh'
import c03DaiThuaChanhTong from './chanh-kinh/03-dai-thua-chanh-tong'
import c04DieuHanhVoTru from './chanh-kinh/04-dieu-hanh-vo-tru'
import c05NhuLyThatKien from './chanh-kinh/05-nhu-ly-that-kien'
import c06ChanhTinHyHuu from './chanh-kinh/06-chanh-tin-hy-huu'
import c07VoDacVoThuyet from './chanh-kinh/07-vo-dac-vo-thuyet'
import c08YPhapXuatSanh from './chanh-kinh/08-y-phap-xuat-sanh'
import c09NhatTuongVoTuong from './chanh-kinh/09-nhat-tuong-vo-tuong'
import c10TrangNghiemTinhDo from './chanh-kinh/10-trang-nghiem-tinh-do'
import c11VoViPhuocThang from './chanh-kinh/11-vo-vi-phuoc-thang'
import c12TonTrongChanhGiao from './chanh-kinh/12-ton-trong-chanh-giao'
import c13NhuPhapThoTri from './chanh-kinh/13-nhu-phap-tho-tri'
import c14LyTuongTichDiet from './chanh-kinh/14-ly-tuong-tich-diet'
import c15TriKinhCongDuc from './chanh-kinh/15-tri-kinh-cong-duc'
import c16NangTinhNghiepChuong from './chanh-kinh/16-nang-tinh-nghiep-chuong'
import c17CuuKinhVoNga from './chanh-kinh/17-cuu-kinh-vo-nga'
import c18NhatTheDongQuan from './chanh-kinh/18-nhat-the-dong-quan'
import c19PhapGioiThongHoa from './chanh-kinh/19-phap-gioi-thong-hoa'
import c20LySacLyTuong from './chanh-kinh/20-ly-sac-ly-tuong'
import c21PhiThuyetSoThuyet from './chanh-kinh/21-phi-thuyet-so-thuyet'
import c22VoPhapKhaDac from './chanh-kinh/22-vo-phap-kha-dac'
import c23TinhTamHanhThien from './chanh-kinh/23-tinh-tam-hanh-thien'
import c24PhuocTriVoTy from './chanh-kinh/24-phuoc-tri-vo-ty'
import c25HoaVoSoHoa from './chanh-kinh/25-hoa-vo-so-hoa'
import c26PhapThanPhiTuong from './chanh-kinh/26-phap-than-phi-tuong'
import c27VoDoanVoDiet from './chanh-kinh/27-vo-doan-vo-diet'
import c28BatThoBatTham from './chanh-kinh/28-bat-tho-bat-tham'
import c29OaiNghiTichTich from './chanh-kinh/29-oai-nghi-tich-tich'
import c30NhatHopTuongLy from './chanh-kinh/30-nhat-hop-tuong-ly'
import c31TriKienBatSanh from './chanh-kinh/31-tri-kien-bat-sanh'
import c32UngHoaPhiChon from './chanh-kinh/32-ung-hoa-phi-chon'

export default createReadingBook(
  {
    slug: 'kinh-kim-cang-duy-luc',
    title: 'Kinh Kim Cang Bát Nhã Ba La Mật',
    excerpt: 'Bản Việt dịch Kinh Kim Cang của Hòa thượng Thích Duy Lực từ bản Hán của Ngài Cưu Ma La Thập: lời dịch giả và 32 phần chánh kinh, kèm lược giải và ghi chú.',
    description: 'Bản Việt dịch Kinh Kim Cang của Hòa thượng Thích Duy Lực từ bản Hán của Ngài Cưu Ma La Thập: lời dịch giả và 32 phần chánh kinh, kèm lược giải và ghi chú.',
    thumbnail: '/images/courses/kinh-kim-cang-duy-luc.jpg',
    instructor: 'Hòa thượng Thích Duy Lực',
    tags: ['kinh-kim-cang', 'bat-nha'],
  },
  [
    {
      slug: 'mo-dau',
      title: 'Mở đầu',
      chapters: [
        loiDichGia,
      ],
    },
    {
      slug: 'chanh-kinh',
      title: 'Chánh kinh và lược giải',
      chapters: [
        c01PhapHoiNhanDo,
        c02ThienHienKhoiThinh,
        c03DaiThuaChanhTong,
        c04DieuHanhVoTru,
        c05NhuLyThatKien,
        c06ChanhTinHyHuu,
        c07VoDacVoThuyet,
        c08YPhapXuatSanh,
        c09NhatTuongVoTuong,
        c10TrangNghiemTinhDo,
        c11VoViPhuocThang,
        c12TonTrongChanhGiao,
        c13NhuPhapThoTri,
        c14LyTuongTichDiet,
        c15TriKinhCongDuc,
        c16NangTinhNghiepChuong,
        c17CuuKinhVoNga,
        c18NhatTheDongQuan,
        c19PhapGioiThongHoa,
        c20LySacLyTuong,
        c21PhiThuyetSoThuyet,
        c22VoPhapKhaDac,
        c23TinhTamHanhThien,
        c24PhuocTriVoTy,
        c25HoaVoSoHoa,
        c26PhapThanPhiTuong,
        c27VoDoanVoDiet,
        c28BatThoBatTham,
        c29OaiNghiTichTich,
        c30NhatHopTuongLy,
        c31TriKienBatSanh,
        c32UngHoaPhiChon,
      ],
    },
  ],
)
