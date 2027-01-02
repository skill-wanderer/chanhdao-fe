import { createReadingBook } from '../reading-book'
import loiTua from './mo-dau/loi-tua'
import suCamUngTaoTuongPhatCuaVuaUuDienVaBaTuNac from './quyen-thuong/su-cam-ung-tao-tuong-phat-cua-vua-uu-dien-va-ba-tu-nac'
import suCamUngHoaTuongPhatCuaVuaAnhThang from './quyen-thuong/su-cam-ung-hoa-tuong-phat-cua-vua-anh-thang'
import suCamUngMongThayTuongPhatCuaMinhDeNhaHan from './quyen-thuong/su-cam-ung-mong-thay-tuong-phat-cua-minh-de-nha-han'
import suCamUngThinhTuongPhatCuaLuongVoDe from './quyen-thuong/su-cam-ung-thinh-tuong-phat-cua-luong-vo-de'
import suCamUngDiTaoTuongPhatDuocTuCungDiemLaTroVe from './quyen-thuong/su-cam-ung-di-tao-tuong-phat-duoc-tu-cung-diem-la-tro-ve'
import suCamUngTaoTuongPhatCuuDuocMangChong from './quyen-thuong/su-cam-ung-tao-tuong-phat-cuu-duoc-mang-chong'
import suCamUngTaoTuongPhatDuocThayCoiCucLac from './quyen-thuong/su-cam-ung-tao-tuong-phat-duoc-thay-coi-cuc-lac'
import suCamUngCuaHaiNguoiNgheoDemTienVangThueHoaTuongPhat from './quyen-thuong/su-cam-ung-cua-hai-nguoi-ngheo-dem-tien-vang-thue-hoa-tuong-phat'
import suCamUngGopTienTaoTuongPhatDuocThoatKho from './quyen-thuong/su-cam-ung-gop-tien-tao-tuong-phat-duoc-thoat-kho'
import suCamUngTaoTuongPhatVaBoTatDuocSinhLenCungTroiDauSuat from './quyen-thuong/su-cam-ung-tao-tuong-phat-va-bo-tat-duoc-sinh-len-cung-troi-dau-suat'
import suCamUngThoHoaTuongPhatADiDaDuocVangSinh from './quyen-thuong/su-cam-ung-tho-hoa-tuong-phat-a-di-da-duoc-vang-sinh'
import suCamUngTaoTuongADiDaCaoBaTacCuaThichDaoDu from './quyen-thuong/su-cam-ung-tao-tuong-a-di-da-cao-ba-tac-cua-thich-dao-du'
import suCamUngTaoTuongPhatCuuDuocSongThan from './quyen-thuong/su-cam-ung-tao-tuong-phat-cuu-duoc-song-than'
import suCamUngTaoTuongPhatCuuChungSinhOTamDo from './quyen-thuong/su-cam-ung-tao-tuong-phat-cuu-chung-sinh-o-tam-do'
import suCamUngTaoTuongPhatCuaSaMonTangCao from './quyen-thuong/su-cam-ung-tao-tuong-phat-cua-sa-mon-tang-cao'
import suCamUngPhatHoaChimAnhVoDanNguoiNiemPhat from './quyen-thuong/su-cam-ung-phat-hoa-chim-anh-vo-dan-nguoi-niem-phat'
import suCamUngPhatHoaLamThanCaDanDoNguoiNiemPhat from './quyen-thuong/su-cam-ung-phat-hoa-lam-than-ca-dan-do-nguoi-niem-phat'
import suCamUngNiemPhatDuocThoatKhoDiaNguc from './quyen-thuong/su-cam-ung-niem-phat-duoc-thoat-kho-dia-nguc'
import suCamUngTaoTuongPhatASucBeCuaThichSongHue from './quyen-thuong/su-cam-ung-tao-tuong-phat-a-suc-be-cua-thich-song-hue'
import suCamUngTaoTuongPhatConDuocSongThemNamMuoiNam from './quyen-thuong/su-cam-ung-tao-tuong-phat-con-duoc-song-them-nam-muoi-nam'
import suCamUngCauNguyenPhatDuocSuDuocGiauSang from './quyen-thuong/su-cam-ung-cau-nguyen-phat-duoc-su-duoc-giau-sang'
import suCamUngDemMotDongTienCungPhatDuocGiauSang from './quyen-thuong/su-cam-ung-dem-mot-dong-tien-cung-phat-duoc-giau-sang'
import suCamUngNguoiPhaGioiXungHieuPhatDuocSuLaiDacGioi from './quyen-thuong/su-cam-ung-nguoi-pha-gioi-xung-hieu-phat-duoc-su-lai-dac-gioi'
import suCamUngTaoTuongPhatDuocSuDuocKhoiToi from './quyen-thuong/su-cam-ung-tao-tuong-phat-duoc-su-duoc-khoi-toi'
import suCamUngMotThaiPhuDuocPhatDuocSuCuuKhoiNan from './quyen-thuong/su-cam-ung-mot-thai-phu-duoc-phat-duoc-su-cuu-khoi-nan'
import suCamUngTaoTuongPhatDuocSuDuocHoanSinh from './quyen-thuong/su-cam-ung-tao-tuong-phat-duoc-su-duoc-hoan-sinh'
import suCamUngTaoTuongPhatTyLoGiaNaTruDuocChuongNan from './quyen-thuong/su-cam-ung-tao-tuong-phat-ty-lo-gia-na-tru-duoc-chuong-nan'
import suCamUngDucDongHiepThanTuXungVoGiaDaBa from './quyen-thuong/su-cam-ung-duc-dong-hiep-than-tu-xung-vo-gia-da-ba'
import suCamUngVeTuongNganDucPhatCuaNgaiThichHamChieu from './quyen-thuong/su-cam-ung-ve-tuong-ngan-duc-phat-cua-ngai-thich-ham-chieu'
import suCamUngVeViecTruyenThuaCuaHaiBoManDaLa from './quyen-thuong/su-cam-ung-ve-viec-truyen-thua-cua-hai-bo-man-da-la'
import suCamUngLeBaiKimCangManDaLaDuocAnhHuongGiaiThoat from './quyen-thuong/su-cam-ung-le-bai-kim-cang-man-da-la-duoc-anh-huong-giai-thoat'
import suCamUngNiemThanhChungThaiTangManDaLaDuocThoatNan from './quyen-thuong/su-cam-ung-niem-thanh-chung-thai-tang-man-da-la-duoc-thoat-nan'
import suCamUngXaLoiHienDiemLanh from './quyen-thuong/su-cam-ung-xa-loi-hien-diem-lanh'
import suCamUngOngADacTaoChuaThapDuocHoanSinh from './quyen-thuong/su-cam-ung-ong-a-dac-tao-chua-thap-duoc-hoan-sinh'
import suCamUngNhoBanCuTaoChuaThapDuocLiaThanMangXa from './quyen-thuong/su-cam-ung-nho-ban-cu-tao-chua-thap-duoc-lia-than-mang-xa'
import suCamUngNiemQuanAmPhatNguyenLamThapPhatDuocKhoiToiChet from './quyen-thuong/su-cam-ung-niem-quan-am-phat-nguyen-lam-thap-phat-duoc-khoi-toi-chet'
import suCamUngDoNenTinhXaCuaTruongGiaTuDat from './quyen-thuong/su-cam-ung-do-nen-tinh-xa-cua-truong-gia-tu-dat'
import suCamUngVeQuaLanhXayCatChuaSauKhiPhatNhapDiet from './quyen-thuong/su-cam-ung-ve-qua-lanh-xay-cat-chua-sau-khi-phat-nhap-diet'
import suCamUngDungChiecGayLamTruVachTinhXaDuocKhoiChetYeu from './quyen-thuong/su-cam-ung-dung-chiec-gay-lam-tru-vach-tinh-xa-duoc-khoi-chet-yeu'
import suCamUngQuetSanTinhXaDuocSinhCoiTroi from './quyen-thuong/su-cam-ung-quet-san-tinh-xa-duoc-sinh-coi-troi'
import suCamUngDoTaoTinhXaChaMeNhieuDoiDuocThemPhuoc from './quyen-thuong/su-cam-ung-do-tao-tinh-xa-cha-me-nhieu-doi-duoc-them-phuoc'
import suCamUngVeOaiDucCuaTinhXaPhatTaiNuocThatLaPhietTatDe from './quyen-thuong/su-cam-ung-ve-oai-duc-cua-tinh-xa-phat-tai-nuoc-that-la-phiet-tat-de'
import suCamUngCuaDuaTreChoiDuaDungLaCayLamTinhXaDuocSongLau from './quyen-thuong/su-cam-ung-cua-dua-tre-choi-dua-dung-la-cay-lam-tinh-xa-duoc-song-lau'
import suCamUngThayTyKheoToDapLoVachDuocTangTho from './quyen-thuong/su-cam-ung-thay-ty-kheo-to-dap-lo-vach-duoc-tang-tho'
import suCamUngVuaNuocKimDiaSuaChuaHuDuocThemTuoi from './quyen-thuong/su-cam-ung-vua-nuoc-kim-dia-sua-chua-hu-duoc-them-tuoi'
import suCamUngTungKinhHoaNghiemTrungKienNhoNuocRuaTayDuocSinhCoiTroi from './quyen-trung/su-cam-ung-tung-kinh-hoa-nghiem-trung-kien-nho-nuoc-rua-tay-duoc-sinh-coi-troi'
import suCamUngKinhHoaNghiemDoiChoNamTrenKinhAHam from './quyen-trung/su-cam-ung-kinh-hoa-nghiem-doi-cho-nam-tren-kinh-a-ham'
import suCamUngTungKinhHoaNghiemDuocTangThuocTien from './quyen-trung/su-cam-ung-tung-kinh-hoa-nghiem-duoc-tang-thuoc-tien'
import suCamUngPhapLucKinhHoaNghiemDanhLuiATuLa from './quyen-trung/su-cam-ung-phap-luc-kinh-hoa-nghiem-danh-lui-a-tu-la'
import suCamUngTungBaiKeKinhHoaNghiemPhaDuocDiaNguc from './quyen-trung/su-cam-ung-tung-bai-ke-kinh-hoa-nghiem-pha-duoc-dia-nguc'
import suCamUngLongTuThanhTamHocKinhAHam from './quyen-trung/su-cam-ung-long-tu-thanh-tam-hoc-kinh-a-ham'
import suCamUngSuTangDuTungKinhAHamDuocSinhVeTinhDo from './quyen-trung/su-cam-ung-su-tang-du-tung-kinh-a-ham-duoc-sinh-ve-tinh-do'
import suCamUngTaKinhAHamDuocSinhCoiTroi from './quyen-trung/su-cam-ung-ta-kinh-a-ham-duoc-sinh-coi-troi'
import suCamUngConChoNgheKinhAHamSauDuocChungQua from './quyen-trung/su-cam-ung-con-cho-nghe-kinh-a-ham-sau-duoc-chung-qua'
import suCamUngBayDoiNgheTangATyDatMaDuocGiaiThoat from './quyen-trung/su-cam-ung-bay-doi-nghe-tang-a-ty-dat-ma-duoc-giai-thoat'
import suCamUngConChuotNgheTangLuatDuocDaoQua from './quyen-trung/su-cam-ung-con-chuot-nghe-tang-luat-duoc-dao-qua'
import suCamUngCuaTyKheoThoTriTangLuat from './quyen-trung/su-cam-ung-cua-ty-kheo-tho-tri-tang-luat'
import suCamUngThoTriKinhDaiTapDietToiNguNghich from './quyen-trung/su-cam-ung-tho-tri-kinh-dai-tap-diet-toi-ngu-nghich'
import suCamUngNgheTenKinhPhuongDangDuocSinhTinhDo from './quyen-trung/su-cam-ung-nghe-ten-kinh-phuong-dang-duoc-sinh-tinh-do'
import suCamUngTuPhuongDangSamPhapDuocThoKy from './quyen-trung/su-cam-ung-tu-phuong-dang-sam-phap-duoc-tho-ky'
import suCamUngVeGiangTungKinhDuyMaCat from './quyen-trung/su-cam-ung-ve-giang-tung-kinh-duy-ma-cat'
import suCamUngTaKinhDuyMaCuuMinhVaSongThan from './quyen-trung/su-cam-ung-ta-kinh-duy-ma-cuu-minh-va-song-than'
import suCamUngVeGiangKinhLangNghiem from './quyen-trung/su-cam-ung-ve-giang-kinh-lang-nghiem'
import suCamUngVeGiangTungThangMan from './quyen-trung/su-cam-ung-ve-giang-tung-thang-man'
import suCamUngVeTuTapKinhQuanVoLuongTho from './quyen-trung/su-cam-ung-ve-tu-tap-kinh-quan-vo-luong-tho'
import suCamUngCuaTyKheoThichTangCam from './quyen-trung/su-cam-ung-cua-ty-kheo-thich-tang-cam'
import suCamUngVeDienGiangKinhKimQuangMinh from './quyen-trung/su-cam-ung-ve-dien-giang-kinh-kim-quang-minh'
import suCamUngTaoKinhKimQuangMinhSieuDoOanGia from './quyen-trung/su-cam-ung-tao-kinh-kim-quang-minh-sieu-do-oan-gia'
import suCamUngVeDocTungThuTaKinhDuocSu from './quyen-trung/su-cam-ung-ve-doc-tung-thu-ta-kinh-duoc-su'
import suCamUngVeThuTaKinhTyLoGiaNa from './quyen-trung/su-cam-ung-ve-thu-ta-kinh-ty-lo-gia-na'
import suCamUngVeDeoMangTuyCauDaLaNi from './quyen-trung/su-cam-ung-ve-deo-mang-tuy-cau-da-la-ni'
import suCamUngVeOaiThanCuaTonThangDaLaNi from './quyen-trung/su-cam-ung-ve-oai-than-cua-ton-thang-da-la-ni'
import suCamUngVeViecNgheKinhThoMang from './quyen-trung/su-cam-ung-ve-viec-nghe-kinh-tho-mang'
import suCamUngVeBienChepTriTungBatNhaTamKinh from './quyen-trung/su-cam-ung-ve-bien-chep-tri-tung-bat-nha-tam-kinh'
import suCamUngKhiDichKinhDaiBatNha from './quyen-trung/su-cam-ung-khi-dich-kinh-dai-bat-nha'
import suCamUngKhiCungDuongKinhDaiBatNha from './quyen-trung/su-cam-ung-khi-cung-duong-kinh-dai-bat-nha'
import suCamUngVeTaKinhDaiBatNha from './quyen-trung/su-cam-ung-ve-ta-kinh-dai-bat-nha'
import suCamUngVeNgheVaTungKinhDaiBatNha from './quyen-trung/su-cam-ung-ve-nghe-va-tung-kinh-dai-bat-nha'
import suCamUngVeBienChepDocTungKinhKimCangBatNha from './quyen-trung/su-cam-ung-ve-bien-chep-doc-tung-kinh-kim-cang-bat-nha'
import suCamUngVeViecGiangTungKinhNhanVuongBatNha from './quyen-trung/su-cam-ung-ve-viec-giang-tung-kinh-nhan-vuong-bat-nha'
import suCamUngVeTungKinhVoLuongNghia from './quyen-trung/su-cam-ung-ve-tung-kinh-vo-luong-nghia'
import suCamUngTungKinhPhapHoaMoiVaLuoiKhongHuRa from './quyen-trung/su-cam-ung-tung-kinh-phap-hoa-moi-va-luoi-khong-hu-ra'
import suCamUngTungKinhPhapHoaDuocSinhVeTinhDo from './quyen-trung/su-cam-ung-tung-kinh-phap-hoa-duoc-sinh-ve-tinh-do'
import suCamUngVeCungDuongKinhPhapHoa from './quyen-trung/su-cam-ung-ve-cung-duong-kinh-phap-hoa'
import suCamUngVeTruyenBaKinhDaiNietBan from './quyen-trung/su-cam-ung-ve-truyen-ba-kinh-dai-niet-ban'
import suCamUngTaTungKinhNietBanDuocSinhVeCoiPhatVoDong from './quyen-trung/su-cam-ung-ta-tung-kinh-niet-ban-duoc-sinh-ve-coi-phat-vo-dong'
import suCamUngKhiDucVanThuHaSinh from './quyen-ha/su-cam-ung-khi-duc-van-thu-ha-sinh'
import suCamUngDucVanThuHoaLamBanNu from './quyen-ha/su-cam-ung-duc-van-thu-hoa-lam-ban-nu'
import suCamUngCauVanThuBoTat from './quyen-ha/su-cam-ung-cau-van-thu-bo-tat'
import suCamUngTaoTuongDucVanThu from './quyen-ha/su-cam-ung-tao-tuong-duc-van-thu'
import suCamUngTaoTuongPhoHienBoTat from './quyen-ha/su-cam-ung-tao-tuong-pho-hien-bo-tat'
import suCamUngCuaTuongDucDiLacONuocOTranh from './quyen-ha/su-cam-ung-cua-tuong-duc-di-lac-o-nuoc-o-tranh'
import suCamUngVeTaoTuongBoTatDiLac from './quyen-ha/su-cam-ung-ve-tao-tuong-bo-tat-di-lac'
import suCamUngCuaTuongBoTatQuanTheAm from './quyen-ha/su-cam-ung-cua-tuong-bo-tat-quan-the-am'
import suCamUngNiemQuanAmDuocSongLau from './quyen-ha/su-cam-ung-niem-quan-am-duoc-song-lau'
import suCamUngCungDuongTuongQuanAmHuMuc from './quyen-ha/su-cam-ung-cung-duong-tuong-quan-am-hu-muc'
import suCamUngTaoTuongThapNhatDienAm from './quyen-ha/su-cam-ung-tao-tuong-thap-nhat-dien-am'
import suCamUngCuaTuongThienThuThienNhan from './quyen-ha/su-cam-ung-cua-tuong-thien-thu-thien-nhan'
import suCamUngHoaTuongThienThuNhan from './quyen-ha/su-cam-ung-hoa-tuong-thien-thu-nhan'
import suCamUngCuaSauBucTuongQuanAm from './quyen-ha/su-cam-ung-cua-sau-buc-tuong-quan-am'
import suCamUngVeTuongQuanAmDiaTang from './quyen-ha/su-cam-ung-ve-tuong-quan-am-dia-tang'
import suCamUngKhiTaoTuongDaiTheChiBoTat from './quyen-ha/su-cam-ung-khi-tao-tuong-dai-the-chi-bo-tat'
import suCamUngCuaTuongDiaTangBoTat from './quyen-ha/su-cam-ung-cua-tuong-dia-tang-bo-tat'
import suCamUngCuaPhapTuongNamViBoTat from './quyen-ha/su-cam-ung-cua-phap-tuong-nam-vi-bo-tat'
import suCamUngCuaTuongDietAcThuBoTat from './quyen-ha/su-cam-ung-cua-tuong-diet-ac-thu-bo-tat'
import suCamUngCuaTuongDuocVuongDuocThuongBoTat from './quyen-ha/su-cam-ung-cua-tuong-duoc-vuong-duoc-thuong-bo-tat'
import suCamUngCuaDaLaNiTuTaiVuongBoTat from './quyen-ha/su-cam-ung-cua-da-la-ni-tu-tai-vuong-bo-tat'
import suCamUngTaoTuongLongThoBoTat from './quyen-ha/su-cam-ung-tao-tuong-long-tho-bo-tat'
import loiKeSauCungCuaDichGia from './phu-luc/loi-ke-sau-cung-cua-dich-gia'
import canhVoThuong from './phu-luc/canh-vo-thuong'

export default createReadingBook(
  {
    slug: 'tam-bao-cam-ung-yeu-luoc-luc',
    title: 'Tam Bảo Cảm Ứng Yếu Lược Lục',
    excerpt: 'Một trăm lẻ tám truyện cảm ứng về Phật, Pháp và Tăng do ngài Thích Phi Trược tập thành, Hòa thượng Thích Thiền Tâm dịch.',
    description: 'Ba quyển ghi lại sự linh ứng của việc tạo tượng và niệm Phật, của việc trì tụng, biên chép kinh điển, và của chư vị Bồ-tát. Mỗi truyện đều ghi rõ sách được trích lục.',
    thumbnail: '/images/courses/tam-bao-cam-ung-yeu-luoc-luc.jpg',
    instructor: 'Ngài Thích Phi Trược',
    tags: ['nhan-qua', 'tinh-do', 'thich-thien-tam'],
    createdAt: '2027-01-03',
  },
  [
    {
      slug: 'mo-dau',
      title: 'Mở đầu',
      chapters: [loiTua],
    },
    {
      slug: 'quyen-thuong',
      title: 'Quyển Thượng',
      chapters: [suCamUngTaoTuongPhatCuaVuaUuDienVaBaTuNac, suCamUngHoaTuongPhatCuaVuaAnhThang, suCamUngMongThayTuongPhatCuaMinhDeNhaHan, suCamUngThinhTuongPhatCuaLuongVoDe, suCamUngDiTaoTuongPhatDuocTuCungDiemLaTroVe, suCamUngTaoTuongPhatCuuDuocMangChong, suCamUngTaoTuongPhatDuocThayCoiCucLac, suCamUngCuaHaiNguoiNgheoDemTienVangThueHoaTuongPhat, suCamUngGopTienTaoTuongPhatDuocThoatKho, suCamUngTaoTuongPhatVaBoTatDuocSinhLenCungTroiDauSuat, suCamUngThoHoaTuongPhatADiDaDuocVangSinh, suCamUngTaoTuongADiDaCaoBaTacCuaThichDaoDu, suCamUngTaoTuongPhatCuuDuocSongThan, suCamUngTaoTuongPhatCuuChungSinhOTamDo, suCamUngTaoTuongPhatCuaSaMonTangCao, suCamUngPhatHoaChimAnhVoDanNguoiNiemPhat, suCamUngPhatHoaLamThanCaDanDoNguoiNiemPhat, suCamUngNiemPhatDuocThoatKhoDiaNguc, suCamUngTaoTuongPhatASucBeCuaThichSongHue, suCamUngTaoTuongPhatConDuocSongThemNamMuoiNam, suCamUngCauNguyenPhatDuocSuDuocGiauSang, suCamUngDemMotDongTienCungPhatDuocGiauSang, suCamUngNguoiPhaGioiXungHieuPhatDuocSuLaiDacGioi, suCamUngTaoTuongPhatDuocSuDuocKhoiToi, suCamUngMotThaiPhuDuocPhatDuocSuCuuKhoiNan, suCamUngTaoTuongPhatDuocSuDuocHoanSinh, suCamUngTaoTuongPhatTyLoGiaNaTruDuocChuongNan, suCamUngDucDongHiepThanTuXungVoGiaDaBa, suCamUngVeTuongNganDucPhatCuaNgaiThichHamChieu, suCamUngVeViecTruyenThuaCuaHaiBoManDaLa, suCamUngLeBaiKimCangManDaLaDuocAnhHuongGiaiThoat, suCamUngNiemThanhChungThaiTangManDaLaDuocThoatNan, suCamUngXaLoiHienDiemLanh, suCamUngOngADacTaoChuaThapDuocHoanSinh, suCamUngNhoBanCuTaoChuaThapDuocLiaThanMangXa, suCamUngNiemQuanAmPhatNguyenLamThapPhatDuocKhoiToiChet, suCamUngDoNenTinhXaCuaTruongGiaTuDat, suCamUngVeQuaLanhXayCatChuaSauKhiPhatNhapDiet, suCamUngDungChiecGayLamTruVachTinhXaDuocKhoiChetYeu, suCamUngQuetSanTinhXaDuocSinhCoiTroi, suCamUngDoTaoTinhXaChaMeNhieuDoiDuocThemPhuoc, suCamUngVeOaiDucCuaTinhXaPhatTaiNuocThatLaPhietTatDe, suCamUngCuaDuaTreChoiDuaDungLaCayLamTinhXaDuocSongLau, suCamUngThayTyKheoToDapLoVachDuocTangTho, suCamUngVuaNuocKimDiaSuaChuaHuDuocThemTuoi],
    },
    {
      slug: 'quyen-trung',
      title: 'Quyển Trung',
      chapters: [suCamUngTungKinhHoaNghiemTrungKienNhoNuocRuaTayDuocSinhCoiTroi, suCamUngKinhHoaNghiemDoiChoNamTrenKinhAHam, suCamUngTungKinhHoaNghiemDuocTangThuocTien, suCamUngPhapLucKinhHoaNghiemDanhLuiATuLa, suCamUngTungBaiKeKinhHoaNghiemPhaDuocDiaNguc, suCamUngLongTuThanhTamHocKinhAHam, suCamUngSuTangDuTungKinhAHamDuocSinhVeTinhDo, suCamUngTaKinhAHamDuocSinhCoiTroi, suCamUngConChoNgheKinhAHamSauDuocChungQua, suCamUngBayDoiNgheTangATyDatMaDuocGiaiThoat, suCamUngConChuotNgheTangLuatDuocDaoQua, suCamUngCuaTyKheoThoTriTangLuat, suCamUngThoTriKinhDaiTapDietToiNguNghich, suCamUngNgheTenKinhPhuongDangDuocSinhTinhDo, suCamUngTuPhuongDangSamPhapDuocThoKy, suCamUngVeGiangTungKinhDuyMaCat, suCamUngTaKinhDuyMaCuuMinhVaSongThan, suCamUngVeGiangKinhLangNghiem, suCamUngVeGiangTungThangMan, suCamUngVeTuTapKinhQuanVoLuongTho, suCamUngCuaTyKheoThichTangCam, suCamUngVeDienGiangKinhKimQuangMinh, suCamUngTaoKinhKimQuangMinhSieuDoOanGia, suCamUngVeDocTungThuTaKinhDuocSu, suCamUngVeThuTaKinhTyLoGiaNa, suCamUngVeDeoMangTuyCauDaLaNi, suCamUngVeOaiThanCuaTonThangDaLaNi, suCamUngVeViecNgheKinhThoMang, suCamUngVeBienChepTriTungBatNhaTamKinh, suCamUngKhiDichKinhDaiBatNha, suCamUngKhiCungDuongKinhDaiBatNha, suCamUngVeTaKinhDaiBatNha, suCamUngVeNgheVaTungKinhDaiBatNha, suCamUngVeBienChepDocTungKinhKimCangBatNha, suCamUngVeViecGiangTungKinhNhanVuongBatNha, suCamUngVeTungKinhVoLuongNghia, suCamUngTungKinhPhapHoaMoiVaLuoiKhongHuRa, suCamUngTungKinhPhapHoaDuocSinhVeTinhDo, suCamUngVeCungDuongKinhPhapHoa, suCamUngVeTruyenBaKinhDaiNietBan, suCamUngTaTungKinhNietBanDuocSinhVeCoiPhatVoDong],
    },
    {
      slug: 'quyen-ha',
      title: 'Quyển Hạ',
      chapters: [suCamUngKhiDucVanThuHaSinh, suCamUngDucVanThuHoaLamBanNu, suCamUngCauVanThuBoTat, suCamUngTaoTuongDucVanThu, suCamUngTaoTuongPhoHienBoTat, suCamUngCuaTuongDucDiLacONuocOTranh, suCamUngVeTaoTuongBoTatDiLac, suCamUngCuaTuongBoTatQuanTheAm, suCamUngNiemQuanAmDuocSongLau, suCamUngCungDuongTuongQuanAmHuMuc, suCamUngTaoTuongThapNhatDienAm, suCamUngCuaTuongThienThuThienNhan, suCamUngHoaTuongThienThuNhan, suCamUngCuaSauBucTuongQuanAm, suCamUngVeTuongQuanAmDiaTang, suCamUngKhiTaoTuongDaiTheChiBoTat, suCamUngCuaTuongDiaTangBoTat, suCamUngCuaPhapTuongNamViBoTat, suCamUngCuaTuongDietAcThuBoTat, suCamUngCuaTuongDuocVuongDuocThuongBoTat, suCamUngCuaDaLaNiTuTaiVuongBoTat, suCamUngTaoTuongLongThoBoTat],
    },
    {
      slug: 'phu-luc',
      title: 'Phụ lục',
      chapters: [loiKeSauCungCuaDichGia, canhVoThuong],
    },
  ],
)
