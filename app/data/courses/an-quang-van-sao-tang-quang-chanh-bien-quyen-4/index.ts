import { createReadingBook } from '../reading-book'
import c1BaiKyVeViecNghenhDonChanThanXaLoiCuaThichCa from './ky/1-bai-ky-ve-viec-nghenh-don-chan-than-xa-loi-cua-thich-ca'
import c2BaiKyLeRuocTuongThichCaNhuLaiBangNgocVeDien from './ky/2-bai-ky-le-ruoc-tuong-thich-ca-nhu-lai-bang-ngoc-ve-dien'
import c3BaiKyVeDuyenKhoiChuyenTuTinhNghiepCuaDaiGiac from './ky/3-bai-ky-ve-duyen-khoi-chuyen-tu-tinh-nghiep-cua-dai-giac'
import c4BaiKyTuTrachLoiTrongViecChepKinhHoaNghiemViet from './ky/4-bai-ky-tu-trach-loi-trong-viec-chep-kinh-hoa-nghiem-viet'
import c5BiKyVeViecTrungTuThapThaiTuVaXayLanCanQuanh from './ky/5-bi-ky-ve-viec-trung-tu-thap-thai-tu-va-xay-lan-can-quanh'
import c6BiKySangLapBiPhuongBangXiMangBenDuongVenBien from './ky/6-bi-ky-sang-lap-bi-phuong-bang-xi-mang-ben-duong-ven-bien'
import c7BiKyThuatDuyenKhoiLaoNhanVoTruocSangLapAm from './ky/7-bi-ky-thuat-duyen-khoi-lao-nhan-vo-truoc-sang-lap-am'
import c8BiKyGhiCongDucXayGiengTienNhanOPhoDaVietThay from './ky/8-bi-ky-ghi-cong-duc-xay-gieng-tien-nhan-o-pho-da-viet-thay'
import c9BiKyCuaTrinhTietTinhDoVienThuocLuuTrangTruong from './ky/9-bi-ky-cua-trinh-tiet-tinh-do-vien-thuoc-luu-trang-truong'
import c10BaiKyVeTinhNghiepTrinhHieuCuaTrinhNuTranThanh from './ky/10-bai-ky-ve-tinh-nghiep-trinh-hieu-cua-trinh-nu-tran-thanh'
import c11BiKyLePhongSanhNhamSinhNhatCuaPhuNhanCuSi from './ky/11-bi-ky-le-phong-sanh-nham-sinh-nhat-cua-phu-nhan-cu-si'
import c12BaiKyNeuToYNghiaAnKinCuaTuanCaiTieuTruc from './ky/12-bai-ky-neu-to-y-nghia-an-kin-cua-tuan-cai-tieu-truc'
import c13BiKyVeViecTaoLanCanSatBenDuongLenPhatDanh from './ky/13-bi-ky-ve-viec-tao-lan-can-sat-ben-duong-len-phat-danh'
import c14BiKyTrungHungChuaTinhCuOTeNam from './ky/14-bi-ky-trung-hung-chua-tinh-cu-o-te-nam'
import c15BiKyVanNienNiemPhatHoiOAmThuongMinh from './ky/15-bi-ky-van-nien-niem-phat-hoi-o-am-thuong-minh'
import c16BaiKyNoiThapHoaThanCuaChuaPhoTeTaiPhoDa from './ky/16-bai-ky-noi-thap-hoa-than-cua-chua-pho-te-tai-pho-da'
import c17BaiKyNoiThapHoaThanChuaPhapVuPhoDa from './ky/17-bai-ky-noi-thap-hoa-than-chua-phap-vu-pho-da'
import c18BaiKyVeChuyenLyThaiPhuNhanOTranHaiThapDen from './ky/18-bai-ky-ve-chuyen-ly-thai-phu-nhan-o-tran-hai-thap-den'
import c19BaiKyTrungTuThapVienCuaThienSuBachTruongDai from './ky/19-bai-ky-trung-tu-thap-vien-cua-thien-su-bach-truong-dai'
import c20BiKyCongDucXayLaiNguPhatTranMangThapTaiTieu from './ky/20-bi-ky-cong-duc-xay-lai-ngu-phat-tran-mang-thap-tai-tieu'
import c21BaiKyHuanDuCuaDieuNgoLuatVienOKimLang from './ky/21-bai-ky-huan-du-cua-dieu-ngo-luat-vien-o-kim-lang'
import c22BiKyThuatDuyenKhoiCuaConDuongGiapTho from './ky/22-bi-ky-thuat-duyen-khoi-cua-con-duong-giap-tho'
import c23BiKyThuatDuyenKhoiCuSiNiemPhatLamLienXaTai from './ky/23-bi-ky-thuat-duyen-khoi-cu-si-niem-phat-lam-lien-xa-tai'
import c24BaiKyVeChuyenThepVangTuongPhatTiepDanTrong from './ky/24-bai-ky-ve-chuyen-thep-vang-tuong-phat-tiep-dan-trong'
import c25BaiKyVeChuyenVangSanhCuaCuSiNhacVanSanh from './ky/25-bai-ky-ve-chuyen-vang-sanh-cua-cu-si-nhac-van-sanh'
import c26BaiKyVeChuyenVangSanhCuaPhuNhanUongHamChuong from './ky/26-bai-ky-ve-chuyen-vang-sanh-cua-phu-nhan-uong-ham-chuong'
import c27BaiKyVeChuyenVangSanhCuaDuongThaiPhuNhanMe from './ky/27-bai-ky-ve-chuyen-vang-sanh-cua-duong-thai-phu-nhan-me'
import c28BaiKyVeChuyenCamUngCuaCuSiLucTayLamDauThu from './ky/28-bai-ky-ve-chuyen-cam-ung-cua-cu-si-luc-tay-lam-dau-thu'
import c29BaiKyVeChuyenOVuuSonTuDungTangKinhCacNuiO from './ky/29-bai-ky-ve-chuyen-o-vuu-son-tu-dung-tang-kinh-cac-nui-o'
import c30BaiKyThapPhoDongOOVuuSon from './ky/30-bai-ky-thap-pho-dong-o-o-vuu-son'
import c31BiKyThuatDuyenKhoiSangLapTinhXaBoDe from './ky/31-bi-ky-thuat-duyen-khoi-sang-lap-tinh-xa-bo-de'
import c32BiKyGhiCongDucSangLapDienTayPhuongTamThanh from './ky/32-bi-ky-ghi-cong-duc-sang-lap-dien-tay-phuong-tam-thanh'
import c33BiKyTrungTuMieuDiaMauCuaChuaDongChieuOLoa from './ky/33-bi-ky-trung-tu-mieu-dia-mau-cua-chua-dong-chieu-o-loa'
import c34BaiKyVeChuyenVangSanhCuaDaiSuKimThai from './ky/34-bai-ky-ve-chuyen-vang-sanh-cua-dai-su-kim-thai'
import c35BaiKyVeChuyenVangSanhCuaCuSiTrieuTonNhan from './ky/35-bai-ky-ve-chuyen-vang-sanh-cua-cu-si-trieu-ton-nhan'
import c36BaiKyVeChuyenVangSanhCuaCuSiSaKienAm from './ky/36-bai-ky-ve-chuyen-vang-sanh-cua-cu-si-sa-kien-am'
import c37BaiKyVeChuyenThoatNanCuaCuSiTramDucTien from './ky/37-bai-ky-ve-chuyen-thoat-nan-cua-cu-si-tram-duc-tien'
import c38BaiKyTrungTuCauVaDinhThoTuongQuanAmVaSuLinh from './ky/38-bai-ky-trung-tu-cau-va-dinh-tho-tuong-quan-am-va-su-linh'
import c1DienThuyetTaiPhanHoiPhatGiaoTrieuDuongBai1Viet from './tap-truoc/1-dien-thuyet-tai-phan-hoi-phat-giao-trieu-duong-bai-1-viet'
import c2DienThuyetTaiPhanHoiPhatGiaoTrieuDuongBai2 from './tap-truoc/2-dien-thuyet-tai-phan-hoi-phat-giao-trieu-duong-bai-2'
import c3DienThuyetTaiPhanHoiPhatGiaoTrieuDuongBai3 from './tap-truoc/3-dien-thuyet-tai-phan-hoi-phat-giao-trieu-duong-bai-3'
import c4DienThuyetTaiPhanHoiPhatGiaoTrieuDuongBai4 from './tap-truoc/4-dien-thuyet-tai-phan-hoi-phat-giao-trieu-duong-bai-4'
import c5NoiVeChuyenBotNgotCoTheVanHoiKiepVan from './tap-truoc/5-noi-ve-chuyen-bot-ngot-co-the-van-hoi-kiep-van'
import c6NoiVeChuyenOngNhacBoVanViChaMeLapPhatDuong from './tap-truoc/6-noi-ve-chuyen-ong-nhac-bo-van-vi-cha-me-lap-phat-duong'
import c7PhoKhuyenYeuTiecSanhMangLoaiVatVaDungXaPhong from './tap-truoc/7-pho-khuyen-yeu-tiec-sanh-mang-loai-vat-va-dung-xa-phong'
import c8DeNghiBienPhapDuPhongDeTieuTaiBaoVeSanhMang from './tap-truoc/8-de-nghi-bien-phap-du-phong-de-tieu-tai-bao-ve-sanh-mang'
import c9BanVeNhanQuaLaCanBanCuaThanhGiaoNhoVaThich from './tap-truoc/9-ban-ve-nhan-qua-la-can-ban-cua-thanh-giao-nho-va-thich'
import c10PhoKhuyenKiengGietAnChayDeVanHoiKiepVan from './tap-truoc/10-pho-khuyen-kieng-giet-an-chay-de-van-hoi-kiep-van'
import c11NeuToYNghiaAnTangVeHanhTrangCuaPhungBinhTrai from './tap-truoc/11-neu-to-y-nghia-an-tang-ve-hanh-trang-cua-phung-binh-trai'
import c12NeuToYNghiaAnKinCuaTacPhamKhangMauVangSanh from './tap-truoc/12-neu-to-y-nghia-an-kin-cua-tac-pham-khang-mau-vang-sanh'
import c13NeuToYNghiaAnKinCuaTacPhamGiangMauQuachThai from './tap-truoc/13-neu-to-y-nghia-an-kin-cua-tac-pham-giang-mau-quach-thai'
import c14SuTichVangSanhCuaUuBaDiTranLieuThuongVaNeu from './tap-truoc/14-su-tich-vang-sanh-cua-uu-ba-di-tran-lieu-thuong-va-neu'
import c15NeuToYNghiaAnTangCuaThatDaiTuBi from './tap-truoc/15-neu-to-y-nghia-an-tang-cua-that-dai-tu-bi'
import c16NeuToYNghiaAnKinVeSuThucVangSanhCuaPhuNhan from './tap-truoc/16-neu-to-y-nghia-an-kin-ve-su-thuc-vang-sanh-cua-phu-nhan'
import c17NeuToYNghiaAnKinCuaChuyenCuSiLieuNghiaTao from './tap-truoc/17-neu-to-y-nghia-an-kin-cua-chuyen-cu-si-lieu-nghia-tao'
import c18BayToNhungYNghiaAnKinCuaLoiTuaChucThoCho from './tap-truoc/18-bay-to-nhung-y-nghia-an-kin-cua-loi-tua-chuc-tho-cho'
import c19NeuBayNghiaLyAnKinVeHanhTrangCuaPhuNhanLam from './tap-truoc/19-neu-bay-nghia-ly-an-kin-ve-hanh-trang-cua-phu-nhan-lam'
import c20NeuBayYNghiaAnKinTrongChuyenVangSanhCuaPhu from './tap-truoc/20-neu-bay-y-nghia-an-kin-trong-chuyen-vang-sanh-cua-phu'
import c21NeuBayYNghiaAnKinCuaBoSachTuBiKinh from './tap-truoc/21-neu-bay-y-nghia-an-kin-cua-bo-sach-tu-bi-kinh'
import c22TrinhBayNghiaLyAnKinCuaViecXayKemThapCuaNi from './tap-truoc/22-trinh-bay-nghia-ly-an-kin-cua-viec-xay-kem-thap-cua-ni'
import c23BayToYNghiaAnKinCuaViecLapTruongHocTrongNha from './tap-truoc/23-bay-to-y-nghia-an-kin-cua-viec-lap-truong-hoc-trong-nha'
import c24DuyenKhoiCuaHoiNghienCuuPhatHocCaoChauTinh from './tap-truoc/24-duyen-khoi-cua-hoi-nghien-cuu-phat-hoc-cao-chau-tinh'
import c25DuyenKhoiCuaThuongHaiPhatHocBienTapXa from './tap-truoc/25-duyen-khoi-cua-thuong-hai-phat-hoc-bien-tap-xa'
import c26DeTuVaDuyenKhoiCuaHoiThuongTrai from './tap-truoc/26-de-tu-va-duyen-khoi-cua-hoi-thuong-trai'
import c27DuyenKhoiQuyenMoXayDungTinhDoDuongTaiLieuThi from './tap-truoc/27-duyen-khoi-quyen-mo-xay-dung-tinh-do-duong-tai-lieu-thi'
import c28BaiVanCungThinhPhapSuTinhQuyenGiangKinhPhap from './tap-truoc/28-bai-van-cung-thinh-phap-su-tinh-quyen-giang-kinh-phap'
import c29BaiVanCungThinhPhapSuTinhQuyenGiangDiDaSoSao from './tap-truoc/29-bai-van-cung-thinh-phap-su-tinh-quyen-giang-di-da-so-sao'
import c30QuangCaoKhaiTruongTiemBanDoChayCuaNinhBaCong from './tap-truoc/30-quang-cao-khai-truong-tiem-ban-do-chay-cua-ninh-ba-cong'
import c31BaiTieuThamDanhChoLeCuHanhPhapHoiThuyLucViet from './tap-truoc/31-bai-tieu-tham-danh-cho-le-cu-hanh-phap-hoi-thuy-luc-viet'
import c32BaiTieuThamDanhChoCacVongLinhVietThay from './tap-truoc/32-bai-tieu-tham-danh-cho-cac-vong-linh-viet-thay'
import c33BaiTieuThamDanhChoVongLinhTrongTraiHoiThuyLuc from './tap-truoc/33-bai-tieu-tham-danh-cho-vong-linh-trong-trai-hoi-thuy-luc'
import c34BaiTieuThamDanhChoVongLinhTrongLeCauSieuCha from './tap-truoc/34-bai-tieu-tham-danh-cho-vong-linh-trong-le-cau-sieu-cha'
import c35VanTeOngThinhDanHoaiVietThaySuLieuDu from './tap-truoc/35-van-te-ong-thinh-dan-hoai-viet-thay-su-lieu-du'
import c36VanTeCuSiHanSonHyVietThayChoThuongTruPhapVu from './tap-truoc/36-van-te-cu-si-han-son-hy-viet-thay-cho-thuong-tru-phap-vu'
import c37VanTeBaNoiOngHoGiaKhoaVietThay from './tap-truoc/37-van-te-ba-noi-ong-ho-gia-khoa-viet-thay'
import c38TanDuongTuongPhatADiDa from './tap-truoc/38-tan-duong-tuong-phat-a-di-da'
import c39BaiTanDuongBucHinhQuanAmODauCuonSachQuanAm from './tap-truoc/39-bai-tan-duong-buc-hinh-quan-am-o-dau-cuon-sach-quan-am'
import c40BaiTanDuongBucHinhViTangBiDien from './tap-truoc/40-bai-tan-duong-buc-hinh-vi-tang-bi-dien'
import c41TinhDoVanDapVaLoiTua from './tap-truoc/41-tinh-do-van-dap-va-loi-tua'
import c42ViTaiGiaDeTuLuocNoiTamQuyNguGioiThapThien from './tap-truoc/42-vi-tai-gia-de-tu-luoc-noi-tam-quy-ngu-gioi-thap-thien'
import c43DayBaTyKheoNiXBaNayLaNguoiXuatGiaThuocDong from './tap-truoc/43-day-ba-ty-kheo-ni-x-ba-nay-la-nguoi-xuat-gia-thuoc-dong'
import c44GioiDuongTieuThucBang from './tap-truoc/44-gioi-duong-tieu-thuc-bang'
import c45UMinhGioiDiep from './tap-truoc/45-u-minh-gioi-diep'
import c46DayTranSanhOngNaySongNhoTaiTruongHocHoaVuO from './tap-truoc/46-day-tran-sanh-ong-nay-song-nho-tai-truong-hoc-hoa-vu-o'
import c47DayNhungNghiaLyVePhapMonTinhDoVaCachDoiTri from './tap-truoc/47-day-nhung-nghia-ly-ve-phap-mon-tinh-do-va-cach-doi-tri'
import c48BienDinhVeSuSaiNgoaTrongViecSatSanhTeLeTai from './tap-truoc/48-bien-dinh-ve-su-sai-ngoa-trong-viec-sat-sanh-te-le-tai'
import c49BaiChucTungNhanViecKhanhThanhNgoiChuaMoiCua from './tap-truoc/49-bai-chuc-tung-nhan-viec-khanh-thanh-ngoi-chua-moi-cua'
import c50BaiTungPhoHoiHuongViecQuyenMoKhacKinhHoaNghiem from './tap-truoc/50-bai-tung-pho-hoi-huong-viec-quyen-mo-khac-kinh-hoa-nghiem'
import c51DeTuChoTapSachHamSonDaiSuLucVinh from './tap-truoc/51-de-tu-cho-tap-sach-ham-son-dai-su-luc-vinh'
import c52DeTaiTamPhatCac from './tap-truoc/52-de-tai-tam-phat-cac'
import c53DeMinhTamKienTanhTrai from './tap-truoc/53-de-minh-tam-kien-tanh-trai'
import c54DeTuChoSachTienPhatHopTong from './tap-truoc/54-de-tu-cho-sach-tien-phat-hop-tong'
import c55ViChuRapHatXThuongDuong from './tap-truoc/55-vi-chu-rap-hat-x-thuong-duong'
import c56LoiChucDanhChoDipXuatBanNguyetSanDaiVan from './tap-truoc/56-loi-chuc-danh-cho-dip-xuat-ban-nguyet-san-dai-van'
import c57DienTuHoanNghenhHoiPhatGiaoDongDoanhNhatBan from './tap-truoc/57-dien-tu-hoan-nghenh-hoi-phat-giao-dong-doanh-nhat-ban'
import c58BaiMinhTrenBiaMoCuaHoangThaiPhuNhanMeOngLy from './tap-truoc/58-bai-minh-tren-bia-mo-cua-hoang-thai-phu-nhan-me-ong-ly'
import c59BaiCaNgoiNhanDipMungCuSiPhanDoiPhuSapDuoc from './tap-truoc/59-bai-ca-ngoi-nhan-dip-mung-cu-si-phan-doi-phu-sap-duoc'
import c60CaTungHanhCaoDepCuaCuSiVuongHanPhu from './tap-truoc/60-ca-tung-hanh-cao-dep-cua-cu-si-vuong-han-phu'
import c61CaNgoiChuyenQuyTayCuaTuongThaiPhuNhanMeOng from './tap-truoc/61-ca-ngoi-chuyen-quy-tay-cua-tuong-thai-phu-nhan-me-ong'
import c62CaNgoiChuyenQuyTayCuaUanKhongTruongPhuNhanBa from './tap-truoc/62-ca-ngoi-chuyen-quy-tay-cua-uan-khong-truong-phu-nhan-ba'
import c63CaNgoiHanhDepCuaDuongThaiPhuNhanMeOngVuong from './tap-truoc/63-ca-ngoi-hanh-dep-cua-duong-thai-phu-nhan-me-ong-vuong'
import c64CaTungDiemLanhDoChepKinhCuaPhuNhanCungVien from './tap-truoc/64-ca-tung-diem-lanh-do-chep-kinh-cua-phu-nhan-cung-vien'
import c65NeuBayYNghiaAnTangCuaViecKhuyenTriKinhKimCang from './tap-truoc/65-neu-bay-y-nghia-an-tang-cua-viec-khuyen-tri-kinh-kim-cang'
import c66NeuBayYNghiaAnKinCuaBaMuoiHaiUngThanQuanThe from './tap-truoc/66-neu-bay-y-nghia-an-kin-cua-ba-muoi-hai-ung-than-quan-the'
import c67DeTuChoBoGiaNgonLuc from './tap-truoc/67-de-tu-cho-bo-gia-ngon-luc'
import c68DeTuChoSachPhatThuyetLuanChuyenNguDaoToiPhuoc from './tap-truoc/68-de-tu-cho-sach-phat-thuyet-luan-chuyen-ngu-dao-toi-phuoc'
import c69BaiCaTungViecNghienVangDeVeNhungHinhTuong from './tap-truoc/69-bai-ca-tung-viec-nghien-vang-de-ve-nhung-hinh-tuong'
import c1BaiKyVeChuyenQuanAmBoTatUngTichTaiChuaVien from './phu-luc/1-bai-ky-ve-chuyen-quan-am-bo-tat-ung-tich-tai-chua-vien'
import c2GhiLaiLoiSoVoiNoiMoVeNiemPhatTamMuoi from './phu-luc/2-ghi-lai-loi-so-voi-noi-mo-ve-niem-phat-tam-muoi'
import c3KhuyenThieuHuyDamThu from './phu-luc/3-khuyen-thieu-huy-dam-thu'
import c4PhuongThuocThanDieuDeCaiThuocPhien from './phu-luc/4-phuong-thuoc-than-dieu-de-cai-thuoc-phien'
import c5NguyenBatLoiBatChoBoTangQuangVanSao from './phu-luc/5-nguyen-bat-loi-bat-cho-bo-tang-quang-van-sao'
import c6CongDucInTaoKinhTuong from './phu-luc/6-cong-duc-in-tao-kinh-tuong'
import c7NhungDieuCanChuYDeGiamThieuToiLoiKhiLatGio from './phu-luc/7-nhung-dieu-can-chu-y-de-giam-thieu-toi-loi-khi-lat-gio'
import c8BaiThoVinhNgaiTamTangNghiaTinhDoiDuongQuaTay from './phu-luc/8-bai-tho-vinh-ngai-tam-tang-nghia-tinh-doi-duong-qua-tay'
import c9NeuToYNghiaInTaoKinhVanTrichTuBoAnSiToanThu from './phu-luc/9-neu-to-y-nghia-in-tao-kinh-van-trich-tu-bo-an-si-toan-thu'
import c10BaiVanCungTheNguyenTrongTayTuXaCuaPhapSu from './phu-luc/10-bai-van-cung-the-nguyen-trong-tay-tu-xa-cua-phap-su'
import c11CachLuuThongKinhSachHuuIchChoTheDaoNhanTam from './phu-luc/11-cach-luu-thong-kinh-sach-huu-ich-cho-the-dao-nhan-tam'
import hoiHuong from './phu-luc/hoi-huong'

export default createReadingBook(
  {
    slug: 'an-quang-van-sao-tang-quang-chanh-bien-quyen-4',
    title: 'Ấn Quang Pháp Sư Văn Sao Tăng Quảng Chánh Biên – Quyển 4',
    excerpt: 'Bài ký, tạp trước và phụ lục, quyển cuối của bộ Tăng Quảng Chánh Biên.',
    description: 'Ấn Quang Pháp Sư Văn Sao, bộ Chánh Biên, quyển 4. Mục Ký, mục Tạp trước, phụ lục và lời hồi hướng của dịch giả. Quyển cuối của bộ Tăng Quảng Chánh Biên.\n\nĐây là văn sao (thư từ và bài viết) của Ấn Quang Đại Sư, Tổ thứ mười ba của Tịnh độ tông, khuyên người tín nguyện niệm Phật, giữ vẹn luân thường, tin sâu nhân quả. Bửu Quang Tự đệ tử Như Hòa chuyển ngữ, Minh Tiến và Huệ Trang giảo chánh.',
    thumbnail: '/images/courses/an-quang-van-sao-tang-quang-chanh-bien.jpg',
    instructor: 'Ấn Quang Đại Sư',
    tags: ['an-quang-dai-su', 'tinh-do'],
    createdAt: '2026-12-30',
  },
  [
    {
      slug: 'ky',
      title: 'Ký',
      chapters: [c1BaiKyVeViecNghenhDonChanThanXaLoiCuaThichCa, c2BaiKyLeRuocTuongThichCaNhuLaiBangNgocVeDien, c3BaiKyVeDuyenKhoiChuyenTuTinhNghiepCuaDaiGiac, c4BaiKyTuTrachLoiTrongViecChepKinhHoaNghiemViet, c5BiKyVeViecTrungTuThapThaiTuVaXayLanCanQuanh, c6BiKySangLapBiPhuongBangXiMangBenDuongVenBien, c7BiKyThuatDuyenKhoiLaoNhanVoTruocSangLapAm, c8BiKyGhiCongDucXayGiengTienNhanOPhoDaVietThay, c9BiKyCuaTrinhTietTinhDoVienThuocLuuTrangTruong, c10BaiKyVeTinhNghiepTrinhHieuCuaTrinhNuTranThanh, c11BiKyLePhongSanhNhamSinhNhatCuaPhuNhanCuSi, c12BaiKyNeuToYNghiaAnKinCuaTuanCaiTieuTruc, c13BiKyVeViecTaoLanCanSatBenDuongLenPhatDanh, c14BiKyTrungHungChuaTinhCuOTeNam, c15BiKyVanNienNiemPhatHoiOAmThuongMinh, c16BaiKyNoiThapHoaThanCuaChuaPhoTeTaiPhoDa, c17BaiKyNoiThapHoaThanChuaPhapVuPhoDa, c18BaiKyVeChuyenLyThaiPhuNhanOTranHaiThapDen, c19BaiKyTrungTuThapVienCuaThienSuBachTruongDai, c20BiKyCongDucXayLaiNguPhatTranMangThapTaiTieu, c21BaiKyHuanDuCuaDieuNgoLuatVienOKimLang, c22BiKyThuatDuyenKhoiCuaConDuongGiapTho, c23BiKyThuatDuyenKhoiCuSiNiemPhatLamLienXaTai, c24BaiKyVeChuyenThepVangTuongPhatTiepDanTrong, c25BaiKyVeChuyenVangSanhCuaCuSiNhacVanSanh, c26BaiKyVeChuyenVangSanhCuaPhuNhanUongHamChuong, c27BaiKyVeChuyenVangSanhCuaDuongThaiPhuNhanMe, c28BaiKyVeChuyenCamUngCuaCuSiLucTayLamDauThu, c29BaiKyVeChuyenOVuuSonTuDungTangKinhCacNuiO, c30BaiKyThapPhoDongOOVuuSon, c31BiKyThuatDuyenKhoiSangLapTinhXaBoDe, c32BiKyGhiCongDucSangLapDienTayPhuongTamThanh, c33BiKyTrungTuMieuDiaMauCuaChuaDongChieuOLoa, c34BaiKyVeChuyenVangSanhCuaDaiSuKimThai, c35BaiKyVeChuyenVangSanhCuaCuSiTrieuTonNhan, c36BaiKyVeChuyenVangSanhCuaCuSiSaKienAm, c37BaiKyVeChuyenThoatNanCuaCuSiTramDucTien, c38BaiKyTrungTuCauVaDinhThoTuongQuanAmVaSuLinh],
    },
    {
      slug: 'tap-truoc',
      title: 'Tạp trước',
      chapters: [c1DienThuyetTaiPhanHoiPhatGiaoTrieuDuongBai1Viet, c2DienThuyetTaiPhanHoiPhatGiaoTrieuDuongBai2, c3DienThuyetTaiPhanHoiPhatGiaoTrieuDuongBai3, c4DienThuyetTaiPhanHoiPhatGiaoTrieuDuongBai4, c5NoiVeChuyenBotNgotCoTheVanHoiKiepVan, c6NoiVeChuyenOngNhacBoVanViChaMeLapPhatDuong, c7PhoKhuyenYeuTiecSanhMangLoaiVatVaDungXaPhong, c8DeNghiBienPhapDuPhongDeTieuTaiBaoVeSanhMang, c9BanVeNhanQuaLaCanBanCuaThanhGiaoNhoVaThich, c10PhoKhuyenKiengGietAnChayDeVanHoiKiepVan, c11NeuToYNghiaAnTangVeHanhTrangCuaPhungBinhTrai, c12NeuToYNghiaAnKinCuaTacPhamKhangMauVangSanh, c13NeuToYNghiaAnKinCuaTacPhamGiangMauQuachThai, c14SuTichVangSanhCuaUuBaDiTranLieuThuongVaNeu, c15NeuToYNghiaAnTangCuaThatDaiTuBi, c16NeuToYNghiaAnKinVeSuThucVangSanhCuaPhuNhan, c17NeuToYNghiaAnKinCuaChuyenCuSiLieuNghiaTao, c18BayToNhungYNghiaAnKinCuaLoiTuaChucThoCho, c19NeuBayNghiaLyAnKinVeHanhTrangCuaPhuNhanLam, c20NeuBayYNghiaAnKinTrongChuyenVangSanhCuaPhu, c21NeuBayYNghiaAnKinCuaBoSachTuBiKinh, c22TrinhBayNghiaLyAnKinCuaViecXayKemThapCuaNi, c23BayToYNghiaAnKinCuaViecLapTruongHocTrongNha, c24DuyenKhoiCuaHoiNghienCuuPhatHocCaoChauTinh, c25DuyenKhoiCuaThuongHaiPhatHocBienTapXa, c26DeTuVaDuyenKhoiCuaHoiThuongTrai, c27DuyenKhoiQuyenMoXayDungTinhDoDuongTaiLieuThi, c28BaiVanCungThinhPhapSuTinhQuyenGiangKinhPhap, c29BaiVanCungThinhPhapSuTinhQuyenGiangDiDaSoSao, c30QuangCaoKhaiTruongTiemBanDoChayCuaNinhBaCong, c31BaiTieuThamDanhChoLeCuHanhPhapHoiThuyLucViet, c32BaiTieuThamDanhChoCacVongLinhVietThay, c33BaiTieuThamDanhChoVongLinhTrongTraiHoiThuyLuc, c34BaiTieuThamDanhChoVongLinhTrongLeCauSieuCha, c35VanTeOngThinhDanHoaiVietThaySuLieuDu, c36VanTeCuSiHanSonHyVietThayChoThuongTruPhapVu, c37VanTeBaNoiOngHoGiaKhoaVietThay, c38TanDuongTuongPhatADiDa, c39BaiTanDuongBucHinhQuanAmODauCuonSachQuanAm, c40BaiTanDuongBucHinhViTangBiDien, c41TinhDoVanDapVaLoiTua, c42ViTaiGiaDeTuLuocNoiTamQuyNguGioiThapThien, c43DayBaTyKheoNiXBaNayLaNguoiXuatGiaThuocDong, c44GioiDuongTieuThucBang, c45UMinhGioiDiep, c46DayTranSanhOngNaySongNhoTaiTruongHocHoaVuO, c47DayNhungNghiaLyVePhapMonTinhDoVaCachDoiTri, c48BienDinhVeSuSaiNgoaTrongViecSatSanhTeLeTai, c49BaiChucTungNhanViecKhanhThanhNgoiChuaMoiCua, c50BaiTungPhoHoiHuongViecQuyenMoKhacKinhHoaNghiem, c51DeTuChoTapSachHamSonDaiSuLucVinh, c52DeTaiTamPhatCac, c53DeMinhTamKienTanhTrai, c54DeTuChoSachTienPhatHopTong, c55ViChuRapHatXThuongDuong, c56LoiChucDanhChoDipXuatBanNguyetSanDaiVan, c57DienTuHoanNghenhHoiPhatGiaoDongDoanhNhatBan, c58BaiMinhTrenBiaMoCuaHoangThaiPhuNhanMeOngLy, c59BaiCaNgoiNhanDipMungCuSiPhanDoiPhuSapDuoc, c60CaTungHanhCaoDepCuaCuSiVuongHanPhu, c61CaNgoiChuyenQuyTayCuaTuongThaiPhuNhanMeOng, c62CaNgoiChuyenQuyTayCuaUanKhongTruongPhuNhanBa, c63CaNgoiHanhDepCuaDuongThaiPhuNhanMeOngVuong, c64CaTungDiemLanhDoChepKinhCuaPhuNhanCungVien, c65NeuBayYNghiaAnTangCuaViecKhuyenTriKinhKimCang, c66NeuBayYNghiaAnKinCuaBaMuoiHaiUngThanQuanThe, c67DeTuChoBoGiaNgonLuc, c68DeTuChoSachPhatThuyetLuanChuyenNguDaoToiPhuoc, c69BaiCaTungViecNghienVangDeVeNhungHinhTuong],
    },
    {
      slug: 'phu-luc',
      title: 'Phụ lục',
      chapters: [c1BaiKyVeChuyenQuanAmBoTatUngTichTaiChuaVien, c2GhiLaiLoiSoVoiNoiMoVeNiemPhatTamMuoi, c3KhuyenThieuHuyDamThu, c4PhuongThuocThanDieuDeCaiThuocPhien, c5NguyenBatLoiBatChoBoTangQuangVanSao, c6CongDucInTaoKinhTuong, c7NhungDieuCanChuYDeGiamThieuToiLoiKhiLatGio, c8BaiThoVinhNgaiTamTangNghiaTinhDoiDuongQuaTay, c9NeuToYNghiaInTaoKinhVanTrichTuBoAnSiToanThu, c10BaiVanCungTheNguyenTrongTayTuXaCuaPhapSu, c11CachLuuThongKinhSachHuuIchChoTheDaoNhanTam, hoiHuong],
    },
  ],
)
