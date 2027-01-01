import { createReadingBook } from '../reading-book'
import loiDan from './phan-mo-dau/loi-dan'
import phanKhaiKinh from './phan-mo-dau/phan-khai-kinh'
import phanQuyKinh from './phan-mo-dau/phan-quy-kinh'
import phanXuongThoiGian from './phan-mo-dau/phan-xuong-thoi-gian'
import phanKhuyenTan from './phan-mo-dau/phan-khuyen-tan'
import ducPhatLoXaNa from './nguyen-van-cua-kinh/duc-phat-lo-xa-na'
import ducPhatThichCaMauNi from './nguyen-van-cua-kinh/duc-phat-thich-ca-mau-ni'
import ducPhatKietBoTatGioi from './nguyen-van-cua-kinh/duc-phat-kiet-bo-tat-gioi'
import muoiGioiTrong from './muoi-gioi-trong/muoi-gioi-trong'
import c1GioiSatSanh from './muoi-gioi-trong/1-gioi-sat-sanh'
import c2GioiTromCuop from './muoi-gioi-trong/2-gioi-trom-cuop'
import c3GioiDam from './muoi-gioi-trong/3-gioi-dam'
import c4GioiVongNgu from './muoi-gioi-trong/4-gioi-vong-ngu'
import c5GioiBanRuou from './muoi-gioi-trong/5-gioi-ban-ruou'
import c6GioiRaoLoiCuaTuChung from './muoi-gioi-trong/6-gioi-rao-loi-cua-tu-chung'
import c7GioiTuKhenMinhCheNguoi from './muoi-gioi-trong/7-gioi-tu-khen-minh-che-nguoi'
import c8GioiBonSenThemMangDuoi from './muoi-gioi-trong/8-gioi-bon-sen-them-mang-duoi'
import c9GioiGianHonKhongNguoi from './muoi-gioi-trong/9-gioi-gian-hon-khong-nguoi'
import c10GioiHuyBangTamBao from './muoi-gioi-trong/10-gioi-huy-bang-tam-bao'
import ducPhatKetRan from './muoi-gioi-trong/duc-phat-ket-ran'
import c1GioiKhongKinhThayBan from './bon-muoi-tam-dieu-gioi-khinh/1-gioi-khong-kinh-thay-ban'
import c2GioiUongRuou from './bon-muoi-tam-dieu-gioi-khinh/2-gioi-uong-ruou'
import c3GioiAnThit from './bon-muoi-tam-dieu-gioi-khinh/3-gioi-an-thit'
import c4GioiAnNguTan from './bon-muoi-tam-dieu-gioi-khinh/4-gioi-an-ngu-tan'
import c5GioiKhongDayNguoiSamHoi from './bon-muoi-tam-dieu-gioi-khinh/5-gioi-khong-day-nguoi-sam-hoi'
import c6GioiKhongCungDuongThinhPhap from './bon-muoi-tam-dieu-gioi-khinh/6-gioi-khong-cung-duong-thinh-phap'
import c7GioiKhongDiNghePhap from './bon-muoi-tam-dieu-gioi-khinh/7-gioi-khong-di-nghe-phap'
import c8GioiCoTamTraiBoDaiThua from './bon-muoi-tam-dieu-gioi-khinh/8-gioi-co-tam-trai-bo-dai-thua'
import c9GioiKhongKhanBinh from './bon-muoi-tam-dieu-gioi-khinh/9-gioi-khong-khan-binh'
import c10GioiChuaKhiCuSatSanh from './bon-muoi-tam-dieu-gioi-khinh/10-gioi-chua-khi-cu-sat-sanh'
import c11GioiDiSu from './bon-muoi-tam-dieu-gioi-khinh/11-gioi-di-su'
import c12GioiBuonBanPhiPhap from './bon-muoi-tam-dieu-gioi-khinh/12-gioi-buon-ban-phi-phap'
import c13GioiHuyBang from './bon-muoi-tam-dieu-gioi-khinh/13-gioi-huy-bang'
import c14GioiPhongHoa from './bon-muoi-tam-dieu-gioi-khinh/14-gioi-phong-hoa'
import c15GioiDayGiaoLyNgoaiDaiThua from './bon-muoi-tam-dieu-gioi-khinh/15-gioi-day-giao-ly-ngoai-dai-thua'
import c16GioiViLoiMaGiangPhapLonLao from './bon-muoi-tam-dieu-gioi-khinh/16-gioi-vi-loi-ma-giang-phap-lon-lao'
import c17GioiCayTheLucQuyenToi from './bon-muoi-tam-dieu-gioi-khinh/17-gioi-cay-the-luc-quyen-toi'
import c18GioiKhongThongHieuMaLamThayTruyenGioi from './bon-muoi-tam-dieu-gioi-khinh/18-gioi-khong-thong-hieu-ma-lam-thay-truyen-gioi'
import c19GioiLuongThiet from './bon-muoi-tam-dieu-gioi-khinh/19-gioi-luong-thiet'
import c20GioiKhongPhongSanh from './bon-muoi-tam-dieu-gioi-khinh/20-gioi-khong-phong-sanh'
import c21GioiDemSanBaoSanDemDanhTraDanh from './bon-muoi-tam-dieu-gioi-khinh/21-gioi-dem-san-bao-san-dem-danh-tra-danh'
import c22GioiKieuManKhongThinhPhap from './bon-muoi-tam-dieu-gioi-khinh/22-gioi-kieu-man-khong-thinh-phap'
import c23GioiKhinhNgaoKhongTanTamDay from './bon-muoi-tam-dieu-gioi-khinh/23-gioi-khinh-ngao-khong-tan-tam-day'
import c24GioiKhongTapHocDaiThua from './bon-muoi-tam-dieu-gioi-khinh/24-gioi-khong-tap-hoc-dai-thua'
import c25GioiTriChungVungVe from './bon-muoi-tam-dieu-gioi-khinh/25-gioi-tri-chung-vung-ve'
import c26GioiRiengThoLoiDuong from './bon-muoi-tam-dieu-gioi-khinh/26-gioi-rieng-tho-loi-duong'
import c27GioiThoBietThinh from './bon-muoi-tam-dieu-gioi-khinh/27-gioi-tho-biet-thinh'
import c28GioiBietThinhTang from './bon-muoi-tam-dieu-gioi-khinh/28-gioi-biet-thinh-tang'
import c29GioiTaMangNuoiSong from './bon-muoi-tam-dieu-gioi-khinh/29-gioi-ta-mang-nuoi-song'
import c30GioiQuanLyChoBachY from './bon-muoi-tam-dieu-gioi-khinh/30-gioi-quan-ly-cho-bach-y'
import c31GioiKhongMuaChuoc from './bon-muoi-tam-dieu-gioi-khinh/31-gioi-khong-mua-chuoc'
import c32GioiTonHaiChungSanh from './bon-muoi-tam-dieu-gioi-khinh/32-gioi-ton-hai-chung-sanh'
import c33GioiTaNghiepGiacQuan from './bon-muoi-tam-dieu-gioi-khinh/33-gioi-ta-nghiep-giac-quan'
import c34GioiTamBoBoDeTam from './bon-muoi-tam-dieu-gioi-khinh/34-gioi-tam-bo-bo-de-tam'
import c35GioiKhongPhatNguyen from './bon-muoi-tam-dieu-gioi-khinh/35-gioi-khong-phat-nguyen'
import c36GioiKhongPhatThe from './bon-muoi-tam-dieu-gioi-khinh/36-gioi-khong-phat-the'
import c37GioiVaoChoHiemNan from './bon-muoi-tam-dieu-gioi-khinh/37-gioi-vao-cho-hiem-nan'
import c38GioiTraiThuTuTonTy from './bon-muoi-tam-dieu-gioi-khinh/38-gioi-trai-thu-tu-ton-ty'
import c39GioiKhongTuPhuocHue from './bon-muoi-tam-dieu-gioi-khinh/39-gioi-khong-tu-phuoc-hue'
import c40GioiKhongBinhDangTruyenGioi from './bon-muoi-tam-dieu-gioi-khinh/40-gioi-khong-binh-dang-truyen-gioi'
import c41GioiViLoiMaLamThay from './bon-muoi-tam-dieu-gioi-khinh/41-gioi-vi-loi-ma-lam-thay'
import c42GioiViNguoiAcGiangNoi from './bon-muoi-tam-dieu-gioi-khinh/42-gioi-vi-nguoi-ac-giang-noi'
import c43GioiCoMongTamPhamGioi from './bon-muoi-tam-dieu-gioi-khinh/43-gioi-co-mong-tam-pham-gioi'
import c44GioiKhongCungDuongKinhLuat from './bon-muoi-tam-dieu-gioi-khinh/44-gioi-khong-cung-duong-kinh-luat'
import c45GioiKhongGiaoHoaChungSanh from './bon-muoi-tam-dieu-gioi-khinh/45-gioi-khong-giao-hoa-chung-sanh'
import c46GioiThuyetPhapKhongDungPhap from './bon-muoi-tam-dieu-gioi-khinh/46-gioi-thuyet-phap-khong-dung-phap'
import c47GioiCheHanPhiPhap from './bon-muoi-tam-dieu-gioi-khinh/47-gioi-che-han-phi-phap'
import c48GioiPhaDietPhatPhap from './bon-muoi-tam-dieu-gioi-khinh/48-gioi-pha-diet-phat-phap'
import tongKet from './tong-ket/tong-ket'
import luuThong from './tong-ket/luu-thong'
import keKhenTangPhapGioi from './tong-ket/ke-khen-tang-phap-gioi'

export default createReadingBook(
  {
    slug: 'kinh-pham-vong-bo-tat-gioi-giang-giai',
    title: 'Kinh Phạm Võng Bồ Tát Giới Giảng Giải',
    excerpt: 'Hòa thượng giảng từng giới trong mười giới trọng và bốn mươi tám giới khinh của Bồ tát.',
    description: 'Lời giảng của Hòa thượng Thích Trí Tịnh về giới Bồ tát trong kinh Phạm Võng: lời dẫn, phần mở đầu, từng giới trọng, giới khinh và phần tổng kết. Trích từ Trí Tịnh Toàn Tập.',
    thumbnail: '/images/courses/kinh-pham-vong-bo-tat-gioi-giang-giai.jpg',
    instructor: 'Hòa thượng Thích Trí Tịnh',
    tags: ['luat', 'bo-tat-gioi', 'thich-tri-tinh', 'tri-tinh-toan-tap'],
    createdAt: '2027-01-01',
  },
  [
    {
      slug: 'phan-mo-dau',
      title: 'Phần mở đầu',
      chapters: [loiDan, phanKhaiKinh, phanQuyKinh, phanXuongThoiGian, phanKhuyenTan],
    },
    {
      slug: 'nguyen-van-cua-kinh',
      title: 'Nguyên văn của kinh',
      chapters: [ducPhatLoXaNa, ducPhatThichCaMauNi, ducPhatKietBoTatGioi],
    },
    {
      slug: 'muoi-gioi-trong',
      title: 'Mười giới trọng',
      chapters: [muoiGioiTrong, c1GioiSatSanh, c2GioiTromCuop, c3GioiDam, c4GioiVongNgu, c5GioiBanRuou, c6GioiRaoLoiCuaTuChung, c7GioiTuKhenMinhCheNguoi, c8GioiBonSenThemMangDuoi, c9GioiGianHonKhongNguoi, c10GioiHuyBangTamBao, ducPhatKetRan],
    },
    {
      slug: 'bon-muoi-tam-dieu-gioi-khinh',
      title: 'Bốn mươi tám điều giới khinh',
      chapters: [c1GioiKhongKinhThayBan, c2GioiUongRuou, c3GioiAnThit, c4GioiAnNguTan, c5GioiKhongDayNguoiSamHoi, c6GioiKhongCungDuongThinhPhap, c7GioiKhongDiNghePhap, c8GioiCoTamTraiBoDaiThua, c9GioiKhongKhanBinh, c10GioiChuaKhiCuSatSanh, c11GioiDiSu, c12GioiBuonBanPhiPhap, c13GioiHuyBang, c14GioiPhongHoa, c15GioiDayGiaoLyNgoaiDaiThua, c16GioiViLoiMaGiangPhapLonLao, c17GioiCayTheLucQuyenToi, c18GioiKhongThongHieuMaLamThayTruyenGioi, c19GioiLuongThiet, c20GioiKhongPhongSanh, c21GioiDemSanBaoSanDemDanhTraDanh, c22GioiKieuManKhongThinhPhap, c23GioiKhinhNgaoKhongTanTamDay, c24GioiKhongTapHocDaiThua, c25GioiTriChungVungVe, c26GioiRiengThoLoiDuong, c27GioiThoBietThinh, c28GioiBietThinhTang, c29GioiTaMangNuoiSong, c30GioiQuanLyChoBachY, c31GioiKhongMuaChuoc, c32GioiTonHaiChungSanh, c33GioiTaNghiepGiacQuan, c34GioiTamBoBoDeTam, c35GioiKhongPhatNguyen, c36GioiKhongPhatThe, c37GioiVaoChoHiemNan, c38GioiTraiThuTuTonTy, c39GioiKhongTuPhuocHue, c40GioiKhongBinhDangTruyenGioi, c41GioiViLoiMaLamThay, c42GioiViNguoiAcGiangNoi, c43GioiCoMongTamPhamGioi, c44GioiKhongCungDuongKinhLuat, c45GioiKhongGiaoHoaChungSanh, c46GioiThuyetPhapKhongDungPhap, c47GioiCheHanPhiPhap, c48GioiPhaDietPhatPhap],
    },
    {
      slug: 'tong-ket',
      title: 'Tổng kết',
      chapters: [tongKet, luuThong, keKhenTangPhapGioi],
    },
  ],
)
