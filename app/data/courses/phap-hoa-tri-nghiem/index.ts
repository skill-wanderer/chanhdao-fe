import { createReadingBook } from '../reading-book'
import chuongICuongLuoiKhongTanRa from './phap-hoa-tri-nghiem/chuong-i-cuong-luoi-khong-tan-ra'
import chuongIiVangSanh from './phap-hoa-tri-nghiem/chuong-ii-vang-sanh'
import chuongIiiKhoiNan from './phap-hoa-tri-nghiem/chuong-iii-khoi-nan'
import chuongIvLanhBenh from './phap-hoa-tri-nghiem/chuong-iv-lanh-benh'
import chuongVTruTaMa from './phap-hoa-tri-nghiem/chuong-v-tru-ta-ma'
import chuongViSieuDo from './phap-hoa-tri-nghiem/chuong-vi-sieu-do'
import chuongViiCamDongThanhLinh from './phap-hoa-tri-nghiem/chuong-vii-cam-dong-thanh-linh'
import chuongViiiCamCachDiLoai from './phap-hoa-tri-nghiem/chuong-viii-cam-cach-di-loai'
import chuongIxLinhCam from './phap-hoa-tri-nghiem/chuong-ix-linh-cam'
import chuongXGiaiOanNghiet from './phap-hoa-tri-nghiem/chuong-x-giai-oan-nghiet'
import chuongXiThienThanGiaHo from './phap-hoa-tri-nghiem/chuong-xi-thien-than-gia-ho'
import chuongXiiSuTichBienChepKinhPhapHoa from './phap-hoa-tri-nghiem/chuong-xii-su-tich-bien-chep-kinh-phap-hoa'
import chuongXiiiSuTichBienChepKinhThoatKho from './phap-hoa-tri-nghiem/chuong-xiii-su-tich-bien-chep-kinh-thoat-kho'
import chuongXivDocKinhThoatKho from './phap-hoa-tri-nghiem/chuong-xiv-doc-kinh-thoat-kho'
import chuongXvSuTichTungDeKinhMinhVaNguoiDeuThoatKho from './phap-hoa-tri-nghiem/chuong-xv-su-tich-tung-de-kinh-minh-va-nguoi-deu-thoat-kho'
import chuongXviSuTichChepKinhCuuBanDongHoc from './phap-hoa-tri-nghiem/chuong-xvi-su-tich-chep-kinh-cuu-ban-dong-hoc'
import chuongXviiTungKinhThoatKhoiThanNu from './phap-hoa-tri-nghiem/chuong-xvii-tung-kinh-thoat-khoi-than-nu'
import chuongXviiiNgheKinhThoatKhoiThanChim from './phap-hoa-tri-nghiem/chuong-xviii-nghe-kinh-thoat-khoi-than-chim'

export default createReadingBook(
  {
    slug: 'phap-hoa-tri-nghiem',
    title: 'Pháp Hoa Trì Nghiệm',
    excerpt: 'Những chuyện linh ứng của người thọ trì, đọc tụng kinh Pháp Hoa.',
    description: 'Những chuyện trì tụng kinh Pháp Hoa được cảm ứng, xếp theo từng chương. Trích từ Trí Tịnh Toàn Tập.',
    thumbnail: '/images/courses/phap-hoa-tri-nghiem.jpg',
    instructor: 'Hòa thượng Thích Trí Tịnh',
    tags: ['kinh-phap-hoa', 'thich-tri-tinh', 'tri-tinh-toan-tap'],
    createdAt: '2027-01-01',
  },
  [
    {
      slug: 'phap-hoa-tri-nghiem',
      title: 'Pháp Hoa trì nghiệm',
      chapters: [chuongICuongLuoiKhongTanRa, chuongIiVangSanh, chuongIiiKhoiNan, chuongIvLanhBenh, chuongVTruTaMa, chuongViSieuDo, chuongViiCamDongThanhLinh, chuongViiiCamCachDiLoai, chuongIxLinhCam, chuongXGiaiOanNghiet, chuongXiThienThanGiaHo, chuongXiiSuTichBienChepKinhPhapHoa, chuongXiiiSuTichBienChepKinhThoatKho, chuongXivDocKinhThoatKho, chuongXvSuTichTungDeKinhMinhVaNguoiDeuThoatKho, chuongXviSuTichChepKinhCuuBanDongHoc, chuongXviiTungKinhThoatKhoiThanNu, chuongXviiiNgheKinhThoatKhoiThanChim],
    },
  ],
)
