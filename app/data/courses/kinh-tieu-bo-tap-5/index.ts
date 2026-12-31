import { createReadingBook } from '../reading-book'
import c121ChuyenThanCayCoKusaTienThanKusanali from './pham-kusanali/121-chuyen-than-cay-co-kusa-tien-than-kusanali'
import c122ChuyenKeNguTienThanDummedha from './pham-kusanali/122-chuyen-ke-ngu-tien-than-dummedha'
import c123ChuyenCaiCanCayTienThanNangalisa from './pham-kusanali/123-chuyen-cai-can-cay-tien-than-nangalisa'
import c124ChuyenTraiXoaiTienThanAmba from './pham-kusanali/124-chuyen-trai-xoai-tien-than-amba'
import c125ChuyenNguoiNoLeKatahakaTienThanKatahaka from './pham-kusanali/125-chuyen-nguoi-no-le-katahaka-tien-than-katahaka'
import c126ChuyenTuongCuaKiemTienThanAsilakkhana from './pham-kusanali/126-chuyen-tuong-cua-kiem-tien-than-asilakkhana'
import c127ChuyenNguoiNoLeKalandukaTienThanKalanduka from './pham-kusanali/127-chuyen-nguoi-no-le-kalanduka-tien-than-kalanduka'
import c128ChuyenConMeoTienThanBilara from './pham-kusanali/128-chuyen-con-meo-tien-than-bilara'
import c129ChuyenKeThoLuaTienThanAggika from './pham-kusanali/129-chuyen-ke-tho-lua-tien-than-aggika'
import c130ChuyenNuBaLaMonKosiyaTienThanKosiya from './pham-kusanali/130-chuyen-nu-ba-la-mon-kosiya-tien-than-kosiya'
import c131ChuyenKeVongAnTienThanAsampadana from './pham-asampadana/131-chuyen-ke-vong-an-tien-than-asampadana'
import c132ChuyenNguDucLacTienThanPancagaru from './pham-asampadana/132-chuyen-ngu-duc-lac-tien-than-pancagaru'
import c133ChuyenLuaChayTienThanGhatasana from './pham-asampadana/133-chuyen-lua-chay-tien-than-ghatasana'
import c134ChuyenThienQuanTienThanThanasodhana from './pham-asampadana/134-chuyen-thien-quan-tien-than-thanasodhana'
import c135ChuyenNguyetQuangTienThanCandabha from './pham-asampadana/135-chuyen-nguyet-quang-tien-than-candabha'
import c136ChuyenThienNgaVangTienThanSuvannahamsa from './pham-asampadana/136-chuyen-thien-nga-vang-tien-than-suvannahamsa'
import c137ChuyenConMeoTienThanBabbu from './pham-asampadana/137-chuyen-con-meo-tien-than-babbu'
import c138ChuyenConCacKeTienThanGodha from './pham-asampadana/138-chuyen-con-cac-ke-tien-than-godha'
import c139ChuyenCaHaiMatThatBaiTienThanUbhatobhattha from './pham-asampadana/139-chuyen-ca-hai-mat-that-bai-tien-than-ubhatobhattha'
import c140ChuyenConQuaTienThanKaka from './pham-asampadana/140-chuyen-con-qua-tien-than-kaka'
import c141ChuyenConTacKeTienThanGodha from './pham-kakantaka/141-chuyen-con-tac-ke-tien-than-godha'
import c142ChuyenConChoRungTienThanSigala from './pham-kakantaka/142-chuyen-con-cho-rung-tien-than-sigala'
import c143ChuyenChieuSangNhuMatTroiTienThanVirocana from './pham-kakantaka/143-chuyen-chieu-sang-nhu-mat-troi-tien-than-virocana'
import c144ChuyenCaiDuoiBoTienThanNanguttha from './pham-kakantaka/144-chuyen-cai-duoi-bo-tien-than-nanguttha'
import c145ChuyenConVetRadhaTienThanRadha from './pham-kakantaka/145-chuyen-con-vet-radha-tien-than-radha'
import c146ChuyenConQuaTienThanKaka from './pham-kakantaka/146-chuyen-con-qua-tien-than-kaka'
import c147ChuyenAoVaiMauDoTienThanPuppharatta from './pham-kakantaka/147-chuyen-ao-vai-mau-do-tien-than-puppharatta'
import c148ChuyenConChoRungTienThanSigala from './pham-kakantaka/148-chuyen-con-cho-rung-tien-than-sigala'
import c149ChuyenCayMotLaTienThanEkapanna from './pham-kakantaka/149-chuyen-cay-mot-la-tien-than-ekapanna'
import c150ChuyenThanhNienSanjivaTienThanSanjiva from './pham-kakantaka/150-chuyen-thanh-nien-sanjiva-tien-than-sanjiva'
import c151ChuyenLoiGiaoGioiChoVuaTienThanRajovada from './pham-dalha/151-chuyen-loi-giao-gioi-cho-vua-tien-than-rajovada'
import c152ChuyenConChoRungTienThanSigala from './pham-dalha/152-chuyen-con-cho-rung-tien-than-sigala'
import c153ChuyenConHeoRungTienThanSukara from './pham-dalha/153-chuyen-con-heo-rung-tien-than-sukara'
import c154ChuyenConRanTienThanUraga from './pham-dalha/154-chuyen-con-ran-tien-than-uraga'
import c155ChuyenNhayMuiTienThanGagga from './pham-dalha/155-chuyen-nhay-mui-tien-than-gagga'
import c156ChuyenHoangTuCoTamThauPhucTienThanAlinacitta from './pham-dalha/156-chuyen-hoang-tu-co-tam-thau-phuc-tien-than-alinacitta'
import c157ChuyenCongDucTienThanGuna from './pham-dalha/157-chuyen-cong-duc-tien-than-guna'
import c158ChuyenConNguaSuhanuTienThanSuhanu from './pham-dalha/158-chuyen-con-ngua-suhanu-tien-than-suhanu'
import c159ChuyenConCongTienThanMora from './pham-dalha/159-chuyen-con-cong-tien-than-mora'
import c160ChuyenConNgongXanhSamTienThanVinilaka from './pham-dalha/160-chuyen-con-ngong-xanh-sam-tien-than-vinilaka'
import c161ChuyenAnSiIndasamanagottaTienThanIndasamanagotta from './pham-santahava/161-chuyen-an-si-indasamanagotta-tien-than-indasamanagotta'
import c162ChuyenMoiThanGiaoTienThanSanthava from './pham-santahava/162-chuyen-moi-than-giao-tien-than-santhava'
import c163ChuyenVuaSusimaTienThanSusima from './pham-santahava/163-chuyen-vua-susima-tien-than-susima'
import c164ChuyenChimDieuHauTienThanGijjha from './pham-santahava/164-chuyen-chim-dieu-hau-tien-than-gijjha'
import c165ChuyenConChuotRungTienThanNakula from './pham-santahava/165-chuyen-con-chuot-rung-tien-than-nakula'
import c166ChuyenBaLaMonUpasalhaTienThanUpasalha from './pham-santahava/166-chuyen-ba-la-mon-upasalha-tien-than-upasalha'
import c167ChuyenTruongLaoSamiddhiTienThanSamiddhi from './pham-santahava/167-chuyen-truong-lao-samiddhi-tien-than-samiddhi'
import c168ChuyenChimDieuHauTienThanSakunagghi from './pham-santahava/168-chuyen-chim-dieu-hau-tien-than-sakunagghi'
import c169ChuyenDaoSuArakaTienThanAraka from './pham-santahava/169-chuyen-dao-su-araka-tien-than-araka'
import c170ChuyenConKyNhongTienThanKakantaka from './pham-santahava/170-chuyen-con-ky-nhong-tien-than-kakantaka'
import c171ChuyenThienPhapTienThanKalyanaDhamma from './pham-thien-phap/171-chuyen-thien-phap-tien-than-kalyana-dhamma'
import c172ChuyenNuiDaddaraTienThanDaddara from './pham-thien-phap/172-chuyen-nui-daddara-tien-than-daddara'
import c173ChuyenConVuonTienThanMakkata from './pham-thien-phap/173-chuyen-con-vuon-tien-than-makkata'
import c174ChuyenConVuonLuaDoiTienThanDubhidamakkatta from './pham-thien-phap/174-chuyen-con-vuon-lua-doi-tien-than-dubhidamakkatta'
import c175ChuyenDanhLeMatTroiTienThanAdicupatthana from './pham-thien-phap/175-chuyen-danh-le-mat-troi-tien-than-adicupatthana'
import c176ChuyenMotNamDauTienThanKalayaMutthi from './pham-thien-phap/176-chuyen-mot-nam-dau-tien-than-kalaya-mutthi'
import c177ChuyenCayTindukaTienThanTinduka from './pham-thien-phap/177-chuyen-cay-tinduka-tien-than-tinduka'
import c178ChuyenConRuaTienThanKacchapa from './pham-thien-phap/178-chuyen-con-rua-tien-than-kacchapa'
import c179ChuyenBaLaMonSatadhammaTienThanSatadhamma from './pham-thien-phap/179-chuyen-ba-la-mon-satadhamma-tien-than-satadhamma'
import c180ChuyenKhoChoTienThanDuddada from './pham-thien-phap/180-chuyen-kho-cho-tien-than-duddada'
import c181ChuyenHoangTuVoDichTienThanAsadisa from './pham-asadisa/181-chuyen-hoang-tu-vo-dich-tien-than-asadisa'
import c182ChuyenConVoiThienChienTienThanSangamavacara from './pham-asadisa/182-chuyen-con-voi-thien-chien-tien-than-sangamavacara'
import c183ChuyenDoTanThucTienThanValodakka from './pham-asadisa/183-chuyen-do-tan-thuc-tien-than-valodakka'
import c184ChuyenNguoiLuyenNguaGiridantaTienThanGiridanta from './pham-asadisa/184-chuyen-nguoi-luyen-ngua-giridanta-tien-than-giridanta'
import c185ChuyenTamBatTinhTienThanAnabhirati from './pham-asadisa/185-chuyen-tam-bat-tinh-tien-than-anabhirati'
import c186ChuyenVuaMangSuaDongTienThanDadhivahana from './pham-asadisa/186-chuyen-vua-mang-sua-dong-tien-than-dadhivahana'
import c187ChuyenBonVeDepTienThanCatumatta from './pham-asadisa/187-chuyen-bon-ve-dep-tien-than-catumatta'
import c188ChuyenSuTuLaiChoRungTienThanSihakottuka from './pham-asadisa/188-chuyen-su-tu-lai-cho-rung-tien-than-sihakottuka'
import c189ChuyenTamDaSuTuTienThanSihacamma from './pham-asadisa/189-chuyen-tam-da-su-tu-tien-than-sihacamma'
import c190ChuyenGiuGioiTienThanSilanisamsa from './pham-asadisa/190-chuyen-giu-gioi-tien-than-silanisamsa'
import c191ChuyenTeSuRuhakaTienThanRuhaka from './pham-ruhaka/191-chuyen-te-su-ruhaka-tien-than-ruhaka'
import c192ChuyenThienNuSirikalakanniTienThanSirikalakanni from './pham-ruhaka/192-chuyen-thien-nu-sirikalakanni-tien-than-sirikalakanni'
import c193ChuyenHoangTuLienHoaTienThanCullapaduma from './pham-ruhaka/193-chuyen-hoang-tu-lien-hoa-tien-than-cullapaduma'
import c194ChuyenKeTromNgocTienThanManicora from './pham-ruhaka/194-chuyen-ke-trom-ngoc-tien-than-manicora'
import c195ChuyenHonNuiDepTienThanPabbatupatthara from './pham-ruhaka/195-chuyen-hon-nui-dep-tien-than-pabbatupatthara'
import c196ChuyenConNguaBayTienThanValahassa from './pham-ruhaka/196-chuyen-con-ngua-bay-tien-than-valahassa'
import c197ChuyenBanThuTienThanMittamitta from './pham-ruhaka/197-chuyen-ban-thu-tien-than-mittamitta'
import c198ChuyenConVetRadhaTienThanRadha from './pham-ruhaka/198-chuyen-con-vet-radha-tien-than-radha'
import c199ChuyenNguoiGiaChuTienThanGahapati from './pham-ruhaka/199-chuyen-nguoi-gia-chu-tien-than-gahapati'
import c200ChuyenGioiHanhTotLanhTienThanSadhusila from './pham-ruhaka/200-chuyen-gioi-hanh-tot-lanh-tien-than-sadhusila'
import c201ChuyenNhaTuTroiBuocTienThanBandhanagara from './pham-natamdaiha/201-chuyen-nha-tu-troi-buoc-tien-than-bandhanagara'
import c202ChuyenTanhNghichNgomTienThanKelisila from './pham-natamdaiha/202-chuyen-tanh-nghich-ngom-tien-than-kelisila'
import c203ChuyenTuTapTuTamTienThanKhandhaVatta from './pham-natamdaiha/203-chuyen-tu-tap-tu-tam-tien-than-khandha-vatta'
import c204ChuyenConQuaVirakaTienThanViraka from './pham-natamdaiha/204-chuyen-con-qua-viraka-tien-than-viraka'
import c205ChuyenCaSongHangTienThanGangeyya from './pham-natamdaiha/205-chuyen-ca-song-hang-tien-than-gangeyya'
import c206ChuyenConNaiNuiTienThanKurungamiga from './pham-natamdaiha/206-chuyen-con-nai-nui-tien-than-kurungamiga'
import c207ChuyenVuaAssakaTienThanAssaka from './pham-natamdaiha/207-chuyen-vua-assaka-tien-than-assaka'
import c208ChuyenConCaSauTienThanSumsumara from './pham-natamdaiha/208-chuyen-con-ca-sau-tien-than-sumsumara'
import c209ChuyenConChimMoiTienThanKakkara from './pham-natamdaiha/209-chuyen-con-chim-moi-tien-than-kakkara'
import c210ChuyenConChimGoMoTienThanKandagalaka from './pham-natamdaiha/210-chuyen-con-chim-go-mo-tien-than-kandagalaka'
import c211ChuyenChangTraiSomadattaTienThanSomadatta from './pham-biranatthambhaka/211-chuyen-chang-trai-somadatta-tien-than-somadatta'
import c212ChuyenThucAnThuaTienThanUchitthabhatta from './pham-biranatthambhaka/212-chuyen-thuc-an-thua-tien-than-uchitthabhatta'
import c213ChuyenVuaBharuTienThanBharu from './pham-biranatthambhaka/213-chuyen-vua-bharu-tien-than-bharu'
import c214ChuyenConSongDayTienThanPunnaNadi from './pham-biranatthambhaka/214-chuyen-con-song-day-tien-than-punna-nadi'
import c215ChuyenConRuaTienThanKachapa from './pham-biranatthambhaka/215-chuyen-con-rua-tien-than-kachapa'
import c216ChuyenConCaTienThanMaccha from './pham-biranatthambhaka/216-chuyen-con-ca-tien-than-maccha'
import c217ChuyenNguoiBanRauTienThanSeggu from './pham-biranatthambhaka/217-chuyen-nguoi-ban-rau-tien-than-seggu'
import c218ChuyenNguoiLaiBuonLuaDaoTienThanKutavanija from './pham-biranatthambhaka/218-chuyen-nguoi-lai-buon-lua-dao-tien-than-kutavanija'
import c219ChuyenDangChiTrichTienThanGarahita from './pham-biranatthambhaka/219-chuyen-dang-chi-trich-tien-than-garahita'
import c220ChuyenTeSuDhammadhajaTienThanDhammadhaja from './pham-biranatthambhaka/220-chuyen-te-su-dhammadhaja-tien-than-dhammadhaja'
import c221ChuyenTamYVangTienThanKasava from './pham-khasava/221-chuyen-tam-y-vang-tien-than-kasava'
import c222ChuyenConKhiCullanandiyaTienThanCullanandiya from './pham-khasava/222-chuyen-con-khi-cullanandiya-tien-than-cullanandiya'
import c223ChuyenThucAnDiDuongTienThanPutaBhatta from './pham-khasava/223-chuyen-thuc-an-di-duong-tien-than-puta-bhatta'
import c224ChuyenConCaSauTienThanKumbhila from './pham-khasava/224-chuyen-con-ca-sau-tien-than-kumbhila'
import c225ChuyenDeCaoTinhKhamNhanTienThanKhantiVannana from './pham-khasava/225-chuyen-de-cao-tinh-kham-nhan-tien-than-khanti-vannana'
import c226ChuyenConCuTienThanKosiya from './pham-khasava/226-chuyen-con-cu-tien-than-kosiya'
import c227ChuyenConBoAnPhanTienThanGuthapana from './pham-khasava/227-chuyen-con-bo-an-phan-tien-than-guthapana'
import c228ChuyenBaLaMonKamanitaTienThanKamanita from './pham-khasava/228-chuyen-ba-la-mon-kamanita-tien-than-kamanita'
import c229ChuyenDuSiPalayiTienThanPalayi from './pham-khasava/229-chuyen-du-si-palayi-tien-than-palayi'
import c230ChuyenDuSiPalayiThuHaiTienThanPalayi from './pham-khasava/230-chuyen-du-si-palayi-thu-hai-tien-than-palayi'
import c231ChuyenChiecGiayTienThanUpahana from './pham-upahana/231-chuyen-chiec-giay-tien-than-upahana'
import c232ChuyenKhongDuocHuongDanTienThanVinathuna from './pham-upahana/232-chuyen-khong-duoc-huong-dan-tien-than-vinathuna'
import c233ChuyenMuiTenTienThanVikannaka from './pham-upahana/233-chuyen-mui-ten-tien-than-vikannaka'
import c234ChuyenNangAsitabhuTienThanAsitabhu from './pham-upahana/234-chuyen-nang-asitabhu-tien-than-asitabhu'
import c235ChuyenVeAnSiVacchaNakhaTienThanVacchaNakha from './pham-upahana/235-chuyen-ve-an-si-vaccha-nakha-tien-than-vaccha-nakha'
import c236ChuyenConCoTienThanBaka from './pham-upahana/236-chuyen-con-co-tien-than-baka'
import c237ChuyenThanhSaketaTienThanSaketa from './pham-upahana/237-chuyen-thanh-saketa-tien-than-saketa'
import c238ChuyenMotChuTienThanEkapada from './pham-upahana/238-chuyen-mot-chu-tien-than-ekapada'
import c239ChuyenConNhaiXanhTienThanHaritaMata from './pham-upahana/239-chuyen-con-nhai-xanh-tien-than-harita-mata'
import c240ChuyenVuaMahapingalaTienThanMahapingala from './pham-upahana/240-chuyen-vua-mahapingala-tien-than-mahapingala'
import c241ChuyenVuaChoRungSabbadathaTienThanSabbadatha from './pham-sigala/241-chuyen-vua-cho-rung-sabbadatha-tien-than-sabbadatha'
import c242ChuyenConChoTienThanSunakha from './pham-sigala/242-chuyen-con-cho-tien-than-sunakha'
import c243ChuyenNhacSiGuttilaTienThanGuttila from './pham-sigala/243-chuyen-nhac-si-guttila-tien-than-guttila'
import c244ChuyenLyDucTienThanViticcha from './pham-sigala/244-chuyen-ly-duc-tien-than-viticcha'
import c245ChuyenKinhPhapMonCanBanTienThanMulapariyaya from './pham-sigala/245-chuyen-kinh-phap-mon-can-ban-tien-than-mulapariyaya'
import c246ChuyenLoiPhiBangTienThanTelovada from './pham-sigala/246-chuyen-loi-phi-bang-tien-than-telovada'
import c247ChuyenHoangTuPadanjaliTienThanPadanjali from './pham-sigala/247-chuyen-hoang-tu-padanjali-tien-than-padanjali'
import c248ChuyenThiDuCayKimsukaTienThanKimsukopama from './pham-sigala/248-chuyen-thi-du-cay-kimsuka-tien-than-kimsukopama'
import c249ChuyenConKhiSalakaTienThanSalaka from './pham-sigala/249-chuyen-con-khi-salaka-tien-than-salaka'
import c250ChuyenConKhiTienThanKapi from './pham-sigala/250-chuyen-con-khi-tien-than-kapi'
import c251ChuyenDucTamTienThanSankappa from './pham-sankappa/251-chuyen-duc-tam-tien-than-sankappa'
import c252ChuyenMotNamMeTienThanTilamutthi from './pham-sankappa/252-chuyen-mot-nam-me-tien-than-tilamutthi'
import c253ChuyenVuaRanManikanthaTienThanManikantha from './pham-sankappa/253-chuyen-vua-ran-manikantha-tien-than-manikantha'
import c254ChuyenConNguaQuyAnCamGaoDoTienThanKundaka from './pham-sankappa/254-chuyen-con-ngua-quy-an-cam-gao-do-tien-than-kundaka'
import c255ChuyenConVetTienThanSuka from './pham-sankappa/255-chuyen-con-vet-tien-than-suka'
import c256ChuyenCaiGiengCuTienThanJarudapana from './pham-sankappa/256-chuyen-cai-gieng-cu-tien-than-jarudapana'
import c257ChuyenNguoiHauCanGamaniCandaTienThanGamaniCanda from './pham-sankappa/257-chuyen-nguoi-hau-can-gamani-canda-tien-than-gamani-canda'
import c258ChuyenDaiVuongMandahataTienThanMandahata from './pham-sankappa/258-chuyen-dai-vuong-mandahata-tien-than-mandahata'
import c259ChuyenAnSiTiritaVacchaTienThanTiritaVaccha from './pham-sankappa/259-chuyen-an-si-tirita-vaccha-tien-than-tirita-vaccha'
import c260ChuyenSuGiaCuaCaiBungTienThanDuta from './pham-sankappa/260-chuyen-su-gia-cua-cai-bung-tien-than-duta'
import c261ChuyenHoaSenTienThanPaduma from './pham-kosya/261-chuyen-hoa-sen-tien-than-paduma'
import c262ChuyenBanTayMemMaiTienThanMudupani from './pham-kosya/262-chuyen-ban-tay-mem-mai-tien-than-mudupani'
import c263ChuyenTieuDucThamTienThanCullaPalobhana from './pham-kosya/263-chuyen-tieu-duc-tham-tien-than-culla-palobhana'

export default createReadingBook(
  {
    slug: 'kinh-tieu-bo-tap-5',
    title: 'Kinh Tiểu Bộ – Tập 5',
    excerpt: 'Chuyện Tiền Thân Đức Phật (Jātaka), chuyện 121–263. Việt dịch: Hòa thượng Thích Minh Châu và Giáo sư Trần Phương Lan.',
    description: 'Kinh Tiểu Bộ – Tập 5 (Khuddaka Nikāya)\n\nViệt dịch: Hòa thượng Thích Minh Châu và Giáo sư Trần Phương Lan.\n\nTập 5 gồm các chuyện Tiền Thân từ 121 đến 263 (Chương I, II và phần đầu Chương III).',
    thumbnail: '/images/courses/kinh-tieu-bo.jpg',
    instructor: 'Hòa thượng Thích Minh Châu và Giáo sư Trần Phương Lan',
    tags: ['kinh-tieu-bo', 'khuddaka-nikaya', 'jataka', 'thich-minh-chau', 'tran-phuong-lan', 'kinh-tang-pali'],
    createdAt: '2026-12-31',
  },
  [
    {
      slug: 'pham-kusanali',
      title: 'Phẩm Kusanàli',
      chapters: [c121ChuyenThanCayCoKusaTienThanKusanali, c122ChuyenKeNguTienThanDummedha, c123ChuyenCaiCanCayTienThanNangalisa, c124ChuyenTraiXoaiTienThanAmba, c125ChuyenNguoiNoLeKatahakaTienThanKatahaka, c126ChuyenTuongCuaKiemTienThanAsilakkhana, c127ChuyenNguoiNoLeKalandukaTienThanKalanduka, c128ChuyenConMeoTienThanBilara, c129ChuyenKeThoLuaTienThanAggika, c130ChuyenNuBaLaMonKosiyaTienThanKosiya],
    },
    {
      slug: 'pham-asampadana',
      title: 'Phẩm Asampadàna',
      chapters: [c131ChuyenKeVongAnTienThanAsampadana, c132ChuyenNguDucLacTienThanPancagaru, c133ChuyenLuaChayTienThanGhatasana, c134ChuyenThienQuanTienThanThanasodhana, c135ChuyenNguyetQuangTienThanCandabha, c136ChuyenThienNgaVangTienThanSuvannahamsa, c137ChuyenConMeoTienThanBabbu, c138ChuyenConCacKeTienThanGodha, c139ChuyenCaHaiMatThatBaiTienThanUbhatobhattha, c140ChuyenConQuaTienThanKaka],
    },
    {
      slug: 'pham-kakantaka',
      title: 'Phẩm Kakantaka',
      chapters: [c141ChuyenConTacKeTienThanGodha, c142ChuyenConChoRungTienThanSigala, c143ChuyenChieuSangNhuMatTroiTienThanVirocana, c144ChuyenCaiDuoiBoTienThanNanguttha, c145ChuyenConVetRadhaTienThanRadha, c146ChuyenConQuaTienThanKaka, c147ChuyenAoVaiMauDoTienThanPuppharatta, c148ChuyenConChoRungTienThanSigala, c149ChuyenCayMotLaTienThanEkapanna, c150ChuyenThanhNienSanjivaTienThanSanjiva],
    },
    {
      slug: 'pham-dalha',
      title: 'Phẩm Dalha',
      chapters: [c151ChuyenLoiGiaoGioiChoVuaTienThanRajovada, c152ChuyenConChoRungTienThanSigala, c153ChuyenConHeoRungTienThanSukara, c154ChuyenConRanTienThanUraga, c155ChuyenNhayMuiTienThanGagga, c156ChuyenHoangTuCoTamThauPhucTienThanAlinacitta, c157ChuyenCongDucTienThanGuna, c158ChuyenConNguaSuhanuTienThanSuhanu, c159ChuyenConCongTienThanMora, c160ChuyenConNgongXanhSamTienThanVinilaka],
    },
    {
      slug: 'pham-santahava',
      title: 'Phẩm Santahava',
      chapters: [c161ChuyenAnSiIndasamanagottaTienThanIndasamanagotta, c162ChuyenMoiThanGiaoTienThanSanthava, c163ChuyenVuaSusimaTienThanSusima, c164ChuyenChimDieuHauTienThanGijjha, c165ChuyenConChuotRungTienThanNakula, c166ChuyenBaLaMonUpasalhaTienThanUpasalha, c167ChuyenTruongLaoSamiddhiTienThanSamiddhi, c168ChuyenChimDieuHauTienThanSakunagghi, c169ChuyenDaoSuArakaTienThanAraka, c170ChuyenConKyNhongTienThanKakantaka],
    },
    {
      slug: 'pham-thien-phap',
      title: 'Phẩm Thiện Pháp',
      chapters: [c171ChuyenThienPhapTienThanKalyanaDhamma, c172ChuyenNuiDaddaraTienThanDaddara, c173ChuyenConVuonTienThanMakkata, c174ChuyenConVuonLuaDoiTienThanDubhidamakkatta, c175ChuyenDanhLeMatTroiTienThanAdicupatthana, c176ChuyenMotNamDauTienThanKalayaMutthi, c177ChuyenCayTindukaTienThanTinduka, c178ChuyenConRuaTienThanKacchapa, c179ChuyenBaLaMonSatadhammaTienThanSatadhamma, c180ChuyenKhoChoTienThanDuddada],
    },
    {
      slug: 'pham-asadisa',
      title: 'Phẩm Asadisa',
      chapters: [c181ChuyenHoangTuVoDichTienThanAsadisa, c182ChuyenConVoiThienChienTienThanSangamavacara, c183ChuyenDoTanThucTienThanValodakka, c184ChuyenNguoiLuyenNguaGiridantaTienThanGiridanta, c185ChuyenTamBatTinhTienThanAnabhirati, c186ChuyenVuaMangSuaDongTienThanDadhivahana, c187ChuyenBonVeDepTienThanCatumatta, c188ChuyenSuTuLaiChoRungTienThanSihakottuka, c189ChuyenTamDaSuTuTienThanSihacamma, c190ChuyenGiuGioiTienThanSilanisamsa],
    },
    {
      slug: 'pham-ruhaka',
      title: 'Phẩm Ruhaka',
      chapters: [c191ChuyenTeSuRuhakaTienThanRuhaka, c192ChuyenThienNuSirikalakanniTienThanSirikalakanni, c193ChuyenHoangTuLienHoaTienThanCullapaduma, c194ChuyenKeTromNgocTienThanManicora, c195ChuyenHonNuiDepTienThanPabbatupatthara, c196ChuyenConNguaBayTienThanValahassa, c197ChuyenBanThuTienThanMittamitta, c198ChuyenConVetRadhaTienThanRadha, c199ChuyenNguoiGiaChuTienThanGahapati, c200ChuyenGioiHanhTotLanhTienThanSadhusila],
    },
    {
      slug: 'pham-natamdaiha',
      title: 'Phẩm Natamdaiha',
      chapters: [c201ChuyenNhaTuTroiBuocTienThanBandhanagara, c202ChuyenTanhNghichNgomTienThanKelisila, c203ChuyenTuTapTuTamTienThanKhandhaVatta, c204ChuyenConQuaVirakaTienThanViraka, c205ChuyenCaSongHangTienThanGangeyya, c206ChuyenConNaiNuiTienThanKurungamiga, c207ChuyenVuaAssakaTienThanAssaka, c208ChuyenConCaSauTienThanSumsumara, c209ChuyenConChimMoiTienThanKakkara, c210ChuyenConChimGoMoTienThanKandagalaka],
    },
    {
      slug: 'pham-biranatthambhaka',
      title: 'Phẩm Biranatthambhaka',
      chapters: [c211ChuyenChangTraiSomadattaTienThanSomadatta, c212ChuyenThucAnThuaTienThanUchitthabhatta, c213ChuyenVuaBharuTienThanBharu, c214ChuyenConSongDayTienThanPunnaNadi, c215ChuyenConRuaTienThanKachapa, c216ChuyenConCaTienThanMaccha, c217ChuyenNguoiBanRauTienThanSeggu, c218ChuyenNguoiLaiBuonLuaDaoTienThanKutavanija, c219ChuyenDangChiTrichTienThanGarahita, c220ChuyenTeSuDhammadhajaTienThanDhammadhaja],
    },
    {
      slug: 'pham-khasava',
      title: 'Phẩm Khàsàva',
      chapters: [c221ChuyenTamYVangTienThanKasava, c222ChuyenConKhiCullanandiyaTienThanCullanandiya, c223ChuyenThucAnDiDuongTienThanPutaBhatta, c224ChuyenConCaSauTienThanKumbhila, c225ChuyenDeCaoTinhKhamNhanTienThanKhantiVannana, c226ChuyenConCuTienThanKosiya, c227ChuyenConBoAnPhanTienThanGuthapana, c228ChuyenBaLaMonKamanitaTienThanKamanita, c229ChuyenDuSiPalayiTienThanPalayi, c230ChuyenDuSiPalayiThuHaiTienThanPalayi],
    },
    {
      slug: 'pham-upahana',
      title: 'Phẩm Upàhana',
      chapters: [c231ChuyenChiecGiayTienThanUpahana, c232ChuyenKhongDuocHuongDanTienThanVinathuna, c233ChuyenMuiTenTienThanVikannaka, c234ChuyenNangAsitabhuTienThanAsitabhu, c235ChuyenVeAnSiVacchaNakhaTienThanVacchaNakha, c236ChuyenConCoTienThanBaka, c237ChuyenThanhSaketaTienThanSaketa, c238ChuyenMotChuTienThanEkapada, c239ChuyenConNhaiXanhTienThanHaritaMata, c240ChuyenVuaMahapingalaTienThanMahapingala],
    },
    {
      slug: 'pham-sigala',
      title: 'Phẩm Sigàla',
      chapters: [c241ChuyenVuaChoRungSabbadathaTienThanSabbadatha, c242ChuyenConChoTienThanSunakha, c243ChuyenNhacSiGuttilaTienThanGuttila, c244ChuyenLyDucTienThanViticcha, c245ChuyenKinhPhapMonCanBanTienThanMulapariyaya, c246ChuyenLoiPhiBangTienThanTelovada, c247ChuyenHoangTuPadanjaliTienThanPadanjali, c248ChuyenThiDuCayKimsukaTienThanKimsukopama, c249ChuyenConKhiSalakaTienThanSalaka, c250ChuyenConKhiTienThanKapi],
    },
    {
      slug: 'pham-sankappa',
      title: 'Phẩm Sankappa',
      chapters: [c251ChuyenDucTamTienThanSankappa, c252ChuyenMotNamMeTienThanTilamutthi, c253ChuyenVuaRanManikanthaTienThanManikantha, c254ChuyenConNguaQuyAnCamGaoDoTienThanKundaka, c255ChuyenConVetTienThanSuka, c256ChuyenCaiGiengCuTienThanJarudapana, c257ChuyenNguoiHauCanGamaniCandaTienThanGamaniCanda, c258ChuyenDaiVuongMandahataTienThanMandahata, c259ChuyenAnSiTiritaVacchaTienThanTiritaVaccha, c260ChuyenSuGiaCuaCaiBungTienThanDuta],
    },
    {
      slug: 'pham-kosya',
      title: 'Phẩm Kosya',
      chapters: [c261ChuyenHoaSenTienThanPaduma, c262ChuyenBanTayMemMaiTienThanMudupani, c263ChuyenTieuDucThamTienThanCullaPalobhana],
    },
  ],
)
