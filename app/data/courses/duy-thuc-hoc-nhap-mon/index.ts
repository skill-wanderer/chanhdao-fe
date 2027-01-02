import { createReadingBook } from '../reading-book'
import loiNoiDau from './mo-dau/loi-noi-dau'
import baiThuNhut from './luan-dai-thua-tram-phap/bai-thu-nhut'
import baiThuHai from './luan-dai-thua-tram-phap/bai-thu-hai'
import baiThuBa from './luan-dai-thua-tram-phap/bai-thu-ba'
import baiThuTuYThucThucThuSau from './luan-dai-thua-tram-phap/bai-thu-tu-y-thuc-thuc-thu-sau'
import baiThuNamMatNaThucThucThuBay from './luan-dai-thua-tram-phap/bai-thu-nam-mat-na-thuc-thuc-thu-bay'
import baiThuSauALaiDaThucThucThuTam from './luan-dai-thua-tram-phap/bai-thu-sau-a-lai-da-thuc-thuc-thu-tam'
import baiThuBay from './luan-dai-thua-tram-phap/bai-thu-bay'
import baiThuTam from './luan-dai-thua-tram-phap/bai-thu-tam'
import baiThuChin from './luan-dai-thua-tram-phap/bai-thu-chin'
import baiThuMuoi from './luan-dai-thua-tram-phap/bai-thu-muoi'
import loiCuaDichGia from './hoc-tap-i-phuong-tien-dam-quyen-thuong/loi-cua-dich-gia'
import loiNguyenTu from './hoc-tap-i-phuong-tien-dam-quyen-thuong/loi-nguyen-tu'
import loiTuaCuaOngPhamCoNong from './hoc-tap-i-phuong-tien-dam-quyen-thuong/loi-tua-cua-ong-pham-co-nong'
import baiThuNhutBanNguyenTaoLuan from './hoc-tap-i-phuong-tien-dam-quyen-thuong/bai-thu-nhut-ban-nguyen-tao-luan'
import baiThuHaiThanhLapTamThuc from './hoc-tap-i-phuong-tien-dam-quyen-thuong/bai-thu-hai-thanh-lap-tam-thuc'
import baiThuBaNoiLuocCacTamSo from './hoc-tap-i-phuong-tien-dam-quyen-thuong/bai-thu-ba-noi-luoc-cac-tam-so'
import baiThuTuKinhNghiemDuyThuc from './hoc-tap-i-phuong-tien-dam-quyen-thuong/bai-thu-tu-kinh-nghiem-duy-thuc'
import baiThuNamDemViecChiemBaoDeXetNghiemLyDuyThuc from './hoc-tap-i-phuong-tien-dam-quyen-thuong/bai-thu-nam-dem-viec-chiem-bao-de-xet-nghiem-ly-duy-thuc'
import baiThuSauLuocGiaiCacLoiVanNanCuaNgoaiNhan from './hoc-tap-i-phuong-tien-dam-quyen-thuong/bai-thu-sau-luoc-giai-cac-loi-van-nan-cua-ngoai-nhan'
import baiThuBayKetLuan from './hoc-tap-i-phuong-tien-dam-quyen-thuong/bai-thu-bay-ket-luan'
import loiTuaVaBaiKe from './hoc-tap-ii-phuong-tien-dam-quyen-ha/loi-tua-va-bai-ke'
import baiThuNhatDuyThucVaThienTon from './hoc-tap-ii-phuong-tien-dam-quyen-ha/bai-thu-nhat-duy-thuc-va-thien-ton'
import baiThuHaiYeuChiCuaDuyThuc from './hoc-tap-ii-phuong-tien-dam-quyen-ha/bai-thu-hai-yeu-chi-cua-duy-thuc'
import baiThuBaChonVongVaSanhDiet from './hoc-tap-ii-phuong-tien-dam-quyen-ha/bai-thu-ba-chon-vong-va-sanh-diet'
import baiThuTuTuongCuaThucChiaVaHiep from './hoc-tap-ii-phuong-tien-dam-quyen-ha/bai-thu-tu-tuong-cua-thuc-chia-va-hiep'
import baiThuNamTamVuongVaTamSoTuongUng from './hoc-tap-ii-phuong-tien-dam-quyen-ha/bai-thu-nam-tam-vuong-va-tam-so-tuong-ung'
import baiThuSauGiaiThichBonPhan from './hoc-tap-ii-phuong-tien-dam-quyen-ha/bai-thu-sau-giai-thich-bon-phan'
import baiThuBayChungTanhVaHuanTap from './hoc-tap-ii-phuong-tien-dam-quyen-ha/bai-thu-bay-chung-tanh-va-huan-tap'
import baiThuTam10Duyen4NhanVa5Qua from './hoc-tap-iii-phuong-tien-dam-quyen-ha-tiep-theo/bai-thu-tam-10-duyen-4-nhan-va-5-qua'
import baiThuChinBaLuongVaBaCanh from './hoc-tap-iii-phuong-tien-dam-quyen-ha-tiep-theo/bai-thu-chin-ba-luong-va-ba-canh'
import baiThuMuoiTuongTangCuaThucBienNangBien from './hoc-tap-iii-phuong-tien-dam-quyen-ha-tiep-theo/bai-thu-muoi-tuong-tang-cua-thuc-bien-nang-bien'
import baiThuMuoiMotTuongSoBienCuaCacThuc from './hoc-tap-iii-phuong-tien-dam-quyen-ha-tiep-theo/bai-thu-muoi-mot-tuong-so-bien-cua-cac-thuc'
import baiThuMuoiHaiHaiDeVaBaTanh from './hoc-tap-iii-phuong-tien-dam-quyen-ha-tiep-theo/bai-thu-muoi-hai-hai-de-va-ba-tanh'
import baiThuMuoiBaDanSachTheTucDeSoSanh from './hoc-tap-iii-phuong-tien-dam-quyen-ha-tiep-theo/bai-thu-muoi-ba-dan-sach-the-tuc-de-so-sanh'
import luanADaNaThuc from './hoc-tap-iv-luan-a-da-na-thuc/luan-a-da-na-thuc'
import loiCuaDichGia2 from './hoc-tap-v-tam-thap-tung-di-giai/loi-cua-dich-gia-2'
import loiTua from './hoc-tap-v-tam-thap-tung-di-giai/loi-tua'
import baiThuNhut2 from './hoc-tap-v-tam-thap-tung-di-giai/bai-thu-nhut-2'
import baiThuHai2 from './hoc-tap-v-tam-thap-tung-di-giai/bai-thu-hai-2'
import baiThuBa2 from './hoc-tap-v-tam-thap-tung-di-giai/bai-thu-ba-2'
import baiThuTu from './hoc-tap-v-tam-thap-tung-di-giai/bai-thu-tu'
import baiThuNam from './hoc-tap-v-tam-thap-tung-di-giai/bai-thu-nam'
import baiThuSau from './hoc-tap-v-tam-thap-tung-di-giai/bai-thu-sau'
import baiThuBay2 from './hoc-tap-v-tam-thap-tung-di-giai/bai-thu-bay-2'
import duyThucTamThapTung from './hoc-tap-v-tam-thap-tung-di-giai/duy-thuc-tam-thap-tung'

export default createReadingBook(
  {
    slug: 'duy-thuc-hoc-nhap-mon',
    title: 'Duy Thức Học Nhập Môn',
    excerpt: 'Nhập môn Duy Thức học qua Luận Đại Thừa Trăm Pháp, Duy Thức Phương Tiện Đàm và Tam Thập Tụng.',
    description: 'Hòa thượng Thích Thiện Hoa dịch và giải Luận Đại Thừa Trăm Pháp của ngài Thiên Thân, Duy Thức Phương Tiện Đàm của Đường Đại Viên, luận A-đà-na-thức và Duy Thức Tam Thập Tụng.',
    thumbnail: '/images/courses/duy-thuc-hoc-nhap-mon.jpg',
    instructor: 'Hòa thượng Thích Thiện Hoa',
    tags: ['duy-thuc', 'phat-hoc', 'thich-thien-hoa'],
    createdAt: '2027-01-03',
  },
  [
    {
      slug: 'mo-dau',
      title: 'Mở đầu',
      chapters: [loiNoiDau],
    },
    {
      slug: 'luan-dai-thua-tram-phap',
      title: 'Luận Đại Thừa Trăm Pháp',
      chapters: [baiThuNhut, baiThuHai, baiThuBa, baiThuTuYThucThucThuSau, baiThuNamMatNaThucThucThuBay, baiThuSauALaiDaThucThucThuTam, baiThuBay, baiThuTam, baiThuChin, baiThuMuoi],
    },
    {
      slug: 'hoc-tap-i-phuong-tien-dam-quyen-thuong',
      title: 'Học Tập I: Phương Tiện Đàm (quyển thượng)',
      chapters: [loiCuaDichGia, loiNguyenTu, loiTuaCuaOngPhamCoNong, baiThuNhutBanNguyenTaoLuan, baiThuHaiThanhLapTamThuc, baiThuBaNoiLuocCacTamSo, baiThuTuKinhNghiemDuyThuc, baiThuNamDemViecChiemBaoDeXetNghiemLyDuyThuc, baiThuSauLuocGiaiCacLoiVanNanCuaNgoaiNhan, baiThuBayKetLuan],
    },
    {
      slug: 'hoc-tap-ii-phuong-tien-dam-quyen-ha',
      title: 'Học Tập II: Phương Tiện Đàm (quyển hạ)',
      chapters: [loiTuaVaBaiKe, baiThuNhatDuyThucVaThienTon, baiThuHaiYeuChiCuaDuyThuc, baiThuBaChonVongVaSanhDiet, baiThuTuTuongCuaThucChiaVaHiep, baiThuNamTamVuongVaTamSoTuongUng, baiThuSauGiaiThichBonPhan, baiThuBayChungTanhVaHuanTap],
    },
    {
      slug: 'hoc-tap-iii-phuong-tien-dam-quyen-ha-tiep-theo',
      title: 'Học Tập III: Phương Tiện Đàm (quyển hạ, tiếp theo)',
      chapters: [baiThuTam10Duyen4NhanVa5Qua, baiThuChinBaLuongVaBaCanh, baiThuMuoiTuongTangCuaThucBienNangBien, baiThuMuoiMotTuongSoBienCuaCacThuc, baiThuMuoiHaiHaiDeVaBaTanh, baiThuMuoiBaDanSachTheTucDeSoSanh],
    },
    {
      slug: 'hoc-tap-iv-luan-a-da-na-thuc',
      title: 'Học Tập IV: Luận A-đà-na-thức',
      chapters: [luanADaNaThuc],
    },
    {
      slug: 'hoc-tap-v-tam-thap-tung-di-giai',
      title: 'Học Tập V: Tam Thập Tụng Dị Giải',
      chapters: [loiCuaDichGia2, loiTua, baiThuNhut2, baiThuHai2, baiThuBa2, baiThuTu, baiThuNam, baiThuSau, baiThuBay2, duyThucTamThapTung],
    },
  ],
)
