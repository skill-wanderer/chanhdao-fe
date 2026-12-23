import { createReadingBook } from '../reading-book'
import loiDauSach from './mo-dau/loi-dau-sach'
import luocKhao from './mo-dau/luoc-khao'
import giangDeKinh from './mo-dau/giang-de-kinh'
import doan1PhapHoiNhanDo from './giang-giai/doan-1-phap-hoi-nhan-do'
import doan2ThienHienKhaiThinh from './giang-giai/doan-2-thien-hien-khai-thinh'
import doan3DaiThuaChanhTong from './giang-giai/doan-3-dai-thua-chanh-tong'
import doan4DieuHanhVoTru from './giang-giai/doan-4-dieu-hanh-vo-tru'
import doan5NhuLyThatKien from './giang-giai/doan-5-nhu-ly-that-kien'
import doan6ChanhTinHiHuu from './giang-giai/doan-6-chanh-tin-hi-huu'
import doan7VoDacVoThuyet from './giang-giai/doan-7-vo-dac-vo-thuyet'
import doan8YPhapXuatSanh from './giang-giai/doan-8-y-phap-xuat-sanh'
import doan9NhatTuongVoTuong from './giang-giai/doan-9-nhat-tuong-vo-tuong'
import doan10TrangNghiemTinhDo from './giang-giai/doan-10-trang-nghiem-tinh-do'
import doan11VoViPhuocThang from './giang-giai/doan-11-vo-vi-phuoc-thang'
import doan12TonTrongChanhGiao from './giang-giai/doan-12-ton-trong-chanh-giao'
import doan13NhuPhapThoTri from './giang-giai/doan-13-nhu-phap-tho-tri'
import doan14LyTuongTichDiet from './giang-giai/doan-14-ly-tuong-tich-diet'
import doan15TriKinhCongDuc from './giang-giai/doan-15-tri-kinh-cong-duc'
import doan16NangTinhNghiepChuong from './giang-giai/doan-16-nang-tinh-nghiep-chuong'
import doan17CuuKinhVoNga from './giang-giai/doan-17-cuu-kinh-vo-nga'
import doan18NhatTheDongQuan from './giang-giai/doan-18-nhat-the-dong-quan'
import doan19PhapGioiThongHoa from './giang-giai/doan-19-phap-gioi-thong-hoa'
import doan20LySacLyTuong from './giang-giai/doan-20-ly-sac-ly-tuong'
import doan21PhiThuyetSoThuyet from './giang-giai/doan-21-phi-thuyet-so-thuyet'
import doan22VoPhapKhaDac from './giang-giai/doan-22-vo-phap-kha-dac'
import doan23TinhTamHanhThien from './giang-giai/doan-23-tinh-tam-hanh-thien'
import doan24PhuocTriVoTi from './giang-giai/doan-24-phuoc-tri-vo-ti'
import doan25HoaVoSoHoa from './giang-giai/doan-25-hoa-vo-so-hoa'
import doan26PhapThanPhiTuong from './giang-giai/doan-26-phap-than-phi-tuong'
import doan27VoDoanVoDiet from './giang-giai/doan-27-vo-doan-vo-diet'
import doan28BatThoBatTham from './giang-giai/doan-28-bat-tho-bat-tham'
import doan29UyNghiTichTinh from './giang-giai/doan-29-uy-nghi-tich-tinh'
import doan30NhatHiepTuongLy from './giang-giai/doan-30-nhat-hiep-tuong-ly'
import doan31TriKienBatSanh from './giang-giai/doan-31-tri-kien-bat-sanh'
import doan32UngHoaPhiChan from './giang-giai/doan-32-ung-hoa-phi-chan'
import tomTat from './giang-giai/tom-tat'

export default createReadingBook(
  {
    slug: 'kinh-kim-cang-giang-giai-thanh-tu',
    title: 'Kinh Kim Cang Giảng Giải',
    excerpt: 'Hòa thượng Thích Thanh Từ giảng Kinh Kim Cang theo 32 đoạn, mỗi đoạn có âm Hán Việt, dịch nghĩa và lời giảng; mở đầu bằng phần lược khảo, giảng đề kinh và kết bằng phần tóm tắt.',
    description: 'Hòa thượng Thích Thanh Từ giảng Kinh Kim Cang theo 32 đoạn, mỗi đoạn có âm Hán Việt, dịch nghĩa và lời giảng; mở đầu bằng phần lược khảo, giảng đề kinh và kết bằng phần tóm tắt.',
    thumbnail: '/images/courses/kinh-kim-cang-giang-giai-thanh-tu.jpg',
    instructor: 'Hòa thượng Thích Thanh Từ',
    tags: ['kinh-kim-cang', 'bat-nha'],
  },
  [
    {
      slug: 'mo-dau',
      title: 'Mở đầu',
      chapters: [
        loiDauSach,
        luocKhao,
        giangDeKinh,
      ],
    },
    {
      slug: 'giang-giai',
      title: 'Giảng giải',
      chapters: [
        doan1PhapHoiNhanDo,
        doan2ThienHienKhaiThinh,
        doan3DaiThuaChanhTong,
        doan4DieuHanhVoTru,
        doan5NhuLyThatKien,
        doan6ChanhTinHiHuu,
        doan7VoDacVoThuyet,
        doan8YPhapXuatSanh,
        doan9NhatTuongVoTuong,
        doan10TrangNghiemTinhDo,
        doan11VoViPhuocThang,
        doan12TonTrongChanhGiao,
        doan13NhuPhapThoTri,
        doan14LyTuongTichDiet,
        doan15TriKinhCongDuc,
        doan16NangTinhNghiepChuong,
        doan17CuuKinhVoNga,
        doan18NhatTheDongQuan,
        doan19PhapGioiThongHoa,
        doan20LySacLyTuong,
        doan21PhiThuyetSoThuyet,
        doan22VoPhapKhaDac,
        doan23TinhTamHanhThien,
        doan24PhuocTriVoTi,
        doan25HoaVoSoHoa,
        doan26PhapThanPhiTuong,
        doan27VoDoanVoDiet,
        doan28BatThoBatTham,
        doan29UyNghiTichTinh,
        doan30NhatHiepTuongLy,
        doan31TriKienBatSanh,
        doan32UngHoaPhiChan,
        tomTat,
      ],
    },
  ],
)
