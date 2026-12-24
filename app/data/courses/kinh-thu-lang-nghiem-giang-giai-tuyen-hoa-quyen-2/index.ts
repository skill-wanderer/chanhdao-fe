import { createReadingBook } from '../reading-book'
import khaiKinh from './mo-dau/khai-kinh'
import vuaBaTuNacHoiVeLeSinhDiet from './giang-giai/vua-ba-tu-nac-hoi-ve-le-sinh-diet'
import tayPhatBuongXuongTheNaoLaDienDao from './giang-giai/tay-phat-buong-xuong-the-nao-la-dien-dao'
import ngonTayChiMatTrang from './giang-giai/ngon-tay-chi-mat-trang'
import tamTuongTraVeCaiGiKhongTraVeDuoc from './giang-giai/tam-tuong-tra-ve-cai-gi-khong-tra-ve-duoc'
import tanhThayVaVatDuocThay from './giang-giai/tanh-thay-va-vat-duoc-thay'
import caiThayCoPhaiLaVat from './giang-giai/cai-thay-co-phai-la-vat'
import caiThayCoRongHepChang from './giang-giai/cai-thay-co-rong-hep-chang'
import caiThayKhongPhaiVatKhongNgoaiVat from './giang-giai/cai-thay-khong-phai-vat-khong-ngoai-vat'
import phaiHayChangPhaiTuNhienHayKhong from './giang-giai/phai-hay-chang-phai-tu-nhien-hay-khong'
import khiThayDuocTanhThay from './giang-giai/khi-thay-duoc-tanh-thay'
import aNanCauConMatDaoHaiThuVongKien from './giang-giai/a-nan-cau-con-mat-dao-hai-thu-vong-kien'
import vongKienBietNghiepVaDongPhan from './giang-giai/vong-kien-biet-nghiep-va-dong-phan'
import tanhThayChanThatKhongBiNham from './giang-giai/tanh-thay-chan-that-khong-bi-nham'
import changHoaHopChangPhaiKhongHoaHop from './giang-giai/chang-hoa-hop-chang-phai-khong-hoa-hop'
import namAmVonLaNhuLaiTang from './giang-giai/nam-am-von-la-nhu-lai-tang'

export default createReadingBook(
  {
    slug: 'kinh-thu-lang-nghiem-giang-giai-tuyen-hoa-quyen-2',
    title: 'Kinh Thủ Lăng Nghiêm Giảng Giải – Quyển 2',
    excerpt: 'Vua Ba-tư-nặc hỏi lẽ sinh diệt, tánh thấy không sinh diệt, tám tướng trả về, hai thứ vọng kiến và năm ấm vốn là Như Lai tạng.',
    description: 'Hòa thượng Tuyên Hóa giảng giải Kinh Thủ Lăng Nghiêm, quyển 2 trong bộ 10 quyển, Thích Nhuận Châu Việt dịch.',
    thumbnail: '/images/courses/kinh-thu-lang-nghiem-giang-giai-tuyen-hoa-quyen-2.jpg',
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
      slug: 'giang-giai',
      title: 'Giảng giải kinh văn',
      chapters: [vuaBaTuNacHoiVeLeSinhDiet, tayPhatBuongXuongTheNaoLaDienDao, ngonTayChiMatTrang, tamTuongTraVeCaiGiKhongTraVeDuoc, tanhThayVaVatDuocThay, caiThayCoPhaiLaVat, caiThayCoRongHepChang, caiThayKhongPhaiVatKhongNgoaiVat, phaiHayChangPhaiTuNhienHayKhong, khiThayDuocTanhThay, aNanCauConMatDaoHaiThuVongKien, vongKienBietNghiepVaDongPhan, tanhThayChanThatKhongBiNham, changHoaHopChangPhaiKhongHoaHop, namAmVonLaNhuLaiTang],
    },
  ],
)
