import { createReadingBook } from '../reading-book'
import c22IPhamNakulapita from './22-tuong-ung-uan-nam-muoi-kinh-can-ban/22-i-pham-nakulapita'
import c22IiPhamVoThuong from './22-tuong-ung-uan-nam-muoi-kinh-can-ban/22-ii-pham-vo-thuong'
import c22IiiPhamGanhNang from './22-tuong-ung-uan-nam-muoi-kinh-can-ban/22-iii-pham-ganh-nang'
import c22IvPhamKhongPhaiCuaCacOng from './22-tuong-ung-uan-nam-muoi-kinh-can-ban/22-iv-pham-khong-phai-cua-cac-ong'
import c22VPhamTuMinhLamHonDao from './22-tuong-ung-uan-nam-muoi-kinh-can-ban/22-v-pham-tu-minh-lam-hon-dao'
import c22IPhamThamLuyen from './22-tuong-ung-uan-nam-muoi-kinh-o-giua/22-i-pham-tham-luyen'
import c22IiPhamALaHan from './22-tuong-ung-uan-nam-muoi-kinh-o-giua/22-ii-pham-a-la-han'
import c22IiiPhamNhungGiDuocAn from './22-tuong-ung-uan-nam-muoi-kinh-o-giua/22-iii-pham-nhung-gi-duoc-an'
import c22IvPhamTruongLao from './22-tuong-ung-uan-nam-muoi-kinh-o-giua/22-iv-pham-truong-lao'
import c22VPhamHoa from './22-tuong-ung-uan-nam-muoi-kinh-o-giua/22-v-pham-hoa'
import c22IPhamBien from './22-tuong-ung-uan-nam-muoi-kinh-sau/22-i-pham-bien'
import c22IiPhamThuyetPhap from './22-tuong-ung-uan-nam-muoi-kinh-sau/22-ii-pham-thuyet-phap'
import c22IiiPhamVoMinh from './22-tuong-ung-uan-nam-muoi-kinh-sau/22-iii-pham-vo-minh'
import c22IvPhamThanDo from './22-tuong-ung-uan-nam-muoi-kinh-sau/22-iv-pham-than-do'
import c22VPhamKien from './22-tuong-ung-uan-nam-muoi-kinh-sau/22-v-pham-kien'
import c23IPhamThuNhat from './23-tuong-ung-radha/23-i-pham-thu-nhat'
import c23IiPhamThuHai from './23-tuong-ung-radha/23-ii-pham-thu-hai'
import c23IiiPhamSoVan from './23-tuong-ung-radha/23-iii-pham-so-van'
import c24IPhamDuLuu from './24-tuong-ung-kien/24-i-pham-du-luu'
import c25TuongUngNhap from './25-tuong-ung-nhap/25-tuong-ung-nhap'
import c26TuongUngSanh from './26-tuong-ung-sanh/26-tuong-ung-sanh'
import c27TuongUngPhienNao from './27-tuong-ung-phien-nao/27-tuong-ung-phien-nao'
import c28TuongUngSariputta from './28-tuong-ung-sariputta/28-tuong-ung-sariputta'
import c29TuongUngLoaiRong from './29-tuong-ung-loai-rong/29-tuong-ung-loai-rong'
import c30TuongUngKimXiDieu from './30-tuong-ung-kim-xi-dieu/30-tuong-ung-kim-xi-dieu'
import c31TuongUngCanThatBa from './31-tuong-ung-can-that-ba/31-tuong-ung-can-that-ba'
import c32TuongUngThanMay from './32-tuong-ung-than-may/32-tuong-ung-than-may'
import c33TuongUngVacchagota from './33-tuong-ung-vacchagota/33-tuong-ung-vacchagota'
import c34TuongUngThien from './34-tuong-ung-thien/34-tuong-ung-thien'

export default createReadingBook(
  {
    slug: 'kinh-tuong-ung-bo-tap-3',
    title: 'Kinh Tương Ưng Bộ – Tập 3',
    excerpt: 'Thiên Uẩn: 13 tương ưng của Tương Ưng Bộ Kinh (Saṃyutta Nikāya), Việt dịch: Hòa thượng Thích Minh Châu.',
    description: 'Kinh Tương Ưng Bộ – Tập 3 (Saṃyutta Nikāya)\n\nViệt dịch: Hòa thượng Thích Minh Châu.\n\nTập 3 là Thiên Uẩn, gồm 13 tương ưng, từ Tương Ưng Uẩn đến Tương Ưng Thiền (tương ưng 22–34).',
    thumbnail: '/images/courses/kinh-tuong-ung-bo.jpg',
    instructor: 'Hòa thượng Thích Minh Châu',
    tags: ['kinh-tuong-ung-bo', 'samyutta-nikaya', 'thich-minh-chau', 'kinh-tang-pali'],
    createdAt: '2026-12-31',
  },
  [
    {
      slug: '22-tuong-ung-uan-nam-muoi-kinh-can-ban',
      title: '22. Tương Ưng Uẩn – Năm Mươi Kinh Căn Bản',
      chapters: [c22IPhamNakulapita, c22IiPhamVoThuong, c22IiiPhamGanhNang, c22IvPhamKhongPhaiCuaCacOng, c22VPhamTuMinhLamHonDao],
    },
    {
      slug: '22-tuong-ung-uan-nam-muoi-kinh-o-giua',
      title: '22. Tương Ưng Uẩn – Năm Mươi Kinh Ở Giữa',
      chapters: [c22IPhamThamLuyen, c22IiPhamALaHan, c22IiiPhamNhungGiDuocAn, c22IvPhamTruongLao, c22VPhamHoa],
    },
    {
      slug: '22-tuong-ung-uan-nam-muoi-kinh-sau',
      title: '22. Tương Ưng Uẩn – Năm Mươi Kinh Sau',
      chapters: [c22IPhamBien, c22IiPhamThuyetPhap, c22IiiPhamVoMinh, c22IvPhamThanDo, c22VPhamKien],
    },
    {
      slug: '23-tuong-ung-radha',
      title: '23. Tương Ưng Ràdha',
      chapters: [c23IPhamThuNhat, c23IiPhamThuHai, c23IiiPhamSoVan],
    },
    {
      slug: '24-tuong-ung-kien',
      title: '24. Tương Ưng Kiến',
      chapters: [c24IPhamDuLuu],
    },
    {
      slug: '25-tuong-ung-nhap',
      title: '25. Tương Ưng Nhập',
      chapters: [c25TuongUngNhap],
    },
    {
      slug: '26-tuong-ung-sanh',
      title: '26. Tương Ưng Sanh',
      chapters: [c26TuongUngSanh],
    },
    {
      slug: '27-tuong-ung-phien-nao',
      title: '27. Tương Ưng Phiền Não',
      chapters: [c27TuongUngPhienNao],
    },
    {
      slug: '28-tuong-ung-sariputta',
      title: '28. Tương Ưng Sàriputta',
      chapters: [c28TuongUngSariputta],
    },
    {
      slug: '29-tuong-ung-loai-rong',
      title: '29. Tương Ưng Loài Rồng',
      chapters: [c29TuongUngLoaiRong],
    },
    {
      slug: '30-tuong-ung-kim-xi-dieu',
      title: '30. Tương Ưng Kim Xí Điểu',
      chapters: [c30TuongUngKimXiDieu],
    },
    {
      slug: '31-tuong-ung-can-that-ba',
      title: '31. Tương Ưng Càn Thát Bà',
      chapters: [c31TuongUngCanThatBa],
    },
    {
      slug: '32-tuong-ung-than-may',
      title: '32. Tương Ưng Thần Mây',
      chapters: [c32TuongUngThanMay],
    },
    {
      slug: '33-tuong-ung-vacchagota',
      title: '33. Tương Ưng Vacchagota',
      chapters: [c33TuongUngVacchagota],
    },
    {
      slug: '34-tuong-ung-thien',
      title: '34. Tương Ưng Thiền',
      chapters: [c34TuongUngThien],
    },
  ],
)
