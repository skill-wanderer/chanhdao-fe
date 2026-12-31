import { createReadingBook } from '../reading-book'
import gioiThieuThienCungSuVaNgaQuySu from './gioi-thieu/gioi-thieu-thien-cung-su-va-nga-quy-su'
import c1ChuyenThuNhatLauDaiCoSangToaPithaVimana from './thien-cung-su-pham-i-lau-dai-nu-gioi/1-chuyen-thu-nhat-lau-dai-co-sang-toa-pitha-vimana'
import c2ChuyenThuHaiLauDaiCoSangToaThuHaiDutiyapitha from './thien-cung-su-pham-i-lau-dai-nu-gioi/2-chuyen-thu-hai-lau-dai-co-sang-toa-thu-hai-dutiyapitha'
import c3ChuyenThuBaLauDaiCoSangToaThuBaTatiyapitha from './thien-cung-su-pham-i-lau-dai-nu-gioi/3-chuyen-thu-ba-lau-dai-co-sang-toa-thu-ba-tatiyapitha'
import c4ChuyenThuTuLauDaiCoSangToaThuTuCatutthapitha from './thien-cung-su-pham-i-lau-dai-nu-gioi/4-chuyen-thu-tu-lau-dai-co-sang-toa-thu-tu-catutthapitha'
import c5ChuyenThuNamLauDaiConVoiKunjaraVimana from './thien-cung-su-pham-i-lau-dai-nu-gioi/5-chuyen-thu-nam-lau-dai-con-voi-kunjara-vimana'
import c6ChuyenThuSauLauDaiCoChiecThuyenNavaVimana from './thien-cung-su-pham-i-lau-dai-nu-gioi/6-chuyen-thu-sau-lau-dai-co-chiec-thuyen-nava-vimana'
import c7ChuyenThuBayLauDaiCoChiecThuyenThuHaiDutiyanava from './thien-cung-su-pham-i-lau-dai-nu-gioi/7-chuyen-thu-bay-lau-dai-co-chiec-thuyen-thu-hai-dutiyanava'
import c8ChuyenThuTamLauDaiCoChiecThuyenThuBaTatiyanava from './thien-cung-su-pham-i-lau-dai-nu-gioi/8-chuyen-thu-tam-lau-dai-co-chiec-thuyen-thu-ba-tatiyanava'
import c9ChuyenThuChinLauDaiCoNgonDenDipaVimana from './thien-cung-su-pham-i-lau-dai-nu-gioi/9-chuyen-thu-chin-lau-dai-co-ngon-den-dipa-vimana'
import c10ChuyenThuMuoiLauDaiDoCungMeTiladakkhinaVimana from './thien-cung-su-pham-i-lau-dai-nu-gioi/10-chuyen-thu-muoi-lau-dai-do-cung-me-tiladakkhina-vimana'
import c11ChuyenThuMuoiMotLauDaiTrinhPhuPatibbataVimana from './thien-cung-su-pham-i-lau-dai-nu-gioi/11-chuyen-thu-muoi-mot-lau-dai-trinh-phu-patibbata-vimana'
import c12ChuyenThuMuoiHaiLauDaiTrinhPhuThuHai from './thien-cung-su-pham-i-lau-dai-nu-gioi/12-chuyen-thu-muoi-hai-lau-dai-trinh-phu-thu-hai'
import c13ChuyenThuMuoiBaLauDaiCuaNangDauSunisaVimana from './thien-cung-su-pham-i-lau-dai-nu-gioi/13-chuyen-thu-muoi-ba-lau-dai-cua-nang-dau-sunisa-vimana'
import c14ChuyenThuMuoiBonLauDaiNangDauThuHai from './thien-cung-su-pham-i-lau-dai-nu-gioi/14-chuyen-thu-muoi-bon-lau-dai-nang-dau-thu-hai'
import c15ChuyenThuMuoiLamLauDaiCuaUttaraUttaraVimana from './thien-cung-su-pham-i-lau-dai-nu-gioi/15-chuyen-thu-muoi-lam-lau-dai-cua-uttara-uttara-vimana'
import c16ChuyenThuMuoiSauLauDaiCuaSirimaSirimaVimana from './thien-cung-su-pham-i-lau-dai-nu-gioi/16-chuyen-thu-muoi-sau-lau-dai-cua-sirima-sirima-vimana'
import c17ChuyenThuMuoiBayLauDaiCuaKesakariKesakariVimana from './thien-cung-su-pham-i-lau-dai-nu-gioi/17-chuyen-thu-muoi-bay-lau-dai-cua-kesakari-kesakari-vimana'
import c118ChuyenThuNhatLauDaiCuaNuTyDasiVimara from './thien-cung-su-pham-ii-cittalata/1-18-chuyen-thu-nhat-lau-dai-cua-nu-ty-dasi-vimara'
import c219ChuyenThuHaiLauDaiCuaLakhumaLakhumaVimana from './thien-cung-su-pham-ii-cittalata/2-19-chuyen-thu-hai-lau-dai-cua-lakhuma-lakhuma-vimana'
import c320CauChuyenThuBaLauDaiCuaNguoiChoComChay from './thien-cung-su-pham-ii-cittalata/3-20-cau-chuyen-thu-ba-lau-dai-cua-nguoi-cho-com-chay'
import c421ChuyenThuTuLauDaiCuaNangChienDaLaCandali from './thien-cung-su-pham-ii-cittalata/4-21-chuyen-thu-tu-lau-dai-cua-nang-chien-da-la-candali'
import c522ChuyenThuNamLauDaiCuaPhuNhanKhaAiBhaddhitthi from './thien-cung-su-pham-ii-cittalata/5-22-chuyen-thu-nam-lau-dai-cua-phu-nhan-kha-ai-bhaddhitthi'
import c623ChuyenThuSauLauDaiCuaSonadinnaSonadinnaVimana from './thien-cung-su-pham-ii-cittalata/6-23-chuyen-thu-sau-lau-dai-cua-sonadinna-sonadinna-vimana'
import c724ChuyenThuBayLauDaiCuaUposathaUposathaVimana from './thien-cung-su-pham-ii-cittalata/7-24-chuyen-thu-bay-lau-dai-cua-uposatha-uposatha-vimana'
import c892526ChuyenThuTamVaChinCacLauDaiCuaNiddaVa from './thien-cung-su-pham-ii-cittalata/8-9-25-26-chuyen-thu-tam-va-chin-cac-lau-dai-cua-nidda-va'
import c1027ChuyenThuMuoiLauDaiCuaNuThiChuBhikkhadayika from './thien-cung-su-pham-ii-cittalata/10-27-chuyen-thu-muoi-lau-dai-cua-nu-thi-chu-bhikkhadayika'
import c1128ChuyenThuMuoiMotLauDaiCuaNuThiChuThuHai from './thien-cung-su-pham-ii-cittalata/11-28-chuyen-thu-muoi-mot-lau-dai-cua-nu-thi-chu-thu-hai'
import c129ChuyenThuNhatLauDaiHuyHoangUlaraVimana from './thien-cung-su-pham-iii-paricchattaka/1-29-chuyen-thu-nhat-lau-dai-huy-hoang-ulara-vimana'
import c230ChuyenThuHaiLauDaiDoCungMiaUcchuVimana from './thien-cung-su-pham-iii-paricchattaka/2-30-chuyen-thu-hai-lau-dai-do-cung-mia-ucchu-vimana'
import c331ChuyenThuBaLauDaiCoChiecTruongKyPallanka from './thien-cung-su-pham-iii-paricchattaka/3-31-chuyen-thu-ba-lau-dai-co-chiec-truong-ky-pallanka'
import c432ChuyenThuTuLauDaiCuaLataLataVimana from './thien-cung-su-pham-iii-paricchattaka/4-32-chuyen-thu-tu-lau-dai-cua-lata-lata-vimana'
import c533ChuyenThuNamLauDaiCuaGuttilaGuttilaVimana from './thien-cung-su-pham-iii-paricchattaka/5-33-chuyen-thu-nam-lau-dai-cua-guttila-guttila-vimana'
import c634ChuyenThuSauLauDaiRucRoDaddalhaVimana from './thien-cung-su-pham-iii-paricchattaka/6-34-chuyen-thu-sau-lau-dai-ruc-ro-daddalha-vimana'
import c735ChuyenThuBayLauDaiCuaSesavatiSesavatiVimana from './thien-cung-su-pham-iii-paricchattaka/7-35-chuyen-thu-bay-lau-dai-cua-sesavati-sesavati-vimana'
import c836ChuyenThuTamLauDaiCuaMallikaMallikaVimana from './thien-cung-su-pham-iii-paricchattaka/8-36-chuyen-thu-tam-lau-dai-cua-mallika-mallika-vimana'
import c937ChuyenThuChinLauDaiCuaVisalakkhiVisalakkhi from './thien-cung-su-pham-iii-paricchattaka/9-37-chuyen-thu-chin-lau-dai-cua-visalakkhi-visalakkhi'
import c1038ChuyenThuMuoiLauDaiCaySanHoParicchattaka from './thien-cung-su-pham-iii-paricchattaka/10-38-chuyen-thu-muoi-lau-dai-cay-san-ho-paricchattaka'
import c139ChuyenThuNhatLauDaiDoSamManjetthakaVimana from './thien-cung-su-pham-iv-do-sam/1-39-chuyen-thu-nhat-lau-dai-do-sam-manjetthaka-vimana'
import c240ChuyenThuHaiLauDaiSangChoiPabhassaraVimana from './thien-cung-su-pham-iv-do-sam/2-40-chuyen-thu-hai-lau-dai-sang-choi-pabhassara-vimana'
import c341ChuyenThuBaLauDaiTrenConVoiNagaVimana from './thien-cung-su-pham-iv-do-sam/3-41-chuyen-thu-ba-lau-dai-tren-con-voi-naga-vimana'
import c442ChuyenThuTuLauDaiAlomaAlomaVimana from './thien-cung-su-pham-iv-do-sam/4-42-chuyen-thu-tu-lau-dai-aloma-aloma-vimana'
import c543ChuyenThuNamLauDaiCuaNguoiCungChaoGao from './thien-cung-su-pham-iv-do-sam/5-43-chuyen-thu-nam-lau-dai-cua-nguoi-cung-chao-gao'
import c644CauChuyenThuSauLauDaiTinhXaViharaVimana from './thien-cung-su-pham-iv-do-sam/6-44-cau-chuyen-thu-sau-lau-dai-tinh-xa-vihara-vimana'
import c745ChuyenThuBayLauDaiBonNuNhanCaturitthiVimana from './thien-cung-su-pham-iv-do-sam/7-45-chuyen-thu-bay-lau-dai-bon-nu-nhan-caturitthi-vimana'
import c846ChuyenThuTamLauDaiVuonXoaiAmbaVimana from './thien-cung-su-pham-iv-do-sam/8-46-chuyen-thu-tam-lau-dai-vuon-xoai-amba-vimana'
import c947ChuyenThuChinLauDaiHoangKimPitaVimana from './thien-cung-su-pham-iv-do-sam/9-47-chuyen-thu-chin-lau-dai-hoang-kim-pita-vimana'
import c1048ChuyenThuMuoiLauDaiDoCungMiaUcchuVimana from './thien-cung-su-pham-iv-do-sam/10-48-chuyen-thu-muoi-lau-dai-do-cung-mia-ucchu-vimana'
import c1149ChuyenThuMuoiMotLauDaiDoSuDanhLeVandana from './thien-cung-su-pham-iv-do-sam/11-49-chuyen-thu-muoi-mot-lau-dai-do-su-danh-le-vandana'
import c1250ChuyenThuMuoiHaiLauDaiCuaRajjumalaRajjumala from './thien-cung-su-pham-iv-do-sam/12-50-chuyen-thu-muoi-hai-lau-dai-cua-rajjumala-rajjumala'
import c151ChuyenThuNhatLauDaiTienNhaiMandukadevaputta from './thien-cung-su-pham-v-dai-xa/1-51-chuyen-thu-nhat-lau-dai-tien-nhai-mandukadevaputta'
import c252ChuyenThuHaiLauDaiCuaRevatiRevatiVimana from './thien-cung-su-pham-v-dai-xa/2-52-chuyen-thu-hai-lau-dai-cua-revati-revati-vimana'
import c353ChuyenThuBaLauDaiCuaChattaNamTuBaLaMon from './thien-cung-su-pham-v-dai-xa/3-53-chuyen-thu-ba-lau-dai-cua-chatta-nam-tu-ba-la-mon'
import c454ChuyenThuTuLauDaiCuaNguoiCungChao from './thien-cung-su-pham-v-dai-xa/4-54-chuyen-thu-tu-lau-dai-cua-nguoi-cung-chao'
import c555ChuyenThuNamLauDaiCuaNguoiGiuCuaDvarapalaka from './thien-cung-su-pham-v-dai-xa/5-55-chuyen-thu-nam-lau-dai-cua-nguoi-giu-cua-dvarapalaka'
import c656ChuyenThuSauLauDaiDoCongDucThienSuKaraniya from './thien-cung-su-pham-v-dai-xa/6-56-chuyen-thu-sau-lau-dai-do-cong-duc-thien-su-karaniya'
import c757ChuyenThuBayLauDaiThuHaiDoCongDucThienSu from './thien-cung-su-pham-v-dai-xa/7-57-chuyen-thu-bay-lau-dai-thu-hai-do-cong-duc-thien-su'
import c858ChuyenThuTamLauDaiDoCungCayKimSuciVimana from './thien-cung-su-pham-v-dai-xa/8-58-chuyen-thu-tam-lau-dai-do-cung-cay-kim-suci-vimana'
import c959ChuyenThuChinLauDaiThuHaiDoCungCayKim from './thien-cung-su-pham-v-dai-xa/9-59-chuyen-thu-chin-lau-dai-thu-hai-do-cung-cay-kim'
import c1060ChuyenThuMuoiLauDaiConVoiNagaVimana from './thien-cung-su-pham-v-dai-xa/10-60-chuyen-thu-muoi-lau-dai-con-voi-naga-vimana'
import c1161ChuyenThuMuoiMotLauDaiConVoiThuHai from './thien-cung-su-pham-v-dai-xa/11-61-chuyen-thu-muoi-mot-lau-dai-con-voi-thu-hai'
import c1262ChuyenThuMuoiHaiLauDaiConVoiThuBaTatiyanaga from './thien-cung-su-pham-v-dai-xa/12-62-chuyen-thu-muoi-hai-lau-dai-con-voi-thu-ba-tatiyanaga'
import c1363ChuyenThuMuoiBaLauDaiCoCoXeNhoCularatha from './thien-cung-su-pham-v-dai-xa/13-63-chuyen-thu-muoi-ba-lau-dai-co-co-xe-nho-cularatha'
import c1464ChuyenThuMuoiBonLauDaiCoCoXeLonMaharatha from './thien-cung-su-pham-v-dai-xa/14-64-chuyen-thu-muoi-bon-lau-dai-co-co-xe-lon-maharatha'
import c165ChuyenThuNhatLauDaiGiaChuAgariyaVimana from './thien-cung-su-pham-vi-payasi/1-65-chuyen-thu-nhat-lau-dai-gia-chu-agariya-vimana'
import c266ChuyenThuHaiLauDaiGiaChuThuHaiDutiyaAgariya from './thien-cung-su-pham-vi-payasi/2-66-chuyen-thu-hai-lau-dai-gia-chu-thu-hai-dutiya-agariya'
import c367ChuyenThuBaLauDaiCuaNguoiCungTraiCay from './thien-cung-su-pham-vi-payasi/3-67-chuyen-thu-ba-lau-dai-cua-nguoi-cung-trai-cay'
import c468ChuyenThuTuLauDaiCuaNguoiCungChoCuTru from './thien-cung-su-pham-vi-payasi/4-68-chuyen-thu-tu-lau-dai-cua-nguoi-cung-cho-cu-tru'
import c569ChuyenThuNamLauDaiCuaNguoiCungChoCuTruThu from './thien-cung-su-pham-vi-payasi/5-69-chuyen-thu-nam-lau-dai-cua-nguoi-cung-cho-cu-tru-thu'
import c670ChuyenThuSauLauDaiCuaNguoiCungMonKhatThuc from './thien-cung-su-pham-vi-payasi/6-70-chuyen-thu-sau-lau-dai-cua-nguoi-cung-mon-khat-thuc'
import c771ChuyenThuBayLauDaiCuaNguoiGiuLuaMach from './thien-cung-su-pham-vi-payasi/7-71-chuyen-thu-bay-lau-dai-cua-nguoi-giu-lua-mach'
import c872ChuyenThuTamLauDaiCuaViThienTuDeoVongTai from './thien-cung-su-pham-vi-payasi/8-72-chuyen-thu-tam-lau-dai-cua-vi-thien-tu-deo-vong-tai'
import c973ChuyenThuChinLauDaiCuaViThienTuThuHaiDeo from './thien-cung-su-pham-vi-payasi/9-73-chuyen-thu-chin-lau-dai-cua-vi-thien-tu-thu-hai-deo'
import c1074ChuyenThuMuoiLauDaiCuaUttaraUttaraVimana from './thien-cung-su-pham-vi-payasi/10-74-chuyen-thu-muoi-lau-dai-cua-uttara-uttara-vimana'
import c175ChuyenThuNhatLauDaiCittalataCittalataVimana from './thien-cung-su-pham-vii-sunikkhitta/1-75-chuyen-thu-nhat-lau-dai-cittalata-cittalata-vimana'
import c276ChuyenThuHaiLauDaiNandanaNandanaVimana from './thien-cung-su-pham-vii-sunikkhitta/2-76-chuyen-thu-hai-lau-dai-nandana-nandana-vimana'
import c377ChuyenThuBaLauDaiCoTruNgocBichManithunaVimana from './thien-cung-su-pham-vii-sunikkhitta/3-77-chuyen-thu-ba-lau-dai-co-tru-ngoc-bich-manithuna-vimana'
import c478CauChuyenThuTuLauDaiBangVangSuvannaVimana from './thien-cung-su-pham-vii-sunikkhitta/4-78-cau-chuyen-thu-tu-lau-dai-bang-vang-suvanna-vimana'
import c579ChuyenThuNamLauDaiVuonXoaiAmbaVimana from './thien-cung-su-pham-vii-sunikkhitta/5-79-chuyen-thu-nam-lau-dai-vuon-xoai-amba-vimana'
import c680ChuyenThuSauLauDaiCuaNguoiChanBoGopalaVimana from './thien-cung-su-pham-vii-sunikkhitta/6-80-chuyen-thu-sau-lau-dai-cua-nguoi-chan-bo-gopala-vimana'
import c781ChuyenThuBayLauDaiCuaKanthakaNguaKienTrac from './thien-cung-su-pham-vii-sunikkhitta/7-81-chuyen-thu-bay-lau-dai-cua-kanthaka-ngua-kien-trac'
import c882ChuyenThuTamLauDaiCoNhieuMauSacAnekavanna from './thien-cung-su-pham-vii-sunikkhitta/8-82-chuyen-thu-tam-lau-dai-co-nhieu-mau-sac-anekavanna'
import c983ChuyenThuChinLauDaiCuaViThienTuDeoVongTai from './thien-cung-su-pham-vii-sunikkhitta/9-83-chuyen-thu-chin-lau-dai-cua-vi-thien-tu-deo-vong-tai'
import c1084ChuyenThuMuoiLauDaiCuaSerissakaSerissakaVimana from './thien-cung-su-pham-vii-sunikkhitta/10-84-chuyen-thu-muoi-lau-dai-cua-serissaka-serissaka-vimana'
import c1185ChuyenThuMuoiMotLauDaiCuaSunikkhitta from './thien-cung-su-pham-vii-sunikkhitta/11-85-chuyen-thu-muoi-mot-lau-dai-cua-sunikkhitta'
import c1ChuyenThiDuPhuocDienKhettupama from './nga-quy-su-pham-con-ran/1-chuyen-thi-du-phuoc-dien-khettupama'
import c2ChuyenConLonRungSukara from './nga-quy-su-pham-con-ran/2-chuyen-con-lon-rung-sukara'
import c3ChuyenNgaQuyCoMomHoiThoiPutimukkha from './nga-quy-su-pham-con-ran/3-chuyen-nga-quy-co-mom-hoi-thoi-putimukkha'
import c4ChuyenHinhNhanBangBotPitthadhitalika from './nga-quy-su-pham-con-ran/4-chuyen-hinh-nhan-bang-bot-pitthadhitalika'
import c5ChuyenNgaQuyNgoaiBucTuongTirokuddapeta from './nga-quy-su-pham-con-ran/5-chuyen-nga-quy-ngoai-buc-tuong-tirokuddapeta'
import c6ChuyenNgaQuyAnThitNamDuaBePancaputtakhadaka from './nga-quy-su-pham-con-ran/6-chuyen-nga-quy-an-thit-nam-dua-be-pancaputtakhadaka'
import c7ChuyenNgaQuyAnThitBayDuaBeSattaputtakhadaka from './nga-quy-su-pham-con-ran/7-chuyen-nga-quy-an-thit-bay-dua-be-sattaputtakhadaka'
import c8ChuyenConBoGona from './nga-quy-su-pham-con-ran/8-chuyen-con-bo-gona'
import c9ChuyenOngChuThoDetMahapesakara from './nga-quy-su-pham-con-ran/9-chuyen-ong-chu-tho-det-mahapesakara'
import c10ChuyenNuNhanSoiDauKhallatiya from './nga-quy-su-pham-con-ran/10-chuyen-nu-nhan-soi-dau-khallatiya'
import c11ChuyenConVoiNaga from './nga-quy-su-pham-con-ran/11-chuyen-con-voi-naga'
import c12ChuyenConRanUraga from './nga-quy-su-pham-con-ran/12-chuyen-con-ran-uraga'
import c113ChuyenNguoiTimGiaiThoatVongLuanHoiSamsamocaka from './nga-quy-su-pham-ubbari/1-13-chuyen-nguoi-tim-giai-thoat-vong-luan-hoi-samsamocaka'
import c214ChuyenMeCuaTruongLaoSariputtaSariputtatheramatu from './nga-quy-su-pham-ubbari/2-14-chuyen-me-cua-truong-lao-sariputta-sariputtatheramatu'
import c315ChuyenNuNgaQuyMattaMatta from './nga-quy-su-pham-ubbari/3-15-chuyen-nu-nga-quy-matta-matta'
import c416ChuyenNuNgaQuyNandaNandapeti from './nga-quy-su-pham-ubbari/4-16-chuyen-nu-nga-quy-nanda-nandapeti'
import c517ChuyenMattakundaliMattakundali from './nga-quy-su-pham-ubbari/5-17-chuyen-mattakundali-mattakundali'
import c618ChuyenDaiVuongKanhaKanha from './nga-quy-su-pham-ubbari/6-18-chuyen-dai-vuong-kanha-kanha'
import c719ChuyenNgaQuyDhanapalaDhanapalapeta from './nga-quy-su-pham-ubbari/7-19-chuyen-nga-quy-dhanapala-dhanapalapeta'
import c820ChuyenTieuChuNganKhoCulasetthi from './nga-quy-su-pham-ubbari/8-20-chuyen-tieu-chu-ngan-kho-culasetthi'
import c921ChuyenAnkuraAnkura from './nga-quy-su-pham-ubbari/9-21-chuyen-ankura-ankura'
import c1022ChuyenMeCuaUttaraUttaramatu from './nga-quy-su-pham-ubbari/10-22-chuyen-me-cua-uttara-uttaramatu'
import c1123ChuyenCuonChiSutta from './nga-quy-su-pham-ubbari/11-23-chuyen-cuon-chi-sutta'
import c1224ChuyenNuQuyOHakannamundaKannamundapeti from './nga-quy-su-pham-ubbari/12-24-chuyen-nu-quy-o-hakannamunda-kannamundapeti'
import c1325ChuyenHoangHauUbbariUbbari from './nga-quy-su-pham-ubbari/13-25-chuyen-hoang-hau-ubbari-ubbari'
import c126ChuyenKhongChimTrongNuocAbhijjamana from './nga-quy-su-pham-tieu/1-26-chuyen-khong-chim-trong-nuoc-abhijjamana'
import c227ChuyenNgaQuyNuiSanuvasinSanuvasinpeta from './nga-quy-su-pham-tieu/2-27-chuyen-nga-quy-nui-sanuvasin-sanuvasinpeta'
import c328ChuyenNuQuyHoRathakaraRathakarapeti from './nga-quy-su-pham-tieu/3-28-chuyen-nu-quy-ho-rathakara-rathakarapeti'
import c429ChuyenRomTrauBhusa from './nga-quy-su-pham-tieu/4-29-chuyen-rom-trau-bhusa'
import c530ChuyenChangTraiKumara from './nga-quy-su-pham-tieu/5-30-chuyen-chang-trai-kumara'
import c631ChuyenNgaQuySeriniSerini from './nga-quy-su-pham-tieu/6-31-chuyen-nga-quy-serini-serini'
import c732ChuyenNguoiSanNaiMigaludda from './nga-quy-su-pham-tieu/7-32-chuyen-nguoi-san-nai-migaludda'
import c833ChuyenNguoiSanNaiThuHaiDutiyaludda from './nga-quy-su-pham-tieu/8-33-chuyen-nguoi-san-nai-thu-hai-dutiyaludda'
import c934ChuyenNhungPhanQuyetGianDoiKutavinicchayika from './nga-quy-su-pham-tieu/9-34-chuyen-nhung-phan-quyet-gian-doi-kutavinicchayika'
import c1035ChuyenKhinhKhiXaLoiDhatuvivanna from './nga-quy-su-pham-tieu/10-35-chuyen-khinh-khi-xa-loi-dhatuvivanna'
import c136ChuyenVuaAmbasakkharaAmbasakkhara from './nga-quy-su-pham-dai/1-36-chuyen-vua-ambasakkhara-ambasakkhara'
import c237ChuyenSerissaka from './nga-quy-su-pham-dai/2-37-chuyen-serissaka'
import c338ChuyenQuyThanNandakaNandakapeta from './nga-quy-su-pham-dai/3-38-chuyen-quy-than-nandaka-nandakapeta'
import c439ChuyenNgaQuyRevati from './nga-quy-su-pham-dai/4-39-chuyen-nga-quy-revati'
import c540ChuyenCayMiaUcchu from './nga-quy-su-pham-dai/5-40-chuyen-cay-mia-ucchu'
import c641ChuyenCacVuongTuKumara from './nga-quy-su-pham-dai/6-41-chuyen-cac-vuong-tu-kumara'
import c742ChuyenVoVuongTuRajaputta from './nga-quy-su-pham-dai/7-42-chuyen-vo-vuong-tu-rajaputta'
import c843ChuyenNhungNgaQuyAnPhanGuthakhadaka from './nga-quy-su-pham-dai/8-43-chuyen-nhung-nga-quy-an-phan-guthakhadaka'
import c944ChuyenThuHaiVeCacNgaQuyAnPhanGuthakhadaka from './nga-quy-su-pham-dai/9-44-chuyen-thu-hai-ve-cac-nga-quy-an-phan-guthakhadaka'
import c1045ChuyenBayNgaQuyGanapeta from './nga-quy-su-pham-dai/10-45-chuyen-bay-nga-quy-ganapeta'
import c1146ChuyenNgaQuyThanhPataliputtaPataliputtapeta from './nga-quy-su-pham-dai/11-46-chuyen-nga-quy-thanh-pataliputta-pataliputtapeta'
import c1247ChuyenCacTraiXoaiAmba from './nga-quy-su-pham-dai/12-47-chuyen-cac-trai-xoai-amba'
import c1348ChuyenTrucXeVaCayGoAkkharukkha from './nga-quy-su-pham-dai/13-48-chuyen-truc-xe-va-cay-go-akkharukkha'
import c1449ChuyenThuGopTaiSanBhogasamharana from './nga-quy-su-pham-dai/14-49-chuyen-thu-gop-tai-san-bhogasamharana'
import c1550ChuyenCacNamTuCuaNhaTrieuPhuSetthiputta from './nga-quy-su-pham-dai/15-50-chuyen-cac-nam-tu-cua-nha-trieu-phu-setthiputta'
import c1651ChuyenSauVanCaiBuaSatthikutasahassa from './nga-quy-su-pham-dai/16-51-chuyen-sau-van-cai-bua-satthikutasahassa'

export default createReadingBook(
  {
    slug: 'kinh-tieu-bo-tap-2',
    title: 'Kinh Tiểu Bộ – Tập 2',
    excerpt: 'Chuyện Thiên Cung (Vimānavatthu) và Chuyện Ngạ Quỷ (Petavatthu). Việt dịch: Hòa thượng Thích Minh Châu.',
    description: 'Kinh Tiểu Bộ – Tập 2 (Khuddaka Nikāya)\n\nViệt dịch: Hòa thượng Thích Minh Châu.\n\nTập 2 gồm Thiên Cung Sự (85 chuyện chư Thiên) và Ngạ Quỷ Sự (51 chuyện ngạ quỷ), kèm lời giới thiệu.',
    thumbnail: '/images/courses/kinh-tieu-bo.jpg',
    instructor: 'Hòa thượng Thích Minh Châu',
    tags: ['kinh-tieu-bo', 'khuddaka-nikaya', 'thich-minh-chau', 'kinh-tang-pali'],
    createdAt: '2026-12-31',
  },
  [
    {
      slug: 'gioi-thieu',
      title: 'Giới thiệu',
      chapters: [gioiThieuThienCungSuVaNgaQuySu],
    },
    {
      slug: 'thien-cung-su-pham-i-lau-dai-nu-gioi',
      title: 'Thiên Cung Sự – Phẩm I: Lâu Đài Nữ Giới',
      chapters: [c1ChuyenThuNhatLauDaiCoSangToaPithaVimana, c2ChuyenThuHaiLauDaiCoSangToaThuHaiDutiyapitha, c3ChuyenThuBaLauDaiCoSangToaThuBaTatiyapitha, c4ChuyenThuTuLauDaiCoSangToaThuTuCatutthapitha, c5ChuyenThuNamLauDaiConVoiKunjaraVimana, c6ChuyenThuSauLauDaiCoChiecThuyenNavaVimana, c7ChuyenThuBayLauDaiCoChiecThuyenThuHaiDutiyanava, c8ChuyenThuTamLauDaiCoChiecThuyenThuBaTatiyanava, c9ChuyenThuChinLauDaiCoNgonDenDipaVimana, c10ChuyenThuMuoiLauDaiDoCungMeTiladakkhinaVimana, c11ChuyenThuMuoiMotLauDaiTrinhPhuPatibbataVimana, c12ChuyenThuMuoiHaiLauDaiTrinhPhuThuHai, c13ChuyenThuMuoiBaLauDaiCuaNangDauSunisaVimana, c14ChuyenThuMuoiBonLauDaiNangDauThuHai, c15ChuyenThuMuoiLamLauDaiCuaUttaraUttaraVimana, c16ChuyenThuMuoiSauLauDaiCuaSirimaSirimaVimana, c17ChuyenThuMuoiBayLauDaiCuaKesakariKesakariVimana],
    },
    {
      slug: 'thien-cung-su-pham-ii-cittalata',
      title: 'Thiên Cung Sự – Phẩm II: Cittalatà',
      chapters: [c118ChuyenThuNhatLauDaiCuaNuTyDasiVimara, c219ChuyenThuHaiLauDaiCuaLakhumaLakhumaVimana, c320CauChuyenThuBaLauDaiCuaNguoiChoComChay, c421ChuyenThuTuLauDaiCuaNangChienDaLaCandali, c522ChuyenThuNamLauDaiCuaPhuNhanKhaAiBhaddhitthi, c623ChuyenThuSauLauDaiCuaSonadinnaSonadinnaVimana, c724ChuyenThuBayLauDaiCuaUposathaUposathaVimana, c892526ChuyenThuTamVaChinCacLauDaiCuaNiddaVa, c1027ChuyenThuMuoiLauDaiCuaNuThiChuBhikkhadayika, c1128ChuyenThuMuoiMotLauDaiCuaNuThiChuThuHai],
    },
    {
      slug: 'thien-cung-su-pham-iii-paricchattaka',
      title: 'Thiên Cung Sự – Phẩm III: Pàricchattaka',
      chapters: [c129ChuyenThuNhatLauDaiHuyHoangUlaraVimana, c230ChuyenThuHaiLauDaiDoCungMiaUcchuVimana, c331ChuyenThuBaLauDaiCoChiecTruongKyPallanka, c432ChuyenThuTuLauDaiCuaLataLataVimana, c533ChuyenThuNamLauDaiCuaGuttilaGuttilaVimana, c634ChuyenThuSauLauDaiRucRoDaddalhaVimana, c735ChuyenThuBayLauDaiCuaSesavatiSesavatiVimana, c836ChuyenThuTamLauDaiCuaMallikaMallikaVimana, c937ChuyenThuChinLauDaiCuaVisalakkhiVisalakkhi, c1038ChuyenThuMuoiLauDaiCaySanHoParicchattaka],
    },
    {
      slug: 'thien-cung-su-pham-iv-do-sam',
      title: 'Thiên Cung Sự – Phẩm IV: Đỏ Sẫm',
      chapters: [c139ChuyenThuNhatLauDaiDoSamManjetthakaVimana, c240ChuyenThuHaiLauDaiSangChoiPabhassaraVimana, c341ChuyenThuBaLauDaiTrenConVoiNagaVimana, c442ChuyenThuTuLauDaiAlomaAlomaVimana, c543ChuyenThuNamLauDaiCuaNguoiCungChaoGao, c644CauChuyenThuSauLauDaiTinhXaViharaVimana, c745ChuyenThuBayLauDaiBonNuNhanCaturitthiVimana, c846ChuyenThuTamLauDaiVuonXoaiAmbaVimana, c947ChuyenThuChinLauDaiHoangKimPitaVimana, c1048ChuyenThuMuoiLauDaiDoCungMiaUcchuVimana, c1149ChuyenThuMuoiMotLauDaiDoSuDanhLeVandana, c1250ChuyenThuMuoiHaiLauDaiCuaRajjumalaRajjumala],
    },
    {
      slug: 'thien-cung-su-pham-v-dai-xa',
      title: 'Thiên Cung Sự – Phẩm V: Đại Xa',
      chapters: [c151ChuyenThuNhatLauDaiTienNhaiMandukadevaputta, c252ChuyenThuHaiLauDaiCuaRevatiRevatiVimana, c353ChuyenThuBaLauDaiCuaChattaNamTuBaLaMon, c454ChuyenThuTuLauDaiCuaNguoiCungChao, c555ChuyenThuNamLauDaiCuaNguoiGiuCuaDvarapalaka, c656ChuyenThuSauLauDaiDoCongDucThienSuKaraniya, c757ChuyenThuBayLauDaiThuHaiDoCongDucThienSu, c858ChuyenThuTamLauDaiDoCungCayKimSuciVimana, c959ChuyenThuChinLauDaiThuHaiDoCungCayKim, c1060ChuyenThuMuoiLauDaiConVoiNagaVimana, c1161ChuyenThuMuoiMotLauDaiConVoiThuHai, c1262ChuyenThuMuoiHaiLauDaiConVoiThuBaTatiyanaga, c1363ChuyenThuMuoiBaLauDaiCoCoXeNhoCularatha, c1464ChuyenThuMuoiBonLauDaiCoCoXeLonMaharatha],
    },
    {
      slug: 'thien-cung-su-pham-vi-payasi',
      title: 'Thiên Cung Sự – Phẩm VI: Pàyasi',
      chapters: [c165ChuyenThuNhatLauDaiGiaChuAgariyaVimana, c266ChuyenThuHaiLauDaiGiaChuThuHaiDutiyaAgariya, c367ChuyenThuBaLauDaiCuaNguoiCungTraiCay, c468ChuyenThuTuLauDaiCuaNguoiCungChoCuTru, c569ChuyenThuNamLauDaiCuaNguoiCungChoCuTruThu, c670ChuyenThuSauLauDaiCuaNguoiCungMonKhatThuc, c771ChuyenThuBayLauDaiCuaNguoiGiuLuaMach, c872ChuyenThuTamLauDaiCuaViThienTuDeoVongTai, c973ChuyenThuChinLauDaiCuaViThienTuThuHaiDeo, c1074ChuyenThuMuoiLauDaiCuaUttaraUttaraVimana],
    },
    {
      slug: 'thien-cung-su-pham-vii-sunikkhitta',
      title: 'Thiên Cung Sự – Phẩm VII: Sunikkhitta',
      chapters: [c175ChuyenThuNhatLauDaiCittalataCittalataVimana, c276ChuyenThuHaiLauDaiNandanaNandanaVimana, c377ChuyenThuBaLauDaiCoTruNgocBichManithunaVimana, c478CauChuyenThuTuLauDaiBangVangSuvannaVimana, c579ChuyenThuNamLauDaiVuonXoaiAmbaVimana, c680ChuyenThuSauLauDaiCuaNguoiChanBoGopalaVimana, c781ChuyenThuBayLauDaiCuaKanthakaNguaKienTrac, c882ChuyenThuTamLauDaiCoNhieuMauSacAnekavanna, c983ChuyenThuChinLauDaiCuaViThienTuDeoVongTai, c1084ChuyenThuMuoiLauDaiCuaSerissakaSerissakaVimana, c1185ChuyenThuMuoiMotLauDaiCuaSunikkhitta],
    },
    {
      slug: 'nga-quy-su-pham-con-ran',
      title: 'Ngạ Quỷ Sự – Phẩm Con Rắn',
      chapters: [c1ChuyenThiDuPhuocDienKhettupama, c2ChuyenConLonRungSukara, c3ChuyenNgaQuyCoMomHoiThoiPutimukkha, c4ChuyenHinhNhanBangBotPitthadhitalika, c5ChuyenNgaQuyNgoaiBucTuongTirokuddapeta, c6ChuyenNgaQuyAnThitNamDuaBePancaputtakhadaka, c7ChuyenNgaQuyAnThitBayDuaBeSattaputtakhadaka, c8ChuyenConBoGona, c9ChuyenOngChuThoDetMahapesakara, c10ChuyenNuNhanSoiDauKhallatiya, c11ChuyenConVoiNaga, c12ChuyenConRanUraga],
    },
    {
      slug: 'nga-quy-su-pham-ubbari',
      title: 'Ngạ Quỷ Sự – Phẩm Ubbarì',
      chapters: [c113ChuyenNguoiTimGiaiThoatVongLuanHoiSamsamocaka, c214ChuyenMeCuaTruongLaoSariputtaSariputtatheramatu, c315ChuyenNuNgaQuyMattaMatta, c416ChuyenNuNgaQuyNandaNandapeti, c517ChuyenMattakundaliMattakundali, c618ChuyenDaiVuongKanhaKanha, c719ChuyenNgaQuyDhanapalaDhanapalapeta, c820ChuyenTieuChuNganKhoCulasetthi, c921ChuyenAnkuraAnkura, c1022ChuyenMeCuaUttaraUttaramatu, c1123ChuyenCuonChiSutta, c1224ChuyenNuQuyOHakannamundaKannamundapeti, c1325ChuyenHoangHauUbbariUbbari],
    },
    {
      slug: 'nga-quy-su-pham-tieu',
      title: 'Ngạ Quỷ Sự – Phẩm Tiểu',
      chapters: [c126ChuyenKhongChimTrongNuocAbhijjamana, c227ChuyenNgaQuyNuiSanuvasinSanuvasinpeta, c328ChuyenNuQuyHoRathakaraRathakarapeti, c429ChuyenRomTrauBhusa, c530ChuyenChangTraiKumara, c631ChuyenNgaQuySeriniSerini, c732ChuyenNguoiSanNaiMigaludda, c833ChuyenNguoiSanNaiThuHaiDutiyaludda, c934ChuyenNhungPhanQuyetGianDoiKutavinicchayika, c1035ChuyenKhinhKhiXaLoiDhatuvivanna],
    },
    {
      slug: 'nga-quy-su-pham-dai',
      title: 'Ngạ Quỷ Sự – Phẩm Đại',
      chapters: [c136ChuyenVuaAmbasakkharaAmbasakkhara, c237ChuyenSerissaka, c338ChuyenQuyThanNandakaNandakapeta, c439ChuyenNgaQuyRevati, c540ChuyenCayMiaUcchu, c641ChuyenCacVuongTuKumara, c742ChuyenVoVuongTuRajaputta, c843ChuyenNhungNgaQuyAnPhanGuthakhadaka, c944ChuyenThuHaiVeCacNgaQuyAnPhanGuthakhadaka, c1045ChuyenBayNgaQuyGanapeta, c1146ChuyenNgaQuyThanhPataliputtaPataliputtapeta, c1247ChuyenCacTraiXoaiAmba, c1348ChuyenTrucXeVaCayGoAkkharukkha, c1449ChuyenThuGopTaiSanBhogasamharana, c1550ChuyenCacNamTuCuaNhaTrieuPhuSetthiputta, c1651ChuyenSauVanCaiBuaSatthikutasahassa],
    },
  ],
)
