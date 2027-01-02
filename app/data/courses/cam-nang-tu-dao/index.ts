import { createReadingBook } from '../reading-book'
import danNhap from './mo-dau/dan-nhap'
import tieuSuHoaThuongQuangKham from './mo-dau/tieu-su-hoa-thuong-quang-kham'
import c1TuHanhTimLaiBanLaiDienMuc from './chuong-i-tu-hanh/1-tu-hanh-tim-lai-ban-lai-dien-muc'
import c2CucDaCotChanNguoiTu from './chuong-i-tu-hanh/2-cuc-da-cot-chan-nguoi-tu'
import c3NeoChanhDeTuHanh from './chuong-i-tu-hanh/3-neo-chanh-de-tu-hanh'
import c4BanSacCuaViecTu from './chuong-i-tu-hanh/4-ban-sac-cua-viec-tu'
import c1VungLongTinTuKhoHanh from './chuong-ii-kho-hanh/1-vung-long-tin-tu-kho-hanh'
import c2LamSaoTuKhoHanh from './chuong-ii-kho-hanh/2-lam-sao-tu-kho-hanh'
import c3BuongXaTuiDaThoiNay from './chuong-ii-kho-hanh/3-buong-xa-tui-da-thoi-nay'
import c1HieuBietLapHanh from './chuong-iii-ro-nghia/1-hieu-biet-lap-hanh'
import c2CongPhuKhuyaVaToi from './chuong-iii-ro-nghia/2-cong-phu-khuya-va-toi'
import c3GoChuong from './chuong-iii-ro-nghia/3-go-chuong'
import c1TayPhuongCoPhatHieuADiDa from './chuong-iv-phap-mon-tinh-do/1-tay-phuong-co-phat-hieu-a-di-da'
import c2NiemPhat from './chuong-iv-phap-mon-tinh-do/2-niem-phat'
import c3NiemPhatCoTheThayPhatKhong from './chuong-iv-phap-mon-tinh-do/3-niem-phat-co-the-thay-phat-khong'
import c4ThayQuangHoaToiThamPhong from './chuong-iv-phap-mon-tinh-do/4-thay-quang-hoa-toi-tham-phong'
import c1ThangThan from './chuong-v-viec-lam-ba-la-mat/1-thang-than'
import c2NhanNai from './chuong-v-viec-lam-ba-la-mat/2-nhan-nai'
import c3KheoLeo from './chuong-v-viec-lam-ba-la-mat/3-kheo-leo'
import c1XuatGiaDeLamGi from './chuong-vi-hanh-xuat-gia/1-xuat-gia-de-lam-gi'
import c2ConDuongSieuThoatCuaNguoiTu from './chuong-vi-hanh-xuat-gia/2-con-duong-sieu-thoat-cua-nguoi-tu'
import c3TuDo from './chuong-vi-hanh-xuat-gia/3-tu-do'
import c4DoNguoi from './chuong-vi-hanh-xuat-gia/4-do-nguoi'
import c5DiemTotCuaViecTu from './chuong-vi-hanh-xuat-gia/5-diem-tot-cua-viec-tu'
import c6DaoCaoMotTacMaCaoMotThuoc from './chuong-vi-hanh-xuat-gia/6-dao-cao-mot-tac-ma-cao-mot-thuoc'
import c7NiChung from './chuong-vi-hanh-xuat-gia/7-ni-chung'
import c1TaiGia from './chuong-vii-xuat-gia-va-tai-gia/1-tai-gia'
import c2XuatGiaBaoDenBonAnLon from './chuong-vii-xuat-gia-va-tai-gia/2-xuat-gia-bao-den-bon-an-lon'
import c3ODoiVaDiTu from './chuong-vii-xuat-gia-va-tai-gia/3-o-doi-va-di-tu'
import c1TamChungSanh from './chuong-viii-canh-gioi-cua-chung-sanh/1-tam-chung-sanh'
import c2ThoiQuenTapKhi from './chuong-viii-canh-gioi-cua-chung-sanh/2-thoi-quen-tap-khi'
import c3DanhLoiVaChamChap from './chuong-viii-canh-gioi-cua-chung-sanh/3-danh-loi-va-cham-chap'
import c1NhanQua from './chuong-ix-nhan-qua-va-sam-hoi/1-nhan-qua'
import c2SamHoi from './chuong-ix-nhan-qua-va-sam-hoi/2-sam-hoi'
import c1ThoiDaiDaThayDoiRoi from './chuong-x-loi-cuoi/1-thoi-dai-da-thay-doi-roi'
import c2KhaiThiNgoNhap from './chuong-x-loi-cuoi/2-khai-thi-ngo-nhap'
import c3PhapNgu from './chuong-x-loi-cuoi/3-phap-ngu'
import c4LoiCuaThayTruyenVan from './chuong-x-loi-cuoi/4-loi-cua-thay-truyen-van'

export default createReadingBook(
  {
    slug: 'cam-nang-tu-dao',
    title: 'Cẩm Nang Tu Đạo',
    excerpt: 'Lời khai thị ngắn gọn, thiết thực của Hòa thượng Quảng Khâm cho người quyết tâm tu hành.',
    description: 'Tập cẩm nang đúc kết lời dạy của Hòa thượng Quảng Khâm (1892–1986): tiểu sử Ngài và mười chương khai thị về khổ hạnh, pháp môn Tịnh Độ, hạnh xuất gia, đời sống tại gia, nhân quả và sám hối.',
    thumbnail: '/images/courses/cam-nang-tu-dao.jpg',
    instructor: 'Hòa thượng Quảng Khâm',
    tags: ['tu-tap', 'tinh-do', 'quang-kham'],
    createdAt: '2027-01-03',
  },
  [
    {
      slug: 'mo-dau',
      title: 'Mở đầu',
      chapters: [danNhap, tieuSuHoaThuongQuangKham],
    },
    {
      slug: 'chuong-i-tu-hanh',
      title: 'Chương I: Tu Hành',
      chapters: [c1TuHanhTimLaiBanLaiDienMuc, c2CucDaCotChanNguoiTu, c3NeoChanhDeTuHanh, c4BanSacCuaViecTu],
    },
    {
      slug: 'chuong-ii-kho-hanh',
      title: 'Chương II: Khổ Hạnh',
      chapters: [c1VungLongTinTuKhoHanh, c2LamSaoTuKhoHanh, c3BuongXaTuiDaThoiNay],
    },
    {
      slug: 'chuong-iii-ro-nghia',
      title: 'Chương III: Rõ Nghĩa',
      chapters: [c1HieuBietLapHanh, c2CongPhuKhuyaVaToi, c3GoChuong],
    },
    {
      slug: 'chuong-iv-phap-mon-tinh-do',
      title: 'Chương IV: Pháp Môn Tịnh Độ',
      chapters: [c1TayPhuongCoPhatHieuADiDa, c2NiemPhat, c3NiemPhatCoTheThayPhatKhong, c4ThayQuangHoaToiThamPhong],
    },
    {
      slug: 'chuong-v-viec-lam-ba-la-mat',
      title: 'Chương V: Việc Làm Ba-La-Mật',
      chapters: [c1ThangThan, c2NhanNai, c3KheoLeo],
    },
    {
      slug: 'chuong-vi-hanh-xuat-gia',
      title: 'Chương VI: Hạnh Xuất Gia',
      chapters: [c1XuatGiaDeLamGi, c2ConDuongSieuThoatCuaNguoiTu, c3TuDo, c4DoNguoi, c5DiemTotCuaViecTu, c6DaoCaoMotTacMaCaoMotThuoc, c7NiChung],
    },
    {
      slug: 'chuong-vii-xuat-gia-va-tai-gia',
      title: 'Chương VII: Xuất gia và Tại gia',
      chapters: [c1TaiGia, c2XuatGiaBaoDenBonAnLon, c3ODoiVaDiTu],
    },
    {
      slug: 'chuong-viii-canh-gioi-cua-chung-sanh',
      title: 'Chương VIII: Cảnh Giới Của Chúng Sanh',
      chapters: [c1TamChungSanh, c2ThoiQuenTapKhi, c3DanhLoiVaChamChap],
    },
    {
      slug: 'chuong-ix-nhan-qua-va-sam-hoi',
      title: 'Chương IX: Nhân Quả và Sám Hối',
      chapters: [c1NhanQua, c2SamHoi],
    },
    {
      slug: 'chuong-x-loi-cuoi',
      title: 'Chương X: Lời Cuối',
      chapters: [c1ThoiDaiDaThayDoiRoi, c2KhaiThiNgoNhap, c3PhapNgu, c4LoiCuaThayTruyenVan],
    },
  ],
)
