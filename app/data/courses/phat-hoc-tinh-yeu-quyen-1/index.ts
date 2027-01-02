import { createReadingBook } from '../reading-book'
import doiLoiPhiLo from './mo-dau/doi-loi-phi-lo'
import chuong1XaHoiAnDoTruocKhiPhatRaDoi from './thien-thu-nhat/chuong-1-xa-hoi-an-do-truoc-khi-phat-ra-doi'
import chuong2NenHocThuyetAnDoTruocPhatGiao from './thien-thu-nhat/chuong-2-nen-hoc-thuyet-an-do-truoc-phat-giao'
import chuong3DongDoiDucPhat from './thien-thu-nhat/chuong-3-dong-doi-duc-phat'
import chuong4DucThichTonTruocKhiThanhDao from './thien-thu-nhat/chuong-4-duc-thich-ton-truoc-khi-thanh-dao'
import chuong5DucThichTonSauKhiThanhDao from './thien-thu-nhat/chuong-5-duc-thich-ton-sau-khi-thanh-dao'
import chuong6BonKyKietTap from './thien-thu-nhat/chuong-6-bon-ky-kiet-tap'
import chuong7KinhDienDaoPhat from './thien-thu-nhat/chuong-7-kinh-dien-dao-phat'
import chuong8SuPhanPhaiCuaDaoPhat from './thien-thu-nhat/chuong-8-su-phan-phai-cua-dao-phat'
import chuong9GiaoNghiaCacBoPhai from './thien-thu-nhat/chuong-9-giao-nghia-cac-bo-phai'
import chuong10TieuThuaVaDaiThua from './thien-thu-nhat/chuong-10-tieu-thua-va-dai-thua'
import chuong11SuPhatTrienCuaTieuThua from './thien-thu-nhat/chuong-11-su-phat-trien-cua-tieu-thua'
import chuong12SuPhatTrienCuaDaiThua from './thien-thu-nhat/chuong-12-su-phat-trien-cua-dai-thua'
import tieuSuHoaThuongThichThienTam from './phu-luc/tieu-su-hoa-thuong-thich-thien-tam'

export default createReadingBook(
  {
    slug: 'phat-hoc-tinh-yeu-quyen-1',
    title: 'Phật Học Tinh Yếu – Thiên Thứ Nhất',
    excerpt: 'Thiên thứ một của bộ Phật Học Tinh Yếu do Hòa thượng Thích Thiền Tâm biên soạn.',
    description: 'Xã hội và học thuyết Ấn Độ trước thời Phật, đời đức Thích Tôn, bốn kỳ kiết tập, kinh điển, các bộ phái và sự phát triển của Tiểu thừa, Đại thừa.',
    thumbnail: '/images/courses/phat-hoc-tinh-yeu.jpg',
    instructor: 'Hòa thượng Thích Thiền Tâm',
    tags: ['phat-hoc', 'can-ban', 'thich-thien-tam'],
    createdAt: '2027-01-03',
  },
  [
    {
      slug: 'mo-dau',
      title: 'Mở đầu',
      chapters: [doiLoiPhiLo],
    },
    {
      slug: 'thien-thu-nhat',
      title: 'Thiên Thứ Nhất',
      chapters: [chuong1XaHoiAnDoTruocKhiPhatRaDoi, chuong2NenHocThuyetAnDoTruocPhatGiao, chuong3DongDoiDucPhat, chuong4DucThichTonTruocKhiThanhDao, chuong5DucThichTonSauKhiThanhDao, chuong6BonKyKietTap, chuong7KinhDienDaoPhat, chuong8SuPhanPhaiCuaDaoPhat, chuong9GiaoNghiaCacBoPhai, chuong10TieuThuaVaDaiThua, chuong11SuPhatTrienCuaTieuThua, chuong12SuPhatTrienCuaDaiThua],
    },
    {
      slug: 'phu-luc',
      title: 'Phụ lục',
      chapters: [tieuSuHoaThuongThichThienTam],
    },
  ],
)
