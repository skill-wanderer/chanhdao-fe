import { createReadingBook } from '../reading-book'
import loiNoiDau from './mo-dau/loi-noi-dau'
import duyenKhoi from './mo-dau/duyen-khoi'
import phatPhapLaGi from './mo-dau/phat-phap-la-gi'
import phatGiaoLaGi from './mo-dau/phat-giao-la-gi'
import mucTieuDanNhap from './muc-tieu-giao-duc/muc-tieu-dan-nhap'
import quyDinhHocVi from './muc-tieu-giao-duc/quy-dinh-hoc-vi'
import mucTieuGiaoHoc from './muc-tieu-giao-duc/muc-tieu-giao-hoc'
import nhapMonDanNhap from './nhap-mon/nhap-mon-dan-nhap'
import daiVienMan from './nhap-mon/dai-vien-man'
import tuDaiBoTat from './nhap-mon/tu-dai-bo-tat'
import khoaMucDanNhap from './nam-khoa-muc/khoa-muc-dan-nhap'
import tamPhuoc from './nam-khoa-muc/tam-phuoc'
import lucHoaKinh from './nam-khoa-muc/luc-hoa-kinh'
import tamHoc from './nam-khoa-muc/tam-hoc'
import lucDo from './nam-khoa-muc/luc-do'
import thapNguyen from './nam-khoa-muc/thap-nguyen'
import thuLopTuHoc from './thu-lop-va-tong-ket/thu-lop-tu-hoc'
import ngheThuatGiaoHoc from './thu-lop-va-tong-ket/nghe-thuat-giao-hoc'
import tongKet from './thu-lop-va-tong-ket/tong-ket'
import thuatNgu from './thu-lop-va-tong-ket/thuat-ngu'

export default createReadingBook(
  {
    slug: 'nhan-thuc-phat-giao',
    title: 'Nhận Thức Phật Giáo',
    excerpt: 'Pháp sư Tịnh Không trình bày Phật giáo là nền giáo dục: mục tiêu, kinh Địa Tạng nhập môn, năm khoa mục tu học và thứ lớp thực hành.',
    description: 'Nhận Thức Phật Giáo: bài giảng nhập môn của pháp sư Tịnh Không, trình bày Phật giáo là nền giáo dục của đức Phật, mục tiêu giáo học, kinh Địa Tạng, năm khoa mục lớn trong tu học và thứ lớp tu tập, kèm bảng thuật ngữ. Minh Trí và Nhu Thuận chuyển ngữ.',
    thumbnail: '/images/courses/nhan-thuc-phat-giao.jpg',
    instructor: 'Lão Pháp Sư Tịnh Không',
    tags: ['phat-hoc-can-ban', 'kinh-dia-tang', 'phap-su-tinh-khong'],
    createdAt: '2026-12-25',
  },
  [
    {
      slug: 'mo-dau',
      title: 'Phần mở đầu',
      chapters: [loiNoiDau, duyenKhoi, phatPhapLaGi, phatGiaoLaGi],
    },
    {
      slug: 'muc-tieu-giao-duc',
      title: 'IV. Mục tiêu giáo dục của Phật-đà',
      chapters: [mucTieuDanNhap, quyDinhHocVi, mucTieuGiaoHoc],
    },
    {
      slug: 'nhap-mon',
      title: 'V. Nhập môn giáo dục Phật giáo - Kinh Địa Tạng',
      chapters: [nhapMonDanNhap, daiVienMan, tuDaiBoTat],
    },
    {
      slug: 'nam-khoa-muc',
      title: 'VI. Năm khoa mục lớn trong tu học Phật pháp',
      chapters: [khoaMucDanNhap, tamPhuoc, lucHoaKinh, tamHoc, lucDo, thapNguyen],
    },
    {
      slug: 'thu-lop-va-tong-ket',
      title: 'Thứ lớp tu học và tổng kết',
      chapters: [thuLopTuHoc, ngheThuatGiaoHoc, tongKet, thuatNgu],
    },
  ],
)
