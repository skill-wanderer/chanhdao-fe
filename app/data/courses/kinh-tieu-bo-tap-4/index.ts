import { createReadingBook } from '../reading-book'
import loiGioiThieu from './gioi-thieu/loi-gioi-thieu'
import c1ChuyenPhapToiThuongTienThanApannaka from './pham-apannaka/1-chuyen-phap-toi-thuong-tien-than-apannaka'
import c2ChuyenBaiSaMacTienThanVannupatha from './pham-apannaka/2-chuyen-bai-sa-mac-tien-than-vannupatha'
import c3ChuyenNguoiBuonCheTienThanSerivanija from './pham-apannaka/3-chuyen-nguoi-buon-che-tien-than-serivanija'
import c4ChuyenTieuTrieuPhuTienThanCullakasetthi from './pham-apannaka/4-chuyen-tieu-trieu-phu-tien-than-cullakasetthi'
import c5ChuyenDauGaoTienThanTandulanali from './pham-apannaka/5-chuyen-dau-gao-tien-than-tandulanali'
import c6ChuyenThienPhapTienThanDevadhamma from './pham-apannaka/6-chuyen-thien-phap-tien-than-devadhamma'
import c7ChuyenNangLuomCuiTienThanKatthahari from './pham-apannaka/7-chuyen-nang-luom-cui-tien-than-katthahari'
import c8ChuyenVuaGamaniTienThanGamani from './pham-apannaka/8-chuyen-vua-gamani-tien-than-gamani'
import c9ChuyenVuaMakhadevaTienThanMakhadeva from './pham-apannaka/9-chuyen-vua-makhadeva-tien-than-makhadeva'
import c10ChuyenTruongLaoSukhavihariTienThanSukhavihari from './pham-apannaka/10-chuyen-truong-lao-sukhavihari-tien-than-sukhavihari'
import c11ChuyenConNaiDiemLanhTienThanLakkhana from './pham-gioi/11-chuyen-con-nai-diem-lanh-tien-than-lakkhana'
import c12ChuyenConNaiCayDaTienThanNigrodhamiga from './pham-gioi/12-chuyen-con-nai-cay-da-tien-than-nigrodhamiga'
import c13ChuyenMuiTenTienThanKandina from './pham-gioi/13-chuyen-mui-ten-tien-than-kandina'
import c14ChuyenConNaiGioTienThanVatamiga from './pham-gioi/14-chuyen-con-nai-gio-tien-than-vatamiga'
import c15ChuyenConNaiKharadiyaTienThanKharadiya from './pham-gioi/15-chuyen-con-nai-kharadiya-tien-than-kharadiya'
import c16ChuyenConNaiCoBaCuChiTienThanTipallatthamiga from './pham-gioi/16-chuyen-con-nai-co-ba-cu-chi-tien-than-tipallatthamiga'
import c17ChuyenGioThoiTienThanMaluta from './pham-gioi/17-chuyen-gio-thoi-tien-than-maluta'
import c18ChuyenDoAnCungNguoiChetTienThanMatakabhatta from './pham-gioi/18-chuyen-do-an-cung-nguoi-chet-tien-than-matakabhatta'
import c19ChuyenLeCungDoCoLoiTienThanAyacitabhatta from './pham-gioi/19-chuyen-le-cung-do-co-loi-tien-than-ayacitabhatta'
import c20ChuyenHoNalakapanaTienThanNalakapana from './pham-gioi/20-chuyen-ho-nalakapana-tien-than-nalakapana'
import c21ChuyenConNaiSonDuongTienThanKurunga from './pham-kurunga/21-chuyen-con-nai-son-duong-tien-than-kurunga'
import c22ChuyenConChoTienThanKukkura from './pham-kurunga/22-chuyen-con-cho-tien-than-kukkura'
import c23ChuyenConNguaThuanChungTienThanBhojaniya from './pham-kurunga/23-chuyen-con-ngua-thuan-chung-tien-than-bhojaniya'
import c24ChuyenDoiNguaNoiTotTienThanAjanna from './pham-kurunga/24-chuyen-doi-ngua-noi-tot-tien-than-ajanna'
import c25ChuyenBenTamTienThanTittha from './pham-kurunga/25-chuyen-ben-tam-tien-than-tittha'
import c26ChuyenConVoiMahilamukhaTienThanMahilamukha from './pham-kurunga/26-chuyen-con-voi-mahilamukha-tien-than-mahilamukha'
import c27ChuyenDoiBanThanThietTienThanAbhinha from './pham-kurunga/27-chuyen-doi-ban-than-thiet-tien-than-abhinha'
import c28ChuyenConBoDaiHyTienThanNandivisala from './pham-kurunga/28-chuyen-con-bo-dai-hy-tien-than-nandivisala'
import c29ChuyenConBoDenTienThanKanha from './pham-kurunga/29-chuyen-con-bo-den-tien-than-kanha'
import c30ChuyenConHeoMunikaTienThanMunika from './pham-kurunga/30-chuyen-con-heo-munika-tien-than-munika'
import c31ChuyenToChimConTienThanKulavaka from './pham-kulavaka/31-chuyen-to-chim-con-tien-than-kulavaka'
import c32ChuyenMuaCaTienThanNacca from './pham-kulavaka/32-chuyen-mua-ca-tien-than-nacca'
import c33ChuyenSongHoaHopTienThanSammodamana from './pham-kulavaka/33-chuyen-song-hoa-hop-tien-than-sammodamana'
import c34ChuyenConCaTienThanMaccha from './pham-kulavaka/34-chuyen-con-ca-tien-than-maccha'
import c35ChuyenConChimCutTienThanVattaka from './pham-kulavaka/35-chuyen-con-chim-cut-tien-than-vattaka'
import c36ChuyenConChimTienThanSakuna from './pham-kulavaka/36-chuyen-con-chim-tien-than-sakuna'
import c37ChuyenConChimTriTienThanTittira from './pham-kulavaka/37-chuyen-con-chim-tri-tien-than-tittira'
import c38ChuyenConCoTienThanBaka from './pham-kulavaka/38-chuyen-con-co-tien-than-baka'
import c39ChuyenNguoiNoLeNandaTienThanNanda from './pham-kulavaka/39-chuyen-nguoi-no-le-nanda-tien-than-nanda'
import c40ChuyenHoThanLuaCayKeoTienThanKhadirangara from './pham-kulavaka/40-chuyen-ho-than-lua-cay-keo-tien-than-khadirangara'
import c41ChuyenTruongLaoLosakaTienThanLosaka from './pham-loi-ai/41-chuyen-truong-lao-losaka-tien-than-losaka'
import c42ChuyenChimBoCauTienThanKopata from './pham-loi-ai/42-chuyen-chim-bo-cau-tien-than-kopata'
import c43ChuyenConRanTreTienThanVeluka from './pham-loi-ai/43-chuyen-con-ran-tre-tien-than-veluka'
import c44ChuyenConMuoiTienThanMakasa from './pham-loi-ai/44-chuyen-con-muoi-tien-than-makasa'
import c45ChuyenNuTyRohiniTienThanRohini from './pham-loi-ai/45-chuyen-nu-ty-rohini-tien-than-rohini'
import c46ChuyenKeLamHaiVuonTienThanAramadusaka from './pham-loi-ai/46-chuyen-ke-lam-hai-vuon-tien-than-aramadusaka'
import c47ChuyenRuouManhTienThanVaruni from './pham-loi-ai/47-chuyen-ruou-manh-tien-than-varuni'
import c48ChuyenBaLaMonVedabbhaTienThanVedabbha from './pham-loi-ai/48-chuyen-ba-la-mon-vedabbha-tien-than-vedabbha'
import c49ChuyenCacViSaoTienThanNakkhatta from './pham-loi-ai/49-chuyen-cac-vi-sao-tien-than-nakkhatta'
import c50ChuyenNhungKeVoTriTienThanDummedha from './pham-loi-ai/50-chuyen-nhung-ke-vo-tri-tien-than-dummedha'
import c51ChuyenVuaDaiGioiDucTienThanMahasilava from './pham-asimsa/51-chuyen-vua-dai-gioi-duc-tien-than-mahasilava'
import c52ChuyenTieuJanakaTienThanCulaJanaka from './pham-asimsa/52-chuyen-tieu-janaka-tien-than-cula-janaka'
import c53ChuyenBinhRuouDayTienThanPunnapati from './pham-asimsa/53-chuyen-binh-ruou-day-tien-than-punnapati'
import c54ChuyenTraiCayTienThanPhala from './pham-asimsa/54-chuyen-trai-cay-tien-than-phala'
import c55ChuyenNamVuKhiTienThanPancayudha from './pham-asimsa/55-chuyen-nam-vu-khi-tien-than-pancayudha'
import c56ChuyenKhoiVangTienThanKancanakkhandha from './pham-asimsa/56-chuyen-khoi-vang-tien-than-kancanakkhandha'
import c57ChuyenKhiChuaTienThanVanarinda from './pham-asimsa/57-chuyen-khi-chua-tien-than-vanarinda'
import c58ChuyenBaPhapTienThanTayodhamma from './pham-asimsa/58-chuyen-ba-phap-tien-than-tayodhamma'
import c59ChuyenTiengTrongTienThanBherivada from './pham-asimsa/59-chuyen-tieng-trong-tien-than-bherivada'
import c60ChuyenThoiTuVaTienThanSankhadhama from './pham-asimsa/60-chuyen-thoi-tu-va-tien-than-sankhadhama'
import c61ChuyenBaiKinhKhoDauTienThanAsatamanta from './pham-nu-nhan/61-chuyen-bai-kinh-kho-dau-tien-than-asatamanta'
import c62ChuyenCoGaiTrenLauBayTangTienThanAndabhuta from './pham-nu-nhan/62-chuyen-co-gai-tren-lau-bay-tang-tien-than-andabhuta'
import c63ChuyenHienSiChaLaTienThanTakka from './pham-nu-nhan/63-chuyen-hien-si-cha-la-tien-than-takka'
import c64ChuyenNguoiVoKhoHieuTienThanDurajana from './pham-nu-nhan/64-chuyen-nguoi-vo-kho-hieu-tien-than-durajana'
import c65ChuyenNoiBatManTienThanAnabhirati from './pham-nu-nhan/65-chuyen-noi-bat-man-tien-than-anabhirati'
import c66ChuyenHoangHauTuTamTienThanMudulakkhana from './pham-nu-nhan/66-chuyen-hoang-hau-tu-tam-tien-than-mudulakkhana'
import c67ChuyenNguoiDanBaThonQueTienThanUcchanga from './pham-nu-nhan/67-chuyen-nguoi-dan-ba-thon-que-tien-than-ucchanga'
import c68ChuyenThanhSaketaTienThanSaketa from './pham-nu-nhan/68-chuyen-thanh-saketa-tien-than-saketa'
import c69ChuyenConRanPhunNocDocTienThanVisavanta from './pham-nu-nhan/69-chuyen-con-ran-phun-noc-doc-tien-than-visavanta'
import c70ChuyenHienGiaCaiCuocTienThanKuddala from './pham-nu-nhan/70-chuyen-hien-gia-cai-cuoc-tien-than-kuddala'
import c71ChuyenCayVaranaTienThanVanara from './pham-varana/71-chuyen-cay-varana-tien-than-vanara'
import c72ChuyenTuongVuongDucHanhTienThanSilavanaga from './pham-varana/72-chuyen-tuong-vuong-duc-hanh-tien-than-silavanaga'
import c73ChuyenDungVayChangTienThanSaccankira from './pham-varana/73-chuyen-dung-vay-chang-tien-than-saccankira'
import c74ChuyenLuatCayRungTienThanRukkadhamma from './pham-varana/74-chuyen-luat-cay-rung-tien-than-rukkadhamma'
import c75ChuyenConCaTienThanMaccha from './pham-varana/75-chuyen-con-ca-tien-than-maccha'
import c76ChuyenNguoiKhongSoHaiTienThanAsankiya from './pham-varana/76-chuyen-nguoi-khong-so-hai-tien-than-asankiya'
import c77ChuyenGiacMongLonTienThanMahasupina from './pham-varana/77-chuyen-giac-mong-lon-tien-than-mahasupina'
import c78ChuyenViTrieuPhuIllisaTienThanIllisa from './pham-varana/78-chuyen-vi-trieu-phu-illisa-tien-than-illisa'
import c79ChuyenTiengTrongOnAoTienThanKharasara from './pham-varana/79-chuyen-tieng-trong-on-ao-tien-than-kharasara'
import c80ChuyenNguoiThoDetBhimasenaTienThanBhimasena from './pham-varana/80-chuyen-nguoi-tho-det-bhimasena-tien-than-bhimasena'
import c81ChuyenUongRuouTienThanSurapana from './pham-apayimha/81-chuyen-uong-ruou-tien-than-surapana'
import c82ChuyenNamTuMittavindaTienThanMittavinda from './pham-apayimha/82-chuyen-nam-tu-mittavinda-tien-than-mittavinda'
import c83ChuyenDiemXuiXeoTienThanKalakanni from './pham-apayimha/83-chuyen-diem-xui-xeo-tien-than-kalakanni'
import c84ChuyenCuaNgoHanhPhucTienThanAtthassadvara from './pham-apayimha/84-chuyen-cua-ngo-hanh-phuc-tien-than-atthassadvara'
import c85ChuyenCayCoTraiLaTienThanKimpakka from './pham-apayimha/85-chuyen-cay-co-trai-la-tien-than-kimpakka'
import c86ChuyenThuThachGioiDucTienThanSilavimamsana from './pham-apayimha/86-chuyen-thu-thach-gioi-duc-tien-than-silavimamsana'
import c87ChuyenDiemLanhDuTienThanMangala from './pham-apayimha/87-chuyen-diem-lanh-du-tien-than-mangala'
import c88ChuyenConBoSarambhaTienThanSarambha from './pham-apayimha/88-chuyen-con-bo-sarambha-tien-than-sarambha'
import c89ChuyenKeLuaDaoTienThanKuhaka from './pham-apayimha/89-chuyen-ke-lua-dao-tien-than-kuhaka'
import c90ChuyenKeVongAnTienThanAkatannu from './pham-apayimha/90-chuyen-ke-vong-an-tien-than-akatannu'
import c91ChuyenChoiSucSacNgoDocTienThanLitta from './pham-litta/91-chuyen-choi-suc-sac-ngo-doc-tien-than-litta'
import c92ChuyenDaiBaoVatTienThanMahasara from './pham-litta/92-chuyen-dai-bao-vat-tien-than-mahasara'
import c93ChuyenNgoDocDoLuyenAiTienThanVissasabhojana from './pham-litta/93-chuyen-ngo-doc-do-luyen-ai-tien-than-vissasabhojana'
import c94ChuyenNoiKinhHoangTienThanLomahamsa from './pham-litta/94-chuyen-noi-kinh-hoang-tien-than-lomahamsa'
import c95ChuyenVuaDaiThienKienTienThanMahasudassana from './pham-litta/95-chuyen-vua-dai-thien-kien-tien-than-mahasudassana'
import c96ChuyenBatDauTienThanTelapatta from './pham-litta/96-chuyen-bat-dau-tien-than-telapatta'
import c97ChuyenDiemLanhCuaTenTienThanNamasiddhi from './pham-litta/97-chuyen-diem-lanh-cua-ten-tien-than-namasiddhi'
import c98ChuyenNguoiLaiBuonLuaDaoTienThanKutavanija from './pham-litta/98-chuyen-nguoi-lai-buon-lua-dao-tien-than-kutavanija'
import c99ChuyenHonMotNganKeNguTienThanParosahassa from './pham-litta/99-chuyen-hon-mot-ngan-ke-ngu-tien-than-parosahassa'
import c100ChuyenSacThanBatLacTienThanAsatarupa from './pham-litta/100-chuyen-sac-than-bat-lac-tien-than-asatarupa'
import c101ChuyenHonMotTramKeNguTienThanParosata from './pham-parosata/101-chuyen-hon-mot-tram-ke-ngu-tien-than-parosata'
import c102ChuyenNguoiBanRauTienThanPannika from './pham-parosata/102-chuyen-nguoi-ban-rau-tien-than-pannika'
import c103ChuyenKeThuTienThanVeri from './pham-parosata/103-chuyen-ke-thu-tien-than-veri'
import c104ChuyenChangTraiMittavindaTienThanMittavinda from './pham-parosata/104-chuyen-chang-trai-mittavinda-tien-than-mittavinda'
import c105ChuyenConVoiSoChetTienThanDubbalakattha from './pham-parosata/105-chuyen-con-voi-so-chet-tien-than-dubbalakattha'
import c106ChuyenMucNuocTienThanUdancani from './pham-parosata/106-chuyen-muc-nuoc-tien-than-udancani'
import c107ChuyenNgheNemDaTienThanSalittaka from './pham-parosata/107-chuyen-nghe-nem-da-tien-than-salittaka'
import c108ChuyenLaKyTienThanBahiya from './pham-parosata/108-chuyen-la-ky-tien-than-bahiya'
import c109ChuyenBanhBotTrauDoTienThanKundakapuva from './pham-parosata/109-chuyen-banh-bot-trau-do-tien-than-kundakapuva'
import c110ChuyenCauHoiBaoQuatTatCaTienThanSabbasabharaka from './pham-parosata/110-chuyen-cau-hoi-bao-quat-tat-ca-tien-than-sabbasabharaka'
import c111ChuyenCauHoiCuaConLuaTienThanGadrabhaPanha from './pham-hamsa/111-chuyen-cau-hoi-cua-con-lua-tien-than-gadrabha-panha'
import c112ChuyenCauHoiCuaHoangHauBatTuTienThanAmaradevi from './pham-hamsa/112-chuyen-cau-hoi-cua-hoang-hau-bat-tu-tien-than-amaradevi'
import c113ChuyenConChoRungTienThanSigala from './pham-hamsa/113-chuyen-con-cho-rung-tien-than-sigala'
import c114ChuyenConCaNghiVuaTienThanMitacinti from './pham-hamsa/114-chuyen-con-ca-nghi-vua-tien-than-mitacinti'
import c115ChuyenNguoiGiaoGioiTienThanAnusasika from './pham-hamsa/115-chuyen-nguoi-giao-gioi-tien-than-anusasika'
import c116ChuyenNguoiMuaGiaoTienThanDubbaca from './pham-hamsa/116-chuyen-nguoi-mua-giao-tien-than-dubbaca'
import c117ChuyenChimDaDaTienThanTittira from './pham-hamsa/117-chuyen-chim-da-da-tien-than-tittira'
import c118ChuyenChimCunCutTienThanVattaka from './pham-hamsa/118-chuyen-chim-cun-cut-tien-than-vattaka'
import c119ChuyenConGaGayPhiThoiTienThanAkalaravi from './pham-hamsa/119-chuyen-con-ga-gay-phi-thoi-tien-than-akalaravi'
import c120ChuyenGiaiThoatSuTroiBuocTienThanBandhanamokkha from './pham-hamsa/120-chuyen-giai-thoat-su-troi-buoc-tien-than-bandhanamokkha'

export default createReadingBook(
  {
    slug: 'kinh-tieu-bo-tap-4',
    title: 'Kinh Tiểu Bộ – Tập 4',
    excerpt: 'Chuyện Tiền Thân Đức Phật (Jātaka), chuyện 1–120. Việt dịch: Hòa thượng Thích Minh Châu và Giáo sư Trần Phương Lan.',
    description: 'Kinh Tiểu Bộ – Tập 4 (Khuddaka Nikāya)\n\nViệt dịch: Hòa thượng Thích Minh Châu và Giáo sư Trần Phương Lan.\n\nTập 4 gồm lời giới thiệu và các chuyện Tiền Thân từ 1 đến 120. Các chuyện từ 62 đến 67 do cư sĩ Trần Phương Lan dịch.',
    thumbnail: '/images/courses/kinh-tieu-bo.jpg',
    instructor: 'Hòa thượng Thích Minh Châu và Giáo sư Trần Phương Lan',
    tags: ['kinh-tieu-bo', 'khuddaka-nikaya', 'jataka', 'thich-minh-chau', 'tran-phuong-lan', 'kinh-tang-pali'],
    createdAt: '2026-12-31',
  },
  [
    {
      slug: 'gioi-thieu',
      title: 'Giới thiệu',
      chapters: [loiGioiThieu],
    },
    {
      slug: 'pham-apannaka',
      title: 'Phẩm Apannaka',
      chapters: [c1ChuyenPhapToiThuongTienThanApannaka, c2ChuyenBaiSaMacTienThanVannupatha, c3ChuyenNguoiBuonCheTienThanSerivanija, c4ChuyenTieuTrieuPhuTienThanCullakasetthi, c5ChuyenDauGaoTienThanTandulanali, c6ChuyenThienPhapTienThanDevadhamma, c7ChuyenNangLuomCuiTienThanKatthahari, c8ChuyenVuaGamaniTienThanGamani, c9ChuyenVuaMakhadevaTienThanMakhadeva, c10ChuyenTruongLaoSukhavihariTienThanSukhavihari],
    },
    {
      slug: 'pham-gioi',
      title: 'Phẩm Giới',
      chapters: [c11ChuyenConNaiDiemLanhTienThanLakkhana, c12ChuyenConNaiCayDaTienThanNigrodhamiga, c13ChuyenMuiTenTienThanKandina, c14ChuyenConNaiGioTienThanVatamiga, c15ChuyenConNaiKharadiyaTienThanKharadiya, c16ChuyenConNaiCoBaCuChiTienThanTipallatthamiga, c17ChuyenGioThoiTienThanMaluta, c18ChuyenDoAnCungNguoiChetTienThanMatakabhatta, c19ChuyenLeCungDoCoLoiTienThanAyacitabhatta, c20ChuyenHoNalakapanaTienThanNalakapana],
    },
    {
      slug: 'pham-kurunga',
      title: 'Phẩm Kurunga',
      chapters: [c21ChuyenConNaiSonDuongTienThanKurunga, c22ChuyenConChoTienThanKukkura, c23ChuyenConNguaThuanChungTienThanBhojaniya, c24ChuyenDoiNguaNoiTotTienThanAjanna, c25ChuyenBenTamTienThanTittha, c26ChuyenConVoiMahilamukhaTienThanMahilamukha, c27ChuyenDoiBanThanThietTienThanAbhinha, c28ChuyenConBoDaiHyTienThanNandivisala, c29ChuyenConBoDenTienThanKanha, c30ChuyenConHeoMunikaTienThanMunika],
    },
    {
      slug: 'pham-kulavaka',
      title: 'Phẩm Kulavaka',
      chapters: [c31ChuyenToChimConTienThanKulavaka, c32ChuyenMuaCaTienThanNacca, c33ChuyenSongHoaHopTienThanSammodamana, c34ChuyenConCaTienThanMaccha, c35ChuyenConChimCutTienThanVattaka, c36ChuyenConChimTienThanSakuna, c37ChuyenConChimTriTienThanTittira, c38ChuyenConCoTienThanBaka, c39ChuyenNguoiNoLeNandaTienThanNanda, c40ChuyenHoThanLuaCayKeoTienThanKhadirangara],
    },
    {
      slug: 'pham-loi-ai',
      title: 'Phẩm Lợi Ái',
      chapters: [c41ChuyenTruongLaoLosakaTienThanLosaka, c42ChuyenChimBoCauTienThanKopata, c43ChuyenConRanTreTienThanVeluka, c44ChuyenConMuoiTienThanMakasa, c45ChuyenNuTyRohiniTienThanRohini, c46ChuyenKeLamHaiVuonTienThanAramadusaka, c47ChuyenRuouManhTienThanVaruni, c48ChuyenBaLaMonVedabbhaTienThanVedabbha, c49ChuyenCacViSaoTienThanNakkhatta, c50ChuyenNhungKeVoTriTienThanDummedha],
    },
    {
      slug: 'pham-asimsa',
      title: 'Phẩm Àsimsa',
      chapters: [c51ChuyenVuaDaiGioiDucTienThanMahasilava, c52ChuyenTieuJanakaTienThanCulaJanaka, c53ChuyenBinhRuouDayTienThanPunnapati, c54ChuyenTraiCayTienThanPhala, c55ChuyenNamVuKhiTienThanPancayudha, c56ChuyenKhoiVangTienThanKancanakkhandha, c57ChuyenKhiChuaTienThanVanarinda, c58ChuyenBaPhapTienThanTayodhamma, c59ChuyenTiengTrongTienThanBherivada, c60ChuyenThoiTuVaTienThanSankhadhama],
    },
    {
      slug: 'pham-nu-nhan',
      title: 'Phẩm Nữ Nhân',
      chapters: [c61ChuyenBaiKinhKhoDauTienThanAsatamanta, c62ChuyenCoGaiTrenLauBayTangTienThanAndabhuta, c63ChuyenHienSiChaLaTienThanTakka, c64ChuyenNguoiVoKhoHieuTienThanDurajana, c65ChuyenNoiBatManTienThanAnabhirati, c66ChuyenHoangHauTuTamTienThanMudulakkhana, c67ChuyenNguoiDanBaThonQueTienThanUcchanga, c68ChuyenThanhSaketaTienThanSaketa, c69ChuyenConRanPhunNocDocTienThanVisavanta, c70ChuyenHienGiaCaiCuocTienThanKuddala],
    },
    {
      slug: 'pham-varana',
      title: 'Phẩm Varana',
      chapters: [c71ChuyenCayVaranaTienThanVanara, c72ChuyenTuongVuongDucHanhTienThanSilavanaga, c73ChuyenDungVayChangTienThanSaccankira, c74ChuyenLuatCayRungTienThanRukkadhamma, c75ChuyenConCaTienThanMaccha, c76ChuyenNguoiKhongSoHaiTienThanAsankiya, c77ChuyenGiacMongLonTienThanMahasupina, c78ChuyenViTrieuPhuIllisaTienThanIllisa, c79ChuyenTiengTrongOnAoTienThanKharasara, c80ChuyenNguoiThoDetBhimasenaTienThanBhimasena],
    },
    {
      slug: 'pham-apayimha',
      title: 'Phẩm Apayimha',
      chapters: [c81ChuyenUongRuouTienThanSurapana, c82ChuyenNamTuMittavindaTienThanMittavinda, c83ChuyenDiemXuiXeoTienThanKalakanni, c84ChuyenCuaNgoHanhPhucTienThanAtthassadvara, c85ChuyenCayCoTraiLaTienThanKimpakka, c86ChuyenThuThachGioiDucTienThanSilavimamsana, c87ChuyenDiemLanhDuTienThanMangala, c88ChuyenConBoSarambhaTienThanSarambha, c89ChuyenKeLuaDaoTienThanKuhaka, c90ChuyenKeVongAnTienThanAkatannu],
    },
    {
      slug: 'pham-litta',
      title: 'Phẩm Litta',
      chapters: [c91ChuyenChoiSucSacNgoDocTienThanLitta, c92ChuyenDaiBaoVatTienThanMahasara, c93ChuyenNgoDocDoLuyenAiTienThanVissasabhojana, c94ChuyenNoiKinhHoangTienThanLomahamsa, c95ChuyenVuaDaiThienKienTienThanMahasudassana, c96ChuyenBatDauTienThanTelapatta, c97ChuyenDiemLanhCuaTenTienThanNamasiddhi, c98ChuyenNguoiLaiBuonLuaDaoTienThanKutavanija, c99ChuyenHonMotNganKeNguTienThanParosahassa, c100ChuyenSacThanBatLacTienThanAsatarupa],
    },
    {
      slug: 'pham-parosata',
      title: 'Phẩm Parosata',
      chapters: [c101ChuyenHonMotTramKeNguTienThanParosata, c102ChuyenNguoiBanRauTienThanPannika, c103ChuyenKeThuTienThanVeri, c104ChuyenChangTraiMittavindaTienThanMittavinda, c105ChuyenConVoiSoChetTienThanDubbalakattha, c106ChuyenMucNuocTienThanUdancani, c107ChuyenNgheNemDaTienThanSalittaka, c108ChuyenLaKyTienThanBahiya, c109ChuyenBanhBotTrauDoTienThanKundakapuva, c110ChuyenCauHoiBaoQuatTatCaTienThanSabbasabharaka],
    },
    {
      slug: 'pham-hamsa',
      title: 'Phẩm Hamsa',
      chapters: [c111ChuyenCauHoiCuaConLuaTienThanGadrabhaPanha, c112ChuyenCauHoiCuaHoangHauBatTuTienThanAmaradevi, c113ChuyenConChoRungTienThanSigala, c114ChuyenConCaNghiVuaTienThanMitacinti, c115ChuyenNguoiGiaoGioiTienThanAnusasika, c116ChuyenNguoiMuaGiaoTienThanDubbaca, c117ChuyenChimDaDaTienThanTittira, c118ChuyenChimCunCutTienThanVattaka, c119ChuyenConGaGayPhiThoiTienThanAkalaravi, c120ChuyenGiaiThoatSuTroiBuocTienThanBandhanamokkha],
    },
  ],
)
