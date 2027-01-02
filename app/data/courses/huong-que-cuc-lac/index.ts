import { createReadingBook } from '../reading-book'
import loiNoiDau from './mo-dau/loi-noi-dau'
import tua from './mo-dau/tua'
import huongQueCucLacDeVinh from './mo-dau/huong-que-cuc-lac-de-vinh'
import loiPhatNguyen from './huong-que-cuc-lac/loi-phat-nguyen'
import c1BonSuThichCaMauNiPhat from './huong-que-cuc-lac/1-bon-su-thich-ca-mau-ni-phat'
import c2DaoSuADiDaPhat from './huong-que-cuc-lac/2-dao-su-a-di-da-phat'
import c3QuanTheAmBoTat from './huong-que-cuc-lac/3-quan-the-am-bo-tat'
import c4DaiTheChiBoTat from './huong-que-cuc-lac/4-dai-the-chi-bo-tat'
import c5VanThuSuLoiBoTat from './huong-que-cuc-lac/5-van-thu-su-loi-bo-tat'
import c6PhoHienBoTat from './huong-que-cuc-lac/6-pho-hien-bo-tat'
import c7MaMinhBoTat from './huong-que-cuc-lac/7-ma-minh-bo-tat'
import c8LongThoBoTat from './huong-que-cuc-lac/8-long-tho-bo-tat'
import c9ThienThanBoTat from './huong-que-cuc-lac/9-thien-than-bo-tat'
import c10GiacMinhDieuHanhBoTat from './huong-que-cuc-lac/10-giac-minh-dieu-hanh-bo-tat'
import c11HueVienDaiSu from './huong-que-cuc-lac/11-hue-vien-dai-su'
import c12DamLoanDaiSu from './huong-que-cuc-lac/12-dam-loan-dai-su'
import c13TriGiaDaiSu from './huong-que-cuc-lac/13-tri-gia-dai-su'
import c14DaoXuocDaiSu from './huong-que-cuc-lac/14-dao-xuoc-dai-su'
import c15ThienDaoDaiSu from './huong-que-cuc-lac/15-thien-dao-dai-su'
import c16HoaiCamDaiSu from './huong-que-cuc-lac/16-hoai-cam-dai-su'
import c17VinhMinhDaiSu from './huong-que-cuc-lac/17-vinh-minh-dai-su'
import c18TuanThucDaiSu from './huong-que-cuc-lac/18-tuan-thuc-dai-su'
import c19TuGiacDaiSu from './huong-que-cuc-lac/19-tu-giac-dai-su'
import c20TuChieuDaiSu from './huong-que-cuc-lac/20-tu-chieu-dai-su'
import c21HuuNghiemDaiSu from './huong-que-cuc-lac/21-huu-nghiem-dai-su'
import c22UuDamDaiSu from './huong-que-cuc-lac/22-uu-dam-dai-su'
import c23ThienNhuDaiSu from './huong-que-cuc-lac/23-thien-nhu-dai-su'
import c24DieuHiepDaiSu from './huong-que-cuc-lac/24-dieu-hiep-dai-su'
import c25KhongCocDaiSu from './huong-que-cuc-lac/25-khong-coc-dai-su'
import c26TongBonDaiSu from './huong-que-cuc-lac/26-tong-bon-dai-su'
import c27TuBaDaiSu from './huong-que-cuc-lac/27-tu-ba-dai-su'
import c28LienTriDaiSu from './huong-que-cuc-lac/28-lien-tri-dai-su'
import c29HamSonDaiSu from './huong-que-cuc-lac/29-ham-son-dai-su'
import c30NgauIchDaiSu from './huong-que-cuc-lac/30-ngau-ich-dai-su'
import c31TrieuLuuDaiSu from './huong-que-cuc-lac/31-trieu-luu-dai-su'
import c32DaoPhaiDaiSu from './huong-que-cuc-lac/32-dao-phai-dai-su'
import c33TinhAmDaiSu from './huong-que-cuc-lac/33-tinh-am-dai-su'
import c34TrietNgoDaiSu from './huong-que-cuc-lac/34-triet-ngo-dai-su'
import c35NgoKhaiDaiSu from './huong-que-cuc-lac/35-ngo-khai-dai-su'
import c36DieuKhongDaiSu from './huong-que-cuc-lac/36-dieu-khong-dai-su'
import c37AnQuangDaiSu from './huong-que-cuc-lac/37-an-quang-dai-su'
import c38HoangNhatDaiSu from './huong-que-cuc-lac/38-hoang-nhat-dai-su'
import vuonThoTinhDo from './phu-luc/vuon-tho-tinh-do'
import loiBat from './phu-luc/loi-bat'
import daiGuongTinhHanh from './phu-luc/dai-guong-tinh-hanh'
import tuTriLucLoiTuThuatCuaVoSanhNuSi from './phu-luc/tu-tri-luc-loi-tu-thuat-cua-vo-sanh-nu-si'
import loiBinhLuan from './phu-luc/loi-binh-luan'

export default createReadingBook(
  {
    slug: 'huong-que-cuc-lac',
    title: 'Hương Quê Cực Lạc',
    excerpt: 'Lời Phật, Bồ tát và chư Tổ khuyên tu Tịnh độ, xếp theo từng vị.',
    description: 'Bản tuyển của Đại sư Như Sầm, Hòa thượng Thích Thiền Tâm dịch: lời dạy về niệm Phật cầu sanh Cực Lạc của Đức Phật, các Bồ tát và ba mươi tám bậc Tổ sư, đại sư, kèm vườn thơ Tịnh độ và phần phụ lục.',
    thumbnail: '/images/courses/huong-que-cuc-lac.jpg',
    instructor: 'Hòa thượng Thích Thiền Tâm',
    tags: ['tinh-do', 'niem-phat', 'thich-thien-tam'],
    createdAt: '2027-01-03',
  },
  [
    {
      slug: 'mo-dau',
      title: 'Mở đầu',
      chapters: [loiNoiDau, tua, huongQueCucLacDeVinh],
    },
    {
      slug: 'huong-que-cuc-lac',
      title: 'Hương Quê Cực Lạc',
      chapters: [loiPhatNguyen, c1BonSuThichCaMauNiPhat, c2DaoSuADiDaPhat, c3QuanTheAmBoTat, c4DaiTheChiBoTat, c5VanThuSuLoiBoTat, c6PhoHienBoTat, c7MaMinhBoTat, c8LongThoBoTat, c9ThienThanBoTat, c10GiacMinhDieuHanhBoTat, c11HueVienDaiSu, c12DamLoanDaiSu, c13TriGiaDaiSu, c14DaoXuocDaiSu, c15ThienDaoDaiSu, c16HoaiCamDaiSu, c17VinhMinhDaiSu, c18TuanThucDaiSu, c19TuGiacDaiSu, c20TuChieuDaiSu, c21HuuNghiemDaiSu, c22UuDamDaiSu, c23ThienNhuDaiSu, c24DieuHiepDaiSu, c25KhongCocDaiSu, c26TongBonDaiSu, c27TuBaDaiSu, c28LienTriDaiSu, c29HamSonDaiSu, c30NgauIchDaiSu, c31TrieuLuuDaiSu, c32DaoPhaiDaiSu, c33TinhAmDaiSu, c34TrietNgoDaiSu, c35NgoKhaiDaiSu, c36DieuKhongDaiSu, c37AnQuangDaiSu, c38HoangNhatDaiSu],
    },
    {
      slug: 'phu-luc',
      title: 'Phụ lục',
      chapters: [vuonThoTinhDo, loiBat, daiGuongTinhHanh, tuTriLucLoiTuThuatCuaVoSanhNuSi, loiBinhLuan],
    },
  ],
)
