import { createReadingBook } from '../reading-book'
import gioiThieuTieuBoKinh from './gioi-thieu/gioi-thieu-tieu-bo-kinh'
import gioiThieuKinhTieuTung from './kinh-tieu-tung/gioi-thieu-kinh-tieu-tung'
import c1ITamQuySaranattaya from './kinh-tieu-tung/1-i-tam-quy-saranattaya'
import c1IiThapGioiDasasikkhapada from './kinh-tieu-tung/1-ii-thap-gioi-dasasikkhapada'
import c1IiiBaMuoiHaiPhanDvattimsakara from './kinh-tieu-tung/1-iii-ba-muoi-hai-phan-dvattimsakara'
import c1IvNamTuHoiDaoKumarapanha from './kinh-tieu-tung/1-iv-nam-tu-hoi-dao-kumarapanha'
import c1VKinhDiemLanhMangalaSutta from './kinh-tieu-tung/1-v-kinh-diem-lanh-mangala-sutta'
import c1ViKinhChauBauRatanaSutta from './kinh-tieu-tung/1-vi-kinh-chau-bau-ratana-sutta'
import c1ViiKinhNgoaiBucTuongTirokuddaSutta from './kinh-tieu-tung/1-vii-kinh-ngoai-buc-tuong-tirokudda-sutta'
import c1ViiiKinhBaoTangNidhikandaSutta from './kinh-tieu-tung/1-viii-kinh-bao-tang-nidhikanda-sutta'
import c1IxKinhLongTuMettaSutta from './kinh-tieu-tung/1-ix-kinh-long-tu-metta-sutta'
import gioiThieuKinhPhapCu from './kinh-phap-cu/gioi-thieu-kinh-phap-cu'
import c2IPhamSongYeu from './kinh-phap-cu/2-i-pham-song-yeu'
import c2IiPhamKhongPhongDat from './kinh-phap-cu/2-ii-pham-khong-phong-dat'
import c2IiiPhamTam from './kinh-phap-cu/2-iii-pham-tam'
import c2IvPhamHoa from './kinh-phap-cu/2-iv-pham-hoa'
import c2VPhamNgu from './kinh-phap-cu/2-v-pham-ngu'
import c2ViPhamHienTri from './kinh-phap-cu/2-vi-pham-hien-tri'
import c2ViiPhamALaHan from './kinh-phap-cu/2-vii-pham-a-la-han'
import c2ViiiPhamNgan from './kinh-phap-cu/2-viii-pham-ngan'
import c2IxPhamAc from './kinh-phap-cu/2-ix-pham-ac'
import c2XPhamHinhPhat from './kinh-phap-cu/2-x-pham-hinh-phat'
import c2XiPhamGia from './kinh-phap-cu/2-xi-pham-gia'
import c2XiiPhamTuNga from './kinh-phap-cu/2-xii-pham-tu-nga'
import c2XiiiPhamTheGian from './kinh-phap-cu/2-xiii-pham-the-gian'
import c2XivPhamPhatDa from './kinh-phap-cu/2-xiv-pham-phat-da'
import c2XvPhamAnLac from './kinh-phap-cu/2-xv-pham-an-lac'
import c2XviPhamHyAi from './kinh-phap-cu/2-xvi-pham-hy-ai'
import c2XviiPhamPhanNo from './kinh-phap-cu/2-xvii-pham-phan-no'
import c2XviiiPhamCauUe from './kinh-phap-cu/2-xviii-pham-cau-ue'
import c2XixPhamPhapTru from './kinh-phap-cu/2-xix-pham-phap-tru'
import c2XxPhamDao from './kinh-phap-cu/2-xx-pham-dao'
import c2XxiPhamTapLuc from './kinh-phap-cu/2-xxi-pham-tap-luc'
import c2XxiiPhamDiaNguc from './kinh-phap-cu/2-xxii-pham-dia-nguc'
import c2XxiiiPhamVoi from './kinh-phap-cu/2-xxiii-pham-voi'
import c2XxivPhamThamAi from './kinh-phap-cu/2-xxiv-pham-tham-ai'
import c2XxvPhamTyKheo from './kinh-phap-cu/2-xxv-pham-ty-kheo'
import c2XxviPhamBaLaMon from './kinh-phap-cu/2-xxvi-pham-ba-la-mon'
import gioiThieuKinhPhatTuThuyet from './kinh-phat-tu-thuyet/gioi-thieu-kinh-phat-tu-thuyet'
import c3ChuongMotPhamBoDe from './kinh-phat-tu-thuyet/3-chuong-mot-pham-bo-de'
import c3ChuongIiPhamMucalinda from './kinh-phat-tu-thuyet/3-chuong-ii-pham-mucalinda'
import c3ChuongIiiPhamNanda from './kinh-phat-tu-thuyet/3-chuong-iii-pham-nanda'
import c3ChuongIvPhamMeghiya from './kinh-phat-tu-thuyet/3-chuong-iv-pham-meghiya'
import c3ChuongVPhamTruongLaoSona from './kinh-phat-tu-thuyet/3-chuong-v-pham-truong-lao-sona'
import c3ChuongViPhamChuaSanhDaMu from './kinh-phat-tu-thuyet/3-chuong-vi-pham-chua-sanh-da-mu'
import c3ChuongViiPhamNho from './kinh-phat-tu-thuyet/3-chuong-vii-pham-nho'
import c3ChuongViiiPhamPataligamiya from './kinh-phat-tu-thuyet/3-chuong-viii-pham-pataligamiya'
import gioiThieuTapKinhPhatThuyetNhuVay from './kinh-phat-thuyet-nhu-vay/gioi-thieu-tap-kinh-phat-thuyet-nhu-vay'
import gioiThieuKinhPhatThuyetNhuVay from './kinh-phat-thuyet-nhu-vay/gioi-thieu-kinh-phat-thuyet-nhu-vay'
import c4MotPhapPhamI from './kinh-phat-thuyet-nhu-vay/4-mot-phap-pham-i'
import c4MotPhapPhamIi from './kinh-phat-thuyet-nhu-vay/4-mot-phap-pham-ii'
import c4MotPhapPhamIii from './kinh-phat-thuyet-nhu-vay/4-mot-phap-pham-iii'
import c4HaiPhapPhamI from './kinh-phat-thuyet-nhu-vay/4-hai-phap-pham-i'
import c4HaiPhapPhamIi from './kinh-phat-thuyet-nhu-vay/4-hai-phap-pham-ii'
import c4BaPhapPhamI from './kinh-phat-thuyet-nhu-vay/4-ba-phap-pham-i'
import c4BaPhapPhamIi from './kinh-phat-thuyet-nhu-vay/4-ba-phap-pham-ii'
import c4BaPhapPhamIii from './kinh-phat-thuyet-nhu-vay/4-ba-phap-pham-iii'
import c4BaPhapPhamIv from './kinh-phat-thuyet-nhu-vay/4-ba-phap-pham-iv'
import c4BaPhapPhamV from './kinh-phat-thuyet-nhu-vay/4-ba-phap-pham-v'
import c4BonPhapPhamI from './kinh-phat-thuyet-nhu-vay/4-bon-phap-pham-i'
import gioiThieuKinhTap from './kinh-tap/gioi-thieu-kinh-tap'
import c5IKinhRanSn1 from './kinh-tap-pham-ran/5-i-kinh-ran-sn-1'
import c5IiKinhDhaniyaSn3 from './kinh-tap-pham-ran/5-ii-kinh-dhaniya-sn-3'
import c5IiiKinhConTeNguuMotSungSn6 from './kinh-tap-pham-ran/5-iii-kinh-con-te-nguu-mot-sung-sn-6'
import c5IvKinhBharadvajaNguoiCayRuongSn12 from './kinh-tap-pham-ran/5-iv-kinh-bharadvaja-nguoi-cay-ruong-sn-12'
import c5VKinhCundaSn16 from './kinh-tap-pham-ran/5-v-kinh-cunda-sn-16'
import c5ViKinhBaiVongParabhavaSn18 from './kinh-tap-pham-ran/5-vi-kinh-bai-vong-parabhava-sn-18'
import c5ViiKinhKeBanTienVasalasuttamSn21 from './kinh-tap-pham-ran/5-vii-kinh-ke-ban-tien-vasalasuttam-sn-21'
import c5ViiiKinhTuBiMettaSuttaSn25 from './kinh-tap-pham-ran/5-viii-kinh-tu-bi-metta-sutta-sn-25'
import c5IxKinhHemavataSn27 from './kinh-tap-pham-ran/5-ix-kinh-hemavata-sn-27'
import c5XKinhAlavakaSn31 from './kinh-tap-pham-ran/5-x-kinh-alavaka-sn-31'
import c5XiKinhThangTranSn34 from './kinh-tap-pham-ran/5-xi-kinh-thang-tran-sn-34'
import c5XiiKinhViAnSiSn35 from './kinh-tap-pham-ran/5-xii-kinh-vi-an-si-sn-35'
import c5IKinhChauBauRatanaSuttaSn39 from './kinh-tap-tieu-pham/5-i-kinh-chau-bau-ratana-sutta-sn-39'
import c5IiKinhHoiThoiAmagandhaSn42 from './kinh-tap-tieu-pham/5-ii-kinh-hoi-thoi-amagandha-sn-42'
import c5IiiKinhXauHoSn45 from './kinh-tap-tieu-pham/5-iii-kinh-xau-ho-sn-45'
import c5IvKinhDiemLanhLonKinhDaiHanhPhucMahamangala from './kinh-tap-tieu-pham/5-iv-kinh-diem-lanh-lon-kinh-dai-hanh-phuc-mahamangala'
import c5VKinhSucilomaSn47 from './kinh-tap-tieu-pham/5-v-kinh-suciloma-sn-47'
import c5ViKinhHanhChanhPhapSn49 from './kinh-tap-tieu-pham/5-vi-kinh-hanh-chanh-phap-sn-49'
import c5ViiKinhPhapBaLaMonSn50 from './kinh-tap-tieu-pham/5-vii-kinh-phap-ba-la-mon-sn-50'
import c5ViiiKinhChiecThuyenSn55 from './kinh-tap-tieu-pham/5-viii-kinh-chiec-thuyen-sn-55'
import c5IxKinhTheNaoLaGioiSn56 from './kinh-tap-tieu-pham/5-ix-kinh-the-nao-la-gioi-sn-56'
import c5XKinhDungDaySn57 from './kinh-tap-tieu-pham/5-x-kinh-dung-day-sn-57'
import c5XiKinhRahulaSn58 from './kinh-tap-tieu-pham/5-xi-kinh-rahula-sn-58'
import c5XiiKinhVangisaSn59 from './kinh-tap-tieu-pham/5-xii-kinh-vangisa-sn-59'
import c5XiiiKinhChanhXuatGiaSn63 from './kinh-tap-tieu-pham/5-xiii-kinh-chanh-xuat-gia-sn-63'
import c5XivKinhDhammikaSn66 from './kinh-tap-tieu-pham/5-xiv-kinh-dhammika-sn-66'
import c5IKinhXuatGiaSn72 from './kinh-tap-dai-pham/5-i-kinh-xuat-gia-sn-72'
import c5IiKinhTinhCanSn74 from './kinh-tap-dai-pham/5-ii-kinh-tinh-can-sn-74'
import c5IiiKinhKheoThuyetSn78 from './kinh-tap-dai-pham/5-iii-kinh-kheo-thuyet-sn-78'
import c5IvKinhSundarikaBharadvajaSn80 from './kinh-tap-dai-pham/5-iv-kinh-sundarika-bharadvaja-sn-80'
import c5VKinhMaghaSn86 from './kinh-tap-dai-pham/5-v-kinh-magha-sn-86'
import c5ViKinhSabhiyaSn91 from './kinh-tap-dai-pham/5-vi-kinh-sabhiya-sn-91'
import c5ViiKinhSelaSn102112 from './kinh-tap-dai-pham/5-vii-kinh-sela-sn-102-112'
import c5ViiiKinhMuiTenSn112 from './kinh-tap-dai-pham/5-viii-kinh-mui-ten-sn-112'
import c5IxKinhVasetthaSn115 from './kinh-tap-dai-pham/5-ix-kinh-vasettha-sn-115'
import c5XKinhKokaliyaSn123 from './kinh-tap-dai-pham/5-x-kinh-kokaliya-sn-123'
import c5XiKinhNalakaSn131 from './kinh-tap-dai-pham/5-xi-kinh-nalaka-sn-131'
import c5XiiKinhHaiPhapTuyQuanSn139 from './kinh-tap-dai-pham/5-xii-kinh-hai-phap-tuy-quan-sn-139'
import c5IKinhVeDucSn151 from './kinh-tap-pham-tam/5-i-kinh-ve-duc-sn-151'
import c5IiKinhHangDongTamKeSn151 from './kinh-tap-pham-tam/5-ii-kinh-hang-dong-tam-ke-sn-151'
import c5IiiKinhSanHanTamKeSn153 from './kinh-tap-pham-tam/5-iii-kinh-san-han-tam-ke-sn-153'
import c5IvKinhThanhTinhTamKeSn154 from './kinh-tap-pham-tam/5-iv-kinh-thanh-tinh-tam-ke-sn-154'
import c5VKinhToiThangTamKeSn156 from './kinh-tap-pham-tam/5-v-kinh-toi-thang-tam-ke-sn-156'
import c5ViKinhGiaSn158 from './kinh-tap-pham-tam/5-vi-kinh-gia-sn-158'
import c5ViiKinhTissametteyyaSn160 from './kinh-tap-pham-tam/5-vii-kinh-tissametteyya-sn-160'
import c5ViiiKinhPasuraSn161 from './kinh-tap-pham-tam/5-viii-kinh-pasura-sn-161'
import c5IxKinhMagandiyaSn163 from './kinh-tap-pham-tam/5-ix-kinh-magandiya-sn-163'
import c5XKinhTruocKhiBiHuyHoaiSn166 from './kinh-tap-pham-tam/5-x-kinh-truoc-khi-bi-huy-hoai-sn-166'
import c5XiKinhTranhLuanSn168 from './kinh-tap-pham-tam/5-xi-kinh-tranh-luan-sn-168'
import c5XiiNhungVanDeNhoBeSn171 from './kinh-tap-pham-tam/5-xii-nhung-van-de-nho-be-sn-171'
import c5XiiiNhungVanDeToLonSn174 from './kinh-tap-pham-tam/5-xiii-nhung-van-de-to-lon-sn-174'
import c5XivKinhTuvatakaConDuongMauChongSn179 from './kinh-tap-pham-tam/5-xiv-kinh-tuvataka-con-duong-mau-chong-sn-179'
import c5XvKinhChapTruongSn182 from './kinh-tap-pham-tam/5-xv-kinh-chap-truong-sn-182'
import c5XviKinhSariputtaXaLoiPhatSn185 from './kinh-tap-pham-tam/5-xvi-kinh-sariputta-xa-loi-phat-sn-185'
import c5IBaiKeMoDauSn190 from './kinh-tap-pham-con-duong-den-bo-ben-kia/5-i-bai-ke-mo-dau-sn-190'
import c5IiCauHoiCuaThanhNienAJiTaSn197 from './kinh-tap-pham-con-duong-den-bo-ben-kia/5-ii-cau-hoi-cua-thanh-nien-a-ji-ta-sn-197'
import c5IiiCacCauHoiCuaThanhNienTissametmeyyaSn199 from './kinh-tap-pham-con-duong-den-bo-ben-kia/5-iii-cac-cau-hoi-cua-thanh-nien-tissametmeyya-sn-199'
import c5IvCauHoiCuaThanhNienPunnakaSn199 from './kinh-tap-pham-con-duong-den-bo-ben-kia/5-iv-cau-hoi-cua-thanh-nien-punnaka-sn-199'
import c5VCauHoiCuaThanhNienMettaguSn201 from './kinh-tap-pham-con-duong-den-bo-ben-kia/5-v-cau-hoi-cua-thanh-nien-mettagu-sn-201'
import c5ViCauHoiCuaThanhNienDhotakaSn204 from './kinh-tap-pham-con-duong-den-bo-ben-kia/5-vi-cau-hoi-cua-thanh-nien-dhotaka-sn-204'
import c5ViiCauHoiCuaThanhNienUpasivaSn205 from './kinh-tap-pham-con-duong-den-bo-ben-kia/5-vii-cau-hoi-cua-thanh-nien-upasiva-sn-205'
import c5ViiiCauHoiCuaThanhNienNandaSn207 from './kinh-tap-pham-con-duong-den-bo-ben-kia/5-viii-cau-hoi-cua-thanh-nien-nanda-sn-207'
import c5IxCauHoiCuaThanhNienHemakaSn209 from './kinh-tap-pham-con-duong-den-bo-ben-kia/5-ix-cau-hoi-cua-thanh-nien-hemaka-sn-209'
import c5XCauHoiCuaThanhNienTodeyyaSn210 from './kinh-tap-pham-con-duong-den-bo-ben-kia/5-x-cau-hoi-cua-thanh-nien-todeyya-sn-210'
import c5XiCauHoiCuaThanhNienKappaSn211 from './kinh-tap-pham-con-duong-den-bo-ben-kia/5-xi-cau-hoi-cua-thanh-nien-kappa-sn-211'
import c5XiiCauHoiCuaThanhNienJatukanniSn212 from './kinh-tap-pham-con-duong-den-bo-ben-kia/5-xii-cau-hoi-cua-thanh-nien-jatukanni-sn-212'
import c5XiiiCauHoiCuaThanhNienBhadravudhaSn213 from './kinh-tap-pham-con-duong-den-bo-ben-kia/5-xiii-cau-hoi-cua-thanh-nien-bhadravudha-sn-213'
import c5XivCauHoiCuaThanhNienUdayaSn214 from './kinh-tap-pham-con-duong-den-bo-ben-kia/5-xiv-cau-hoi-cua-thanh-nien-udaya-sn-214'
import c5XvCauHoiCuaThanhNienPosalaSn215 from './kinh-tap-pham-con-duong-den-bo-ben-kia/5-xv-cau-hoi-cua-thanh-nien-posala-sn-215'
import c5XviCauHoiCuaThanhNienMogharajaSn216 from './kinh-tap-pham-con-duong-den-bo-ben-kia/5-xvi-cau-hoi-cua-thanh-nien-mogharaja-sn-216'
import c5XviiCauHoiCuaThanhNienPingiyaSn217 from './kinh-tap-pham-con-duong-den-bo-ben-kia/5-xvii-cau-hoi-cua-thanh-nien-pingiya-sn-217'
import c5XviiiKetLuan from './kinh-tap-pham-con-duong-den-bo-ben-kia/5-xviii-ket-luan'

export default createReadingBook(
  {
    slug: 'kinh-tieu-bo-tap-1',
    title: 'Kinh Tiểu Bộ – Tập 1',
    excerpt: 'Kinh Tiểu Tụng, Pháp Cú, Phật Tự Thuyết, Phật Thuyết Như Vậy và Kinh Tập. Việt dịch: Hòa thượng Thích Minh Châu.',
    description: 'Kinh Tiểu Bộ – Tập 1 (Khuddaka Nikāya)\n\nViệt dịch: Hòa thượng Thích Minh Châu.\n\nTập 1 gồm lời giới thiệu Tiểu Bộ và năm tập kinh: Kinh Tiểu Tụng, Kinh Pháp Cú (423 bài kệ), Kinh Phật Tự Thuyết, Kinh Phật Thuyết Như Vậy và Kinh Tập.',
    thumbnail: '/images/courses/kinh-tieu-bo.jpg',
    instructor: 'Hòa thượng Thích Minh Châu',
    tags: ['kinh-tieu-bo', 'khuddaka-nikaya', 'thich-minh-chau', 'kinh-tang-pali'],
    createdAt: '2026-12-31',
  },
  [
    {
      slug: 'gioi-thieu',
      title: 'Giới thiệu',
      chapters: [gioiThieuTieuBoKinh],
    },
    {
      slug: 'kinh-tieu-tung',
      title: 'Kinh Tiểu Tụng',
      chapters: [gioiThieuKinhTieuTung, c1ITamQuySaranattaya, c1IiThapGioiDasasikkhapada, c1IiiBaMuoiHaiPhanDvattimsakara, c1IvNamTuHoiDaoKumarapanha, c1VKinhDiemLanhMangalaSutta, c1ViKinhChauBauRatanaSutta, c1ViiKinhNgoaiBucTuongTirokuddaSutta, c1ViiiKinhBaoTangNidhikandaSutta, c1IxKinhLongTuMettaSutta],
    },
    {
      slug: 'kinh-phap-cu',
      title: 'Kinh Pháp Cú',
      chapters: [gioiThieuKinhPhapCu, c2IPhamSongYeu, c2IiPhamKhongPhongDat, c2IiiPhamTam, c2IvPhamHoa, c2VPhamNgu, c2ViPhamHienTri, c2ViiPhamALaHan, c2ViiiPhamNgan, c2IxPhamAc, c2XPhamHinhPhat, c2XiPhamGia, c2XiiPhamTuNga, c2XiiiPhamTheGian, c2XivPhamPhatDa, c2XvPhamAnLac, c2XviPhamHyAi, c2XviiPhamPhanNo, c2XviiiPhamCauUe, c2XixPhamPhapTru, c2XxPhamDao, c2XxiPhamTapLuc, c2XxiiPhamDiaNguc, c2XxiiiPhamVoi, c2XxivPhamThamAi, c2XxvPhamTyKheo, c2XxviPhamBaLaMon],
    },
    {
      slug: 'kinh-phat-tu-thuyet',
      title: 'Kinh Phật Tự Thuyết',
      chapters: [gioiThieuKinhPhatTuThuyet, c3ChuongMotPhamBoDe, c3ChuongIiPhamMucalinda, c3ChuongIiiPhamNanda, c3ChuongIvPhamMeghiya, c3ChuongVPhamTruongLaoSona, c3ChuongViPhamChuaSanhDaMu, c3ChuongViiPhamNho, c3ChuongViiiPhamPataligamiya],
    },
    {
      slug: 'kinh-phat-thuyet-nhu-vay',
      title: 'Kinh Phật Thuyết Như Vậy',
      chapters: [gioiThieuTapKinhPhatThuyetNhuVay, gioiThieuKinhPhatThuyetNhuVay, c4MotPhapPhamI, c4MotPhapPhamIi, c4MotPhapPhamIii, c4HaiPhapPhamI, c4HaiPhapPhamIi, c4BaPhapPhamI, c4BaPhapPhamIi, c4BaPhapPhamIii, c4BaPhapPhamIv, c4BaPhapPhamV, c4BonPhapPhamI],
    },
    {
      slug: 'kinh-tap',
      title: 'Kinh Tập',
      chapters: [gioiThieuKinhTap],
    },
    {
      slug: 'kinh-tap-pham-ran',
      title: 'Kinh Tập – Phẩm Rắn',
      chapters: [c5IKinhRanSn1, c5IiKinhDhaniyaSn3, c5IiiKinhConTeNguuMotSungSn6, c5IvKinhBharadvajaNguoiCayRuongSn12, c5VKinhCundaSn16, c5ViKinhBaiVongParabhavaSn18, c5ViiKinhKeBanTienVasalasuttamSn21, c5ViiiKinhTuBiMettaSuttaSn25, c5IxKinhHemavataSn27, c5XKinhAlavakaSn31, c5XiKinhThangTranSn34, c5XiiKinhViAnSiSn35],
    },
    {
      slug: 'kinh-tap-tieu-pham',
      title: 'Kinh Tập – Tiểu Phẩm',
      chapters: [c5IKinhChauBauRatanaSuttaSn39, c5IiKinhHoiThoiAmagandhaSn42, c5IiiKinhXauHoSn45, c5IvKinhDiemLanhLonKinhDaiHanhPhucMahamangala, c5VKinhSucilomaSn47, c5ViKinhHanhChanhPhapSn49, c5ViiKinhPhapBaLaMonSn50, c5ViiiKinhChiecThuyenSn55, c5IxKinhTheNaoLaGioiSn56, c5XKinhDungDaySn57, c5XiKinhRahulaSn58, c5XiiKinhVangisaSn59, c5XiiiKinhChanhXuatGiaSn63, c5XivKinhDhammikaSn66],
    },
    {
      slug: 'kinh-tap-dai-pham',
      title: 'Kinh Tập – Đại Phẩm',
      chapters: [c5IKinhXuatGiaSn72, c5IiKinhTinhCanSn74, c5IiiKinhKheoThuyetSn78, c5IvKinhSundarikaBharadvajaSn80, c5VKinhMaghaSn86, c5ViKinhSabhiyaSn91, c5ViiKinhSelaSn102112, c5ViiiKinhMuiTenSn112, c5IxKinhVasetthaSn115, c5XKinhKokaliyaSn123, c5XiKinhNalakaSn131, c5XiiKinhHaiPhapTuyQuanSn139],
    },
    {
      slug: 'kinh-tap-pham-tam',
      title: 'Kinh Tập – Phẩm Tám',
      chapters: [c5IKinhVeDucSn151, c5IiKinhHangDongTamKeSn151, c5IiiKinhSanHanTamKeSn153, c5IvKinhThanhTinhTamKeSn154, c5VKinhToiThangTamKeSn156, c5ViKinhGiaSn158, c5ViiKinhTissametteyyaSn160, c5ViiiKinhPasuraSn161, c5IxKinhMagandiyaSn163, c5XKinhTruocKhiBiHuyHoaiSn166, c5XiKinhTranhLuanSn168, c5XiiNhungVanDeNhoBeSn171, c5XiiiNhungVanDeToLonSn174, c5XivKinhTuvatakaConDuongMauChongSn179, c5XvKinhChapTruongSn182, c5XviKinhSariputtaXaLoiPhatSn185],
    },
    {
      slug: 'kinh-tap-pham-con-duong-den-bo-ben-kia',
      title: 'Kinh Tập – Phẩm Con Đường Đến Bờ Bên Kia',
      chapters: [c5IBaiKeMoDauSn190, c5IiCauHoiCuaThanhNienAJiTaSn197, c5IiiCacCauHoiCuaThanhNienTissametmeyyaSn199, c5IvCauHoiCuaThanhNienPunnakaSn199, c5VCauHoiCuaThanhNienMettaguSn201, c5ViCauHoiCuaThanhNienDhotakaSn204, c5ViiCauHoiCuaThanhNienUpasivaSn205, c5ViiiCauHoiCuaThanhNienNandaSn207, c5IxCauHoiCuaThanhNienHemakaSn209, c5XCauHoiCuaThanhNienTodeyyaSn210, c5XiCauHoiCuaThanhNienKappaSn211, c5XiiCauHoiCuaThanhNienJatukanniSn212, c5XiiiCauHoiCuaThanhNienBhadravudhaSn213, c5XivCauHoiCuaThanhNienUdayaSn214, c5XvCauHoiCuaThanhNienPosalaSn215, c5XviCauHoiCuaThanhNienMogharajaSn216, c5XviiCauHoiCuaThanhNienPingiyaSn217, c5XviiiKetLuan],
    },
  ],
)
