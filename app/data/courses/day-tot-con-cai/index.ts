import { createReadingBook } from '../reading-book'
import loiNgo from './loi-dau/loi-ngo'
import anQuangDaiSuGiaDinhGiaoDucPhapNgu from './loi-dau/an-quang-dai-su-gia-dinh-giao-duc-phap-ngu'
import thayLoiTuaLuanVeGiaoDucGiaDinh from './loi-dau/thay-loi-tua-luan-ve-giao-duc-gia-dinh'
import deHieuGiaoDucGiaDinh from './tong-luan/de-hieu-giao-duc-gia-dinh'
import neuToYNghiaGiaoDucTrongGiaDinhLaCanBanKhienCho from './tong-luan/neu-to-y-nghia-giao-duc-trong-gia-dinh-la-can-ban-khien-cho'
import banVeNhanQuaBaoUngVaSuGiaoDucTrongGiaDinh from './tong-luan/ban-ve-nhan-qua-bao-ung-va-su-giao-duc-trong-gia-dinh'
import loiTuaChoSachGiaDinhBaoGiam from './tong-luan/loi-tua-cho-sach-gia-dinh-bao-giam'
import deTuChoSachAnQuangPhapSuGiaNgonLuc from './tong-luan/de-tu-cho-sach-an-quang-phap-su-gia-ngon-luc'
import deTuChoSachAmChatVanDoChung from './tong-luan/de-tu-cho-sach-am-chat-van-do-chung'
import loiTuaSachGiaoHoiThienThuyet from './tong-luan/loi-tua-sach-giao-hoi-thien-thuyet'
import loiTuaChoSachPhatHocCuuKiepBien from './tong-luan/loi-tua-cho-sach-phat-hoc-cuu-kiep-bien'
import loiTuaNeuDuyenKhoiInCuonKhuePhamTheoLoiThachBan from './tong-luan/loi-tua-neu-duyen-khoi-in-cuon-khue-pham-theo-loi-thach-ban'
import loiTuaSachNhanQuaLuc from './tong-luan/loi-tua-sach-nhan-qua-luc'
import loiTuaChoBaiVanQuoTrachTaThuyetTuDoKetHon from './tong-luan/loi-tua-cho-bai-van-quo-trach-ta-thuyet-tu-do-ket-hon'
import anQuangDaiSuDucDucKhaiMong from './tong-luan/an-quang-dai-su-duc-duc-khai-mong'
import iDeXuongGiaoDucGiaDinhVaNhanQuaBaoUng from './yeu-luan/i-de-xuong-giao-duc-gia-dinh-va-nhan-qua-bao-ung'
import iiSuGiaoDucCuaNguoiMeLaCoiGocThaiBinh from './yeu-luan/ii-su-giao-duc-cua-nguoi-me-la-coi-goc-thai-binh'
import iiiDatViecGiaoDucConGaiLenViTriHangDau from './yeu-luan/iii-dat-viec-giao-duc-con-gai-len-vi-tri-hang-dau'
import ivNguoiNuGiupChongDayConQuyenNayCucLon from './yeu-luan/iv-nguoi-nu-giup-chong-day-con-quyen-nay-cuc-lon'
import vNhungDieuQuanTrongMaNguoiPhuNuCanBiet from './yeu-luan/v-nhung-dieu-quan-trong-ma-nguoi-phu-nu-can-biet'
import deHanhGiaoDucGiaDinh from './thai-giao/de-hanh-giao-duc-gia-dinh'
import soLeNiemQuanTheAmBoTatCauCon from './thai-giao/so-le-niem-quan-the-am-bo-tat-cau-con'
import iBaDieuTrongYeuDeCauCon from './thai-giao/i-ba-dieu-trong-yeu-de-cau-con'
import iiGhiThemNhungChuyenCamKyDeTranhHoaHai from './thai-giao/ii-ghi-them-nhung-chuyen-cam-ky-de-tranh-hoa-hai'
import iiiDuongThaiBangCachTuyetDucDayLaYNghiaBacNhat from './thai-giao/iii-duong-thai-bang-cach-tuyet-duc-day-la-y-nghia-bac-nhat'
import hauThaiGiaoGiaoDucThoiKySauSinh from './hau-thai-giao/hau-thai-giao-giao-duc-thoi-ky-sau-sinh'
import iKhiConVuaBatDauHieuBiet from './hau-thai-giao/i-khi-con-vua-bat-dau-hieu-biet'
import iiKhiConLonHonMotChut from './hau-thai-giao/ii-khi-con-lon-hon-mot-chut'
import iiiKhiConDaHieuChuyenDoi from './hau-thai-giao/iii-khi-con-da-hieu-chuyen-doi'
import ivKhiConDenTuoiThanhGiaLapThat from './hau-thai-giao/iv-khi-con-den-tuoi-thanh-gia-lap-that'
import c1NenDungTinhVaLyMotCachKheoLeo from './xu-su-trong-gia-dinh/1-nen-dung-tinh-va-ly-mot-cach-kheo-leo'
import c2BuongCaiTamTaNguoiXuong from './xu-su-trong-gia-dinh/2-buong-cai-tam-ta-nguoi-xuong'
import c3DungOmLongRiengTuIchKy from './xu-su-trong-gia-dinh/3-dung-om-long-rieng-tu-ich-ky'
import c4NheNhangUyenChuyenKhuyenHoaNguoiNha from './xu-su-trong-gia-dinh/4-nhe-nhang-uyen-chuyen-khuyen-hoa-nguoi-nha'
import c5KhongSanhDuocConCoNhienChangPhaiLaBatHieu from './xu-su-trong-gia-dinh/5-khong-sanh-duoc-con-co-nhien-chang-phai-la-bat-hieu'
import c6NguoiConHieuCanChuTrongVaoChuyenKiengDamGioiSat from './xu-su-trong-gia-dinh/6-nguoi-con-hieu-can-chu-trong-vao-chuyen-kieng-dam-gioi-sat'
import c7HieuRoNhanDuyenTrongGiaDinhHongCoPhuongCachTot from './xu-su-trong-gia-dinh/7-hieu-ro-nhan-duyen-trong-gia-dinh-hong-co-phuong-cach-tot'
import phapNguChung from './xu-su-trong-gia-dinh/phap-ngu-chung'
import c1CongDucInTaoKinhTuong from './phu-luc/1-cong-duc-in-tao-kinh-tuong'
import c2CoHoiInTaoKinhTuongTrongGiaDinhNenTanLucLam from './phu-luc/2-co-hoi-in-tao-kinh-tuong-trong-gia-dinh-nen-tan-luc-lam'
import c3PhuongPhapInTaoKinhTuong from './phu-luc/3-phuong-phap-in-tao-kinh-tuong'
import c4DangThucVanPhatNguyen from './phu-luc/4-dang-thuc-van-phat-nguyen'
import c5LucChepLucVeNenChuY from './phu-luc/5-luc-chep-luc-ve-nen-chu-y'
import c6KetLuan from './phu-luc/6-ket-luan'

export default createReadingBook(
  {
    slug: 'day-tot-con-cai',
    title: 'Dạy Tốt Con Cái',
    excerpt: 'Lời dạy của Ấn Quang Đại Sư về giáo dục gia đình: thai giáo, dạy con từ thuở nhỏ và cách xử sự trong nhà.',
    description: 'Dạy Tốt Con Cái (Ấn Quang Đại Sư Gia Đình Giáo Dục Pháp Ngữ) tổng hợp những lời khai thị của Ấn Quang Đại Sư về việc giáo dục trong gia đình, trích từ các bộ Văn Sao, Gia Ngôn Lục và pháp ngữ tại pháp hội Hộ Quốc Tức Tai. Sách gồm hai phần: để hiểu và để hành giáo dục gia đình, từ thai giáo đến khi con thành gia lập thất, cùng phụ lục về công đức in tạo kinh tượng.\n\nThiện Tương Khuyến biên tập và chỉnh lý thành sách; Bửu Quang Tự đệ tử Như Hòa và Bửu Quang Tự đệ tử Liên Hương chuyển ngữ.',
    thumbnail: '/images/courses/day-tot-con-cai.jpg',
    instructor: 'Ấn Quang Đại Sư',
    tags: ['an-quang-dai-su', 'giao-duc-gia-dinh'],
    createdAt: '2026-12-30',
  },
  [
    {
      slug: 'loi-dau',
      title: 'Lời đầu sách',
      chapters: [loiNgo, anQuangDaiSuGiaDinhGiaoDucPhapNgu, thayLoiTuaLuanVeGiaoDucGiaDinh],
    },
    {
      slug: 'tong-luan',
      title: 'Để hiểu giáo dục gia đình – Tổng luận',
      chapters: [deHieuGiaoDucGiaDinh, neuToYNghiaGiaoDucTrongGiaDinhLaCanBanKhienCho, banVeNhanQuaBaoUngVaSuGiaoDucTrongGiaDinh, loiTuaChoSachGiaDinhBaoGiam, deTuChoSachAnQuangPhapSuGiaNgonLuc, deTuChoSachAmChatVanDoChung, loiTuaSachGiaoHoiThienThuyet, loiTuaChoSachPhatHocCuuKiepBien, loiTuaNeuDuyenKhoiInCuonKhuePhamTheoLoiThachBan, loiTuaSachNhanQuaLuc, loiTuaChoBaiVanQuoTrachTaThuyetTuDoKetHon, anQuangDaiSuDucDucKhaiMong],
    },
    {
      slug: 'yeu-luan',
      title: 'Để hiểu giáo dục gia đình – Yếu luận',
      chapters: [iDeXuongGiaoDucGiaDinhVaNhanQuaBaoUng, iiSuGiaoDucCuaNguoiMeLaCoiGocThaiBinh, iiiDatViecGiaoDucConGaiLenViTriHangDau, ivNguoiNuGiupChongDayConQuyenNayCucLon, vNhungDieuQuanTrongMaNguoiPhuNuCanBiet],
    },
    {
      slug: 'thai-giao',
      title: 'Để hành giáo dục gia đình – Thai giáo',
      chapters: [deHanhGiaoDucGiaDinh, soLeNiemQuanTheAmBoTatCauCon, iBaDieuTrongYeuDeCauCon, iiGhiThemNhungChuyenCamKyDeTranhHoaHai, iiiDuongThaiBangCachTuyetDucDayLaYNghiaBacNhat],
    },
    {
      slug: 'hau-thai-giao',
      title: 'Hậu thai giáo',
      chapters: [hauThaiGiaoGiaoDucThoiKySauSinh, iKhiConVuaBatDauHieuBiet, iiKhiConLonHonMotChut, iiiKhiConDaHieuChuyenDoi, ivKhiConDenTuoiThanhGiaLapThat],
    },
    {
      slug: 'xu-su-trong-gia-dinh',
      title: 'Vài điểm then chốt về việc xử sự trong gia đình',
      chapters: [c1NenDungTinhVaLyMotCachKheoLeo, c2BuongCaiTamTaNguoiXuong, c3DungOmLongRiengTuIchKy, c4NheNhangUyenChuyenKhuyenHoaNguoiNha, c5KhongSanhDuocConCoNhienChangPhaiLaBatHieu, c6NguoiConHieuCanChuTrongVaoChuyenKiengDamGioiSat, c7HieuRoNhanDuyenTrongGiaDinhHongCoPhuongCachTot, phapNguChung],
    },
    {
      slug: 'phu-luc',
      title: 'Phụ lục: Công đức in tạo kinh tượng',
      chapters: [c1CongDucInTaoKinhTuong, c2CoHoiInTaoKinhTuongTrongGiaDinhNenTanLucLam, c3PhuongPhapInTaoKinhTuong, c4DangThucVanPhatNguyen, c5LucChepLucVeNenChuY, c6KetLuan],
    },
  ],
)
