import { createReadingBook } from '../reading-book'
import khaiKinh from './mo-dau/khai-kinh'
import giuGioiVaTruTapKhi from './dao-trang/giu-gioi-va-tru-tap-khi'
import thanhLapDaoTrang from './dao-trang/thanh-lap-dao-trang'
import tamChu from './dao-trang/tam-chu'
import thanChuPhatDanhThuLangNghiem from './dao-trang/than-chu-phat-danh-thu-lang-nghiem'
import congDucCuaThanChuPhan1 from './dao-trang/cong-duc-cua-than-chu-phan-1'
import congDucCuaThanChuPhan2 from './dao-trang/cong-duc-cua-than-chu-phan-2'
import haiCaiNhanDienDao from './dien-dao/hai-cai-nhan-dien-dao'
import muoiHaiLoaiChungSinh from './dien-dao/muoi-hai-loai-chung-sinh'

export default createReadingBook(
  {
    slug: 'kinh-thu-lang-nghiem-giang-giai-tuyen-hoa-quyen-7',
    title: 'Kinh Thủ Lăng Nghiêm Giảng Giải – Quyển 7',
    excerpt: 'Lập đạo tràng, Thần chú Thủ Lăng Nghiêm và công đức trì chú, hai cái nhân điên đảo và mười hai loại chúng sinh.',
    description: 'Hòa thượng Tuyên Hóa giảng giải Kinh Thủ Lăng Nghiêm, quyển 7 trong bộ 10 quyển, Thích Nhuận Châu Việt dịch.',
    thumbnail: '/images/courses/kinh-thu-lang-nghiem-giang-giai-tuyen-hoa-quyen-7.jpg',
    instructor: 'Hòa thượng Tuyên Hóa',
    tags: ['kinh-lang-nghiem', 'tuyen-hoa'],
    createdAt: '2026-12-24',
  },
  [
    {
      slug: 'mo-dau',
      title: 'Mở đầu',
      chapters: [khaiKinh],
    },
    {
      slug: 'dao-trang',
      title: 'Đạo tràng và thần chú',
      chapters: [giuGioiVaTruTapKhi, thanhLapDaoTrang, tamChu, thanChuPhatDanhThuLangNghiem, congDucCuaThanChuPhan1, congDucCuaThanChuPhan2],
    },
    {
      slug: 'dien-dao',
      title: 'Điên đảo và các loài chúng sinh',
      chapters: [haiCaiNhanDienDao, muoiHaiLoaiChungSinh],
    },
  ],
)
