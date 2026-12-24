import { createReadingBook } from '../reading-book'
import phamSongYeu from './pham-1-10/pham-song-yeu'
import phamKhongPhongDat from './pham-1-10/pham-khong-phong-dat'
import phamTam from './pham-1-10/pham-tam'
import phamHoa from './pham-1-10/pham-hoa'
import phamKeNgu from './pham-1-10/pham-ke-ngu'
import phamHienTri from './pham-1-10/pham-hien-tri'
import phamALaHan from './pham-1-10/pham-a-la-han'
import phamNgan from './pham-1-10/pham-ngan'
import phamAc from './pham-1-10/pham-ac'
import phamHinhPhat from './pham-1-10/pham-hinh-phat'
import phamGia from './pham-11-20/pham-gia'
import phamTuNga from './pham-11-20/pham-tu-nga'
import phamTheGian from './pham-11-20/pham-the-gian'
import phamPhatDa from './pham-11-20/pham-phat-da'
import phamAnLac from './pham-11-20/pham-an-lac'
import phamHyAi from './pham-11-20/pham-hy-ai'
import phamPhanNo from './pham-11-20/pham-phan-no'
import phamCauUe from './pham-11-20/pham-cau-ue'
import phamPhapTru from './pham-11-20/pham-phap-tru'
import phamDao from './pham-11-20/pham-dao'
import phamTapLuc from './pham-21-26/pham-tap-luc'
import phamDiaNguc from './pham-21-26/pham-dia-nguc'
import phamVoi from './pham-21-26/pham-voi'
import phamThamAi from './pham-21-26/pham-tham-ai'
import phamTyKheo from './pham-21-26/pham-ty-kheo'
import phamBaLaMon from './pham-21-26/pham-ba-la-mon'

export default createReadingBook(
  {
    slug: 'kinh-phap-cu',
    title: 'Kinh Pháp Cú – Dhammapada',
    excerpt: '423 lời Phật dạy bằng kệ ngôn, chia thành 26 phẩm, từ Phẩm Song Yếu đến Phẩm Bà-La-Môn.',
    description: 'Kinh Pháp Cú (Dhammapada) thuộc Tiểu Bộ Kinh (Khuddhaka Nikāya), bản dịch Việt của Hòa thượng Thích Minh Châu.',
    thumbnail: '/images/courses/kinh-phap-cu.jpg',
    instructor: 'Hòa thượng Thích Minh Châu',
    tags: ['kinh-phap-cu'],
    createdAt: '2026-12-24',
  },
  [
    {
      slug: 'pham-1-10',
      title: 'Phẩm 1–10',
      chapters: [phamSongYeu, phamKhongPhongDat, phamTam, phamHoa, phamKeNgu, phamHienTri, phamALaHan, phamNgan, phamAc, phamHinhPhat],
    },
    {
      slug: 'pham-11-20',
      title: 'Phẩm 11–20',
      chapters: [phamGia, phamTuNga, phamTheGian, phamPhatDa, phamAnLac, phamHyAi, phamPhanNo, phamCauUe, phamPhapTru, phamDao],
    },
    {
      slug: 'pham-21-26',
      title: 'Phẩm 21–26',
      chapters: [phamTapLuc, phamDiaNguc, phamVoi, phamThamAi, phamTyKheo, phamBaLaMon],
    },
  ],
)
