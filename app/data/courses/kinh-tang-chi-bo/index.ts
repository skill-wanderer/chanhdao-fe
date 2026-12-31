import { createReadingBook } from '../reading-book'
import gioiThieuKinhTangChiBo from './gioi-thieu/gioi-thieu-kinh-tang-chi-bo'
import c1IPhamSac from './chuong-mot-phap/1-i-pham-sac'
import c1IiPhamDoanTrienCai from './chuong-mot-phap/1-ii-pham-doan-trien-cai'
import c1IiiPhamKhoSuDung from './chuong-mot-phap/1-iii-pham-kho-su-dung'
import c1IvPhamKhongDieuPhuc from './chuong-mot-phap/1-iv-pham-khong-dieu-phuc'
import c1VPhamDatHuongVaTrongSang from './chuong-mot-phap/1-v-pham-dat-huong-va-trong-sang'
import c1ViPhamBungNgonTay from './chuong-mot-phap/1-vi-pham-bung-ngon-tay'
import c1ViiPhamTinhTan from './chuong-mot-phap/1-vii-pham-tinh-tan'
import c1ViiiPhamLamBanVoiThien from './chuong-mot-phap/1-viii-pham-lam-ban-voi-thien'
import c1IxPhamPhongDat from './chuong-mot-phap/1-ix-pham-phong-dat'
import c1XPhamPhiPhap1 from './chuong-mot-phap/1-x-pham-phi-phap-1'
import c1PhamPhiPhap2 from './chuong-mot-phap/1-pham-phi-phap-2'
import c1XiPhamThuMuoiMot from './chuong-mot-phap/1-xi-pham-thu-muoi-mot'
import c1XiiPhamVoPham from './chuong-mot-phap/1-xii-pham-vo-pham'
import c1XiiiPhamMotNguoi from './chuong-mot-phap/1-xiii-pham-mot-nguoi'
import c1XivPhamNguoiToiThang from './chuong-mot-phap/1-xiv-pham-nguoi-toi-thang'
import c1XvPhamKhongTheCoDuoc from './chuong-mot-phap/1-xv-pham-khong-the-co-duoc'
import c1XviPhamMotPhap from './chuong-mot-phap/1-xvi-pham-mot-phap'
import c1XviiPhamChungTu from './chuong-mot-phap/1-xvii-pham-chung-tu'
import c1XviiiPhamMakkhali from './chuong-mot-phap/1-xviii-pham-makkhali'
import c1XixPhamKhongPhongDat from './chuong-mot-phap/1-xix-pham-khong-phong-dat'
import c1XxPhamThienDinh from './chuong-mot-phap/1-xx-pham-thien-dinh'
import c1XxiPhamThienDinh2 from './chuong-mot-phap/1-xxi-pham-thien-dinh-2'
import c2IPhamHinhPhat from './chuong-hai-phap/2-i-pham-hinh-phat'
import c2IiPhamTranhLuan from './chuong-hai-phap/2-ii-pham-tranh-luan'
import c2IiiPhamNguoiNgu from './chuong-hai-phap/2-iii-pham-nguoi-ngu'
import c2IvPhamTamThangBang from './chuong-hai-phap/2-iv-pham-tam-thang-bang'
import c2VPhamHoiChung from './chuong-hai-phap/2-v-pham-hoi-chung'
import c2ViPhamNguoi from './chuong-hai-phap/2-vi-pham-nguoi'
import c2ViiPhamLac from './chuong-hai-phap/2-vii-pham-lac'
import c2ViiiPhamTuong from './chuong-hai-phap/2-viii-pham-tuong'
import c2XPhamKeNgu from './chuong-hai-phap/2-x-pham-ke-ngu'
import c2XiPhamCacHyVong from './chuong-hai-phap/2-xi-pham-cac-hy-vong'
import c2XiiPhamHyCau from './chuong-hai-phap/2-xii-pham-hy-cau'
import c2XvPhamNhapDinh from './chuong-hai-phap/2-xv-pham-nhap-dinh'
import c2XviPhamPhanNo from './chuong-hai-phap/2-xvi-pham-phan-no'
import c2XviiPhamThuMuoiBay from './chuong-hai-phap/2-xvii-pham-thu-muoi-bay'
import c3IPhamNguoiNgu from './chuong-ba-phap/3-i-pham-nguoi-ngu'
import c3IiPhamNguoiDongXe from './chuong-ba-phap/3-ii-pham-nguoi-dong-xe'
import c3IiiPhamNguoi from './chuong-ba-phap/3-iii-pham-nguoi'
import c3IvPhamSuGiaCuaTroi from './chuong-ba-phap/3-iv-pham-su-gia-cua-troi'
import c3VPhamNho from './chuong-ba-phap/3-v-pham-nho'
import c3ViPhamCacBaLaMon from './chuong-ba-phap/3-vi-pham-cac-ba-la-mon'
import c3ViiPhamLon from './chuong-ba-phap/3-vii-pham-lon'
import c3ViiiPhamAnanda from './chuong-ba-phap/3-viii-pham-ananda'
import c3IxPhamSaMon from './chuong-ba-phap/3-ix-pham-sa-mon'
import c3XPhamHatMuoi from './chuong-ba-phap/3-x-pham-hat-muoi'
import c3XiPhamChanhGiac from './chuong-ba-phap/3-xi-pham-chanh-giac'
import c3XiiPhamDoaXu from './chuong-ba-phap/3-xii-pham-doa-xu'
import c3XiiiPhamKusinara from './chuong-ba-phap/3-xiii-pham-kusinara'
import c3XivPhamKeChienSi from './chuong-ba-phap/3-xiv-pham-ke-chien-si'
import c3XvPhamCatTuong from './chuong-ba-phap/3-xv-pham-cat-tuong'
import c3XviPhamLoaThe from './chuong-ba-phap/3-xvi-pham-loa-the'
import c4IPhamBhandagana from './chuong-bon-phap/4-i-pham-bhandagana'
import c4IiPhamHanh from './chuong-bon-phap/4-ii-pham-hanh'
import c4IiiPhamUruvela from './chuong-bon-phap/4-iii-pham-uruvela'
import c4IvPhamBanhXe from './chuong-bon-phap/4-iv-pham-banh-xe'
import c4VPhamRohitassa from './chuong-bon-phap/4-v-pham-rohitassa'
import c4ViPhamNguonSanhPhuoc from './chuong-bon-phap/4-vi-pham-nguon-sanh-phuoc'
import c4ViiPhamNghiepCongDuc from './chuong-bon-phap/4-vii-pham-nghiep-cong-duc'
import c4ViiiPhamKhongHyLuan from './chuong-bon-phap/4-viii-pham-khong-hy-luan'
import c4IxPhamKhongCoRungDong from './chuong-bon-phap/4-ix-pham-khong-co-rung-dong'
import c4XPhamAsuraATuLa from './chuong-bon-phap/4-x-pham-asura-a-tu-la'
import c4XiPhamMayMua from './chuong-bon-phap/4-xi-pham-may-mua'
import c4XiiPhamKesi from './chuong-bon-phap/4-xii-pham-kesi'
import c4XiiiPhamSoHai from './chuong-bon-phap/4-xiii-pham-so-hai'
import c4XivPhamLoaiNguoi from './chuong-bon-phap/4-xiv-pham-loai-nguoi'
import c4XvPhamAnhSang from './chuong-bon-phap/4-xv-pham-anh-sang'
import c4XviPhamCacCan from './chuong-bon-phap/4-xvi-pham-cac-can'
import c4XviiPhamDaoHanh from './chuong-bon-phap/4-xvii-pham-dao-hanh'
import c4XviiiPhamTuTamSo from './chuong-bon-phap/4-xviii-pham-tu-tam-so'
import c4XixPhamChienSi from './chuong-bon-phap/4-xix-pham-chien-si'
import c4XxDaiPham from './chuong-bon-phap/4-xx-dai-pham'
import c4XxiPhamBacChanNhan from './chuong-bon-phap/4-xxi-pham-bac-chan-nhan'
import c4XxiiPhamOUe from './chuong-bon-phap/4-xxii-pham-o-ue'
import c4XxiiiPhamDieuHanh from './chuong-bon-phap/4-xxiii-pham-dieu-hanh'
import c4XxivPhamNghiep from './chuong-bon-phap/4-xxiv-pham-nghiep'
import c4XxvPhamSoHaiPhamToi from './chuong-bon-phap/4-xxv-pham-so-hai-pham-toi'
import c4XxviPhamThangTri from './chuong-bon-phap/4-xxvi-pham-thang-tri'
import c4XxviiPhamNghiepDao from './chuong-bon-phap/4-xxvii-pham-nghiep-dao'
import c4XxviiiPhamTham from './chuong-bon-phap/4-xxviii-pham-tham'
import c5IPhamSucManhHuuHoc from './chuong-nam-phap/5-i-pham-suc-manh-huu-hoc'
import c5IiPhamSucManh from './chuong-nam-phap/5-ii-pham-suc-manh'
import c5IiiPhamNamPhan from './chuong-nam-phap/5-iii-pham-nam-phan'
import c5IvPhamSumana from './chuong-nam-phap/5-iv-pham-sumana'
import c5VPhamVuaMunda from './chuong-nam-phap/5-v-pham-vua-munda'
import c5ViPhamTrienCai from './chuong-nam-phap/5-vi-pham-trien-cai'
import c5ViiPhamTuong from './chuong-nam-phap/5-vii-pham-tuong'
import c5ViiiPhamChienSi from './chuong-nam-phap/5-viii-pham-chien-si'
import c5IxPhamTruongLao from './chuong-nam-phap/5-ix-pham-truong-lao'
import c5XPhamKakudha from './chuong-nam-phap/5-x-pham-kakudha'
import c5XiPhamAnOnTru from './chuong-nam-phap/5-xi-pham-an-on-tru'
import c5XiiPhamAndhakavinda from './chuong-nam-phap/5-xii-pham-andhakavinda'
import c5XiiiPhamBenh from './chuong-nam-phap/5-xiii-pham-benh'
import c5XivPhamVua from './chuong-nam-phap/5-xiv-pham-vua'
import c5XvPhamTikandaki from './chuong-nam-phap/5-xv-pham-tikandaki'
import c5XviPhamDieuPhap from './chuong-nam-phap/5-xvi-pham-dieu-phap'
import c5XviiPhamHiemHan from './chuong-nam-phap/5-xvii-pham-hiem-han'
import c5XviiiPhamNamCuSi from './chuong-nam-phap/5-xviii-pham-nam-cu-si'
import c5XixPhamRung from './chuong-nam-phap/5-xix-pham-rung'
import c5XxPhamBaLaMon from './chuong-nam-phap/5-xx-pham-ba-la-mon'
import c5XxiPhamKimbila from './chuong-nam-phap/5-xxi-pham-kimbila'
import c5XxiiPhamMangNhiec from './chuong-nam-phap/5-xxii-pham-mang-nhiec'
import c5XxiiiPhamDuHanhDai from './chuong-nam-phap/5-xxiii-pham-du-hanh-dai'
import c5XxivPhamTruTaiCho from './chuong-nam-phap/5-xxiv-pham-tru-tai-cho'
import c5XxvPhamAcHanh from './chuong-nam-phap/5-xxv-pham-ac-hanh'
import c5XxviPhamCuTucGioi from './chuong-nam-phap/5-xxvi-pham-cu-tuc-gioi'
import c6IPhamDangDuocCungKinh from './chuong-sau-phap/6-i-pham-dang-duoc-cung-kinh'
import c6IiPhamCanPhaiNho from './chuong-sau-phap/6-ii-pham-can-phai-nho'
import c6IiiPhamTrenTatCa from './chuong-sau-phap/6-iii-pham-tren-tat-ca'
import c6IvPhamChuThien from './chuong-sau-phap/6-iv-pham-chu-thien'
import c6VPhamDhammika from './chuong-sau-phap/6-v-pham-dhammika'
import c6ViDaiPham from './chuong-sau-phap/6-vi-dai-pham'
import c6ViiPhamChuThien from './chuong-sau-phap/6-vii-pham-chu-thien'
import c6ViiiPhamALaHan from './chuong-sau-phap/6-viii-pham-a-la-han'
import c6IxPhamMatLanh from './chuong-sau-phap/6-ix-pham-mat-lanh'
import c6XPhamLoiIch from './chuong-sau-phap/6-x-pham-loi-ich'
import c6XiPhamBaPhap from './chuong-sau-phap/6-xi-pham-ba-phap'
import c6XiiPhamCacKinhKhongNhiepTrongPham from './chuong-sau-phap/6-xii-pham-cac-kinh-khong-nhiep-trong-pham'
import c7IPhamTaiSan from './chuong-bay-phap/7-i-pham-tai-san'
import c7IiPhamTuyMien from './chuong-bay-phap/7-ii-pham-tuy-mien'
import c7IiiPhamVajjiBatKy from './chuong-bay-phap/7-iii-pham-vajji-bat-ky'
import c7IvPhamChuThien from './chuong-bay-phap/7-iv-pham-chu-thien'
import c7VPhamDaiTeDan from './chuong-bay-phap/7-v-pham-dai-te-dan'
import c7ViPhamKhongTuyenBo from './chuong-bay-phap/7-vi-pham-khong-tuyen-bo'
import c7ViiDaiPham from './chuong-bay-phap/7-vii-dai-pham'
import c7ViiiPhamVeLuat from './chuong-bay-phap/7-viii-pham-ve-luat'
import c7IxPhamCacKinhKhongNhiep from './chuong-bay-phap/7-ix-pham-cac-kinh-khong-nhiep'
import c8IPhamTu from './chuong-tam-phap/8-i-pham-tu'
import c8IiPhamLon from './chuong-tam-phap/8-ii-pham-lon'
import c8IiiPhamGiaChu from './chuong-tam-phap/8-iii-pham-gia-chu'
import c8IvPhamBoThi from './chuong-tam-phap/8-iv-pham-bo-thi'
import c8VPhamNgayTraiGioi from './chuong-tam-phap/8-v-pham-ngay-trai-gioi'
import c8ViPhamGotami from './chuong-tam-phap/8-vi-pham-gotami'
import c8ViiPhamDatRungDong from './chuong-tam-phap/8-vii-pham-dat-rung-dong'
import c8ViiiPhamSongDoi from './chuong-tam-phap/8-viii-pham-song-doi'
import c8IxPhamNiem from './chuong-tam-phap/8-ix-pham-niem'
import c8XThamAi from './chuong-tam-phap/8-x-tham-ai'
import c9IPhamChanhGiac from './chuong-chin-phap/9-i-pham-chanh-giac'
import c9IiPhamTiengRongConSuTu from './chuong-chin-phap/9-ii-pham-tieng-rong-con-su-tu'
import c9IiiPhamChoCuTruCuaHuuTinh from './chuong-chin-phap/9-iii-pham-cho-cu-tru-cua-huu-tinh'
import c9IvDaiPham from './chuong-chin-phap/9-iv-dai-pham'
import c9VPhamPancala from './chuong-chin-phap/9-v-pham-pancala'
import c9ViPhamAnOn from './chuong-chin-phap/9-vi-pham-an-on'
import c9ViiPhamNiemXu from './chuong-chin-phap/9-vii-pham-niem-xu'
import c9ViiiPhamChanhCan from './chuong-chin-phap/9-viii-pham-chanh-can'
import c9XPhamTham from './chuong-chin-phap/9-x-pham-tham'
import c10IPhamLoiIch from './chuong-muoi-phap/10-i-pham-loi-ich'
import c10IiPhamHoTri from './chuong-muoi-phap/10-ii-pham-ho-tri'
import c10IiiPhamLon from './chuong-muoi-phap/10-iii-pham-lon'
import c10IvPhamUpaliVaAnanda from './chuong-muoi-phap/10-iv-pham-upali-va-ananda'
import c10VPhamMangNhiec from './chuong-muoi-phap/10-v-pham-mang-nhiec'
import c10ViPhamTamCuaMinh from './chuong-muoi-phap/10-vi-pham-tam-cua-minh'
import c10ViiPhamSongDoi from './chuong-muoi-phap/10-vii-pham-song-doi'
import c10ViiiPhamUocNguyen from './chuong-muoi-phap/10-viii-pham-uoc-nguyen'
import c10IxPhamTruongLao from './chuong-muoi-phap/10-ix-pham-truong-lao'
import c10XPhamNamCuSi from './chuong-muoi-phap/10-x-pham-nam-cu-si'
import c10XiPhamSaMonTuong from './chuong-muoi-phap/10-xi-pham-sa-mon-tuong'
import c10XiiPhamDiXuong from './chuong-muoi-phap/10-xii-pham-di-xuong'
import c10XiiiPhamThanhTinh from './chuong-muoi-phap/10-xiii-pham-thanh-tinh'
import c10XivPhamThienLuong from './chuong-muoi-phap/10-xiv-pham-thien-luong'
import c10XvPhamThanhDao from './chuong-muoi-phap/10-xv-pham-thanh-dao'
import c10XviPhamNguoi from './chuong-muoi-phap/10-xvi-pham-nguoi'
import c10XviiPhamJanussoni from './chuong-muoi-phap/10-xvii-pham-janussoni'
import c10XviiiPhamThienLuong from './chuong-muoi-phap/10-xviii-pham-thien-luong'
import c10XxiPhamThanDoNghiepSanh from './chuong-muoi-phap/10-xxi-pham-than-do-nghiep-sanh'
import c10XxiiKhongCoDauDe from './chuong-muoi-phap/10-xxii-khong-co-dau-de'
import c11IPhamYChi from './chuong-muoi-mot-phap/11-i-pham-y-chi'
import c11IiPhamTuyNiem from './chuong-muoi-mot-phap/11-ii-pham-tuy-niem'
import c11IiiPhamBaTongKet from './chuong-muoi-mot-phap/11-iii-pham-ba-tong-ket'

export default createReadingBook(
  {
    slug: 'kinh-tang-chi-bo',
    title: 'Kinh Tăng Chi Bộ',
    excerpt: 'Trọn bộ Tăng Chi Bộ Kinh (Aṅguttara Nikāya), xếp theo pháp số từ một pháp đến mười một pháp. Việt dịch: Hòa thượng Thích Minh Châu.',
    description: 'Kinh Tăng Chi Bộ (Aṅguttara Nikāya)\n\nViệt dịch: Hòa thượng Thích Minh Châu.\n\nTrọn bộ gồm lời giới thiệu và 11 chương xếp theo pháp số, từ Chương Một Pháp đến Chương Mười Một Pháp.',
    thumbnail: '/images/courses/kinh-tang-chi-bo.jpg',
    instructor: 'Hòa thượng Thích Minh Châu',
    tags: ['kinh-tang-chi-bo', 'anguttara-nikaya', 'thich-minh-chau', 'kinh-tang-pali'],
    createdAt: '2026-12-31',
  },
  [
    {
      slug: 'gioi-thieu',
      title: 'Giới thiệu',
      chapters: [gioiThieuKinhTangChiBo],
    },
    {
      slug: 'chuong-mot-phap',
      title: 'Chương Một Pháp',
      chapters: [c1IPhamSac, c1IiPhamDoanTrienCai, c1IiiPhamKhoSuDung, c1IvPhamKhongDieuPhuc, c1VPhamDatHuongVaTrongSang, c1ViPhamBungNgonTay, c1ViiPhamTinhTan, c1ViiiPhamLamBanVoiThien, c1IxPhamPhongDat, c1XPhamPhiPhap1, c1PhamPhiPhap2, c1XiPhamThuMuoiMot, c1XiiPhamVoPham, c1XiiiPhamMotNguoi, c1XivPhamNguoiToiThang, c1XvPhamKhongTheCoDuoc, c1XviPhamMotPhap, c1XviiPhamChungTu, c1XviiiPhamMakkhali, c1XixPhamKhongPhongDat, c1XxPhamThienDinh, c1XxiPhamThienDinh2],
    },
    {
      slug: 'chuong-hai-phap',
      title: 'Chương Hai Pháp',
      chapters: [c2IPhamHinhPhat, c2IiPhamTranhLuan, c2IiiPhamNguoiNgu, c2IvPhamTamThangBang, c2VPhamHoiChung, c2ViPhamNguoi, c2ViiPhamLac, c2ViiiPhamTuong, c2XPhamKeNgu, c2XiPhamCacHyVong, c2XiiPhamHyCau, c2XvPhamNhapDinh, c2XviPhamPhanNo, c2XviiPhamThuMuoiBay],
    },
    {
      slug: 'chuong-ba-phap',
      title: 'Chương Ba Pháp',
      chapters: [c3IPhamNguoiNgu, c3IiPhamNguoiDongXe, c3IiiPhamNguoi, c3IvPhamSuGiaCuaTroi, c3VPhamNho, c3ViPhamCacBaLaMon, c3ViiPhamLon, c3ViiiPhamAnanda, c3IxPhamSaMon, c3XPhamHatMuoi, c3XiPhamChanhGiac, c3XiiPhamDoaXu, c3XiiiPhamKusinara, c3XivPhamKeChienSi, c3XvPhamCatTuong, c3XviPhamLoaThe],
    },
    {
      slug: 'chuong-bon-phap',
      title: 'Chương Bốn Pháp',
      chapters: [c4IPhamBhandagana, c4IiPhamHanh, c4IiiPhamUruvela, c4IvPhamBanhXe, c4VPhamRohitassa, c4ViPhamNguonSanhPhuoc, c4ViiPhamNghiepCongDuc, c4ViiiPhamKhongHyLuan, c4IxPhamKhongCoRungDong, c4XPhamAsuraATuLa, c4XiPhamMayMua, c4XiiPhamKesi, c4XiiiPhamSoHai, c4XivPhamLoaiNguoi, c4XvPhamAnhSang, c4XviPhamCacCan, c4XviiPhamDaoHanh, c4XviiiPhamTuTamSo, c4XixPhamChienSi, c4XxDaiPham, c4XxiPhamBacChanNhan, c4XxiiPhamOUe, c4XxiiiPhamDieuHanh, c4XxivPhamNghiep, c4XxvPhamSoHaiPhamToi, c4XxviPhamThangTri, c4XxviiPhamNghiepDao, c4XxviiiPhamTham],
    },
    {
      slug: 'chuong-nam-phap',
      title: 'Chương Năm Pháp',
      chapters: [c5IPhamSucManhHuuHoc, c5IiPhamSucManh, c5IiiPhamNamPhan, c5IvPhamSumana, c5VPhamVuaMunda, c5ViPhamTrienCai, c5ViiPhamTuong, c5ViiiPhamChienSi, c5IxPhamTruongLao, c5XPhamKakudha, c5XiPhamAnOnTru, c5XiiPhamAndhakavinda, c5XiiiPhamBenh, c5XivPhamVua, c5XvPhamTikandaki, c5XviPhamDieuPhap, c5XviiPhamHiemHan, c5XviiiPhamNamCuSi, c5XixPhamRung, c5XxPhamBaLaMon, c5XxiPhamKimbila, c5XxiiPhamMangNhiec, c5XxiiiPhamDuHanhDai, c5XxivPhamTruTaiCho, c5XxvPhamAcHanh, c5XxviPhamCuTucGioi],
    },
    {
      slug: 'chuong-sau-phap',
      title: 'Chương Sáu Pháp',
      chapters: [c6IPhamDangDuocCungKinh, c6IiPhamCanPhaiNho, c6IiiPhamTrenTatCa, c6IvPhamChuThien, c6VPhamDhammika, c6ViDaiPham, c6ViiPhamChuThien, c6ViiiPhamALaHan, c6IxPhamMatLanh, c6XPhamLoiIch, c6XiPhamBaPhap, c6XiiPhamCacKinhKhongNhiepTrongPham],
    },
    {
      slug: 'chuong-bay-phap',
      title: 'Chương Bảy Pháp',
      chapters: [c7IPhamTaiSan, c7IiPhamTuyMien, c7IiiPhamVajjiBatKy, c7IvPhamChuThien, c7VPhamDaiTeDan, c7ViPhamKhongTuyenBo, c7ViiDaiPham, c7ViiiPhamVeLuat, c7IxPhamCacKinhKhongNhiep],
    },
    {
      slug: 'chuong-tam-phap',
      title: 'Chương Tám Pháp',
      chapters: [c8IPhamTu, c8IiPhamLon, c8IiiPhamGiaChu, c8IvPhamBoThi, c8VPhamNgayTraiGioi, c8ViPhamGotami, c8ViiPhamDatRungDong, c8ViiiPhamSongDoi, c8IxPhamNiem, c8XThamAi],
    },
    {
      slug: 'chuong-chin-phap',
      title: 'Chương Chín Pháp',
      chapters: [c9IPhamChanhGiac, c9IiPhamTiengRongConSuTu, c9IiiPhamChoCuTruCuaHuuTinh, c9IvDaiPham, c9VPhamPancala, c9ViPhamAnOn, c9ViiPhamNiemXu, c9ViiiPhamChanhCan, c9XPhamTham],
    },
    {
      slug: 'chuong-muoi-phap',
      title: 'Chương Mười Pháp',
      chapters: [c10IPhamLoiIch, c10IiPhamHoTri, c10IiiPhamLon, c10IvPhamUpaliVaAnanda, c10VPhamMangNhiec, c10ViPhamTamCuaMinh, c10ViiPhamSongDoi, c10ViiiPhamUocNguyen, c10IxPhamTruongLao, c10XPhamNamCuSi, c10XiPhamSaMonTuong, c10XiiPhamDiXuong, c10XiiiPhamThanhTinh, c10XivPhamThienLuong, c10XvPhamThanhDao, c10XviPhamNguoi, c10XviiPhamJanussoni, c10XviiiPhamThienLuong, c10XxiPhamThanDoNghiepSanh, c10XxiiKhongCoDauDe],
    },
    {
      slug: 'chuong-muoi-mot-phap',
      title: 'Chương Mười Một Pháp',
      chapters: [c11IPhamYChi, c11IiPhamTuyNiem, c11IiiPhamBaTongKet],
    },
  ],
)
