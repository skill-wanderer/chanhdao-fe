import { createReadingBook } from '../reading-book'
import c45IPhamVoMinh from './45-tuong-ung-dao/45-i-pham-vo-minh'
import c45IiPhamTru from './45-tuong-ung-dao/45-ii-pham-tru'
import c45IiiPhamTaTanh from './45-tuong-ung-dao/45-iii-pham-ta-tanh'
import c45IvPhamVeHanhPatipattivagga from './45-tuong-ung-dao/45-iv-pham-ve-hanh-patipattivagga'
import c45NgoaiDaoTrungLuoc from './45-tuong-ung-dao/45-ngoai-dao-trung-luoc'
import c45MatTroiLuocThuyetSuriyassaPeyyalam from './45-tuong-ung-dao/45-mat-troi-luoc-thuyet-suriyassa-peyyalam'
import c45MotPhapTrungLuocI from './45-tuong-ung-dao/45-mot-phap-trung-luoc-i'
import c45MotPhapTrungLuocIi from './45-tuong-ung-dao/45-mot-phap-trung-luoc-ii'
import c45HangHaLuocThuyet from './45-tuong-ung-dao/45-hang-ha-luoc-thuyet'
import c45VPhamKhongPhongDat from './45-tuong-ung-dao/45-v-pham-khong-phong-dat'
import c45ViPhamViecLamCanSucManh from './45-tuong-ung-dao/45-vi-pham-viec-lam-can-suc-manh'
import c45ViiPhamTamCauEsanavaggo from './45-tuong-ung-dao/45-vii-pham-tam-cau-esanavaggo'
import c45ViiiPhamBocLuu from './45-tuong-ung-dao/45-viii-pham-boc-luu'
import c46IPhamNui from './46-tuong-ung-giac-chi/46-i-pham-nui'
import c46IiPhamVeBenh from './46-tuong-ung-giac-chi/46-ii-pham-ve-benh'
import c46IiiPhamUdayi from './46-tuong-ung-giac-chi/46-iii-pham-udayi'
import c46IvPhamTrienCai from './46-tuong-ung-giac-chi/46-iv-pham-trien-cai'
import c46VPhamChuyenLuan from './46-tuong-ung-giac-chi/46-v-pham-chuyen-luan'
import c46ViPhamTongNhiepGiacChi from './46-tuong-ung-giac-chi/46-vi-pham-tong-nhiep-giac-chi'
import c46ViiPhamHoiThoVoGoiThoRa from './46-tuong-ung-giac-chi/46-vii-pham-hoi-tho-vo-goi-tho-ra'
import c46ViiiPhamDoanDiet from './46-tuong-ung-giac-chi/46-viii-pham-doan-diet'
import c46IxPhamSongHangQuangThuyet from './46-tuong-ung-giac-chi/46-ix-pham-song-hang-quang-thuyet'
import c46XiiiPhamBocLuu from './46-tuong-ung-giac-chi/46-xiii-pham-boc-luu'
import c46XviiiPhamBocLuu from './46-tuong-ung-giac-chi/46-xviii-pham-boc-luu'
import c47IPhamAmbapali from './47-tuong-ung-niem-xu/47-i-pham-ambapali'
import c47IiPhamNalanda from './47-tuong-ung-niem-xu/47-ii-pham-nalanda'
import c47IiiPhamGioiTru from './47-tuong-ung-niem-xu/47-iii-pham-gioi-tru'
import c47IvPhamChuaTungDuocNghe from './47-tuong-ung-niem-xu/47-iv-pham-chua-tung-duoc-nghe'
import c47VPhamBatTu from './47-tuong-ung-niem-xu/47-v-pham-bat-tu'
import c47ViPhamSongHangRongThuyet from './47-tuong-ung-niem-xu/47-vi-pham-song-hang-rong-thuyet'
import c47XPhamBocLuu from './47-tuong-ung-niem-xu/47-x-pham-boc-luu'
import c48IPhamThanhTinh from './48-tuong-ung-can/48-i-pham-thanh-tinh'
import c48IiPhamCoPhanYeuHonMudutaravaggo from './48-tuong-ung-can/48-ii-pham-co-phan-yeu-hon-mudutaravaggo'
import c48IiiPhamSauCan from './48-tuong-ung-can/48-iii-pham-sau-can'
import c48IvPhamLacCan from './48-tuong-ung-can/48-iv-pham-lac-can'
import c48VPhamVeGia from './48-tuong-ung-can/48-v-pham-ve-gia'
import c48ViPhamThuSau from './48-tuong-ung-can/48-vi-pham-thu-sau'
import c48ViiPhamGiacPhan from './48-tuong-ung-can/48-vii-pham-giac-phan'
import c48ViiiPhamSongHangRongThuyet from './48-tuong-ung-can/48-viii-pham-song-hang-rong-thuyet'
import c48XiiPhamBocLuu from './48-tuong-ung-can/48-xii-pham-boc-luu'
import c49IPhamSongHangRongThuyet from './49-tuong-ung-chanh-can/49-i-pham-song-hang-rong-thuyet'
import c49IiiPhamViecLamCanSucManh from './49-tuong-ung-chanh-can/49-iii-pham-viec-lam-can-suc-manh'
import c49IvPhamTamCau from './49-tuong-ung-chanh-can/49-iv-pham-tam-cau'
import c49VPhamBocLuu from './49-tuong-ung-chanh-can/49-v-pham-boc-luu'
import c50IPhamSongHangRongThuyet from './50-tuong-ung-luc/50-i-pham-song-hang-rong-thuyet'
import c50VPhamBocLuu from './50-tuong-ung-luc/50-v-pham-boc-luu'
import c50ViPhamSongHangRongThuyet from './50-tuong-ung-luc/50-vi-pham-song-hang-rong-thuyet'
import c50XPhamBocLuu from './50-tuong-ung-luc/50-x-pham-boc-luu'
import c51IPhamCapala from './51-tuong-ung-nhu-y-tuc/51-i-pham-capala'
import c51IiPhamLauRungChuyen from './51-tuong-ung-nhu-y-tuc/51-ii-pham-lau-rung-chuyen'
import c51IiiPhamThuBa from './51-tuong-ung-nhu-y-tuc/51-iii-pham-thu-ba'
import c52IPhamDocCu from './52-tuong-ung-anuruddha/52-i-pham-doc-cu'
import c52IiPhamThuHai from './52-tuong-ung-anuruddha/52-ii-pham-thu-hai'
import c53IPhamSongHangRongThuyet from './53-tuong-ung-thien/53-i-pham-song-hang-rong-thuyet'
import c53VPhamBocLuu from './53-tuong-ung-thien/53-v-pham-boc-luu'
import c54IPhamMotPhap from './54-tuong-ung-hoi-tho-vo-hoi-tho-ra/54-i-pham-mot-phap'
import c54IiPhamThuHai from './54-tuong-ung-hoi-tho-vo-hoi-tho-ra/54-ii-pham-thu-hai'
import c55IPhamVeludvara from './55-tuong-ung-du-luu/55-i-pham-veludvara'
import c55IiPhamMotNganHayVuonVua from './55-tuong-ung-du-luu/55-ii-pham-mot-ngan-hay-vuon-vua'
import c55IiiPhamSaranani from './55-tuong-ung-du-luu/55-iii-pham-saranani'
import c55IvPhamPhuocDucSungMan from './55-tuong-ung-du-luu/55-iv-pham-phuoc-duc-sung-man'
import c55VPhamPhuocDucSungManVoiKe from './55-tuong-ung-du-luu/55-v-pham-phuoc-duc-sung-man-voi-ke'
import c55ViPhamVoiTriTue from './55-tuong-ung-du-luu/55-vi-pham-voi-tri-tue'
import c55ViiPhamDaiTriTue from './55-tuong-ung-du-luu/55-vii-pham-dai-tri-tue'
import c56IPhamDinh from './56-tuong-ung-su-that/56-i-pham-dinh'
import c56IiPhamChuyenPhapLuan from './56-tuong-ung-su-that/56-ii-pham-chuyen-phap-luan'
import c56IiiPhamKotigama from './56-tuong-ung-su-that/56-iii-pham-kotigama'
import c56IvPhamRungSimsapa from './56-tuong-ung-su-that/56-iv-pham-rung-simsapa'
import c56VPhamVucTham from './56-tuong-ung-su-that/56-v-pham-vuc-tham'
import c56ViPhamChungDat from './56-tuong-ung-su-that/56-vi-pham-chung-dat'
import c56ViiPhamBanhXeLuocThuyet from './56-tuong-ung-su-that/56-vii-pham-banh-xe-luoc-thuyet'
import c56ViiiPhamItNguoiTuBo from './56-tuong-ung-su-that/56-viii-pham-it-nguoi-tu-bo'
import c56IxPhamLuaGaoSongRongThuyet from './56-tuong-ung-su-that/56-ix-pham-lua-gao-song-rong-thuyet'
import c56XPhamChungSanhNhieuHon from './56-tuong-ung-su-that/56-x-pham-chung-sanh-nhieu-hon'
import c56XiPhamNamSanhThu from './56-tuong-ung-su-that/56-xi-pham-nam-sanh-thu'

export default createReadingBook(
  {
    slug: 'kinh-tuong-ung-bo-tap-5',
    title: 'Kinh Tương Ưng Bộ – Tập 5',
    excerpt: 'Thiên Đại Phẩm: 12 tương ưng của Tương Ưng Bộ Kinh (Saṃyutta Nikāya), Việt dịch: Hòa thượng Thích Minh Châu.',
    description: 'Kinh Tương Ưng Bộ – Tập 5 (Saṃyutta Nikāya)\n\nViệt dịch: Hòa thượng Thích Minh Châu.\n\nTập 5 là Thiên Đại Phẩm, gồm 12 tương ưng, từ Tương Ưng Đạo đến Tương Ưng Sự Thật (tương ưng 45–56).',
    thumbnail: '/images/courses/kinh-tuong-ung-bo.jpg',
    instructor: 'Hòa thượng Thích Minh Châu',
    tags: ['kinh-tuong-ung-bo', 'samyutta-nikaya', 'thich-minh-chau', 'kinh-tang-pali'],
    createdAt: '2026-12-31',
  },
  [
    {
      slug: '45-tuong-ung-dao',
      title: '45. Tương Ưng Đạo',
      chapters: [c45IPhamVoMinh, c45IiPhamTru, c45IiiPhamTaTanh, c45IvPhamVeHanhPatipattivagga, c45NgoaiDaoTrungLuoc, c45MatTroiLuocThuyetSuriyassaPeyyalam, c45MotPhapTrungLuocI, c45MotPhapTrungLuocIi, c45HangHaLuocThuyet, c45VPhamKhongPhongDat, c45ViPhamViecLamCanSucManh, c45ViiPhamTamCauEsanavaggo, c45ViiiPhamBocLuu],
    },
    {
      slug: '46-tuong-ung-giac-chi',
      title: '46. Tương Ưng Giác Chi',
      chapters: [c46IPhamNui, c46IiPhamVeBenh, c46IiiPhamUdayi, c46IvPhamTrienCai, c46VPhamChuyenLuan, c46ViPhamTongNhiepGiacChi, c46ViiPhamHoiThoVoGoiThoRa, c46ViiiPhamDoanDiet, c46IxPhamSongHangQuangThuyet, c46XiiiPhamBocLuu, c46XviiiPhamBocLuu],
    },
    {
      slug: '47-tuong-ung-niem-xu',
      title: '47. Tương Ưng Niệm Xứ',
      chapters: [c47IPhamAmbapali, c47IiPhamNalanda, c47IiiPhamGioiTru, c47IvPhamChuaTungDuocNghe, c47VPhamBatTu, c47ViPhamSongHangRongThuyet, c47XPhamBocLuu],
    },
    {
      slug: '48-tuong-ung-can',
      title: '48. Tương Ưng Căn',
      chapters: [c48IPhamThanhTinh, c48IiPhamCoPhanYeuHonMudutaravaggo, c48IiiPhamSauCan, c48IvPhamLacCan, c48VPhamVeGia, c48ViPhamThuSau, c48ViiPhamGiacPhan, c48ViiiPhamSongHangRongThuyet, c48XiiPhamBocLuu],
    },
    {
      slug: '49-tuong-ung-chanh-can',
      title: '49. Tương Ưng Chánh Cần',
      chapters: [c49IPhamSongHangRongThuyet, c49IiiPhamViecLamCanSucManh, c49IvPhamTamCau, c49VPhamBocLuu],
    },
    {
      slug: '50-tuong-ung-luc',
      title: '50. Tương Ưng Lực',
      chapters: [c50IPhamSongHangRongThuyet, c50VPhamBocLuu, c50ViPhamSongHangRongThuyet, c50XPhamBocLuu],
    },
    {
      slug: '51-tuong-ung-nhu-y-tuc',
      title: '51. Tương Ưng Như Ý Túc',
      chapters: [c51IPhamCapala, c51IiPhamLauRungChuyen, c51IiiPhamThuBa],
    },
    {
      slug: '52-tuong-ung-anuruddha',
      title: '52. Tương Ưng Anuruddha',
      chapters: [c52IPhamDocCu, c52IiPhamThuHai],
    },
    {
      slug: '53-tuong-ung-thien',
      title: '53. Tương Ưng Thiền',
      chapters: [c53IPhamSongHangRongThuyet, c53VPhamBocLuu],
    },
    {
      slug: '54-tuong-ung-hoi-tho-vo-hoi-tho-ra',
      title: '54. Tương Ưng Hơi Thở Vô, Hơi Thở Ra',
      chapters: [c54IPhamMotPhap, c54IiPhamThuHai],
    },
    {
      slug: '55-tuong-ung-du-luu',
      title: '55. Tương Ưng Dự Lưu',
      chapters: [c55IPhamVeludvara, c55IiPhamMotNganHayVuonVua, c55IiiPhamSaranani, c55IvPhamPhuocDucSungMan, c55VPhamPhuocDucSungManVoiKe, c55ViPhamVoiTriTue, c55ViiPhamDaiTriTue],
    },
    {
      slug: '56-tuong-ung-su-that',
      title: '56. Tương Ưng Sự Thật',
      chapters: [c56IPhamDinh, c56IiPhamChuyenPhapLuan, c56IiiPhamKotigama, c56IvPhamRungSimsapa, c56VPhamVucTham, c56ViPhamChungDat, c56ViiPhamBanhXeLuocThuyet, c56ViiiPhamItNguoiTuBo, c56IxPhamLuaGaoSongRongThuyet, c56XPhamChungSanhNhieuHon, c56XiPhamNamSanhThu],
    },
  ],
)
