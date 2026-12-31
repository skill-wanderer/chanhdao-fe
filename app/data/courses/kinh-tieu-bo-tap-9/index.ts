import { createReadingBook } from '../reading-book'
import c521ChuyenBaConChimTienThanTesakuna from './chuong-xvii-pham-bon-muoi-bai-ke/521-chuyen-ba-con-chim-tien-than-tesakuna'
import c522ChuyenDaiNhanThienXaSarabhangaTienThanSarabhanga from './chuong-xvii-pham-bon-muoi-bai-ke/522-chuyen-dai-nhan-thien-xa-sarabhanga-tien-than-sarabhanga'
import c523ChuyenThienNuAlambusaTienThanAlambusa from './chuong-xvii-pham-bon-muoi-bai-ke/523-chuyen-thien-nu-alambusa-tien-than-alambusa'
import c524ChuyenLongVuongSamkhapalaTienThanSamkhapala from './chuong-xvii-pham-bon-muoi-bai-ke/524-chuyen-long-vuong-samkhapala-tien-than-samkhapala'
import c525ChuyenTieuSutasomaTienThanCullaSutasoma from './chuong-xvii-pham-bon-muoi-bai-ke/525-chuyen-tieu-sutasoma-tien-than-culla-sutasoma'
import c526ChuyenCongChuaNalinikaTienThanNalinika from './chuong-xviii-pham-nam-muoi-bai-ke/526-chuyen-cong-chua-nalinika-tien-than-nalinika'
import c527ChuyenKyNuUmmadantiTienThanUmmadanti from './chuong-xviii-pham-nam-muoi-bai-ke/527-chuyen-ky-nu-ummadanti-tien-than-ummadanti'
import c528ChuyenHienGiaDaiBoDeTienThanMahaBodhi from './chuong-xviii-pham-nam-muoi-bai-ke/528-chuyen-hien-gia-dai-bo-de-tien-than-maha-bodhi'
import c529ChuyenHienGiaSonakaTienThanSonaka from './chuong-xix-pham-sau-muoi-bai-ke/529-chuyen-hien-gia-sonaka-tien-than-sonaka'
import c530ChuyenHienGiaSamkiccaTienThanSamkicca from './chuong-xix-pham-sau-muoi-bai-ke/530-chuyen-hien-gia-samkicca-tien-than-samkicca'
import c531ChuyenDaiDeKusaTienThanKusa from './chuong-xx-pham-bay-muoi-bai-ke/531-chuyen-dai-de-kusa-tien-than-kusa'
import c532ChuyenHaiHienGiaSonaNandaTienThanSonaNanda from './chuong-xx-pham-bay-muoi-bai-ke/532-chuyen-hai-hien-gia-sona-nanda-tien-than-sona-nanda'
import c533ChuyenTieuThienNgaTienThanCullahamsa from './chuong-xxi-pham-tam-muoi-bai-ke/533-chuyen-tieu-thien-nga-tien-than-cullahamsa'
import c534ChuyenDaiThienNgaTienThanMahahamsa from './chuong-xxi-pham-tam-muoi-bai-ke/534-chuyen-dai-thien-nga-tien-than-mahahamsa'
import c535ChuyenThucPhamThienGioiTienThanSudhabhojana from './chuong-xxi-pham-tam-muoi-bai-ke/535-chuyen-thuc-pham-thien-gioi-tien-than-sudhabhojana'
import c536ChuyenChuaChimKunalaTienThanKunala from './chuong-xxi-pham-tam-muoi-bai-ke/536-chuyen-chua-chim-kunala-tien-than-kunala'
import c537ChuyenDaiSutasomaTienThanMahaSutasoma from './chuong-xxi-pham-tam-muoi-bai-ke/537-chuyen-dai-sutasoma-tien-than-maha-sutasoma'
import c538ChuyenVuongTuQueCamTienThanMugaPakka from './chuong-xxii-dai-pham/538-chuyen-vuong-tu-que-cam-tien-than-muga-pakka'
import c539ChuyenDaiVuongMahajanakaTienThanMahaJanaka from './chuong-xxii-dai-pham/539-chuyen-dai-vuong-mahajanaka-tien-than-maha-janaka'

export default createReadingBook(
  {
    slug: 'kinh-tieu-bo-tap-9',
    title: 'Kinh Tiểu Bộ – Tập 9',
    excerpt: 'Chuyện Tiền Thân Đức Phật (Jātaka), chuyện 521–539. Việt dịch: Giáo sư Trần Phương Lan.',
    description: 'Kinh Tiểu Bộ – Tập 9 (Khuddaka Nikāya)\n\nViệt dịch: Giáo sư Trần Phương Lan.\n\nTập 9 gồm các chuyện Tiền Thân từ 521 đến 539 (Chương XVII đến phần đầu Chương XXII).',
    thumbnail: '/images/courses/kinh-tieu-bo.jpg',
    instructor: 'Giáo sư Trần Phương Lan',
    tags: ['kinh-tieu-bo', 'khuddaka-nikaya', 'jataka', 'tran-phuong-lan', 'kinh-tang-pali'],
    createdAt: '2026-12-31',
  },
  [
    {
      slug: 'chuong-xvii-pham-bon-muoi-bai-ke',
      title: 'Chương XVII – Phẩm Bốn Mươi Bài Kệ',
      chapters: [c521ChuyenBaConChimTienThanTesakuna, c522ChuyenDaiNhanThienXaSarabhangaTienThanSarabhanga, c523ChuyenThienNuAlambusaTienThanAlambusa, c524ChuyenLongVuongSamkhapalaTienThanSamkhapala, c525ChuyenTieuSutasomaTienThanCullaSutasoma],
    },
    {
      slug: 'chuong-xviii-pham-nam-muoi-bai-ke',
      title: 'Chương XVIII – Phẩm Năm Mươi Bài Kệ',
      chapters: [c526ChuyenCongChuaNalinikaTienThanNalinika, c527ChuyenKyNuUmmadantiTienThanUmmadanti, c528ChuyenHienGiaDaiBoDeTienThanMahaBodhi],
    },
    {
      slug: 'chuong-xix-pham-sau-muoi-bai-ke',
      title: 'Chương XIX – Phẩm Sáu Mươi Bài Kệ',
      chapters: [c529ChuyenHienGiaSonakaTienThanSonaka, c530ChuyenHienGiaSamkiccaTienThanSamkicca],
    },
    {
      slug: 'chuong-xx-pham-bay-muoi-bai-ke',
      title: 'Chương XX – Phẩm Bảy Mươi Bài Kệ',
      chapters: [c531ChuyenDaiDeKusaTienThanKusa, c532ChuyenHaiHienGiaSonaNandaTienThanSonaNanda],
    },
    {
      slug: 'chuong-xxi-pham-tam-muoi-bai-ke',
      title: 'Chương XXI – Phẩm Tám Mươi Bài Kệ',
      chapters: [c533ChuyenTieuThienNgaTienThanCullahamsa, c534ChuyenDaiThienNgaTienThanMahahamsa, c535ChuyenThucPhamThienGioiTienThanSudhabhojana, c536ChuyenChuaChimKunalaTienThanKunala, c537ChuyenDaiSutasomaTienThanMahaSutasoma],
    },
    {
      slug: 'chuong-xxii-dai-pham',
      title: 'Chương XXII – Đại Phẩm',
      chapters: [c538ChuyenVuongTuQueCamTienThanMugaPakka, c539ChuyenDaiVuongMahajanakaTienThanMahaJanaka],
    },
  ],
)
