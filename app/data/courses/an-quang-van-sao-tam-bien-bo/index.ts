import { createReadingBook } from '../reading-book'
import loiGioiThieuCuaHoangHoaXa from './loi-dau/loi-gioi-thieu-cua-hoang-hoa-xa'
import boKhuyetThuGoiPhatHocBaoQuanToaSoanBaoPhatHoc from './thu-tin/bo-khuyet-thu-goi-phat-hoc-bao-quan-toa-soan-bao-phat-hoc'
import thuGoiCuSiCaoHacNienThuThuNhat from './thu-tin/thu-goi-cu-si-cao-hac-nien-thu-thu-nhat'
import thuGoiCuSiCaoHacNienThuThuHai from './thu-tin/thu-goi-cu-si-cao-hac-nien-thu-thu-hai'
import thuGoiCuSiCaoHacNienThuThuBa from './thu-tin/thu-goi-cu-si-cao-hac-nien-thu-thu-ba'
import thuGoiCuSiCaoHacNienThuThuTu from './thu-tin/thu-goi-cu-si-cao-hac-nien-thu-thu-tu'
import thuGoiCuSiCaoHacNienThuThuNam from './thu-tin/thu-goi-cu-si-cao-hac-nien-thu-thu-nam'
import thuGoiCuSiCaoHacNienThuThuSau from './thu-tin/thu-goi-cu-si-cao-hac-nien-thu-thu-sau'
import thuGoiCuSiCaoHacNienThuThuBay from './thu-tin/thu-goi-cu-si-cao-hac-nien-thu-thu-bay'
import thuGoiCuSiCaoHacNienThuThuTam from './thu-tin/thu-goi-cu-si-cao-hac-nien-thu-thu-tam'
import thuGoiCuSiCaoHacNienThuThuChin from './thu-tin/thu-goi-cu-si-cao-hac-nien-thu-thu-chin'
import thuTraLoiPhapSuHoangNhat from './thu-tin/thu-tra-loi-phap-su-hoang-nhat'
import thuTraLoiDaiSuSieuNhat from './thu-tin/thu-tra-loi-dai-su-sieu-nhat'
import thuTraLoiThaySieuNhat from './thu-tin/thu-tra-loi-thay-sieu-nhat'
import thuTraLoiDaiSuTuHa from './thu-tin/thu-tra-loi-dai-su-tu-ha'
import thuTraLoiCuSiTuBinhHienThuThuNhat from './thu-tin/thu-tra-loi-cu-si-tu-binh-hien-thu-thu-nhat'
import thuTraLoiCuSiTuBinhHienThuThuHai from './thu-tin/thu-tra-loi-cu-si-tu-binh-hien-thu-thu-hai'
import thuTraLoiCuSiVanKhu from './thu-tin/thu-tra-loi-cu-si-van-khu'
import thuTraLoiCuSiThaiCatDuong from './thu-tin/thu-tra-loi-cu-si-thai-cat-duong'
import thuTraLoiCuSiPhatTam from './thu-tin/thu-tra-loi-cu-si-phat-tam'
import thuTraLoiCuSiVuongChungBang from './thu-tin/thu-tra-loi-cu-si-vuong-chung-bang'
import thuTraLoiCuSiHuaChiTinhThuThuNhat from './thu-tin/thu-tra-loi-cu-si-hua-chi-tinh-thu-thu-nhat'
import thuTraLoiCuSiHuaChiTinhThuThuHai from './thu-tin/thu-tra-loi-cu-si-hua-chi-tinh-thu-thu-hai'
import thuTraLoiCuSiGiangDichVienThuThuNhat from './thu-tin/thu-tra-loi-cu-si-giang-dich-vien-thu-thu-nhat'
import thuTraLoiCuSiGiangDichVienThuThuHai from './thu-tin/thu-tra-loi-cu-si-giang-dich-vien-thu-thu-hai'
import thuTraLoiCuSiGiangDichVienThuThuBa from './thu-tin/thu-tra-loi-cu-si-giang-dich-vien-thu-thu-ba'
import thuTraLoiCuSiGiangDichVienThuThuTu from './thu-tin/thu-tra-loi-cu-si-giang-dich-vien-thu-thu-tu'
import thuTraLoiCuSiGiangDichVienThuThuNam from './thu-tin/thu-tra-loi-cu-si-giang-dich-vien-thu-thu-nam'
import thuTraLoiCuSiGiangDichVienThuThuSau from './thu-tin/thu-tra-loi-cu-si-giang-dich-vien-thu-thu-sau'
import thuTraLoiCuSiGiangDichVienThuThuBay from './thu-tin/thu-tra-loi-cu-si-giang-dich-vien-thu-thu-bay'
import thuTraLoiCuSiGiangDichVienThuThuTam from './thu-tin/thu-tra-loi-cu-si-giang-dich-vien-thu-thu-tam'
import thuTraLoiCuSiGiangDichVienThuThuChin from './thu-tin/thu-tra-loi-cu-si-giang-dich-vien-thu-thu-chin'
import thuTraLoiCuSiOnQuangHy from './thu-tin/thu-tra-loi-cu-si-on-quang-hy'
import thuTraLoiCuSiBichVan from './thu-tin/thu-tra-loi-cu-si-bich-van'
import thuTraLoiCuSiLuuThoDan from './thu-tin/thu-tra-loi-cu-si-luu-tho-dan'
import thuGoiCuSiTrinhMinhChi from './thu-tin/thu-goi-cu-si-trinh-minh-chi'
import thuTraLoiCuSiTuUyNhuHoiVeSachTuTriLuc from './thu-tin/thu-tra-loi-cu-si-tu-uy-nhu-hoi-ve-sach-tu-tri-luc'
import thuTraLoiHaiViCuSiKhangKyDaoVaTrinhTuBinh from './thu-tin/thu-tra-loi-hai-vi-cu-si-khang-ky-dao-va-trinh-tu-binh'
import thuTraLoiCuSiKimHueSuong from './thu-tin/thu-tra-loi-cu-si-kim-hue-suong'
import thuGoiCuSiLyKhoThat from './thu-tin/thu-goi-cu-si-ly-kho-that'
import thuTraLoiPhapSuGioiTran from './thu-tin/thu-tra-loi-phap-su-gioi-tran'
import thuTraLoiNhanSiOThienTan from './thu-tin/thu-tra-loi-nhan-si-o-thien-tan'
import thuTraLoiCuSiMaHuongThuy from './thu-tin/thu-tra-loi-cu-si-ma-huong-thuy'
import thuTraLoiCuSiLyHueThatThuThuNhat from './thu-tin/thu-tra-loi-cu-si-ly-hue-that-thu-thu-nhat'
import thuTraLoiCuSiLyHueThatThuThuHai from './thu-tin/thu-tra-loi-cu-si-ly-hue-that-thu-thu-hai'
import thuTraLoiCuSiLyHueThatThuThuBa from './thu-tin/thu-tra-loi-cu-si-ly-hue-that-thu-thu-ba'
import thuTraLoiCuSiQuachGioiMai from './thu-tin/thu-tra-loi-cu-si-quach-gioi-mai'
import thuGoiCuSiTienThanhThien from './thu-tin/thu-goi-cu-si-tien-thanh-thien'
import thuGoiPhapSuNhanSon from './thu-tin/thu-goi-phap-su-nhan-son'
import thuTraLoiCuSiLacQuyHoa from './thu-tin/thu-tra-loi-cu-si-lac-quy-hoa'
import thuGoiTongNguyetVaHienLuong from './thu-tin/thu-goi-tong-nguyet-va-hien-luong'
import thuGoiCuSiTuUyNhu from './thu-tin/thu-goi-cu-si-tu-uy-nhu'
import thuGoiVeQueNha from './thu-tin/thu-goi-ve-que-nha'
import thuTraLoiCuSiTrieuTriVanThuThuNhat from './thu-tin/thu-tra-loi-cu-si-trieu-tri-van-thu-thu-nhat'
import thuTraLoiCuSiTrieuTriVanThuThuHai from './thu-tin/thu-tra-loi-cu-si-trieu-tri-van-thu-thu-hai'
import thuTraLoiCuSiTrieuTriVanThuThuBa from './thu-tin/thu-tra-loi-cu-si-trieu-tri-van-thu-thu-ba'
import thuGoiTeDungTuThuThuNhat from './thu-tin/thu-goi-te-dung-tu-thu-thu-nhat'
import thuGoiTeDungTuThuThuHai from './thu-tin/thu-goi-te-dung-tu-thu-thu-hai'
import thuTraLoiChuTeQuang from './thu-tin/thu-tra-loi-chu-te-quang'
import thuGoiMaSiHoang from './thu-tin/thu-goi-ma-si-hoang'
import thuGoiCuSiTruongCuNhu from './thu-tin/thu-goi-cu-si-truong-cu-nhu'
import thuTraLoiCuSiNiemPhatThuThuNhat from './thu-tin/thu-tra-loi-cu-si-niem-phat-thu-thu-nhat'
import thuTraLoiCuSiNiemPhatThuThuHai from './thu-tin/thu-tra-loi-cu-si-niem-phat-thu-thu-hai'
import thuTraLoiCuSiNiemPhatThuThuBa from './thu-tin/thu-tra-loi-cu-si-niem-phat-thu-thu-ba'
import thuDatMuaDaiTangKinhBanKhacDoiTongDuocInTheo from './thu-tin/thu-dat-mua-dai-tang-kinh-ban-khac-doi-tong-duoc-in-theo'
import thuTraLoiCuSiTrauTriChuong from './thu-tin/thu-tra-loi-cu-si-trau-tri-chuong'
import thuTraLoiCuSiHuaHuePhang from './thu-tin/thu-tra-loi-cu-si-hua-hue-phang'
import thuTraLoiCuSiTranHueCung from './thu-tin/thu-tra-loi-cu-si-tran-hue-cung'
import thuTraLoiCuSiKheNhu from './thu-tin/thu-tra-loi-cu-si-khe-nhu'
import thuTraLoiHanTheTu from './thu-tin/thu-tra-loi-han-the-tu'
import thuTraLoiCuSiTrieuTuanPhong from './thu-tin/thu-tra-loi-cu-si-trieu-tuan-phong'
import thuTraLoiCuSiTruongTriGiap from './thu-tin/thu-tra-loi-cu-si-truong-tri-giap'
import thuTraLoiCuSiGiangHuuBang from './thu-tin/thu-tra-loi-cu-si-giang-huu-bang'
import thuTraLoiCuSiThoiDucChanThuThuNhat from './thu-tin/thu-tra-loi-cu-si-thoi-duc-chan-thu-thu-nhat'
import thuTraLoiCuSiThoiDucChanThuThuHai from './thu-tin/thu-tra-loi-cu-si-thoi-duc-chan-thu-thu-hai'
import thuTraLoiCuSiThoiDucChanThuThuBa from './thu-tin/thu-tra-loi-cu-si-thoi-duc-chan-thu-thu-ba'
import thuTraLoiCuSiThoiDucChanThuThuTu from './thu-tin/thu-tra-loi-cu-si-thoi-duc-chan-thu-thu-tu'
import thuTraLoiCuSiThoiDucChanThuThuNam from './thu-tin/thu-tra-loi-cu-si-thoi-duc-chan-thu-thu-nam'
import thuTraLoiCuSiQuachHueThai from './thu-tin/thu-tra-loi-cu-si-quach-hue-thai'
import thuGoiPhapSuTriNguyen from './thu-tin/thu-goi-phap-su-tri-nguyen'
import thuTraLoiCuSiHongVoNga from './thu-tin/thu-tra-loi-cu-si-hong-vo-nga'
import thuTraLoiCuSiThiTongDao from './thu-tin/thu-tra-loi-cu-si-thi-tong-dao'
import thuTraLoiCuSiToTriTuong from './thu-tin/thu-tra-loi-cu-si-to-tri-tuong'
import thuTraLoiPhapSuVienAnh from './thu-tin/thu-tra-loi-phap-su-vien-anh'
import thuGoiDaiSuDieuChanThuThuNhat from './thu-tin/thu-goi-dai-su-dieu-chan-thu-thu-nhat'
import thuGoiDaiSuDieuChanThuThuHai from './thu-tin/thu-goi-dai-su-dieu-chan-thu-thu-hai'
import thuGoiDaiSuDieuChanThuThuBa from './thu-tin/thu-goi-dai-su-dieu-chan-thu-thu-ba'
import thuGoiDaiSuDieuChanThuThuTu from './thu-tin/thu-goi-dai-su-dieu-chan-thu-thu-tu'
import thuGoiDaiSuDieuChanThuThuNam from './thu-tin/thu-goi-dai-su-dieu-chan-thu-thu-nam'
import thuGoiDaiSuDieuChanThuThuSau from './thu-tin/thu-goi-dai-su-dieu-chan-thu-thu-sau'
import thuGoiDaiSuDieuChanThuThuBay from './thu-tin/thu-goi-dai-su-dieu-chan-thu-thu-bay'
import thuTraLoiDoAmNam from './thu-tin/thu-tra-loi-do-am-nam'
import thuTraLoiDaoDaCong from './thu-tin/thu-tra-loi-dao-da-cong'
import thuTraLoiCuSiDuHueThong from './thu-tin/thu-tra-loi-cu-si-du-hue-thong'
import thuTraLoiCuSiLuuDamNhienOLuuDuong from './thu-tin/thu-tra-loi-cu-si-luu-dam-nhien-o-luu-duong'
import thuTraLoiCuSiTonKhanhTrachVeChuyenTangLeChang from './thu-tin/thu-tra-loi-cu-si-ton-khanh-trach-ve-chuyen-tang-le-chang'
import thuTraLoiCuSiHoangTungBinhOTuongAm from './thu-tin/thu-tra-loi-cu-si-hoang-tung-binh-o-tuong-am'
import thuTraLoiCuSiTrinhVienOPhongKinh from './thu-tin/thu-tra-loi-cu-si-trinh-vien-o-phong-kinh'
import thuTraLoiCuSiTuTam from './thu-tin/thu-tra-loi-cu-si-tu-tam'
import thuTraLoiCuSiTaHueLam from './thu-tin/thu-tra-loi-cu-si-ta-hue-lam'
import thuTraLoiCoHienViVaHoangHamChi from './thu-tin/thu-tra-loi-co-hien-vi-va-hoang-ham-chi'
import thuGoiViSuXOChuaBaoQuocThuThuNhat from './thu-tin/thu-goi-vi-su-x-o-chua-bao-quoc-thu-thu-nhat'
import thuGoiViSuXOChuaBaoQuocThuThuHai from './thu-tin/thu-goi-vi-su-x-o-chua-bao-quoc-thu-thu-hai'
import thuGoiViSuXOLinhNham from './thu-tin/thu-goi-vi-su-x-o-linh-nham'
import baiTuaNeuDuyenKhoiCuaPhatThatVinhVien from './tua-bat-so/bai-tua-neu-duyen-khoi-cua-phat-that-vinh-vien'
import biKyTranThuatDuyenKhoiLapPhatThatVinhVienDeGhi from './tua-bat-so/bi-ky-tran-thuat-duyen-khoi-lap-phat-that-vinh-vien-de-ghi'
import loiTuaChoBaiKyGiaoChanhDoiChieuPhamPhoHienHanh from './tua-bat-so/loi-tua-cho-bai-ky-giao-chanh-doi-chieu-pham-pho-hien-hanh'
import loiTuaChoPhanBoSungDuyenKhoiKhacInDaiTangKinh from './tua-bat-so/loi-tua-cho-phan-bo-sung-duyen-khoi-khac-in-dai-tang-kinh'
import loiNhanDinhVeDuyenKhoiKhacInDaiTangKinhThuNhat from './tua-bat-so/loi-nhan-dinh-ve-duyen-khoi-khac-in-dai-tang-kinh-thu-nhat'
import loiNhanDinhVeDuyenKhoiKhacInDaiTangKinhThuHai from './tua-bat-so/loi-nhan-dinh-ve-duyen-khoi-khac-in-dai-tang-kinh-thu-hai'
import loiNhanDinhVeDuyenKhoiKhacInDaiTangKinhThuBa from './tua-bat-so/loi-nhan-dinh-ve-duyen-khoi-khac-in-dai-tang-kinh-thu-ba'
import baiSoNeuDuyenKhoiQuyenGopTuLuongDeTaiGiaoDinh from './tua-bat-so/bai-so-neu-duyen-khoi-quyen-gop-tu-luong-de-tai-giao-dinh'
import loiBatChoVuongMauUongThaiQuanVangSanhKy from './tua-bat-so/loi-bat-cho-vuong-mau-uong-thai-quan-vang-sanh-ky'
import loiTuaChoBoSoCoHocPhatTrichYeuVonCoTenLaCuSi from './tua-bat-so/loi-tua-cho-bo-so-co-hoc-phat-trich-yeu-von-co-ten-la-cu-si'
import loiTuaChoKinhDiaTangBoTatBonNguyen from './tua-bat-so/loi-tua-cho-kinh-dia-tang-bo-tat-bon-nguyen'
import loiTuaChoMongDongThienSuDiTap from './tua-bat-so/loi-tua-cho-mong-dong-thien-su-di-tap'
import loiTuaNeuDuyenKhoiCuaPhatGiaoCuSiLamTrieuDuong from './tua-bat-so/loi-tua-neu-duyen-khoi-cua-phat-giao-cu-si-lam-trieu-duong'
import loiTuaNeuDuyenKhoiCuaPhatGiaoCuSiLamLungHuu from './tua-bat-so/loi-tua-neu-duyen-khoi-cua-phat-giao-cu-si-lam-lung-huu'
import thuyetMinhNguyenDoQuyenMoVaBienPhapAnHanhQuan from './tua-bat-so/thuyet-minh-nguyen-do-quyen-mo-va-bien-phap-an-hanh-quan'
import nguyenDoDinhKemPhatPhapDaoLuanVaoSauBoPhatHoc from './tua-bat-so/nguyen-do-dinh-kem-phat-phap-dao-luan-vao-sau-bo-phat-hoc'
import loiSoNeuDuyenKhoiGiangKinhThinhQuanAmVaPhamPho from './tua-bat-so/loi-so-neu-duyen-khoi-giang-kinh-thinh-quan-am-va-pham-pho'
import soTaoLapNiemPhatDuongChuaPhuocNghiemTaiHuyenSung from './tua-bat-so/so-tao-lap-niem-phat-duong-chua-phuoc-nghiem-tai-huyen-sung'
import soCauSieuChoToTien from './tua-bat-so/so-cau-sieu-cho-to-tien'
import phuongPhapNiemPhatTheoKieuThapNiemKySo from './phap-ngu-khai-thi/phuong-phap-niem-phat-theo-kieu-thap-niem-ky-so'
import ranCamDongAnCoDanhHieuPhatBoTatLenDemNgoi from './phap-ngu-khai-thi/ran-cam-dong-an-co-danh-hieu-phat-bo-tat-len-dem-ngoi'
import phapNguTrongDipBanThienLatMaToChucCungTraiTang from './phap-ngu-khai-thi/phap-ngu-trong-dip-ban-thien-lat-ma-to-chuc-cung-trai-tang'
import baoCaoTrongLeKhaiMacPhatGiaoTuAuVienONamKinh from './phap-ngu-khai-thi/bao-cao-trong-le-khai-mac-phat-giao-tu-au-vien-o-nam-kinh'
import phapNguKhaiThiTrongNgayQuanAmThanhDaoTaiPhat from './phap-ngu-khai-thi/phap-ngu-khai-thi-trong-ngay-quan-am-thanh-dao-tai-phat'
import phapNguVeSachQuanTheAmBoTatCamUngLinhKhoa from './phap-ngu-khai-thi/phap-ngu-ve-sach-quan-the-am-bo-tat-cam-ung-linh-khoa'
import phapNguTrongLeThuongLuongDienQuanAmChuaNamThien from './phap-ngu-khai-thi/phap-ngu-trong-le-thuong-luong-dien-quan-am-chua-nam-thien'
import phapNguThuongDuongBai110 from './phap-ngu-khai-thi/phap-ngu-thuong-duong-bai-1-10'
import phapNguThuongDuongBai1120 from './phap-ngu-khai-thi/phap-ngu-thuong-duong-bai-11-20'
import phapNguThuongDuongBai2130 from './phap-ngu-khai-thi/phap-ngu-thuong-duong-bai-21-30'
import phapNguThuongDuongBai3140 from './phap-ngu-khai-thi/phap-ngu-thuong-duong-bai-31-40'
import phapNguThuongDuongBai4150 from './phap-ngu-khai-thi/phap-ngu-thuong-duong-bai-41-50'
import phapNguThuongDuongBai5160 from './phap-ngu-khai-thi/phap-ngu-thuong-duong-bai-51-60'
import phapNguThuongDuongBai6167 from './phap-ngu-khai-thi/phap-ngu-thuong-duong-bai-61-67'
import giaiTruNghiHoacVeChuyenTramHaSanhSanhTay from './luan-van/giai-tru-nghi-hoac-ve-chuyen-tram-ha-sanh-sanh-tay'
import giaiThichDaiLuocVeTamChuyenTuDePhapLuan from './luan-van/giai-thich-dai-luoc-ve-tam-chuyen-tu-de-phap-luan'
import baiVanPhoKhuyenKinhTiecGiayCoChuVaTonKinhKinh from './luan-van/bai-van-pho-khuyen-kinh-tiec-giay-co-chu-va-ton-kinh-kinh'
import phuQuyetBaiLuanNhatTamNiemPhatLienDuocVangSanh from './luan-van/phu-quyet-bai-luan-nhat-tam-niem-phat-lien-duoc-vang-sanh'
import phuLucBaiNhatTamNiemPhatLienDuocVangSanhCuaPhap from './luan-van/phu-luc-bai-nhat-tam-niem-phat-lien-duoc-vang-sanh-cua-phap'
import lamChungChauTiepMaiCheoLamChung from './luan-van/lam-chung-chau-tiep-mai-cheo-lam-chung'
import biKyVeChuyenCongDucQuyenMoMuaRuongDeCoChiDung from './bi-ky/bi-ky-ve-chuyen-cong-duc-quyen-mo-mua-ruong-de-co-chi-dung'
import biKyTuBoBenTauNuiPhoDa from './bi-ky/bi-ky-tu-bo-ben-tau-nui-pho-da'
import biKyCongDucDungLieuNhuYMoNiemPhatDuongCuaChua from './bi-ky/bi-ky-cong-duc-dung-lieu-nhu-y-mo-niem-phat-duong-cua-chua'
import biKyVeChuyenXayVuonPhongSanhMoiCuaChuaDungTuyen from './bi-ky/bi-ky-ve-chuyen-xay-vuon-phong-sanh-moi-cua-chua-dung-tuyen'
import deTuChoAnSiToanThu from './de-tu/de-tu-cho-an-si-toan-thu'
import deTuNoiTrangDauTienCuaSachAnQuangPhapSuVanSao from './de-tu/de-tu-noi-trang-dau-tien-cua-sach-an-quang-phap-su-van-sao'
import deTuChoVangSanhTruyenCuaKyMauChuThaiPhuNhanO from './de-tu/de-tu-cho-vang-sanh-truyen-cua-ky-mau-chu-thai-phu-nhan-o'
import deTuChoQuyenDucHaiHoiCuongLoiDeTuThuNhat from './de-tu/de-tu-cho-quyen-duc-hai-hoi-cuong-loi-de-tu-thu-nhat'
import deTuChoQuyenDucHaiHoiCuongLoiDeTuThuHai from './de-tu/de-tu-cho-quyen-duc-hai-hoi-cuong-loi-de-tu-thu-hai'
import loiDeTuDauSachCamUngThienTrucGiang from './de-tu/loi-de-tu-dau-sach-cam-ung-thien-truc-giang'
import loiDeTuDauSachKhuePham from './de-tu/loi-de-tu-dau-sach-khue-pham'
import deTuChoSachTanBienQuanAmLinhCamLuc from './de-tu/de-tu-cho-sach-tan-bien-quan-am-linh-cam-luc'
import vietCuoiSachHanhTrangCuaTienSinhTeSacKhanh from './de-tu/viet-cuoi-sach-hanh-trang-cua-tien-sinh-te-sac-khanh'
import keNiemPhatMaiLiaKiepDaoBinhVangSanhTayPhuong from './ke-tung/ke-niem-phat-mai-lia-kiep-dao-binh-vang-sanh-tay-phuong'
import baiCaTungChuMauNhamThaiCungNhanVangSanhTayPhuong from './ke-tung/bai-ca-tung-chu-mau-nham-thai-cung-nhan-vang-sanh-tay-phuong'
import tanThanHinhTuongCuaTuMauDuongThaiPhuNhan from './ke-tung/tan-than-hinh-tuong-cua-tu-mau-duong-thai-phu-nhan'
import keTungHoiHuongSachThoKhangBaoGiam from './ke-tung/ke-tung-hoi-huong-sach-tho-khang-bao-giam'
import baiVanPhatNguyenDanhChoCacUyVienNhamChucTrong from './ke-tung/bai-van-phat-nguyen-danh-cho-cac-uy-vien-nham-chuc-trong'
import baiCaTungLongThaiHueHuyVangSanh from './ke-tung/bai-ca-tung-long-thai-hue-huy-vang-sanh'
import keHoiHuongChoSachLichSuCamUngThongKy from './ke-tung/ke-hoi-huong-cho-sach-lich-su-cam-ung-thong-ky'
import baiKeHoiHuongNhanDipXayXongTuongVayQuanhAoPhong from './ke-tung/bai-ke-hoi-huong-nhan-dip-xay-xong-tuong-vay-quanh-ao-phong'
import caTungBaLamTanhNgoVangSanhVaRanDayNhungKeHam from './ke-tung/ca-tung-ba-lam-tanh-ngo-vang-sanh-va-ran-day-nhung-ke-ham'
import cauDoiGhiTrenLanCanVayQuanhSanCuaGiengThanhThuy from './ke-tung/cau-doi-ghi-tren-lan-can-vay-quanh-san-cua-gieng-thanh-thuy'
import cauDoiTruocBanPhatTrongNha from './ke-tung/cau-doi-truoc-ban-phat-trong-nha'
import khichLeDucChan from './ke-tung/khich-le-duc-chan'
import beGaiTraLucKhanhOCuuGiang from './truyen-ky/be-gai-tra-luc-khanh-o-cuu-giang'
import baiKyVeChuyenConGaiOngMaKySuongOAnHuyNgheKinh from './truyen-ky/bai-ky-ve-chuyen-con-gai-ong-ma-ky-suong-o-an-huy-nghe-kinh'
import viTangTenLienXOUyChau from './truyen-ky/vi-tang-ten-lien-x-o-uy-chau'
import vanTeCuSiGianChieuNam from './truyen-ky/van-te-cu-si-gian-chieu-nam'
import dieuDaiSuDeNhan from './truyen-ky/dieu-dai-su-de-nhan'
import thoiSanhTuTruongSanhOa from './truyen-ky/thoi-sanh-tu-truong-sanh-oa'
import tuongNhoPhapNguCuaPhapSuAnQuang from './phu-luc/tuong-nho-phap-ngu-cua-phap-su-an-quang'
import baiYetAnQuangDaiSuKy from './phu-luc/bai-yet-an-quang-dai-su-ky'

export default createReadingBook(
  {
    slug: 'an-quang-van-sao-tam-bien-bo',
    title: 'Ấn Quang Pháp Sư Văn Sao Tam Biên Bổ',
    excerpt: 'Những thư từ, pháp ngữ và bài viết của Ấn Quang Đại Sư chưa có trong các bộ Văn Sao trước.',
    description: 'Bộ bổ khuyết do Hoằng Hóa Xã sưu tập từ các tạp chí và sách vở Phật giáo thời Dân Quốc, gồm thư tín, tựa, bạt, sớ, pháp ngữ khai thị, luận văn, bi ký, đề từ, kệ tụng, câu đối, truyện ký và phụ lục.\n\nBửu Quang Tự đệ tử Như Hòa chuyển ngữ, Đức Phong, Huệ Trang và Chúc Bảo giảo chánh.',
    thumbnail: '/images/courses/an-quang-van-sao-tam-bien-bo.jpg',
    instructor: 'Ấn Quang Đại Sư',
    tags: ['an-quang-dai-su', 'tinh-do'],
    createdAt: '2026-12-30',
  },
  [
    {
      slug: 'loi-dau',
      title: 'Lời đầu sách',
      chapters: [loiGioiThieuCuaHoangHoaXa],
    },
    {
      slug: 'thu-tin',
      title: 'Thư tín',
      chapters: [boKhuyetThuGoiPhatHocBaoQuanToaSoanBaoPhatHoc, thuGoiCuSiCaoHacNienThuThuNhat, thuGoiCuSiCaoHacNienThuThuHai, thuGoiCuSiCaoHacNienThuThuBa, thuGoiCuSiCaoHacNienThuThuTu, thuGoiCuSiCaoHacNienThuThuNam, thuGoiCuSiCaoHacNienThuThuSau, thuGoiCuSiCaoHacNienThuThuBay, thuGoiCuSiCaoHacNienThuThuTam, thuGoiCuSiCaoHacNienThuThuChin, thuTraLoiPhapSuHoangNhat, thuTraLoiDaiSuSieuNhat, thuTraLoiThaySieuNhat, thuTraLoiDaiSuTuHa, thuTraLoiCuSiTuBinhHienThuThuNhat, thuTraLoiCuSiTuBinhHienThuThuHai, thuTraLoiCuSiVanKhu, thuTraLoiCuSiThaiCatDuong, thuTraLoiCuSiPhatTam, thuTraLoiCuSiVuongChungBang, thuTraLoiCuSiHuaChiTinhThuThuNhat, thuTraLoiCuSiHuaChiTinhThuThuHai, thuTraLoiCuSiGiangDichVienThuThuNhat, thuTraLoiCuSiGiangDichVienThuThuHai, thuTraLoiCuSiGiangDichVienThuThuBa, thuTraLoiCuSiGiangDichVienThuThuTu, thuTraLoiCuSiGiangDichVienThuThuNam, thuTraLoiCuSiGiangDichVienThuThuSau, thuTraLoiCuSiGiangDichVienThuThuBay, thuTraLoiCuSiGiangDichVienThuThuTam, thuTraLoiCuSiGiangDichVienThuThuChin, thuTraLoiCuSiOnQuangHy, thuTraLoiCuSiBichVan, thuTraLoiCuSiLuuThoDan, thuGoiCuSiTrinhMinhChi, thuTraLoiCuSiTuUyNhuHoiVeSachTuTriLuc, thuTraLoiHaiViCuSiKhangKyDaoVaTrinhTuBinh, thuTraLoiCuSiKimHueSuong, thuGoiCuSiLyKhoThat, thuTraLoiPhapSuGioiTran, thuTraLoiNhanSiOThienTan, thuTraLoiCuSiMaHuongThuy, thuTraLoiCuSiLyHueThatThuThuNhat, thuTraLoiCuSiLyHueThatThuThuHai, thuTraLoiCuSiLyHueThatThuThuBa, thuTraLoiCuSiQuachGioiMai, thuGoiCuSiTienThanhThien, thuGoiPhapSuNhanSon, thuTraLoiCuSiLacQuyHoa, thuGoiTongNguyetVaHienLuong, thuGoiCuSiTuUyNhu, thuGoiVeQueNha, thuTraLoiCuSiTrieuTriVanThuThuNhat, thuTraLoiCuSiTrieuTriVanThuThuHai, thuTraLoiCuSiTrieuTriVanThuThuBa, thuGoiTeDungTuThuThuNhat, thuGoiTeDungTuThuThuHai, thuTraLoiChuTeQuang, thuGoiMaSiHoang, thuGoiCuSiTruongCuNhu, thuTraLoiCuSiNiemPhatThuThuNhat, thuTraLoiCuSiNiemPhatThuThuHai, thuTraLoiCuSiNiemPhatThuThuBa, thuDatMuaDaiTangKinhBanKhacDoiTongDuocInTheo, thuTraLoiCuSiTrauTriChuong, thuTraLoiCuSiHuaHuePhang, thuTraLoiCuSiTranHueCung, thuTraLoiCuSiKheNhu, thuTraLoiHanTheTu, thuTraLoiCuSiTrieuTuanPhong, thuTraLoiCuSiTruongTriGiap, thuTraLoiCuSiGiangHuuBang, thuTraLoiCuSiThoiDucChanThuThuNhat, thuTraLoiCuSiThoiDucChanThuThuHai, thuTraLoiCuSiThoiDucChanThuThuBa, thuTraLoiCuSiThoiDucChanThuThuTu, thuTraLoiCuSiThoiDucChanThuThuNam, thuTraLoiCuSiQuachHueThai, thuGoiPhapSuTriNguyen, thuTraLoiCuSiHongVoNga, thuTraLoiCuSiThiTongDao, thuTraLoiCuSiToTriTuong, thuTraLoiPhapSuVienAnh, thuGoiDaiSuDieuChanThuThuNhat, thuGoiDaiSuDieuChanThuThuHai, thuGoiDaiSuDieuChanThuThuBa, thuGoiDaiSuDieuChanThuThuTu, thuGoiDaiSuDieuChanThuThuNam, thuGoiDaiSuDieuChanThuThuSau, thuGoiDaiSuDieuChanThuThuBay, thuTraLoiDoAmNam, thuTraLoiDaoDaCong, thuTraLoiCuSiDuHueThong, thuTraLoiCuSiLuuDamNhienOLuuDuong, thuTraLoiCuSiTonKhanhTrachVeChuyenTangLeChang, thuTraLoiCuSiHoangTungBinhOTuongAm, thuTraLoiCuSiTrinhVienOPhongKinh, thuTraLoiCuSiTuTam, thuTraLoiCuSiTaHueLam, thuTraLoiCoHienViVaHoangHamChi, thuGoiViSuXOChuaBaoQuocThuThuNhat, thuGoiViSuXOChuaBaoQuocThuThuHai, thuGoiViSuXOLinhNham],
    },
    {
      slug: 'tua-bat-so',
      title: 'Tựa, bạt, sớ',
      chapters: [baiTuaNeuDuyenKhoiCuaPhatThatVinhVien, biKyTranThuatDuyenKhoiLapPhatThatVinhVienDeGhi, loiTuaChoBaiKyGiaoChanhDoiChieuPhamPhoHienHanh, loiTuaChoPhanBoSungDuyenKhoiKhacInDaiTangKinh, loiNhanDinhVeDuyenKhoiKhacInDaiTangKinhThuNhat, loiNhanDinhVeDuyenKhoiKhacInDaiTangKinhThuHai, loiNhanDinhVeDuyenKhoiKhacInDaiTangKinhThuBa, baiSoNeuDuyenKhoiQuyenGopTuLuongDeTaiGiaoDinh, loiBatChoVuongMauUongThaiQuanVangSanhKy, loiTuaChoBoSoCoHocPhatTrichYeuVonCoTenLaCuSi, loiTuaChoKinhDiaTangBoTatBonNguyen, loiTuaChoMongDongThienSuDiTap, loiTuaNeuDuyenKhoiCuaPhatGiaoCuSiLamTrieuDuong, loiTuaNeuDuyenKhoiCuaPhatGiaoCuSiLamLungHuu, thuyetMinhNguyenDoQuyenMoVaBienPhapAnHanhQuan, nguyenDoDinhKemPhatPhapDaoLuanVaoSauBoPhatHoc, loiSoNeuDuyenKhoiGiangKinhThinhQuanAmVaPhamPho, soTaoLapNiemPhatDuongChuaPhuocNghiemTaiHuyenSung, soCauSieuChoToTien],
    },
    {
      slug: 'phap-ngu-khai-thi',
      title: 'Pháp ngữ khai thị',
      chapters: [phuongPhapNiemPhatTheoKieuThapNiemKySo, ranCamDongAnCoDanhHieuPhatBoTatLenDemNgoi, phapNguTrongDipBanThienLatMaToChucCungTraiTang, baoCaoTrongLeKhaiMacPhatGiaoTuAuVienONamKinh, phapNguKhaiThiTrongNgayQuanAmThanhDaoTaiPhat, phapNguVeSachQuanTheAmBoTatCamUngLinhKhoa, phapNguTrongLeThuongLuongDienQuanAmChuaNamThien, phapNguThuongDuongBai110, phapNguThuongDuongBai1120, phapNguThuongDuongBai2130, phapNguThuongDuongBai3140, phapNguThuongDuongBai4150, phapNguThuongDuongBai5160, phapNguThuongDuongBai6167],
    },
    {
      slug: 'luan-van',
      title: 'Luận văn',
      chapters: [giaiTruNghiHoacVeChuyenTramHaSanhSanhTay, giaiThichDaiLuocVeTamChuyenTuDePhapLuan, baiVanPhoKhuyenKinhTiecGiayCoChuVaTonKinhKinh, phuQuyetBaiLuanNhatTamNiemPhatLienDuocVangSanh, phuLucBaiNhatTamNiemPhatLienDuocVangSanhCuaPhap, lamChungChauTiepMaiCheoLamChung],
    },
    {
      slug: 'bi-ky',
      title: 'Bi ký',
      chapters: [biKyVeChuyenCongDucQuyenMoMuaRuongDeCoChiDung, biKyTuBoBenTauNuiPhoDa, biKyCongDucDungLieuNhuYMoNiemPhatDuongCuaChua, biKyVeChuyenXayVuonPhongSanhMoiCuaChuaDungTuyen],
    },
    {
      slug: 'de-tu',
      title: 'Đề từ',
      chapters: [deTuChoAnSiToanThu, deTuNoiTrangDauTienCuaSachAnQuangPhapSuVanSao, deTuChoVangSanhTruyenCuaKyMauChuThaiPhuNhanO, deTuChoQuyenDucHaiHoiCuongLoiDeTuThuNhat, deTuChoQuyenDucHaiHoiCuongLoiDeTuThuHai, loiDeTuDauSachCamUngThienTrucGiang, loiDeTuDauSachKhuePham, deTuChoSachTanBienQuanAmLinhCamLuc, vietCuoiSachHanhTrangCuaTienSinhTeSacKhanh],
    },
    {
      slug: 'ke-tung',
      title: 'Kệ tụng, nguyện văn, đối liễn',
      chapters: [keNiemPhatMaiLiaKiepDaoBinhVangSanhTayPhuong, baiCaTungChuMauNhamThaiCungNhanVangSanhTayPhuong, tanThanHinhTuongCuaTuMauDuongThaiPhuNhan, keTungHoiHuongSachThoKhangBaoGiam, baiVanPhatNguyenDanhChoCacUyVienNhamChucTrong, baiCaTungLongThaiHueHuyVangSanh, keHoiHuongChoSachLichSuCamUngThongKy, baiKeHoiHuongNhanDipXayXongTuongVayQuanhAoPhong, caTungBaLamTanhNgoVangSanhVaRanDayNhungKeHam, cauDoiGhiTrenLanCanVayQuanhSanCuaGiengThanhThuy, cauDoiTruocBanPhatTrongNha, khichLeDucChan],
    },
    {
      slug: 'truyen-ky',
      title: 'Truyện ký, ký sự, tế văn',
      chapters: [beGaiTraLucKhanhOCuuGiang, baiKyVeChuyenConGaiOngMaKySuongOAnHuyNgheKinh, viTangTenLienXOUyChau, vanTeCuSiGianChieuNam, dieuDaiSuDeNhan, thoiSanhTuTruongSanhOa],
    },
    {
      slug: 'phu-luc',
      title: 'Phụ lục',
      chapters: [tuongNhoPhapNguCuaPhapSuAnQuang, baiYetAnQuangDaiSuKy],
    },
  ],
)
