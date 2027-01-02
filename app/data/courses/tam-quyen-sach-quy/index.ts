import { createReadingBook } from '../reading-book'
import iTuLaCoiPhuc from './quyen-1-tu-tam/i-tu-la-coi-phuc'
import iiTuTamLaMotVanDeQuanTrong from './quyen-1-tu-tam/ii-tu-tam-la-mot-van-de-quan-trong'
import iiiTuTam from './quyen-1-tu-tam/iii-tu-tam'
import ivTuVaTam from './quyen-1-tu-tam/iv-tu-va-tam'
import vTamVuong from './quyen-1-tu-tam/v-tam-vuong'
import viTamSo from './quyen-1-tu-tam/vi-tam-so'
import viiCanBanPhienNao from './quyen-1-tu-tam/vii-can-ban-phien-nao'
import viiiTuyPhienNao from './quyen-1-tu-tam/viii-tuy-phien-nao'
import ixThienTamSo from './quyen-1-tu-tam/ix-thien-tam-so'
import iPhanMoDau from './quyen-2-duong-tanh/i-phan-mo-dau'
import iiPhanChinhPhan1 from './quyen-2-duong-tanh/ii-phan-chinh-phan-1'
import iiPhanChinhPhan2 from './quyen-2-duong-tanh/ii-phan-chinh-phan-2'
import iiiPhanKet from './quyen-2-duong-tanh/iii-phan-ket'
import ivMuoiCongDucAnTongKinhTuongPhat from './quyen-2-duong-tanh/iv-muoi-cong-duc-an-tong-kinh-tuong-phat'
import chuongMotLuatNhanQua from './quyen-3-nhan-qua-nghiep-luan-hoi/chuong-mot-luat-nhan-qua'
import chuongHaiNghiep from './quyen-3-nhan-qua-nghiep-luan-hoi/chuong-hai-nghiep'
import chuongBaLuanHoi from './quyen-3-nhan-qua-nghiep-luan-hoi/chuong-ba-luan-hoi'
import chuongBonGiaiDapNhungThacMacNghiVanVeVanDeNhanQuaLuanHoi from './quyen-3-nhan-qua-nghiep-luan-hoi/chuong-bon-giai-dap-nhung-thac-mac-nghi-van-ve-van-de-nhan-qua-luan-hoi'
import chuongIKhaiNiemTongQuatVeTuDieuDeAriyaSaccani from './quyen-4-tu-dieu-de/chuong-i-khai-niem-tong-quat-ve-tu-dieu-de-ariya-saccani'
import chuongHaiKhoDeDukkha from './quyen-4-tu-dieu-de/chuong-hai-kho-de-dukkha'
import chuongBaTapDeSamedaDukkha from './quyen-4-tu-dieu-de/chuong-ba-tap-de-sameda-dukkha'
import chuongBonDietDeNirodhaDukkha from './quyen-4-tu-dieu-de/chuong-bon-diet-de-nirodha-dukkha'
import chuongNamDaoDeNirodhaGamadukkha from './quyen-4-tu-dieu-de/chuong-nam-dao-de-nirodha-gamadukkha'
import baiThuNhatQuanSoTuc from './quyen-5-ngu-dinh-tam-quan/bai-thu-nhat-quan-so-tuc'
import baiThuHaiQuanBatTinh from './quyen-5-ngu-dinh-tam-quan/bai-thu-hai-quan-bat-tinh'
import baiThuBaQuanTuBi from './quyen-5-ngu-dinh-tam-quan/bai-thu-ba-quan-tu-bi'
import baiThuTuQuanNhanDuyen from './quyen-5-ngu-dinh-tam-quan/bai-thu-tu-quan-nhan-duyen'
import baiThuNamQuanGioiPhanBiet from './quyen-5-ngu-dinh-tam-quan/bai-thu-nam-quan-gioi-phan-biet'
import iTuBiTrongDoiDucGiaoChuThichCaMauNi from './quyen-6-tu-bi-trong-dao-phat/i-tu-bi-trong-doi-duc-giao-chu-thich-ca-mau-ni'
import iiTuBiTrongGiaoLyDaoPhat from './quyen-6-tu-bi-trong-dao-phat/ii-tu-bi-trong-giao-ly-dao-phat'
import iiiTuBiTrongDoiSongHangNgayCuaTinDoVaTrongLichSuDaoPhat from './quyen-6-tu-bi-trong-dao-phat/iii-tu-bi-trong-doi-song-hang-ngay-cua-tin-do-va-trong-lich-su-dao-phat'
import iCanBanCuaChuHoaTrongDaoPhat from './quyen-7-chu-hoa-cua-dao-phat/i-can-ban-cua-chu-hoa-trong-dao-phat'
import iiLucHoa from './quyen-7-chu-hoa-cua-dao-phat/ii-luc-hoa'
import iiiNeuApDungDuocPhapLucHoaTrongDoiSongTapTheCuaCacGioiTrongXaH from './quyen-7-chu-hoa-cua-dao-phat/iii-neu-ap-dung-duoc-phap-luc-hoa-trong-doi-song-tap-the-cua-cac-gioi-trong-xa-h'
import iNhungNguyenNhanGayDauKhoVaRoiLoan from './quyen-8-nam-yeu-to-hoa-binh-cua-phat-giao/i-nhung-nguyen-nhan-gay-dau-kho-va-roi-loan'
import iiNhungPhuongThuocDoiTriCuaDaoPhat from './quyen-8-nam-yeu-to-hoa-binh-cua-phat-giao/ii-nhung-phuong-thuoc-doi-tri-cua-dao-phat'
import phanTongKet from './quyen-8-nam-yeu-to-hoa-binh-cua-phat-giao/phan-tong-ket'

export default createReadingBook(
  {
    slug: 'tam-quyen-sach-quy',
    title: 'Tám Quyển Sách Quý',
    excerpt: 'Tám tập giảng ngắn của Hòa thượng Thích Thiện Hoa về những điều căn bản người Phật tử cần biết.',
    description: 'Tu Tâm, Dưỡng Tánh, Nhân Quả – Nghiệp – Luân Hồi, Tứ Diệu Đế, Ngũ Đình Tâm Quán, Từ Bi, chữ Hòa và năm yếu tố hòa bình của Phật giáo, qua lời giảng giản dị của Hòa thượng Thích Thiện Hoa.',
    thumbnail: '/images/courses/tam-quyen-sach-quy.jpg',
    instructor: 'Hòa thượng Thích Thiện Hoa',
    tags: ['phat-hoc', 'can-ban', 'thich-thien-hoa'],
    createdAt: '2027-01-03',
  },
  [
    {
      slug: 'quyen-1-tu-tam',
      title: 'Quyển 1: Tu Tâm',
      chapters: [iTuLaCoiPhuc, iiTuTamLaMotVanDeQuanTrong, iiiTuTam, ivTuVaTam, vTamVuong, viTamSo, viiCanBanPhienNao, viiiTuyPhienNao, ixThienTamSo],
    },
    {
      slug: 'quyen-2-duong-tanh',
      title: 'Quyển 2: Dưỡng Tánh',
      chapters: [iPhanMoDau, iiPhanChinhPhan1, iiPhanChinhPhan2, iiiPhanKet, ivMuoiCongDucAnTongKinhTuongPhat],
    },
    {
      slug: 'quyen-3-nhan-qua-nghiep-luan-hoi',
      title: 'Quyển 3: Nhân Quả, Nghiệp, Luân Hồi',
      chapters: [chuongMotLuatNhanQua, chuongHaiNghiep, chuongBaLuanHoi, chuongBonGiaiDapNhungThacMacNghiVanVeVanDeNhanQuaLuanHoi],
    },
    {
      slug: 'quyen-4-tu-dieu-de',
      title: 'Quyển 4: Tứ Diệu Đế',
      chapters: [chuongIKhaiNiemTongQuatVeTuDieuDeAriyaSaccani, chuongHaiKhoDeDukkha, chuongBaTapDeSamedaDukkha, chuongBonDietDeNirodhaDukkha, chuongNamDaoDeNirodhaGamadukkha],
    },
    {
      slug: 'quyen-5-ngu-dinh-tam-quan',
      title: 'Quyển 5: Ngũ Đình Tâm Quán',
      chapters: [baiThuNhatQuanSoTuc, baiThuHaiQuanBatTinh, baiThuBaQuanTuBi, baiThuTuQuanNhanDuyen, baiThuNamQuanGioiPhanBiet],
    },
    {
      slug: 'quyen-6-tu-bi-trong-dao-phat',
      title: 'Quyển 6: Từ Bi Trong Đạo Phật',
      chapters: [iTuBiTrongDoiDucGiaoChuThichCaMauNi, iiTuBiTrongGiaoLyDaoPhat, iiiTuBiTrongDoiSongHangNgayCuaTinDoVaTrongLichSuDaoPhat],
    },
    {
      slug: 'quyen-7-chu-hoa-cua-dao-phat',
      title: 'Quyển 7: Chữ “Hòa” Của Đạo Phật',
      chapters: [iCanBanCuaChuHoaTrongDaoPhat, iiLucHoa, iiiNeuApDungDuocPhapLucHoaTrongDoiSongTapTheCuaCacGioiTrongXaH],
    },
    {
      slug: 'quyen-8-nam-yeu-to-hoa-binh-cua-phat-giao',
      title: 'Quyển 8: Năm Yếu Tố Hòa Bình Của Phật Giáo',
      chapters: [iNhungNguyenNhanGayDauKhoVaRoiLoan, iiNhungPhuongThuocDoiTriCuaDaoPhat, phanTongKet],
    },
  ],
)
